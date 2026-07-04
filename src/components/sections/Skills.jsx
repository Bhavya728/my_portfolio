import CanvasLazy from '../CanvasLazy';
import ErrorBoundary from '../ErrorBoundary';
import SkillsScene from '../three/SkillsScene';
import { skills, skillGroupColor } from '../../data/profile';

const GROUPS = [
  { id: 'lang', label: 'Languages' },
  { id: 'web', label: 'Web & Frameworks' },
  { id: 'ai', label: 'AI & Agents' },
  { id: 'data', label: 'Data & Cloud' },
];

export default function Skills({ reduced }) {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="container-hud">
        <header className="mb-12">
          <p className="eyebrow">// Systems :: Tech Constellation</p>
          <h2 className="section-title mt-2">Skills</h2>
        </header>

        <div className="grid items-center gap-8 lg:grid-cols-2">
          {/* 3D constellation (or static ring fallback) */}
          <div className="hud-panel clip-hud corner-brackets relative aspect-square overflow-hidden">
            {reduced ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-grid absolute inset-0 opacity-30" />
                <div className="relative grid grid-cols-3 gap-3 p-8">
                  {skills.slice(0, 12).map((s) => (
                    <span
                      key={s.label}
                      className="rounded border px-2 py-1 text-center font-mono text-[10px] uppercase"
                      style={{
                        borderColor: `${skillGroupColor[s.group]}55`,
                        color: skillGroupColor[s.group],
                      }}
                    >
                      {s.label}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <ErrorBoundary fallback={<div className="bg-grid absolute inset-0 opacity-30" />}>
                <CanvasLazy className="absolute inset-0" camera={{ position: [0, 0, 11], fov: 45 }}>
                  <SkillsScene />
                </CanvasLazy>
              </ErrorBoundary>
            )}
            <div className="pointer-events-none absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-widest text-hud-cyan/50">
              rotating · {skills.length} nodes
            </div>
          </div>

          {/* categorized chip read-out */}
          <div className="space-y-6">
            {GROUPS.map((g) => {
              const color = skillGroupColor[g.id];
              const items = skills.filter((s) => s.group === g.id);
              return (
                <div key={g.id}>
                  <div className="mb-3 flex items-center gap-3">
                    <span className="h-2.5 w-2.5 rounded-sm" style={{ background: color, boxShadow: `0 0 8px ${color}` }} />
                    <span className="font-mono text-xs uppercase tracking-[0.3em] text-slate-300">
                      {g.label}
                    </span>
                    <span className="h-px flex-1 bg-white/10" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {items.map((s) => (
                      <span
                        key={s.label}
                        className="rounded border bg-space-700/50 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors hover:bg-space-500/60"
                        style={{ borderColor: `${color}44`, color: `${color}` }}
                      >
                        {s.label}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
