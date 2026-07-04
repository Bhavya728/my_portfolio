import { useEffect, useRef, useState } from 'react';

const LOG_LINES = [
  'BOOT> initializing J.A.R.V.I.S. kernel ...',
  'BOOT> mounting arc-reactor power core ....... [OK]',
  'BOOT> calibrating holographic projectors .... [OK]',
  'BOOT> loading neural interface // Bhavya Kalal',
  'BOOT> syncing project database (5 panels) ... [OK]',
  'BOOT> establishing uplink ................... [OK]',
  'SYSTEM ONLINE.',
];

/**
 * Full-screen "system online" boot sequence. Types out log lines, fills a power
 * bar, then reports done via onDone(). When reduced-motion is on it resolves
 * almost immediately so nothing is gated behind animation.
 */
export default function Boot({ onDone, reduced = false }) {
  const [lines, setLines] = useState([]);
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const doneRef = useRef(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    setLeaving(true);
    setTimeout(() => onDone?.(), 650);
  };

  useEffect(() => {
    if (reduced) {
      setLines(LOG_LINES);
      setPct(100);
      const t = setTimeout(finish, 400);
      return () => clearTimeout(t);
    }

    let i = 0;
    const lineTimer = setInterval(() => {
      setLines((prev) => [...prev, LOG_LINES[i]]);
      i += 1;
      if (i >= LOG_LINES.length) clearInterval(lineTimer);
    }, 330);

    const start = performance.now();
    let raf;
    const grow = (now) => {
      const t = Math.min(1, (now - start) / 2600);
      setPct(Math.round(t * 100));
      if (t < 1) raf = requestAnimationFrame(grow);
      else setTimeout(finish, 500);
    };
    raf = requestAnimationFrame(grow);

    // Safety net: never trap the user behind the boot screen.
    const safety = setTimeout(finish, 6000);

    return () => {
      clearInterval(lineTimer);
      cancelAnimationFrame(raf);
      clearTimeout(safety);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-space-900 transition-opacity duration-700 ${
        leaving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="bg-grid absolute inset-0 opacity-40" />
      {/* skip control for a11y / impatience */}
      <button
        onClick={finish}
        className="absolute right-5 top-5 font-mono text-[11px] uppercase tracking-widest text-hud-cyan/60 hover:text-hud-cyanBright"
      >
        skip ⏎
      </button>

      <div className="relative w-[min(560px,90vw)] px-6">
        {/* spinning reactor mark */}
        <div className="mx-auto mb-8 h-20 w-20">
          <div className="relative h-full w-full">
            <span className="absolute inset-0 animate-spin-slow rounded-full border-2 border-hud-cyan/30 border-t-hud-cyan" />
            <span className="absolute inset-2 animate-spin-rev rounded-full border border-hud-blue/40 border-b-hud-blue" />
            <span className="absolute inset-0 m-auto h-4 w-4 rounded-full bg-hud-cyan shadow-glow-cyan-lg" />
          </div>
        </div>

        <div className="min-h-[150px] font-mono text-[12px] leading-relaxed text-hud-cyan/85">
          {lines.map((l, i) => (
            <div key={i} className={l === 'SYSTEM ONLINE.' ? 'mt-1 text-hud-cyanBright text-glow' : ''}>
              {l}
              {i === lines.length - 1 && !leaving && <span className="ml-1 animate-flicker">▊</span>}
            </div>
          ))}
        </div>

        {/* power bar */}
        <div className="mt-6">
          <div className="mb-1 flex justify-between font-mono text-[10px] uppercase tracking-widest text-slate-500">
            <span>core charge</span>
            <span className="text-hud-cyan">{pct}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded bg-white/10">
            <div
              className="h-full rounded bg-gradient-to-r from-hud-blue to-hud-cyan shadow-glow-cyan"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
