import { useEffect, useState } from 'react';

/**
 * Fixed, non-interactive HUD chrome layered above everything: corner reticles,
 * a faint moving scan line, edge frame, a vignette, and a live clock read-out.
 * Purely decorative -> aria-hidden.
 */
export default function HUDOverlay() {
  const [clock, setClock] = useState('');

  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString('en-GB', { hour12: false }) +
      '.' +
      String(new Date().getMilliseconds()).padStart(3, '0').slice(0, 2);
    setClock(fmt());
    const id = setInterval(() => setClock(fmt()), 90);
    return () => clearInterval(id);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40">
      {/* thin frame */}
      <div className="absolute inset-3 rounded-lg border border-hud-cyan/10" />

      {/* corner brackets */}
      {[
        'top-3 left-3 border-l-2 border-t-2',
        'top-3 right-3 border-r-2 border-t-2',
        'bottom-3 left-3 border-l-2 border-b-2',
        'bottom-3 right-3 border-r-2 border-b-2',
      ].map((c) => (
        <span key={c} className={`absolute h-6 w-6 border-hud-cyan/50 ${c}`} />
      ))}

      {/* top-left status */}
      <div className="absolute left-6 top-6 font-mono text-[10px] uppercase leading-relaxed tracking-[0.25em] text-hud-cyan/45">
        <div>J.A.R.V.I.S. // ONLINE</div>
        <div className="text-hud-cyan/30">SYS.CLK {clock}</div>
      </div>

      {/* bottom-right status */}
      <div className="absolute bottom-6 right-6 text-right font-mono text-[10px] uppercase leading-relaxed tracking-[0.25em] text-hud-cyan/40">
        <div>PWR ▮▮▮▮▮▯ 92%</div>
        <div className="text-hud-cyan/25">STARK.IND / MK-VII</div>
      </div>

      {/* moving scan line */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="h-24 w-full animate-scan bg-gradient-to-b from-transparent via-hud-cyan/10 to-transparent"
          style={{ animationDuration: '7s' }}
        />
      </div>

      {/* vignette */}
      <div
        className="absolute inset-0"
        style={{ boxShadow: 'inset 0 0 220px rgba(0,0,0,0.8)' }}
      />
    </div>
  );
}
