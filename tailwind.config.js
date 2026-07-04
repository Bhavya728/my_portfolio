/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Deep space background layers
        space: {
          900: '#02040a',
          800: '#04070f',
          700: '#070c18',
          600: '#0b1526',
          500: '#101d33',
        },
        // Holographic accents
        hud: {
          cyan: '#3be0ff',
          cyanBright: '#8af5ff',
          blue: '#2f6bff',
          blueBright: '#5b8dff',
          gold: '#ffb63a',
          goldBright: '#ffd27a',
          danger: '#ff4d6d',
        },
      },
      fontFamily: {
        display: ['Orbitron', 'Rajdhani', 'system-ui', 'sans-serif'],
        techno: ['Rajdhani', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-cyan': '0 0 8px rgba(59,224,255,0.55), 0 0 26px rgba(59,224,255,0.28)',
        'glow-cyan-lg': '0 0 14px rgba(59,224,255,0.7), 0 0 60px rgba(59,224,255,0.35)',
        'glow-blue': '0 0 10px rgba(47,107,255,0.6), 0 0 40px rgba(47,107,255,0.3)',
        'glow-gold': '0 0 10px rgba(255,182,58,0.6), 0 0 40px rgba(255,182,58,0.3)',
        'inset-hud': 'inset 0 0 20px rgba(59,224,255,0.10)',
      },
      dropShadow: {
        cyan: '0 0 6px rgba(59,224,255,0.85)',
        gold: '0 0 6px rgba(255,182,58,0.85)',
      },
      keyframes: {
        flicker: {
          '0%,19%,21%,23%,25%,54%,56%,100%': { opacity: '1' },
          '20%,24%,55%': { opacity: '0.4' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        spinSlow: { to: { transform: 'rotate(360deg)' } },
        pulseRing: {
          '0%,100%': { opacity: '0.35', transform: 'scale(0.98)' },
          '50%': { opacity: '0.9', transform: 'scale(1.02)' },
        },
        bootIn: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        typing: { from: { width: '0' }, to: { width: '100%' } },
      },
      animation: {
        flicker: 'flicker 3.5s infinite',
        scan: 'scan 4s linear infinite',
        'spin-slow': 'spinSlow 18s linear infinite',
        'spin-rev': 'spinSlow 26s linear infinite reverse',
        'pulse-ring': 'pulseRing 3s ease-in-out infinite',
        'boot-in': 'bootIn 0.7s cubic-bezier(0.2,0.8,0.2,1) both',
      },
    },
  },
  plugins: [],
};
