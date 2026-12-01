import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { SIGNBOARD_PROJECTS, type SignboardProject } from '../data/signboards';
import { clamp01, scrollState, smoothstep } from '../state/scrollStore';

interface SignboardRing3DProps {
  onSelectProject: (project: SignboardProject) => void;
  onActiveIndexChange: (index: number) => void;
}

const CARD_WIDTH = 2.36;
const CARD_HEIGHT = 1.72;

// Dùng chung 1 bộ geometry cho cả 8 bảng hiệu để giảm chi phí cấp phát WebGL
const sharedFrameGeo = new THREE.BoxGeometry(CARD_WIDTH + 0.1, CARD_HEIGHT + 0.1, 0.1);
const sharedRimGeo = new THREE.PlaneGeometry(CARD_WIDTH + 0.16, CARD_HEIGHT + 0.16);
const sharedFaceGeo = new THREE.PlaneGeometry(CARD_WIDTH, CARD_HEIGHT);
const sharedDiscGeo = new THREE.RingGeometry(1 - 0.01, 1, 72);

interface SignboardItemProps {
  project: SignboardProject;
  index: number;
  total: number;
  radius: number;
  ringVisibilityRef: React.MutableRefObject<number>;
  frontIndexRef: React.MutableRefObject<number>;
  onSelectProject: (project: SignboardProject) => void;
}

const SignboardItem = memo(function SignboardItem({
  project,
  index,
  total,
  radius,
  ringVisibilityRef,
  frontIndexRef,
  onSelectProject,
}: SignboardItemProps) {
  const cardGroupRef = useRef<THREE.Group>(null);
  const hoveredRef = useRef(false);
  const [hovered, setHovered] = useState(false);

  const { gl } = useThree();
  const texture = useTexture(project.image);

  const frameMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#161a22',
        metalness: 0.65,
        roughness: 0.35,
        transparent: true,
        opacity: 0,
      }),
    [],
  );

  const rimMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: project.accentColor,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
      }),
    [project.accentColor],
  );

  const faceMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: texture,
        color: '#e5e7eb',
        transparent: true,
        opacity: 0,
        toneMapped: false,
      }),
    [texture],
  );

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
    // Nạp trước texture lên GPU ngay khi vừa vào Stage 1 để không bị khựng khung hình lúc cuộn qua 24%
    gl.initTexture(texture);
  }, [texture, gl]);

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
      frameMat.dispose();
      rimMat.dispose();
      faceMat.dispose();
    };
  }, [frameMat, rimMat, faceMat]);

  const angle = (index / total) * Math.PI * 2;
  const sinA = Math.sin(angle);
  const cosA = Math.cos(angle);

  const tintColor = useMemo(() => new THREE.Color(), []);

  useFrame(() => {
    const group = cardGroupRef.current;
    if (!group) return;

    const vis = ringVisibilityRef.current;
    const isHovered = hoveredRef.current;
    const isFrontMost = frontIndexRef.current === index;

    const popDistance = isHovered ? 0.45 : isFrontMost ? 0.14 : 0;
    const targetScale = isHovered ? 1.07 : isFrontMost ? 1.02 : 0.96;

    const currentRadius = THREE.MathUtils.lerp(
      Math.hypot(group.position.x, group.position.z) || radius,
      radius + popDistance,
      0.14,
    );

    group.position.x = sinA * currentRadius;
    group.position.z = cosA * currentRadius;
    group.position.y = THREE.MathUtils.lerp(group.position.y, isHovered ? 0.12 : 0, 0.14);

    const nextScale = THREE.MathUtils.lerp(group.scale.x, targetScale, 0.14);
    group.scale.setScalar(nextScale);

    // Làm tối nhẹ bảng phía sau và sáng rõ bảng đối diện hoặc khi hover
    const targetBright = isHovered ? 1.0 : isFrontMost ? 0.96 : 0.78;
    tintColor.setRGB(targetBright, targetBright, targetBright);
    faceMat.color.lerp(tintColor, 0.14);
    faceMat.opacity = vis;

    frameMat.color.set(isHovered ? '#272e3a' : '#161a22');
    frameMat.opacity = vis;

    rimMat.opacity = vis * (isHovered ? 0.85 : isFrontMost ? 0.45 : 0.15);
  });

  const handlePointerOver = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (ringVisibilityRef.current < 0.25) return;
    hoveredRef.current = true;
    setHovered(true);
    scrollState.hoveredProjectIndex = index;
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    hoveredRef.current = false;
    setHovered(false);
    if (scrollState.hoveredProjectIndex === index) {
      scrollState.hoveredProjectIndex = null;
    }
    document.body.style.cursor = 'auto';
  };

  const handleClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (ringVisibilityRef.current < 0.25) return;
    onSelectProject(project);
  };

  return (
    <group
      ref={cardGroupRef}
      position={[sinA * radius, 0, cosA * radius]}
      rotation={[0, angle, 0]}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      <mesh geometry={sharedFrameGeo} material={frameMat} position={[0, 0, -0.055]} />
      <mesh geometry={sharedRimGeo} material={rimMat} position={[0, 0, -0.015]} />
      <mesh geometry={sharedFaceGeo} material={faceMat} position={[0, 0, 0.005]} />

      {hovered && (
        <Html position={[0, CARD_HEIGHT * 0.5 + 0.22, 0.1]} center distanceFactor={8} zIndexRange={[20, 0]}>
          <div className="ring-hover-pill">
            <span className="ring-hover-pill__title">{project.client}</span>
            <span className="ring-hover-pill__action">Xem chi tiết</span>
          </div>
        </Html>
      )}
    </group>
  );
});

