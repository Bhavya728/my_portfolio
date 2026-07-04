import { profile, systems, highlights } from '../../data/profile';
import { accentHex } from '../../data/projects';

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="container-hud">
        <header className="mb-12">
          <p className="eyebrow">// System :: Operator Dossier</p>
          <h2 className="section-title mt-2">About</h2>
        </header>

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Profile panel */}
          <div className="hud-panel clip-hud corner-brackets relative overflow-hidden p-7 lg:col-span-3">
            <div className="mb-5 flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-hud-cyan/60" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-hud-cyan" />
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-hud-cyan">
                Neural link established
              </span>
            </div>

            <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
              {profile.name}
              <span className="ml-2 font-mono text-sm font-normal text-hud-cyan/70">
                [{profile.handle}]
              </span>
            </h3>
            <p className="mt-1 font-techno text-sm uppercase tracking-widest text-hud-gold">
              {profile.title}
            </p>

            <p className="mt-5 max-w-2xl font-body text-[15px] leading-relaxed text-slate-300">
              {profile.summary}
            </p>

            <p className="mt-4 font-mono text-xs uppercase tracking-widest text-slate-500">
              ◈ {profile.location}
            </p>

            {/* system status read-outs */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {highlights.map((h) => (
                <div
                  key={h.label}
                  className="rounded border border-hud-cyan/20 bg-space-700/60 p-3 text-center"
                >
                  <div className="font-display text-lg font-bold text-hud-cyanBright text-glow">
                    {h.value}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-slate-400">
                    {h.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core systems — qualitative status modules (no fake skill %) */}
          <div className="hud-panel clip-hud relative p-7 lg:col-span-2">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-hud-cyan">
                Core Systems
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                status
              </span>
            </div>

            <ul className="space-y-4">
              {systems.map((s) => {
                const color = accentHex[s.accent] || accentHex.cyan;
                return (
                  <li
                    key={s.label}
                    className="rounded border border-white/10 bg-space-700/50 p-4 transition-colors hover:border-white/20"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="relative flex h-2 w-2 shrink-0">
                          <span
                            className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-50"
                            style={{ background: color }}
                          />
                          <span
                            className="relative inline-flex h-2 w-2 rounded-full"
                            style={{ background: color, boxShadow: `0 0 8px ${color}` }}
                          />
                        </span>
                        <span className="font-techno text-sm font-semibold uppercase tracking-wider text-white">
                          {s.label}
                        </span>
                      </div>
                      <span
                        className="shrink-0 rounded border px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest"
                        style={{ borderColor: `${color}55`, color }}
                      >
                        {s.status}
                      </span>
                    </div>
                    <p className="mt-2 pl-[18px] font-mono text-[11px] leading-relaxed text-slate-400">
                      {s.desc}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
