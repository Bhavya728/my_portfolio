import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { makeHudFrameTexture } from './hudTexture';

const { damp, lerp, clamp } = THREE.MathUtils;

// Tuning constants for the fly-through.
const RANGE = 1.05; // how many "index units" away a card still has presence
const FRONT_Z = 1.35; // z of the focused card (camera sits at z = 8)
const SMALL = 1.0; // scale of a background card
const BIG = 2.7; // scale of the focused card

/**
 * A single holographic project panel in 3D. It owns its own animation: every
 * frame it reads the shared scroll `progressRef`, works out how "in focus" it
 * is, and eases its transform between a scattered background "home" pose and a
 * large, centred, forward pose. Only text-free geometry lives here — the crisp,
 * accessible details are drawn as a DOM overlay in <Projects/>.
 */
export default function HudCard({ index, total, progressRef, color = '#3be0ff', home }) {
  const group = useRef();
  const frameRef = useRef();
  const fillRef = useRef();
  const reticle = useRef();
  const sp = useRef(null); // smoothed scaled-progress

  const frameTex = useMemo(() => makeHudFrameTexture(color), [color]);

  useFrame((state, dt) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    const target = (progressRef?.current ?? 0) * (total - 1);
    if (sp.current === null) sp.current = target;
    sp.current = damp(sp.current, target, 3.5, dt);

    const d = sp.current - index;
    const absd = Math.abs(d);
    let f = 1 - clamp(absd / RANGE, 0, 1);
    f = f * f * (3 - 2 * f); // smoothstep

    // Transform between home (background) and focused (front-centre) pose.
    group.current.position.x = lerp(home.x, 0, f);
    group.current.position.y = lerp(home.y, 0, f) + Math.sin(t * 0.6 + index) * 0.06 * (1 - f);
    group.current.position.z = lerp(home.z, FRONT_Z, f);
    group.current.rotation.y = lerp(home.ry, 0, f) + Math.sin(t * 0.4 + index) * 0.04 * (1 - f);
    group.current.rotation.z = Math.sin(t * 0.3 + index * 2) * 0.02 * (1 - f);
    const s = lerp(SMALL, BIG, f);
    group.current.scale.setScalar(s);

    // Fade far-away cards out entirely to reduce clutter.
    const farFade = clamp(1 - (absd - 1.8) / 1.6, 0, 1);
    if (frameRef.current) {
      frameRef.current.material.opacity = (0.35 + f * 0.65) * farFade;
    }
    if (fillRef.current) {
      fillRef.current.material.opacity = (0.05 + f * 0.09) * farFade;
    }
    // Targeting reticle boots up around the focused card.
    if (reticle.current) {
      reticle.current.rotation.z -= dt * 0.6;
      reticle.current.visible = f > 0.35;
      const rf = clamp((f - 0.35) / 0.65, 0, 1);
      reticle.current.scale.setScalar(0.9 + rf * 0.25);
      reticle.current.children.forEach((c) => {
        if (c.material) c.material.opacity = rf;
      });
    }
  });

  return (
    <group ref={group}>
      {/* faint panel fill */}
      <mesh ref={fillRef}>
        <planeGeometry args={[1.62, 1.06]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.08}
          depthWrite={false}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>

      {/* glowing HUD frame */}
      <mesh ref={frameRef} position={[0, 0, 0.001]}>
        <planeGeometry args={[1.72, 1.16]} />
        <meshBasicMaterial
          map={frameTex}
          transparent
          opacity={0.5}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      {/* targeting reticle that "boots up" around the focused card */}
      <group ref={reticle} position={[0, 0, -0.02]} visible={false}>
        <mesh>
          <torusGeometry args={[1.15, 0.006, 8, 64]} />
          <meshBasicMaterial color={color} transparent depthWrite={false} toneMapped={false} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 4]}>
          <torusGeometry args={[1.28, 0.004, 6, 4]} />
          <meshBasicMaterial color={color} transparent depthWrite={false} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}
