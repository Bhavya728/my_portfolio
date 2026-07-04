import { Suspense } from 'react';
import ArcReactor from './ArcReactor';
import Particles from './Particles';
import Effects from './Effects';
import CameraRig from './CameraRig';

/** Contents of the hero Canvas: arc reactor + dust + bloom + parallax. */
export default function HeroScene() {
  return (
    <Suspense fallback={null}>
      <color attach="background" args={['#04070f']} />
      <fog attach="fog" args={['#04070f', 8, 26]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 0, 4]} intensity={1.2} color="#3be0ff" distance={20} />

      {/* Pushed back + slightly smaller so the reactor reads as a backdrop,
          not a spotlight competing with the headline text. */}
      <group position={[0, 0.3, -1.2]} scale={0.9}>
        <ArcReactor />
      </group>

      <Particles count={420} radius={22} speed={0.03} />

      <CameraRig strength={0.7} base={[0, 0, 8]} />
      {/* Restrained bloom: keeps the neon glow but never washes out the HUD text. */}
      <Effects intensity={0.45} />
    </Suspense>
  );
}
