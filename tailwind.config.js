/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './js/**/*.js',
    './assets/js/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        'cyber-bg': '#0a0a0c',
        'cyber-alt': '#070809',
        'cyber-surface': '#121318',
        'cyber-hover': '#191b22',
        'cyber-primary': '#d91a52',
        'cyber-primary-hover': '#b51240',
        'cyber-neon': '#ff2a5f',
        'cyber-cyan': '#00f0ff',
        'cyber-muted': '#8a8f98',
        'cyber-border': '#232630',
        'cyber-border-cyan': 'rgba(0, 240, 255, 0.35)',
        'cyber-footer': '#050608',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Orbitron', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'hud-crimson': '0 0 24px rgba(217, 26, 82, 0.45)',
        'hud-cyan': '0 0 20px rgba(0, 240, 255, 0.35)',
        'card-dark': '0 12px 32px rgba(0, 0, 0, 0.55)',
      },
    },
  },
  plugins: [],
};
