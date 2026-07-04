import { useEffect, useState } from 'react';

/**
 * Small reactive media-query hook.
 * @param {string} query e.g. '(max-width: 768px)'
 */
export default function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia(query).matches
      : false
  );

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}
