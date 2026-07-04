import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * The Iron-Man arc-reactor centrepiece for the hero.
 * Layered rotating rings + a coil of radial segments + a bright pulsing core.
 * All materials are emissive/basic + toneMapped=false so Bloom lights them up.
 */
export default function ArcReactor() {
  const group = useRef();
  const core = useRef();
  const ringA = useRef();
  const ringB = useRef();
  const ringC = useRef();

  // Coil: a ring of thin radial segments, built once with instancing.
  const coilCount = 34;
  const coilRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (group.current) group.current.rotation.z += dt * 0.05;
    if (ringA.current) ringA.current.rotation.z += dt * 0.35;
    if (ringB.current) ringB.current.rotation.z -= dt * 0.22;
    if (ringC.current) ringC.current.rotation.z += dt * 0.12;
    if (core.current) {
      const s = 1 + Math.sin(t * 2.2) * 0.06;
      core.current.scale.setScalar(s);
      // Capped well below full white so bloom glows without blinding.
      core.current.material.opacity = 0.55 + Math.sin(t * 2.2) * 0.12;
    }
    // lay out coil segments once
    if (coilRef.current && !coilRef.current.userData.done) {
      for (let i = 0; i < coilCount; i++) {
        const a = (i / coilCount) * Math.PI * 2;
        dummy.position.set(Math.cos(a) * 1.28, Math.sin(a) * 1.28, 0);
        dummy.rotation.set(0, 0, a);
        dummy.scale.set(0.06, 0.34, 0.06);
        dummy.updateMatrix();
        coilRef.current.setMatrixAt(i, dummy.matrix);
      }
      coilRef.current.instanceMatrix.needsUpdate = true;
      coilRef.current.userData.done = true;
    }
  });

  const cyan = '#3be0ff';
  const blue = '#2f6bff';
  const white = '#dffcff';

  return (
    <group ref={group}>
      {/* Pulsing core — softened so the headline text stays readable over it */}
      <mesh ref={core}>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshBasicMaterial color={white} transparent opacity={0.6} toneMapped={false} />
      </mesh>
      <mesh scale={1.35}>
        <sphereGeometry args={[0.55, 24, 24]} />
        <meshBasicMaterial color={cyan} transparent opacity={0.14} toneMapped={false} />
      </mesh>

      {/* Coil of radial segments */}
      <instancedMesh ref={coilRef} args={[undefined, undefined, coilCount]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color={cyan} toneMapped={false} />
      </instancedMesh>

      {/* Inner triangle-ish ring */}
      <mesh ref={ringA}>
        <torusGeometry args={[1.05, 0.03, 8, 64]} />
        <meshBasicMaterial color={cyan} toneMapped={false} />
      </mesh>

      {/* Middle ring with a gap feel (thin) */}
      <mesh ref={ringB}>
        <torusGeometry args={[1.75, 0.02, 8, 80]} />
        <meshBasicMaterial color={blue} toneMapped={false} />
      </mesh>

      {/* Outer segmented ring */}
      <mesh ref={ringC}>
        <torusGeometry args={[2.25, 0.05, 6, 6]} />
        <meshBasicMaterial color={cyan} wireframe toneMapped={false} />
      </mesh>

      {/* Faint glow disc behind everything */}
      <mesh position={[0, 0, -0.3]}>
        <circleGeometry args={[2.4, 48]} />
        <meshBasicMaterial color={blue} transparent opacity={0.08} toneMapped={false} />
      </mesh>
    </group>
  );
}
