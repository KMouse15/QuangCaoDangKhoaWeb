import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { scrollState } from '../state/scrollStore';

const PARTICLE_COUNT = 240;

function createSoftParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 246, 224, 1)');
    grad.addColorStop(0.35, 'rgba(228, 184, 107, 0.55)');
    grad.addColorStop(1, 'rgba(228, 184, 107, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Không gian ánh sáng studio cân bằng cùng các hạt sáng/bụi mịn chuyển động nhẹ.
 * Dùng Lightformer nội bộ để đảm bảo phản xạ kim loại mượt mà, không phụ thuộc HDR ngoài mạng.
 */
export function StudioEnvironment() {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, basePositions, speeds } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const base = new Float32Array(PARTICLE_COUNT * 3);
    const spd = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      const x = (Math.random() - 0.5) * 18;
      const y = (Math.random() - 0.5) * 10;
      const z = (Math.random() - 0.5) * 14 - 1.5;

      pos[i3] = x;
      pos[i3 + 1] = y;
      pos[i3 + 2] = z;

      base[i3] = x;
      base[i3 + 1] = y;
      base[i3 + 2] = z;

      spd[i] = 0.25 + Math.random() * 0.55;
    }

    return { positions: pos, basePositions: base, speeds: spd };
  }, []);

  const particleMap = useMemo(() => createSoftParticleTexture(), []);

  useFrame((state) => {
    const points = pointsRef.current;
    if (!points) return;

    const t = state.clock.getElapsedTime();
    const attr = points.geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      const s = speeds[i];
      arr[i3] = basePositions[i3] + Math.sin(t * 0.22 * s + i) * 0.28;
      arr[i3 + 1] = basePositions[i3 + 1] + Math.cos(t * 0.18 * s + i * 0.7) * 0.34;
      arr[i3 + 2] = basePositions[i3 + 2] + Math.sin(t * 0.14 * s + i * 1.3) * 0.18;
    }
    attr.needsUpdate = true;

    points.rotation.y = t * 0.015 + scrollState.progress * 0.45 + scrollState.mouseX * 0.04;
    points.rotation.x = scrollState.mouseY * 0.025;
  });

  return (
    <>
      <fog attach="fog" args={['#0c0e13', 9, 22]} />

      <ambientLight intensity={0.48} color="#dce3f0" />
      <hemisphereLight args={['#e6edf8', '#14171d', 0.6]} />

      {/* Key light ấm từ phía trên bên phải tạo khối cho chữ nổi và khung kim loại */}
      <directionalLight position={[5.5, 6.5, 7]} intensity={1.35} color="#fff3dc" />

      {/* Rim light lạnh tạo đường viền sắc nét trên nền tối */}
      <directionalLight position={[-6, 3.2, -4.5]} intensity={1.05} color="#8ab8ff" />

      {/* Fill light đồng vàng nhẹ từ phía trước dưới */}
      <pointLight position={[0, -2.4, 4.2]} intensity={0.7} distance={14} color="#e4b86b" />

      <Environment resolution={256}>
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
          opacity={0.75}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </>
  );
}
