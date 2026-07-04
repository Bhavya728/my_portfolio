import { Suspense, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import Particles from './Particles';
import Effects from './Effects';
import { skills, skillGroupColor } from '../../data/profile';

const R = 4; // constellation radius
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

/**
 * Rotating "tech constellation": each skill is a glowing node placed on a
 * sphere (fibonacci distribution), tinted by category, with faint lines linking
 * near neighbours. Labels live in the DOM chip list beside it for legibility.
 */
function Constellation() {
  const group = useRef();
  const nodesRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Node world positions.
  const positions = useMemo(() => {
    const n = skills.length;
    return skills.map((s, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = i * GOLDEN;
      return new THREE.Vector3(Math.cos(theta) * r * R, y * R, Math.sin(theta) * r * R);
    });
  }, []);

  // Precompute link line segments (each node to its 2 nearest neighbours).
  const linePositions = useMemo(() => {
    const segs = [];
    positions.forEach((p, i) => {
      const dists = positions
        .map((q, j) => ({ j, d: p.distanceTo(q) }))
        .filter((o) => o.j !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 2);
      dists.forEach(({ j }) => {
        if (j > i) {
          segs.push(p.x, p.y, p.z, positions[j].x, positions[j].y, positions[j].z);
        }
      });
    });
    return new Float32Array(segs);
  }, [positions]);

  // Place + colour the instanced nodes once.
  useLayoutEffect(() => {
    if (!nodesRef.current) return;
    const c = new THREE.Color();
    positions.forEach((p, i) => {
      dummy.position.copy(p);
      dummy.scale.setScalar(0.12 * skills[i].size);
      dummy.updateMatrix();
      nodesRef.current.setMatrixAt(i, dummy.matrix);
      c.set(skillGroupColor[skills[i].group] || '#3be0ff');
      nodesRef.current.setColorAt(i, c);
    });
    nodesRef.current.instanceMatrix.needsUpdate = true;
    if (nodesRef.current.instanceColor) nodesRef.current.instanceColor.needsUpdate = true;
  }, [positions, dummy]);

  useFrame((state, dt) => {
    if (!group.current) return;
    group.current.rotation.y += dt * 0.12;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.12;
    // gentle pointer parallax
    const k = 1 - Math.pow(0.01, dt);
    group.current.rotation.y += (state.pointer.x * 0.2) * k * 0.1;
  });

  return (
    <group ref={group}>
      {/* link lines */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#2f6bff" transparent opacity={0.22} toneMapped={false} />
      </lineSegments>

      {/* glowing nodes */}
      <instancedMesh ref={nodesRef} args={[undefined, undefined, skills.length]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>

      {/* wireframe shell for a "containment field" feel */}
      <mesh>
        <sphereGeometry args={[R + 0.6, 24, 16]} />
        <meshBasicMaterial color="#12406b" wireframe transparent opacity={0.12} toneMapped={false} />
      </mesh>
    </group>
  );
}

export default function SkillsScene() {
  return (
    <Suspense fallback={null}>
      <color attach="background" args={['#04070f']} />
      <fog attach="fog" args={['#04070f', 10, 30]} />
      <ambientLight intensity={0.6} />
      <Constellation />
      <Particles count={220} radius={16} speed={0.015} color="#5b8dff" />
      <Effects intensity={0.85} />
    </Suspense>
  );
}
