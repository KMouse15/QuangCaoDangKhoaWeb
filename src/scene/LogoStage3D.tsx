import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { clamp01, scrollState, smoothstep } from '../state/scrollStore';

/**
 * Tạo hình khối 3D nổi khối mô phỏng chính xác logo DK trong assets/logocty.jpg:
 * - Khung tam giác xanh dương có khoảng mở bên cạnh phải
 * - Chữ D đỏ cách điệu có đuôi cong bên dưới
 * - Chữ K đỏ với thân đứng, chân cong phải và chiếc lá xanh phía trên
 */
function buildDkLogoGeometries() {
  const extrudeMain: THREE.ExtrudeGeometryOptions = {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.055,
    bevelSize: 0.04,
    bevelSegments: 5,
    curveSegments: 28,
  };

  // 1. Khung tam giác xanh dương (hở đoạn chéo trên-phải giống logo gốc)
  const triShape = new THREE.Shape();
  triShape.moveTo(0.0, 1.48);
  triShape.lineTo(-1.42, -0.96);
  triShape.lineTo(1.42, -0.96);
  triShape.lineTo(1.04, -0.35);
  triShape.lineTo(0.84, -0.47);
  triShape.lineTo(1.07, -0.76);
  triShape.lineTo(-1.08, -0.76);
  triShape.lineTo(0.0, 1.12);
  triShape.lineTo(0.36, 0.5);
  triShape.lineTo(0.54, 0.6);
  triShape.closePath();

  const triangleGeo = new THREE.ExtrudeGeometry(triShape, {
    ...extrudeMain,
    depth: 0.2,
  });

  // 2. Chữ D đỏ cách điệu (lỗ chữ bên trong + đuôi cong sang trái)
  const dShape = new THREE.Shape();
  dShape.moveTo(-0.46, 0.34);
  dShape.lineTo(0.02, 0.34);
  dShape.bezierCurveTo(0.24, 0.34, 0.32, 0.14, 0.32, -0.05);
  dShape.bezierCurveTo(0.32, -0.36, 0.08, -0.56, -0.56, -0.62);
  dShape.bezierCurveTo(-0.34, -0.52, -0.06, -0.34, -0.04, -0.14);
  dShape.lineTo(-0.46, -0.14);
  dShape.closePath();

  const dHole = new THREE.Path();
  dHole.moveTo(-0.28, 0.18);
  dHole.lineTo(-0.04, 0.18);
  dHole.bezierCurveTo(0.08, 0.18, 0.12, 0.08, 0.12, 0.01);
  dHole.bezierCurveTo(0.12, -0.04, 0.04, -0.04, -0.28, -0.04);
  dHole.closePath();
  dShape.holes.push(dHole);

  const dGeo = new THREE.ExtrudeGeometry(dShape, extrudeMain);

  // 3. Thân chữ K đỏ (cột đứng)
  const kStemShape = new THREE.Shape();
  kStemShape.moveTo(0.34, 0.34);
  kStemShape.lineTo(0.54, 0.34);
  kStemShape.lineTo(0.54, -0.58);
  kStemShape.lineTo(0.34, -0.58);
  kStemShape.closePath();
  const kStemGeo = new THREE.ExtrudeGeometry(kStemShape, extrudeMain);

  // 4. Chân cong chữ K đỏ
  const kLegShape = new THREE.Shape();
  kLegShape.moveTo(0.56, -0.1);
  kLegShape.bezierCurveTo(0.8, -0.12, 0.94, -0.34, 1.16, -0.6);
  kLegShape.bezierCurveTo(0.92, -0.58, 0.72, -0.38, 0.56, -0.22);
  kLegShape.closePath();
  const kLegGeo = new THREE.ExtrudeGeometry(kLegShape, extrudeMain);

  // 5. Chiếc lá xanh phía trên bên phải chữ K
  const leafShape = new THREE.Shape();
  leafShape.moveTo(0.56, -0.04);
  leafShape.bezierCurveTo(0.62, 0.28, 0.84, 0.46, 1.12, 0.58);
  leafShape.bezierCurveTo(1.06, 0.28, 0.88, 0.06, 0.56, -0.04);
  leafShape.closePath();
  const leafGeo = new THREE.ExtrudeGeometry(leafShape, {
    ...extrudeMain,
    depth: 0.22,
  });

  // Căn giữa Z cho toàn bộ khối logo
  [triangleGeo, dGeo, kStemGeo, kLegGeo, leafGeo].forEach((geo) => {
    geo.translate(0, 0, -0.11);
    geo.computeVertexNormals();
  });

  return { triangleGeo, dGeo, kStemGeo, kLegGeo, leafGeo };
}

/**
 * Giai đoạn 1 (0% - 25% cuộn):
 * Logo 3D Công ty TNHH Quảng Cáo Đăng Khoa xoay quanh trục giữa, nghiêng nhẹ theo chuột,
 * thu nhỏ và mờ dần khi cuộn qua mốc 25%.
 */
export function LogoStage3D() {
  const outerGroupRef = useRef<THREE.Group>(null);
  const spinGroupRef = useRef<THREE.Group>(null);
  const ringHaloRef = useRef<THREE.Mesh>(null);
  const { size } = useThree();

  const geos = useMemo(() => buildDkLogoGeometries(), []);

  const materials = useMemo(() => {
    const blueMat = new THREE.MeshPhysicalMaterial({
      color: '#148ae3',
      roughness: 0.18,
      metalness: 0.18,
      clearcoat: 0.95,
      clearcoatRoughness: 0.12,
      transparent: true,
      opacity: 1,
    });
    const redMat = new THREE.MeshPhysicalMaterial({
      color: '#e01e1e',
      roughness: 0.16,
      metalness: 0.15,
      clearcoat: 0.95,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: 1,
    });
    const greenMat = new THREE.MeshPhysicalMaterial({
      color: '#159c3f',
      roughness: 0.2,
      metalness: 0.12,
      clearcoat: 0.9,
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

    // Xoay quanh trục giữa + nghiêng theo chuột mượt mà
    spin.rotation.y += delta * 0.48;
    const targetTiltX = -scrollState.mouseY * 0.24;
    const targetTiltZ = -scrollState.mouseX * 0.12;
    const targetScrollBoost = clamp01(p / 0.3) * 1.05;

    outer.rotation.x = THREE.MathUtils.lerp(outer.rotation.x, targetTiltX, 0.08);
    outer.rotation.z = THREE.MathUtils.lerp(outer.rotation.z, targetTiltZ, 0.08);
    outer.rotation.y = THREE.MathUtils.lerp(
      outer.rotation.y,
      scrollState.mouseX * 0.32 + targetScrollBoost,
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
        <mesh geometry={geos.triangleGeo} material={materials.blueMat} castShadow />
        <mesh geometry={geos.dGeo} material={materials.redMat} position={[0, 0, 0.04]} />
        <mesh geometry={geos.kStemGeo} material={materials.redMat} position={[0, 0, 0.04]} />
        <mesh geometry={geos.kLegGeo} material={materials.redMat} position={[0, 0, 0.04]} />
        <mesh geometry={geos.leafGeo} material={materials.greenMat} position={[0, 0, 0.045]} />
      </group>

      {/* Vòng đồng mảnh tạo điểm tựa không gian studio cho logo */}
      <mesh ref={ringHaloRef} rotation={[Math.PI * 0.44, 0.14, 0]} position={[0, -0.1, -0.25]}>
        <torusGeometry args={[2.05, 0.012, 16, 96]} />
        <primitive object={materials.studioRingMat} attach="material" />
      </mesh>
    </group>
  );
}
