import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { clamp01, scrollState, smoothstep } from '../state/scrollStore';

// Chuyển đổi tọa độ chuẩn xác từ ảnh assets/logocty.jpg (1147x958) sang không gian 3D quanh tâm (574, 510)
const px = (x: number) => (x - 574) / 360;
const py = (y: number) => (510 - y) / 360;

/**
 * Dựng khối 3D chuẩn tỷ lệ từ assets/logocty.jpg:
 * - Khung tam giác xanh dương có khoảng mở bên trên-phải và tách biệt rõ với chân chữ K
 * - Chữ D đỏ hở nét bên dưới (không liền vòng kín)
 * - Thân + chân chữ K đỏ và chiếc lá xanh phía trên
 */
function buildDkLogoGeometries() {
  const extrudeMain: THREE.ExtrudeGeometryOptions = {
    depth: 0.22,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.036,
    bevelSegments: 4,
    curveSegments: 24,
  };

  // 1. Khung tam giác xanh dương (đo chính xác theo bbox 62..1076 x 68..906, chừa khoảng hở cho lá & chân K)
  const triShape = new THREE.Shape();
  triShape.moveTo(px(718), py(354));
  triShape.quadraticCurveTo(px(738), py(358), px(750), py(338));
  triShape.lineTo(px(574), py(68));
  triShape.lineTo(px(62), py(906));
  triShape.lineTo(px(1076), py(906));
  triShape.lineTo(px(984), py(778));
  triShape.lineTo(px(922), py(778));
  triShape.lineTo(px(964), py(840));
  triShape.lineTo(px(166), py(840));
  triShape.lineTo(px(574), py(178));
  triShape.lineTo(px(686), py(352));
  triShape.quadraticCurveTo(px(700), py(356), px(718), py(354));
  triShape.closePath();

  const triangleGeo = new THREE.ExtrudeGeometry(triShape, {
    ...extrudeMain,
    depth: 0.19,
  });

  // 2. Chữ D đỏ HỞ NÉT giống ảnh gốc: móc trái dừng lại ở x=512, không nối liền vào thân cong bên phải
  const dShape = new THREE.Shape();
  dShape.moveTo(px(442), py(420));
  dShape.lineTo(px(596), py(420));
  dShape.bezierCurveTo(px(646), py(420), px(664), py(468), px(660), py(542));
  dShape.bezierCurveTo(px(652), py(646), px(558), py(736), px(398), py(754));
  dShape.bezierCurveTo(px(480), py(706), px(574), py(626), px(586), py(536));
  dShape.bezierCurveTo(px(592), py(492), px(584), py(474), px(564), py(474));
  dShape.lineTo(px(494), py(474));
  dShape.lineTo(px(486), py(548));
  dShape.lineTo(px(513), py(548));
  dShape.lineTo(px(513), py(608));
  dShape.lineTo(px(406), py(608));
  dShape.closePath();

  const dGeo = new THREE.ExtrudeGeometry(dShape, extrudeMain);

  // 3. Thân đứng & chân cong chữ K đỏ (chân K dừng ở y=754, cách rõ viền xanh dương y=778 / 840)
  const kStemShape = new THREE.Shape();
  kStemShape.moveTo(px(683), py(420));
  kStemShape.lineTo(px(751), py(420));
  kStemShape.lineTo(px(751), py(754));
  kStemShape.lineTo(px(683), py(754));
  kStemShape.closePath();
  const kStemGeo = new THREE.ExtrudeGeometry(kStemShape, extrudeMain);

  const kLegShape = new THREE.Shape();
  kLegShape.moveTo(px(752), py(584));
  kLegShape.bezierCurveTo(px(824), py(594), px(884), py(682), px(948), py(752));
  kLegShape.bezierCurveTo(px(876), py(754), px(814), py(676), px(752), py(626));
  kLegShape.closePath();
  const kLegGeo = new THREE.ExtrudeGeometry(kLegShape, extrudeMain);

  // 4. Chiếc lá xanh lá phía trên bên phải chữ K
  const leafShape = new THREE.Shape();
  leafShape.moveTo(px(762), py(586));
  leafShape.bezierCurveTo(px(774), py(498), px(844), py(432), px(940), py(394));
  leafShape.bezierCurveTo(px(928), py(486), px(858), py(558), px(762), py(586));
  leafShape.closePath();
  const leafGeo = new THREE.ExtrudeGeometry(leafShape, {
    ...extrudeMain,
    depth: 0.21,
  });

  [triangleGeo, dGeo, kStemGeo, kLegGeo, leafGeo].forEach((geo) => {
    geo.translate(0, 0, -0.1);
    geo.computeVertexNormals();
  });

  return { triangleGeo, dGeo, kStemGeo, kLegGeo, leafGeo };
}

