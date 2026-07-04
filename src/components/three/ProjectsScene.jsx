import { Suspense, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Grid } from '@react-three/drei';
import HudCard from './HudCard';
import Particles from './Particles';
import Effects from './Effects';
import { projects, accentHex } from '../../data/projects';

/**
 * The 3D "Jarvis panel" fly-through. A shared `progressRef` (0..1, driven by
 * GSAP ScrollTrigger from the DOM) tells every card how far through the sequence
 * we are; each card animates itself accordingly. Camera stays fixed so the DOM
 * detail overlay lines up with the centred card.
 */
export default function ProjectsScene({ progressRef }) {
  const total = projects.length;
  const groupRef = useRef();

  // Precompute a scattered "home" pose for each background card.
  const homes = useMemo(
    () =>
      projects.map((_, i) => {
        const side = i % 2 === 0 ? -1 : 1;
        return {
          x: side * (3.1 + i * 0.35),
          y: ((i % 3) - 1) * 1.5,
          z: -5 - i * 1.4,
          ry: -side * 0.5,
        };
      }),
    []
  );

  // A whisper of pointer parallax on the whole rig (not the camera, so the DOM
  // overlay stays aligned with screen-centre).
  useFrame((state, dt) => {
    if (!groupRef.current) return;
    const k = 1 - Math.pow(0.002, dt);
    groupRef.current.rotation.y += (state.pointer.x * 0.05 - groupRef.current.rotation.y) * k;
    groupRef.current.rotation.x += (-state.pointer.y * 0.03 - groupRef.current.rotation.x) * k;
  });

  return (
    <Suspense fallback={null}>
      <color attach="background" args={['#04070f']} />
      <fog attach="fog" args={['#04070f', 9, 30]} />
      <ambientLight intensity={0.5} />

      {/* HUD grid floor for depth */}
      <Grid
        position={[0, -3.4, -2]}
        args={[40, 40]}
        cellSize={0.9}
        cellThickness={0.6}
        cellColor="#12406b"
        sectionSize={4.5}
        sectionThickness={1}
        sectionColor="#2f6bff"
        fadeDistance={34}
        fadeStrength={1.5}
        infiniteGrid
      />

      <group ref={groupRef}>
        {projects.map((p, i) => (
          <HudCard
            key={p.id}
            index={i}
            total={total}
            progressRef={progressRef}
            color={accentHex[p.accent] || accentHex.cyan}
            home={homes[i]}
          />
        ))}
      </group>

      <Particles count={280} radius={20} speed={0.02} />

      <Effects intensity={0.95} />
    </Suspense>
  );
}
