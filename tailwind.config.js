/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#0A0A0A',
        surface: {
          DEFAULT: '#111111',
          hover: '#161616',
          diagram: '#0D0D0D',
        },
        line: {
          DEFAULT: '#222222',
          hover: '#3A3A3A',
        },
        ink: {
          primary: '#F4F4F5',
          secondary: '#A1A1AA',
          tertiary: '#71717A',
        },
        status: {
          available: '#22C55E',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.03em',
        tighterHeading: '-0.025em',
      },
    },
  },
  plugins: [],
};
