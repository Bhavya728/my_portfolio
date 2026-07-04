# J.A.R.V.I.S. Portfolio — Bhavya Kalal

A single-page personal portfolio with a sci-fi / Iron-Man **J.A.R.V.I.S. HUD** theme,
driven by real-time 3D and scroll-based motion. Built with **React + Vite**,
**Three.js (React Three Fiber + drei)**, **GSAP ScrollTrigger**, **Tailwind CSS**, and
bloom post-processing.

> Holographic dark UI · glowing cyan + electric-blue accents · arc-reactor gold ·
> rotating rings, scan lines, grid floors, targeting reticles and a particle dust field.

---

## ✦ Signature interaction — the project fly-through

The **Projects** section is the core of the experience. Each project is a small
holographic HUD panel floating in 3D space. As you scroll:

- the camera flies through the panels one at a time,
- the active card animates **small → large**, snaps to centre, glows brighter and a
  targeting reticle "boots up" around it,
- its full details (title, description, tech stack, live/GitHub links, preview image)
  are revealed in a crisp, accessible DOM read-out,
- finished cards drift back into the background — only **one card is in focus at a time**,
- **scroll-snapping** (GSAP ScrollTrigger) locks each panel into place with eased inertia,
- a **HUD progress rail** on the right shows which panel you're on and how many remain
  (and lets you jump between them via the keyboard).

---

## ✦ Page sections

1. **Hero** — a 3D arc-reactor core with a "system online" boot sequence, your name/title
   decoding into place, and a scroll cue.
2. **About** — a holographic dossier panel with animated **radial skill gauges** and
   status read-outs.
3. **Projects** — the scroll-through Jarvis panel sequence described above.
4. **Skills** — a rotating 3D **tech constellation** of glowing nodes + a categorized
   chip read-out.
5. **Contact** — a terminal-style "transmit message" form with a glowing send button
   (hands off to your mail client).

---

## ✦ Quick start

```bash
# 1. install dependencies
npm install

# 2. run the dev server (opens http://localhost:5173)
npm run dev

# 3. production build + local preview
npm run build
npm run preview
```

Requires **Node 18+** (tested on Node 20).

---

## ✦ Swapping in your own content

Everything data-driven lives in `src/data/`:

| File | What to edit |
|---|---|
| `src/data/projects.js` | The 4–5 project cards (title, summary, bullets, tech, metrics, links, accent, preview image). |
| `src/data/profile.js` | Your name/handle/title, summary, skill gauges, highlights, and the tech-constellation nodes. |

**Preview images** live in `public/previews/*.svg`. They're holographic placeholders —
replace them with real screenshots (any image path works; update the `image` field in
`projects.js`). Keep a ~16:10 aspect ratio for the best fit.

Accent per card is `cyan`, `blue`, or `gold` — it tints that card's frame, glow and reticle.

---

## ✦ Quality / accessibility notes

- **Responsive.** On mobile (and any narrow viewport) the heavy 3D camera-fly is swapped
  for a lighter, snap-scrolling stack of HUD cards — same look, less GPU.
- **`prefers-reduced-motion`.** Honoured throughout: the boot sequence resolves instantly,
  the scramble/parallax effects are disabled, and Projects/Skills fall back to a calm,
  static HUD grid.
- **60 fps target.** 3D canvases lazy-mount only when near the viewport and **pause when
  scrolled off-screen**; devicePixelRatio is capped and adapts down under load; particles
  and constellation nodes are drawn with instancing / single draw calls.
- **Accessible.** Real semantic HTML behind the effects, labelled form fields, keyboard
  navigation (skip link, focusable progress rail, focus-visible rings), and `alt` text on
  every preview. A WebGL `ErrorBoundary` shows a graceful CSS fallback if a device can't
  create a 3D context.

---

## ✦ Project structure

```
src/
├─ App.jsx                     # shell: boot → nav → sections → footer
├─ index.css                   # Tailwind + HUD component/utility classes
├─ data/
│  ├─ projects.js              # ← your projects
│  └─ profile.js               # ← your identity, skills, gauges
├─ lib/                        # hooks: media query, reduced-motion, in-view
└─ components/
   ├─ Boot.jsx                 # "system online" loader
   ├─ Nav.jsx  HUDOverlay.jsx  # chrome (scanlines, corners, clock)
   ├─ CanvasLazy.jsx           # lazy + auto-pausing R3F canvas
   ├─ ErrorBoundary.jsx        # WebGL fallback
   ├─ sections/                # Hero, About, Projects, ProjectsFallback, Skills, Contact
   ├─ three/                   # ArcReactor, HudCard, ProjectsScene, SkillsScene, Particles, Effects...
   └─ ui/                      # RadialGauge, HudProgress, GlitchText, ScrollCue
```

---

## ✦ Tech stack

- **React 18 + Vite 5**
- **three**, **@react-three/fiber**, **@react-three/drei**
- **@react-three/postprocessing** (selective bloom for the neon glow)
- **GSAP + ScrollTrigger** (scroll-driven camera + snap + hero timeline)
- **Tailwind CSS** with custom glow/shadow/clip HUD utilities

Fonts: Orbitron / Rajdhani (display), JetBrains Mono (readouts), Inter (body) — loaded
from Google Fonts with graceful system-font fallback.

---

Built for **Bhavya Kalal** · [GitHub](https://github.com/Bhavya728) ·
[LinkedIn](https://www.linkedin.com/in/bhavya-k-a7714626a/) · kalalbk27@gmail.com
