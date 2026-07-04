import { useEffect, useRef, useState } from 'react';

const GLYPHS = '!<>-_\\/[]{}—=+*^?#01ABCDEFΣΔØ';

/**
 * "Scramble / decode" text effect — characters resolve from random glyphs into
 * the final string. Runs once on mount (or when `trigger` changes). Respects
 * reduced motion by rendering the final text immediately.
 */
export default function GlitchText({ text, className = '', duration = 900, reduced = false, as: Tag = 'span' }) {
  const [out, setOut] = useState(reduced ? text : '');
  const raf = useRef(0);

  useEffect(() => {
    if (reduced) {
      setOut(text);
      return;
    }
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const revealed = Math.floor(t * text.length);
      let s = '';
      for (let i = 0; i < text.length; i++) {
        if (i < revealed || text[i] === ' ') s += text[i];
        else s += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setOut(s);
      if (t < 1) raf.current = requestAnimationFrame(tick);
      else setOut(text);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [text, duration, reduced]);

  return (
    <Tag className={className} aria-label={text}>
      <span aria-hidden="true">{out || ' '}</span>
    </Tag>
  );
}
