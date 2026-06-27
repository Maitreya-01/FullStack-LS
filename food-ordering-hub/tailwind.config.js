/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#1B1714',
          light: '#241F1A',
          lighter: '#332C26',
        },
        paper: {
          DEFAULT: '#F6EFE3',
          dim: '#EAE1D1',
        },
        chili: {
          DEFAULT: '#E8543F',
          dark: '#C43E2C',
          light: '#F27663',
        },
        turmeric: {
          DEFAULT: '#F2A93B',
          dark: '#D6901F',
        },
        sage: {
          DEFAULT: '#7C9A5E',
          dark: '#5F7C45',
        },
      },
      fontFamily: {
        display: ['Anton', 'sans-serif'],
        body: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      boxShadow: {
        stall: '0 18px 40px -12px rgba(0,0,0,0.55)',
        ticket: '0 -2px 0 0 rgba(0,0,0,0.05) inset, 0 20px 50px -15px rgba(0,0,0,0.6)',
      },
      keyframes: {
        stamp: {
          '0%': { transform: 'scale(1) rotate(0deg)' },
          '40%': { transform: 'scale(1.15) rotate(-3deg)' },
          '100%': { transform: 'scale(1) rotate(0deg)' },
        },
        flicker: {
          '0%, 100%': { opacity: 1 },
          '45%': { opacity: 0.85 },
          '50%': { opacity: 0.4 },
          '55%': { opacity: 0.85 },
        },
      },
      animation: {
        stamp: 'stamp 0.4s ease-out',
        flicker: 'flicker 6s infinite',
      },
    },
  },
  plugins: [],
}
