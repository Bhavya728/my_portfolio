import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Subtle mouse/gyro parallax. Lerps the camera a little toward the pointer and
 * keeps it aimed at `target`. Gives the scene that "floating holo-table" feel
 * without disorienting the viewer.
 */
export default function CameraRig({ strength = 0.6, target = [0, 0, 0], base = [0, 0, 8] }) {
  const tvec = new THREE.Vector3(...target);
  useFrame((state, dt) => {
    const px = state.pointer.x * strength;
    const py = state.pointer.y * strength;
    const k = 1 - Math.pow(0.001, dt); // frame-rate independent damping
    state.camera.position.x += (base[0] + px - state.camera.position.x) * k;
    state.camera.position.y += (base[1] + py - state.camera.position.y) * k;
    state.camera.lookAt(tvec);
  });
  return null;
}
