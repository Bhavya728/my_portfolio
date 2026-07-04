/** Animated "scroll down" cue used at the bottom of the hero. */
export default function ScrollCue({ label = 'SCROLL TO INITIALIZE' }) {
  return (
    <a
      href="#about"
      className="group flex flex-col items-center gap-2 text-hud-cyan/70 transition-colors hover:text-hud-cyanBright"
      aria-label="Scroll to the next section"
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.4em]">{label}</span>
      <span className="relative flex h-9 w-6 items-start justify-center rounded-full border border-hud-cyan/50 p-1">
        <span className="h-2 w-1 animate-bounce rounded-full bg-hud-cyan" />
      </span>
    </a>
  );
}
