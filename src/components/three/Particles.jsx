import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { makeGlowSprite } from './hudTexture';

/**
 * A faint drifting dust/particle field to give the 3D space depth.
 * One draw call (THREE.Points), additive blending -> reads as glowing motes.
 */
export default function Particles({ count = 500, radius = 26, color = '#3be0ff', speed = 0.02 }) {
  const ref = useRef();
  const sprite = useMemo(() => makeGlowSprite(color), [color]);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * radius * 2;
      arr[i * 3 + 1] = (Math.random() - 0.5) * radius;
      arr[i * 3 + 2] = (Math.random() - 0.5) * radius * 2;
    }
    return arr;
  }, [count, radius]);

  useFrame((state, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y += dt * speed;
    // gentle vertical breathing
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.4;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={sprite}
        color={color}
        size={0.16}
        sizeAttenuation
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.9}
        toneMapped={false}
      />
    </points>
  );
}
