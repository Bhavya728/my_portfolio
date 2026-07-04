import { Canvas } from '@react-three/fiber';
import { AdaptiveDpr, Preload } from '@react-three/drei';
import useInView from '../lib/useInView';

/**
 * A performance-conscious R3F <Canvas>:
 *   - only mounts once its wrapper nears the viewport (lazy WebGL context),
 *   - pauses rendering (frameloop="never") whenever it scrolls out of view,
 *   - caps devicePixelRatio and adapts it down under load for a 60fps target.
 */
export default function CanvasLazy({
  children,
  className = '',
  camera = { position: [0, 0, 8], fov: 45 },
  dpr = [1, 1.75],
  eventSource,
}) {
  const [ref, inView] = useInView({ rootMargin: '250px 0px' });

  return (
    <div ref={ref} className={className}>
      {inView && (
        <Canvas
          frameloop={inView ? 'always' : 'never'}
          camera={camera}
          dpr={dpr}
          gl={{
            antialias: false,
            alpha: false,
            powerPreference: 'high-performance',
            stencil: false,
            depth: true,
          }}
          eventSource={eventSource}
        >
          {children}
          <AdaptiveDpr pixelated={false} />
          <Preload all />
        </Canvas>
      )}
    </div>
  );
}
