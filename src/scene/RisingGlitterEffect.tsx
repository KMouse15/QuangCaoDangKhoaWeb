import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { clamp01, scrollState, smoothstep } from '../state/scrollStore';

const SPARK_COUNT = 160;
const GLITTER_COUNT = 140;

const GLITTER_COLORS = [
  '#e4b86b', // Vàng đồng studio
  '#f6dfa9', // Champagne sáng
  '#ffd166', // Vàng kim tuyến
  '#3b9eff', // Xanh dương logo DK
  '#ef4444', // Đỏ logo DK
  '#f3f4f6', // Bạc ánh sáng
];

function createSparkTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 250, 232, 1)');
    grad.addColorStop(0.3, 'rgba(228, 184, 107, 0.72)');
    grad.addColorStop(1, 'rgba(228, 184, 107, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Hiệu ứng hạt sáng và kim tuyến bay từ dưới lên khi cuộn từ logo đầu trang xuống.
 */
export function RisingGlitterEffect() {
  const pointsRef = useRef<THREE.Points>(null);
  const pointsMatRef = useRef<THREE.PointsMaterial>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const glitterMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const prevScrollRef = useRef(0);
  const scrollBoostRef = useRef(0);

  const sparkTexture = useMemo(() => createSparkTexture(), []);

  // Hạt sáng nhỏ bay từ dưới lên
  const sparkData = useMemo(() => {
    const positions = new Float32Array(SPARK_COUNT * 3);
    const speeds = new Float32Array(SPARK_COUNT);
    const sways = new Float32Array(SPARK_COUNT);
    const phases = new Float32Array(SPARK_COUNT);

    for (let i = 0; i < SPARK_COUNT; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 14;
      positions[i3 + 1] = (Math.random() - 0.5) * 11;
      positions[i3 + 2] = (Math.random() - 0.5) * 8 - 0.8;
      speeds[i] = 0.55 + Math.random() * 1.15;
      sways[i] = 0.2 + Math.random() * 0.45;
      phases[i] = Math.random() * Math.PI * 2;
    }
    return { positions, speeds, sways, phases };
  }, []);

  // Mảnh kim tuyến 3D lấp lánh xoay nhẹ và bay từ dưới lên
  const glitterData = useMemo(() => {
    const items = Array.from({ length: GLITTER_COUNT }, () => ({
      x: (Math.random() - 0.5) * 13,
      y: (Math.random() - 0.5) * 11,
      z: (Math.random() - 0.5) * 7 - 0.4,
      speed: 0.75 + Math.random() * 1.45,
      rotSpeedX: (Math.random() - 0.5) * 4.2,
      rotSpeedY: (Math.random() - 0.5) * 4.6,
      rotSpeedZ: (Math.random() - 0.5) * 3.4,
      rotX: Math.random() * Math.PI,
      rotY: Math.random() * Math.PI,
      rotZ: Math.random() * Math.PI,
      scale: 0.55 + Math.random() * 0.95,
      phase: Math.random() * Math.PI * 2,
      color: new THREE.Color(GLITTER_COLORS[Math.floor(Math.random() * GLITTER_COLORS.length)]),
    }));
    return items;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    const mesh = instancedRef.current;
    if (!mesh) return;
    glitterData.forEach((item, idx) => {
      mesh.setColorAt(idx, item.color);
    });
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
  }, [glitterData]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const p = scrollState.progress;
    const dProgress = p - prevScrollRef.current;
    prevScrollRef.current = p;

    // Tăng tốc độ hạt & kim tuyến bay lên khi người dùng cuộn từ logo đầu trang xuống
    if (dProgress > 0) {
      scrollBoostRef.current = Math.min(4.2, scrollBoostRef.current + dProgress * 95);
    }
    scrollBoostRef.current = THREE.MathUtils.lerp(scrollBoostRef.current, 0, Math.min(1, delta * 3.2));

    // Mạnh nhất ở Giai đoạn logo và khúc chuyển tiếp xuống vòng bảng hiệu (0% - 42%), sau đó dịu xuống làm nền tinh tế
    const heroPresence = 1 - smoothstep(0.28, 0.46, p) * 0.82;
    const flowMultiplier = 1 + scrollBoostRef.current + clamp01(p / 0.3) * 0.65;

    // Cập nhật hạt sáng bay lên
    if (pointsRef.current && pointsMatRef.current) {
      const attr = pointsRef.current.geometry.getAttribute('position') as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      for (let i = 0; i < SPARK_COUNT; i++) {
        const i3 = i * 3;
        arr[i3 + 1] += delta * sparkData.speeds[i] * flowMultiplier;
        arr[i3] += Math.sin(t * 1.4 + sparkData.phases[i]) * delta * sparkData.sways[i];
        if (arr[i3 + 1] > 5.6) {
          arr[i3 + 1] = -5.6;
          arr[i3] = (Math.random() - 0.5) * 14;
        }
      }
      attr.needsUpdate = true;
      pointsMatRef.current.opacity = 0.88 * heroPresence;
    }

    // Cập nhật kim tuyến 3D lấp lánh bay từ dưới lên
    const mesh = instancedRef.current;
    if (mesh && glitterMatRef.current) {
      for (let i = 0; i < GLITTER_COUNT; i++) {
        const item = glitterData[i];
        item.y += delta * item.speed * flowMultiplier;
        if (item.y > 5.8) {
          item.y = -5.8;
          item.x = (Math.random() - 0.5) * 13;
        }
        item.rotX += delta * item.rotSpeedX * (1 + scrollBoostRef.current * 0.35);
        item.rotY += delta * item.rotSpeedY * (1 + scrollBoostRef.current * 0.35);
        item.rotZ += delta * item.rotSpeedZ;

        const swayX = Math.sin(t * 1.6 + item.phase) * 0.18;
        dummy.position.set(item.x + swayX, item.y, item.z);
        dummy.rotation.set(item.rotX, item.rotY, item.rotZ);
        dummy.scale.setScalar(item.scale * (0.45 + heroPresence * 0.65));
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
      glitterMatRef.current.opacity = Math.max(0.16, 0.92 * heroPresence);
    }
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={SPARK_COUNT}
            array={sparkData.positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          ref={pointsMatRef}
          map={sparkTexture}
          size={0.18}
          transparent
          opacity={0.88}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>

      <instancedMesh ref={instancedRef} args={[undefined, undefined, GLITTER_COUNT]}>
        <planeGeometry args={[0.075, 0.042]} />
        <meshStandardMaterial
          ref={glitterMatRef}
          metalness={0.86}
          roughness={0.2}
          emissive="#e4b86b"
          emissiveIntensity={0.28}
          side={THREE.DoubleSide}
          transparent
          opacity={0.92}
        />
      </instancedMesh>
    </group>
  );
}
