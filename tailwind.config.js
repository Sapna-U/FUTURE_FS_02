/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        base: '#F4F7F9',
        panel: '#FFFFFF',
        panelLight: '#EAF0F3',
        line: '#D7E0E5',
        ink: '#1C2B33',
        muted: '#5B6C74',
        teal: '#0FA98A',
        amber: '#D98A2B',
        rose: '#C4574B',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
      maxWidth: {
        content: '1180px',
      },
    },
  },
  plugins: [],
};
