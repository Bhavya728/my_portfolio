import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useMediaQuery from '../../lib/useMediaQuery';
import CanvasLazy from '../CanvasLazy';
import ErrorBoundary from '../ErrorBoundary';
import ProjectsScene from '../three/ProjectsScene';
import ProjectsFallback from './ProjectsFallback';
import HudProgress from '../ui/HudProgress';
import { projects, accentHex } from '../../data/projects';

gsap.registerPlugin(ScrollTrigger);

/**
 * Router: desktops with motion enabled get the full 3D scroll fly-through;
 * mobile or reduced-motion users get the accessible fallback layout.
 */
export default function Projects({ reduced }) {
  const isMobile = useMediaQuery('(max-width: 820px)');
  if (reduced) return <ProjectsFallback reduced />;
  if (isMobile) return <ProjectsFallback stacked />;
  return <ProjectsDesktop />;
}

function ProjectsDesktop() {
  const total = projects.length;
  const wrapperRef = useRef(null);
  const progressRef = useRef(0); // 0..1, shared with the 3D scene (no re-render)
  const activeRef = useRef(0);
  const focusedRef = useRef(true);

  const [active, setActive] = useState(0);
  const [focused, setFocused] = useState(true);

  useLayoutEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    // Snap points: one per project.
    const snapPoints = projects.map((_, i) => i / (total - 1));

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        progressRef.current = self.progress;
        const scaled = self.progress * (total - 1);
        const a = Math.round(scaled);
        if (a !== activeRef.current) {
          activeRef.current = a;
          setActive(a);
        }
        // "Focused" (settled) when we're close to a snap point -> reveal DOM panel.
        const isFocused = Math.abs(scaled - a) < 0.18;
        if (isFocused !== focusedRef.current) {
          focusedRef.current = isFocused;
          setFocused(isFocused);
        }
      },
      snap: {
        snapTo: snapPoints,
        duration: { min: 0.2, max: 0.55 },
        ease: 'power2.inOut',
        delay: 0.04,
      },
    });

    // Recalculate once fonts/canvas have settled.
    const refreshId = setTimeout(() => ScrollTrigger.refresh(), 400);

    return () => {
      clearTimeout(refreshId);
      st.kill();
    };
  }, [total]);

  // Jump to a given panel (used by the HUD progress rail — keyboard accessible).
  const goTo = (i) => {
    const el = wrapperRef.current;
    if (!el) return;
    const top = el.offsetTop;
    const dist = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (i / (total - 1)) * dist, behavior: 'smooth' });
  };

  const project = projects[active];
  const color = accentHex[project.accent] || accentHex.cyan;

  return (
    <section
      id="projects"
      ref={wrapperRef}
      style={{ height: `${total * 100}vh` }}
      aria-label="Projects — scroll to fly through each holographic panel"
    >
      {/* Sticky viewport: the 3D scene + the DOM read-out for the focused card. */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* 3D fly-through background */}
        <div className="absolute inset-0">
          <ErrorBoundary fallback={<div className="bg-grid absolute inset-0 opacity-30" />}>
            <CanvasLazy className="h-full w-full" camera={{ position: [0, 0, 8], fov: 45 }}>
              <ProjectsScene progressRef={progressRef} />
            </CanvasLazy>
          </ErrorBoundary>
        </div>

        {/* Section heading */}
        <div className="pointer-events-none absolute left-0 right-0 top-0 z-10">
          <div className="container-hud pt-24 sm:pt-28">
            <p className="eyebrow">// Data :: Project Panels</p>
            <h2 className="section-title mt-2">Projects</h2>
          </div>
        </div>

        {/* Centred detail read-out for the focused card (real, accessible DOM) */}
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-5">
          <div
            className={`transition-all duration-500 ease-out ${
              focused ? 'scale-100 opacity-100 blur-0' : 'scale-95 opacity-0 blur-sm'
            }`}
          >
            <article
              key={project.id}
              className="hud-panel clip-hud scanlines pointer-events-auto relative w-[min(680px,90vw)] animate-boot-in overflow-hidden p-6 sm:p-7"
              style={{ borderColor: `${color}55`, boxShadow: `0 0 40px ${color}22, inset 0 0 30px ${color}11` }}
            >
              {/* header */}
              <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
                <span style={{ color }}>◈ PANEL P-{String(project.index).padStart(2, '0')}</span>
                <span className="rounded border px-2 py-0.5" style={{ borderColor: `${color}66`, color }}>
                  {project.status} · {project.year}
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {/* preview */}
                <div className="relative">
                  <img
                    src={project.image}
                    alt={`Preview of ${project.title} — ${project.subtitle}`}
                    className="aspect-[16/10] w-full rounded border border-white/10 object-cover"
                  />
                  <span className="corner-brackets pointer-events-none absolute inset-0" />
                </div>

                {/* copy */}
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase leading-tight tracking-wide text-white">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 font-techno text-sm uppercase tracking-wider" style={{ color }}>
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.summary}</p>

                  {/* metric read-outs */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded border border-white/10 bg-space-700/60 px-2.5 py-1 text-center"
                      >
                        <div className="font-display text-sm font-bold" style={{ color }}>
                          {m.value}
                        </div>
                        <div className="font-mono text-[9px] uppercase tracking-wider text-slate-500">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* detail bullets */}
              <ul className="mt-5 grid gap-1.5 text-sm text-slate-400 sm:grid-cols-2">
                {project.details.map((d, i) => (
                  <li key={i} className="flex gap-2">
                    <span style={{ color }}>▸</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              {/* tech + links */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-hud py-2 text-xs"
                    >
                      ▸ Live
                    </a>
                  )}
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-hud border-hud-gold/50 bg-hud-gold/10 py-2 text-xs text-hud-goldBright hover:bg-hud-gold/20"
                    >
                      ◇ GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* HUD progress rail */}
        <div className="absolute right-5 top-1/2 z-30 -translate-y-1/2 sm:right-8">
          <HudProgress items={projects} active={active} onSelect={goTo} />
        </div>

        {/* scroll hint */}
        <div className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-hud-cyan/50">
          ▼ scroll to cycle panels ▼
        </div>
      </div>
    </section>
  );
}
