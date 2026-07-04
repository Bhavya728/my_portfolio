import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import CanvasLazy from '../CanvasLazy';
import ErrorBoundary from '../ErrorBoundary';
import HeroScene from '../three/HeroScene';
import GlitchText from '../ui/GlitchText';
import ScrollCue from '../ui/ScrollCue';
import { profile } from '../../data/profile';

export default function Hero({ reduced }) {
  const root = useRef(null);

  // Boot-in timeline for the HUD text.
  useLayoutEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-hero]', {
        y: 24,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.14,
        delay: 0.15,
      });
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="hero"
      ref={root}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      {/* 3D arc-reactor background (pauses off-screen; falls back to a CSS ring) */}
      <div className="absolute inset-0">
        <ErrorBoundary
          fallback={
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-64 w-64 animate-spin-slow rounded-full border-2 border-hud-cyan/30 border-t-hud-cyan shadow-glow-cyan-lg" />
            </div>
          }
        >
          <CanvasLazy className="h-full w-full" camera={{ position: [0, 0, 8], fov: 45 }}>
            <HeroScene />
          </CanvasLazy>
        </ErrorBoundary>
      </div>

      {/* Contrast scrim: darkens the centre of the scene (where the reactor
          glows brightest) so the headline text always stays readable. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5]"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 50% 48%, rgba(2,4,10,0.72) 0%, rgba(2,4,10,0.45) 55%, rgba(2,4,10,0) 100%)',
        }}
      />

      {/* readout overlay */}
      <div className="relative z-10 container-hud flex flex-col items-center text-center">
        <p data-hero className="eyebrow mb-4">
          // Initializing operator profile
        </p>

        <h1
          data-hero
          className="font-display text-[13vw] font-black uppercase leading-none tracking-tight text-white sm:text-7xl md:text-8xl"
          style={{ textShadow: '0 2px 6px rgba(0,0,0,0.9), 0 0 40px rgba(0,0,0,0.7)' }}
        >
          <GlitchText text={profile.name} reduced={reduced} duration={1100} />
        </h1>

        <div
          data-hero
          className="mt-4 flex items-center gap-3 font-mono text-sm uppercase tracking-[0.35em] text-hud-cyan sm:text-base"
        >
          <span className="h-px w-8 bg-hud-cyan/60" />
          {profile.title}
          <span className="h-px w-8 bg-hud-cyan/60" />
        </div>

        <p data-hero className="mt-5 max-w-xl font-techno text-base text-slate-300/90 sm:text-lg">
          {profile.role}
        </p>

        <div data-hero className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a href="#projects" className="btn-hud">
            ▸ View Projects
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="btn-hud border-hud-gold/50 bg-hud-gold/10 text-hud-goldBright hover:bg-hud-gold/20"
          >
            ◇ GitHub Uplink
          </a>
        </div>
      </div>

      {/* scroll cue */}
      <div data-hero className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <ScrollCue />
      </div>
    </section>
  );
}
