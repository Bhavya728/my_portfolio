import { accentHex } from '../../data/projects';

/**
 * Vertical HUD progress indicator for the Projects sequence.
 * Shows one segment per project, highlights the active one, and reads out how
 * many panels remain. Clicking a segment jumps to that panel.
 */
export default function HudProgress({ items, active, onSelect }) {
  const remaining = items.length - active - 1;
  return (
    <nav
      aria-label="Projects progress"
      className="pointer-events-auto flex flex-col items-end gap-3 font-mono"
    >
      <div className="text-right">
        <div className="text-[10px] uppercase tracking-[0.3em] text-slate-500">Panel</div>
        <div className="text-lg font-bold text-hud-cyanBright text-glow">
          {String(active + 1).padStart(2, '0')}
          <span className="text-slate-500">/{String(items.length).padStart(2, '0')}</span>
        </div>
      </div>

      <ul className="flex flex-col gap-2">
        {items.map((p, i) => {
          const color = accentHex[p.accent] || accentHex.cyan;
          const isActive = i === active;
          const isDone = i < active;
          return (
            <li key={p.id} className="flex items-center justify-end gap-2">
              <span
                className={`whitespace-nowrap text-[10px] uppercase tracking-widest transition-opacity ${
                  isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                }`}
                style={{ color }}
              >
                {p.title}
              </span>
              <button
                type="button"
                onClick={() => onSelect?.(i)}
                aria-label={`Go to project ${i + 1}: ${p.title}`}
                aria-current={isActive ? 'true' : undefined}
                className="group relative flex h-7 w-7 items-center justify-center"
              >
                <span
                  className="block h-2.5 w-2.5 rounded-sm border transition-all duration-300"
                  style={{
                    borderColor: color,
                    background: isActive ? color : isDone ? `${color}66` : 'transparent',
                    boxShadow: isActive ? `0 0 10px ${color}` : 'none',
                    transform: isActive ? 'rotate(45deg) scale(1.25)' : 'rotate(45deg)',
                  }}
                />
              </button>
            </li>
          );
        })}
      </ul>

      <div className="text-right text-[10px] uppercase tracking-[0.3em] text-slate-500">
        {remaining > 0 ? `${remaining} remaining` : 'sequence end'}
      </div>
    </nav>
  );
}
