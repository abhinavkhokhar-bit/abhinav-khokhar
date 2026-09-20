/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Instrument Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'Cambria', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        background: '#050505',
        canvas: '#050505',
        surface: '#0A0A0C',
        card: '#0D0E12',
        border: 'rgba(255, 255, 255, 0.08)',
        cobalt: {
          deep: '#1D4ED8',
          DEFAULT: '#2563EB',
          electric: '#60A5FA',
        },
        amber: {
          DEFAULT: '#F59E0B',
          soft: '#FBBF24',
        },
        accent: {
          DEFAULT: '#2563EB',
          deep: '#1D4ED8',
          electric: '#60A5FA',
          glow: '#60A5FA',
          light: '#60A5FA',
          subtle: 'rgba(37, 99, 235, 0.12)',
        },
        brandtext: {
          primary: '#F5F5F5',
          secondary: '#9299A8',
        },
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.02em',
        widest: '0.2em',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};
