import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#070707',
        coal: '#0f0f0f',
        char: '#171717',
        line: 'rgba(255,255,255,0.12)',
        paper: '#f3f2ee',
        mute: '#8b8b88',
        accent: '#5B9BFF',
        ice: '#9CC7FF'
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace']
      },
      fontSize: {
        mega: ['clamp(2.7rem, min(10.4vw, 17vh), 11.5rem)', { lineHeight: '0.9', letterSpacing: '-0.045em' }],
        huge: ['clamp(2.5rem, 7.2vw, 8rem)', { lineHeight: '0.94', letterSpacing: '-0.04em' }],
        big: ['clamp(1.8rem, 4.2vw, 4.4rem)', { lineHeight: '1.03', letterSpacing: '-0.03em' }]
      }
    }
  },
  plugins: []
};
export default config;
