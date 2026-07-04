import { useEffect, useState } from 'react';
import { profile } from '../data/profile';

const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

/** Top HUD navigation with a scroll-spy active state. */
export default function Nav() {
  const [active, setActive] = useState('hero');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="container-hud mt-4">
        <div className="hud-panel clip-hud flex items-center justify-between px-4 py-2.5 sm:px-6">
          <a href="#hero" className="group flex items-center gap-3">
            <span className="relative flex h-7 w-7 items-center justify-center">
              <span className="absolute inset-0 animate-spin-slow rounded-full border border-hud-cyan/40 border-t-hud-cyan" />
              <span className="h-2 w-2 rounded-full bg-hud-cyan shadow-glow-cyan" />
            </span>
            <span className="font-display text-sm font-bold uppercase tracking-[0.3em] text-white">
              {profile.name.split(' ')[0]}
              <span className="text-hud-cyan">.</span>
            </span>
          </a>

          {/* desktop links */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                aria-current={active === s.id ? 'page' : undefined}
                className={`rounded px-3 py-1.5 font-mono text-xs uppercase tracking-widest transition-colors ${
                  active === s.id
                    ? 'text-hud-cyanBright text-glow'
                    : 'text-slate-400 hover:text-hud-cyan'
                }`}
              >
                {s.label}
              </a>
            ))}
          </nav>

          <a
            href={profile.links.email}
            className="hidden font-mono text-xs uppercase tracking-widest text-hud-gold text-glow-gold hover:opacity-80 sm:inline"
          >
            ◈ Transmit
          </a>

          {/* mobile toggle */}
          <button
            className="md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="block font-mono text-xl text-hud-cyan">{open ? '×' : '≡'}</span>
          </button>
        </div>

        {/* mobile menu */}
        {open && (
          <div className="hud-panel clip-hud mt-2 flex flex-col gap-1 p-3 md:hidden">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setOpen(false)}
                className={`rounded px-3 py-2 font-mono text-sm uppercase tracking-widest ${
                  active === s.id ? 'text-hud-cyanBright' : 'text-slate-300'
                }`}
              >
                {s.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
