import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { SIGNBOARD_PROJECTS, type SignboardProject } from '../data/signboards';
import { clamp01, scrollState, smoothstep } from '../state/scrollStore';

interface SignboardRing3DProps {
  onSelectProject: (project: SignboardProject) => void;
  onActiveIndexChange: (index: number) => void;
}

interface SignboardItemProps {
  project: SignboardProject;
  index: number;
  total: number;
  radius: number;
  ringVisibilityRef: React.MutableRefObject<number>;
  isFrontMost: boolean;
  onSelectProject: (project: SignboardProject) => void;
}

function SignboardItem({
  project,
  index,
  total,
  radius,
  ringVisibilityRef,
  isFrontMost,
  onSelectProject,
}: SignboardItemProps) {
  const cardGroupRef = useRef<THREE.Group>(null);
  const frameMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const faceMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const rimMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const [hovered, setHovered] = useState(false);

  const texture = useTexture(project.image);

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
  }, [texture]);

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  const angle = (index / total) * Math.PI * 2;
  const baseX = Math.sin(angle) * radius;
  const baseZ = Math.cos(angle) * radius;

  useFrame(() => {
    const group = cardGroupRef.current;
    if (!group) return;

    const vis = ringVisibilityRef.current;
    const popDistance = hovered ? 0.45 : isFrontMost ? 0.14 : 0;
    const targetScale = hovered ? 1.07 : isFrontMost ? 1.02 : 0.96;

    const currentRadius = THREE.MathUtils.lerp(
      Math.hypot(group.position.x, group.position.z) || radius,
      radius + popDistance,
      0.14,
    );

    group.position.x = Math.sin(angle) * currentRadius;
    group.position.z = Math.cos(angle) * currentRadius;
    group.position.y = THREE.MathUtils.lerp(group.position.y, hovered ? 0.12 : 0, 0.14);

    const nextScale = THREE.MathUtils.lerp(group.scale.x, targetScale, 0.14);
    group.scale.setScalar(nextScale);

    if (faceMatRef.current) {
      faceMatRef.current.opacity = vis;
      const targetEmissive = hovered ? 0.24 : isFrontMost ? 0.08 : 0.02;
      faceMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        faceMatRef.current.emissiveIntensity,
        targetEmissive,
        0.15,
      );
    }

    if (frameMatRef.current) {
      frameMatRef.current.opacity = vis;
    }

    if (rimMatRef.current) {
      rimMatRef.current.opacity = vis * (hovered ? 0.85 : isFrontMost ? 0.45 : 0.15);
    }
  });

  const handlePointerOver = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (ringVisibilityRef.current < 0.25) return;
    setHovered(true);
    scrollState.hoveredProjectIndex = index;
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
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

  // Tỉ lệ khung bảng hiệu chuẩn 4:3
  const width = 2.36;
  const height = 1.72;

  return (
    <group
      ref={cardGroupRef}
      position={[baseX, 0, baseZ]}
      rotation={[0, angle, 0]}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      {/* Thân hộp nhôm định hình tối màu */}
      <mesh position={[0, 0, -0.055]}>
        <boxGeometry args={[width + 0.1, height + 0.1, 0.1]} />
        <meshStandardMaterial
          ref={frameMatRef}
          color={hovered ? '#272e3a' : '#161a22'}
          metalness={0.72}
          roughness={0.32}
          transparent
          opacity={0}
        />
      </mesh>

      {/* Viền sáng mảnh phía sau tạo hiệu ứng đèn hắt chân */}
      <mesh position={[0, 0, -0.015]}>
        <planeGeometry args={[width + 0.16, height + 0.16]} />
        <meshBasicMaterial
          ref={rimMatRef}
          color={project.accentColor}
          transparent
          opacity={0}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Mặt ảnh bảng hiệu thực tế */}
      <mesh position={[0, 0, 0.005]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          ref={faceMatRef}
          map={texture}
          emissive="#ffffff"
          emissiveMap={texture}
          emissiveIntensity={0.05}
          roughness={0.42}
          metalness={0.05}
          transparent
          opacity={0}
        />
      </mesh>

      {/* Nhãn nổi gọn khi hover */}
      {hovered && (
        <Html position={[0, height * 0.5 + 0.22, 0.1]} center distanceFactor={8} zIndexRange={[20, 0]}>
          <div className="ring-hover-pill">
            <span className="ring-hover-pill__title">{project.client}</span>
            <span className="ring-hover-pill__action">Xem chi tiết</span>
          </div>
        </Html>
      )}
    </group>
  );
}

/**
 * Giai đoạn 2 (25% - 72% cuộn):
 * Vòng tròn 3D gồm tất cả ảnh bảng hiệu trong assets/, chia đều góc 360° / N quanh trục đứng trung tâm.
 */
export function SignboardRing3D({ onSelectProject, onActiveIndexChange }: SignboardRing3DProps) {
  const ringGroupRef = useRef<THREE.Group>(null);
  const visibilityRef = useRef(0);
  const activeIdxRef = useRef(0);
  const [frontIndex, setFrontIndex] = useState(0);

  const { size } = useThree();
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

  useFrame(() => {
    const group = ringGroupRef.current;
    if (!group) return;

    const p = scrollState.progress;
    const enter = smoothstep(0.24, 0.34, p);
    const vis = clamp01(enter);
    visibilityRef.current = vis;

    group.visible = vis > 0.01;
    if (!group.visible) return;

    // Xoay mượt qua toàn bộ 8 bảng hiệu trong dải cuộn 30% -> 98% của phần 3D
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

    // Tính chỉ số bảng hiệu đang đối diện camera
    const normalizedAngle = ((-group.rotation.y % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const nearestIdx = Math.round((normalizedAngle / (Math.PI * 2)) * count) % count;

    if (nearestIdx !== activeIdxRef.current) {
      activeIdxRef.current = nearestIdx;
      scrollState.activeProjectIndex = nearestIdx;
      setFrontIndex(nearestIdx);
      onActiveIndexChange(nearestIdx);
    }

    baseDiscMat.opacity = vis * 0.26;
  });

  return (
    <group ref={ringGroupRef} visible={false}>
      {SIGNBOARD_PROJECTS.map((project, index) => (
        <SignboardItem
          key={project.id}
          project={project}
          index={index}
          total={count}
          radius={radius}
          ringVisibilityRef={visibilityRef}
          isFrontMost={frontIndex === index}
          onSelectProject={onSelectProject}
        />
      ))}

      {/* Vòng sàn mảnh định vị trục xoay 3D */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.18, 0]}>
        <ringGeometry args={[radius - 0.04, radius, 96]} />
        <primitive object={baseDiscMat} attach="material" />
      </mesh>
    </group>
  );
}
