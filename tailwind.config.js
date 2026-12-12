/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        dosagel: {
          pine: '#264032',
          'pine-dark': '#1B2F24',
          'pine-light': '#345744',
          gold: '#D49B4B',
          'gold-muted': '#B88135',
          paper: '#F6F6F2',
          surface: '#FFFFFF',
          ink: '#141B17',
          muted: '#525E57',
          line: '#E2E4DD',
          darkBg: '#0D1310',
          darkSurface: '#141D18',
          darkLine: '#233029',
        },
      },
    },
  },
  plugins: [],
};
