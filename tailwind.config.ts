import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        page: 'var(--page)', card: 'var(--card)', nav: 'var(--nav)', side: 'var(--side)',
        ink: 'var(--ink)', mute: 'var(--mute)', line: 'var(--line)',
        play: '#02B757', rblue: '#0074BD', thumb: '#02B757'
      },
      fontFamily: { sans: ['var(--font-ssp)', 'Helvetica Neue', 'Arial', 'sans-serif'] }
    }
  },
  plugins: []
};
export default config;
