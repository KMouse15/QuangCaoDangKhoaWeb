import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { scrollState } from '../state/scrollStore';

const PARTICLE_COUNT = 110;

function createSoftParticleTexture(): THREE.CanvasTexture {
  const size = 48;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = canvas.getContext('2d')?.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    if (grad) {
      grad.addColorStop(0, 'rgba(255, 246, 224, 1)');
      grad.addColorStop(0.35, 'rgba(228, 184, 107, 0.55)');
      grad.addColorStop(1, 'rgba(228, 184, 107, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Không gian ánh sáng studio tối ưu GPU: xoay hạt bụi mịn bằng transform trên GPU thay vì ghi lại buffer mỗi frame.
 */
export function StudioEnvironment() {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * 18;
      pos[i3 + 1] = (Math.random() - 0.5) * 10;
      pos[i3 + 2] = (Math.random() - 0.5) * 14 - 1.5;
    }
    return pos;
  }, []);

  const particleMap = useMemo(() => createSoftParticleTexture(), []);

  useFrame((state) => {
    const points = pointsRef.current;
    if (!points) return;

    const t = state.clock.getElapsedTime();
    points.rotation.y = t * 0.02 + scrollState.progress * 0.4 + scrollState.mouseX * 0.04;
    points.rotation.x = scrollState.mouseY * 0.025;
  });

  return (
    <>
      <fog attach="fog" args={['#0c0e13', 9, 22]} />

      <ambientLight intensity={0.52} color="#dce3f0" />
      <hemisphereLight args={['#e6edf8', '#14171d', 0.6]} />
      <directionalLight position={[5.5, 6.5, 7]} intensity={1.35} color="#fff3dc" />
      <directionalLight position={[-6, 3.2, -4.5]} intensity={1.05} color="#8ab8ff" />
      <pointLight position={[0, -2.4, 4.2]} intensity={0.7} distance={14} color="#e4b86b" />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={1.7}
          color="#fff6e6"
          scale={[8, 2.5, 1]}
          position={[3, 4.5, 4]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#9fc4ff"
          scale={[6, 3, 1]}
          position={[-5, 2, -3]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={0.85}
          color="#e4b86b"
          scale={5}
          position={[0, -4, 2]}
          target={[0, 0, 0]}
        />
      </Environment>

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={PARTICLE_COUNT}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          map={particleMap}
          size={0.14}
          transparent
          opacity={0.72}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </>
  );
}
