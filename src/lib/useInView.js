import { useEffect, useRef, useState } from 'react';

/**
 * Returns [ref, inView]. `inView` flips true when the element enters the
 * viewport (padded by rootMargin). Used to lazy-activate 3D canvases and to
 * trigger scroll-reveal animations.
 *
 * @param {object} opts
 * @param {string} opts.rootMargin  extra margin around the viewport
 * @param {number} opts.threshold   intersection ratio to trigger
 * @param {boolean} opts.once       stay true after first intersection
 */
export default function useInView({ rootMargin = '0px', threshold = 0, once = false } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true); // graceful fallback: assume visible
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin, threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin, threshold, once]);

  return [ref, inView];
}
