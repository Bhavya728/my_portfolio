import { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import usePrefersReducedMotion from './lib/usePrefersReducedMotion';
import Boot from './components/Boot';
import Nav from './components/Nav';
import HUDOverlay from './components/HUDOverlay';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Contact from './components/sections/Contact';
import { profile } from './data/profile';

export default function App() {
  const reduced = usePrefersReducedMotion();
  const [booted, setBooted] = useState(false);

  // Lock scroll during the boot sequence, and recalc scroll triggers after it
  // (the layout can shift as the boot overlay unmounts / fonts load).
  useEffect(() => {
    document.body.style.overflow = booted ? '' : 'hidden';
    if (booted) {
      const id = setTimeout(() => ScrollTrigger.refresh(), 250);
      return () => clearTimeout(id);
    }
  }, [booted]);

  return (
    <>
      {!booted && <Boot reduced={reduced} onDone={() => setBooted(true)} />}

      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded focus:bg-hud-cyan focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-space-900"
      >
        Skip to projects
      </a>

      <Nav />
      <HUDOverlay />

      <main>
        <Hero reduced={reduced} />
        <About />
        <Projects reduced={reduced} />
        <Skills reduced={reduced} />
        <Contact />
      </main>

      <footer className="relative border-t border-hud-cyan/15 py-10">
        <div className="container-hud flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="font-mono text-xs uppercase tracking-widest text-slate-500">
            © {new Date().getFullYear()} {profile.name} · Built with React · Three.js · GSAP
          </p>
          <div className="flex items-center gap-5 font-mono text-xs uppercase tracking-widest">
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-hud-cyan">
              GitHub
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-hud-cyan">
              LinkedIn
            </a>
            <a href={profile.links.email} className="text-slate-400 hover:text-hud-cyan">
              Email
            </a>
          </div>
        </div>
        <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-hud-cyan/30">
          J.A.R.V.I.S. interface · all systems nominal
        </p>
      </footer>
    </>
  );
}
