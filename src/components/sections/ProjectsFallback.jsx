import useInView from '../../lib/useInView';
import { projects, accentHex } from '../../data/projects';

/**
 * Non-3D projects layout used for mobile and `prefers-reduced-motion`.
 * - reduced motion  -> a calm, static HUD grid (no transforms).
 * - mobile (motion)  -> a scroll-snap stack of HUD cards that gently rise in.
 * Fully semantic + keyboard accessible; this is the accessibility baseline.
 */
export default function ProjectsFallback({ reduced = false, stacked = false }) {
  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="container-hud">
        <header className="mb-10">
          <p className="eyebrow">// Data :: Project Panels</p>
          <h2 className="section-title mt-2">Projects</h2>
          <p className="mt-3 max-w-xl font-techno text-slate-400">
            {projects.length} selected builds. {reduced ? 'Static readout mode.' : 'Swipe through the panels.'}
          </p>
        </header>

        <div
          className={
            stacked
              ? 'flex snap-y snap-mandatory flex-col gap-6'
              : 'grid gap-6 sm:grid-cols-2'
          }
        >
          {projects.map((p, i) => (
            <FallbackCard key={p.id} project={p} index={i} animate={!reduced} snap={stacked} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FallbackCard({ project, index, animate, snap }) {
  const [ref, inView] = useInView({ threshold: 0.2, once: true });
  const color = accentHex[project.accent] || accentHex.cyan;

  return (
    <article
      ref={ref}
      style={{
        borderColor: `${color}44`,
        transitionDelay: `${index * 60}ms`,
        boxShadow: inView ? `0 0 30px ${color}22` : 'none',
      }}
      className={`hud-panel clip-hud corner-brackets relative overflow-hidden p-6 ${
        snap ? 'snap-start' : ''
      } ${
        animate
          ? `transition-all duration-700 ease-out ${
              inView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`
          : ''
      }`}
    >
      <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
        <span style={{ color }}>P-{String(project.index).padStart(2, '0')}</span>
        <span className="rounded border px-2 py-0.5" style={{ borderColor: `${color}55`, color }}>
          {project.status}
        </span>
      </div>

      <img
        src={project.image}
        alt={`Preview of ${project.title} — ${project.subtitle}`}
        loading="lazy"
        className="mb-4 aspect-[16/9] w-full rounded border border-white/10 object-cover"
      />

      <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
        {project.title}
      </h3>
      <p className="mt-0.5 font-techno text-sm uppercase tracking-wider" style={{ color }}>
        {project.subtitle}
      </p>

      <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.summary}</p>

      <ul className="mt-3 space-y-1.5 text-sm text-slate-400">
        {project.details.map((d, i) => (
          <li key={i} className="flex gap-2">
            <span style={{ color }}>▸</span>
            <span>{d}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <span key={t} className="chip">
            {t}
          </span>
        ))}
      </div>

      <div className="mt-5 flex gap-3">
        {project.links.live && (
          <a href={project.links.live} target="_blank" rel="noreferrer" className="btn-hud py-2 text-xs">
            ▸ Live
          </a>
        )}
        {project.links.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noreferrer"
            className="btn-hud py-2 text-xs"
          >
            ◇ GitHub
          </a>
        )}
      </div>
    </article>
  );
}