/**
 * Giai đoạn 1 (0% - 30% cuộn):
 * Logo 3D Công ty TNHH Quảng Cáo Đăng Khoa xoay quanh trục giữa và nghiêng theo chuột.
 */
export function LogoStage3D() {
  const outerGroupRef = useRef<THREE.Group>(null);
  const spinGroupRef = useRef<THREE.Group>(null);
  const ringHaloRef = useRef<THREE.Mesh>(null);
  const { size } = useThree();

  const geos = useMemo(() => buildDkLogoGeometries(), []);

  const materials = useMemo(() => {
    const blueMat = new THREE.MeshPhysicalMaterial({
      color: '#0088e8',
      roughness: 0.18,
      metalness: 0.14,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
      transparent: true,
      opacity: 1,
    });
    const redMat = new THREE.MeshPhysicalMaterial({
      color: '#d91414',
      roughness: 0.16,
      metalness: 0.14,
      clearcoat: 0.92,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: 1,
    });
    const greenMat = new THREE.MeshPhysicalMaterial({
      color: '#18a84b',
      roughness: 0.2,
      metalness: 0.12,
      clearcoat: 0.88,
      clearcoatRoughness: 0.14,
      transparent: true,
      opacity: 1,
    });
    const studioRingMat = new THREE.MeshStandardMaterial({
      color: '#e4b86b',
      roughness: 0.3,
      metalness: 0.85,
      transparent: true,
      opacity: 0.42,
    });
    return { blueMat, redMat, greenMat, studioRingMat };
  }, []);

  useFrame((state, delta) => {
    const outer = outerGroupRef.current;
    const spin = spinGroupRef.current;
    const halo = ringHaloRef.current;
    if (!outer || !spin || !halo) return;

    const p = scrollState.progress;
    const fadeOut = smoothstep(0.2, 0.31, p);
    const visibility = 1 - fadeOut;

    outer.visible = visibility > 0.01;
    if (!outer.visible) return;

    const isCompact = size.width < 768;
    const baseScale = isCompact ? 0.72 : 1.02;
    const activeScale = baseScale * (1 - fadeOut * 0.72);
    outer.scale.setScalar(activeScale);
    outer.position.x = isCompact ? 0 : 0.62;
    outer.position.y = (isCompact ? 1.02 : 0.24) + fadeOut * 0.65;

    spin.rotation.y += delta * 0.48;
    const targetTiltX = -scrollState.mouseY * 0.22;
    const targetTiltZ = -scrollState.mouseX * 0.1;
    const targetScrollBoost = clamp01(p / 0.3) * 1.05;

    outer.rotation.x = THREE.MathUtils.lerp(outer.rotation.x, targetTiltX, 0.08);
    outer.rotation.z = THREE.MathUtils.lerp(outer.rotation.z, targetTiltZ, 0.08);
    outer.rotation.y = THREE.MathUtils.lerp(
      outer.rotation.y,
      scrollState.mouseX * 0.3 + targetScrollBoost,
      0.08,
    );

    halo.rotation.z = state.clock.getElapsedTime() * 0.16;

    materials.blueMat.opacity = visibility;
    materials.redMat.opacity = visibility;
    materials.greenMat.opacity = visibility;
    materials.studioRingMat.opacity = 0.42 * visibility;
  });

  return (
    <group ref={outerGroupRef}>
      <group ref={spinGroupRef}>
        <mesh geometry={geos.triangleGeo} material={materials.blueMat} />
        <mesh geometry={geos.dGeo} material={materials.redMat} position={[0, 0, 0.04]} />
        <mesh geometry={geos.kStemGeo} material={materials.redMat} position={[0, 0, 0.04]} />
        <mesh geometry={geos.kLegGeo} material={materials.redMat} position={[0, 0, 0.04]} />
        <mesh geometry={geos.leafGeo} material={materials.greenMat} position={[0, 0, 0.045]} />
      </group>

      <mesh ref={ringHaloRef} rotation={[Math.PI * 0.44, 0.14, 0]} position={[0, -0.1, -0.25]}>
        <torusGeometry args={[2.05, 0.012, 12, 72]} />
        <primitive object={materials.studioRingMat} attach="material" />
      </mesh>
    </group>
  );
}