/**
 * Giai đoạn 2 (30% - 100% cuộn):
 * Vòng tròn 3D chia đều góc theo số lượng ảnh bảng hiệu.
 * Warmup shader từ trước khi cuộn đến để quá trình chuyển từ Logo 3D sang Vòng bảng hiệu không bị khựng.
 */
export const SignboardRing3D = memo(function SignboardRing3D({
  onSelectProject,
  onActiveIndexChange,
}: SignboardRing3DProps) {
  const ringGroupRef = useRef<THREE.Group>(null);
  const visibilityRef = useRef(0);
  const activeIdxRef = useRef(0);
  const warmupFramesRef = useRef(0);

  const { size, gl, scene, camera } = useThree();
  const isCompact = size.width < 768;
  const radius = isCompact ? 3.55 : 4.45;
  const count = SIGNBOARD_PROJECTS.length;

  const baseDiscMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#e4b86b',
        transparent: true,
        opacity: 0,
      }),
    [],
  );

  // Biên dịch sẵn shader ngay khi ring vừa mount (trong lúc người dùng đang ở đầu trang)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        gl.compile(scene, camera);
      } catch {
        // Bỏ qua nếu context chưa sẵn sàng
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [gl, scene, camera]);

  useFrame(() => {
    const group = ringGroupRef.current;
    if (!group) return;

    const p = scrollState.progress;
    const enter = smoothstep(0.24, 0.34, p);
    const vis = clamp01(enter);

    // 2 khung hình đầu render ở trạng thái gần như trong suốt để GPU khởi tạo đầy đủ buffer & shader trước khi cuộn
    if (warmupFramesRef.current < 2) {
      warmupFramesRef.current += 1;
      visibilityRef.current = 0.002;
      group.visible = true;
      group.scale.setScalar(0.001);
      return;
    }

    visibilityRef.current = vis;
    group.visible = vis > 0.01;
    if (!group.visible) return;

    const stageT = clamp01((p - 0.3) / 0.68);
    const totalSweep = ((count - 1) / count) * Math.PI * 2;
    const targetRotY = -stageT * totalSweep + scrollState.mouseX * 0.09;

    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotY, 0.1);
    group.rotation.x = THREE.MathUtils.lerp(
      group.rotation.x,
      0.04 - scrollState.mouseY * 0.045,
      0.08,
    );

    const scale = (isCompact ? 0.68 : 0.96) * (0.72 + enter * 0.28);
    group.scale.setScalar(scale);
    group.position.y = THREE.MathUtils.lerp(
      group.position.y,
      (isCompact ? 0.84 : 0.56) - (1 - enter) * 0.45,
      0.1,
    );

    const normalizedAngle = ((-group.rotation.y % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const nearestIdx = Math.round((normalizedAngle / (Math.PI * 2)) * count) % count;

    if (nearestIdx !== activeIdxRef.current) {
      activeIdxRef.current = nearestIdx;
      scrollState.activeProjectIndex = nearestIdx;
      onActiveIndexChange(nearestIdx);
    }

    baseDiscMat.opacity = vis * 0.26;
  });

  return (
    <group ref={ringGroupRef}>
      {SIGNBOARD_PROJECTS.map((project, index) => (
        <SignboardItem
          key={project.id}
          project={project}
          index={index}
          total={count}
          radius={radius}
          ringVisibilityRef={visibilityRef}
          frontIndexRef={activeIdxRef}
          onSelectProject={onSelectProject}
        />
      ))}

      <mesh
        geometry={sharedDiscGeo}
        material={baseDiscMat}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.18, 0]}
        scale={[radius, radius, 1]}
      />
    </group>
  );
});
