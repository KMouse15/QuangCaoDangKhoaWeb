import { Suspense, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { SignboardProject } from '../data/signboards';
import { scrollState, smoothstep } from '../state/scrollStore';
import { StudioEnvironment } from './StudioEnvironment';
import { RisingGlitterEffect } from './RisingGlitterEffect';
import { LogoStage3D } from './LogoStage3D';
import { SignboardRing3D } from './SignboardRing3D';

interface ExperienceCanvasProps {
  onSelectProject: (project: SignboardProject) => void;
  onActiveProjectChange: (index: number) => void;
}

function CameraRig() {
  const { camera, size } = useThree();
  const isCompact = size.width < 768;

  useEffect(() => {
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = isCompact ? 50 : 42;
      camera.updateProjectionMatrix();
    }
  }, [camera, isCompact]);

  useFrame(() => {
    // Làm mượt chuyển động chuột dùng chung cho mọi giai đoạn 3D
    scrollState.mouseX = THREE.MathUtils.lerp(scrollState.mouseX, scrollState.targetMouseX, 0.08);
    scrollState.mouseY = THREE.MathUtils.lerp(scrollState.mouseY, scrollState.targetMouseY, 0.08);

    const p = scrollState.progress;
    const stage2Weight = smoothstep(0.24, 0.35, p);

    const baseZ = isCompact ? 7.2 : 5.8;
    const ringZ = isCompact ? 9.4 : 10.2;

    const targetZ = baseZ * (1 - stage2Weight) + ringZ * stage2Weight;

    const targetY = stage2Weight * (isCompact ? 0.85 : 0.92);
    const camOffsetX = scrollState.mouseX * 0.16;
    const camOffsetY = scrollState.mouseY * 0.1;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camOffsetX, 0.07);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY + camOffsetY, 0.07);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.07);

    const lookAtY = stage2Weight * (isCompact ? -0.15 : -0.12);
    camera.lookAt(0, lookAtY, 0);
  });

  return null;
}

export function ExperienceCanvas({
  onSelectProject,
  onActiveProjectChange,
}: ExperienceCanvasProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.06,
      }}
      camera={{ position: [0, 0, 5.8], fov: 42, near: 0.1, far: 60 }}
      className="scene-canvas"
    >
      <CameraRig />
      <StudioEnvironment />
      <RisingGlitterEffect />
      <LogoStage3D />
      <Suspense fallback={null}>
        <SignboardRing3D
          onSelectProject={onSelectProject}
          onActiveIndexChange={onActiveProjectChange}
        />
      </Suspense>
    </Canvas>
  );
}
