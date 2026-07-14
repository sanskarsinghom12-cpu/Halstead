import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    // Editorial 12-col container tuned tighter than Tailwind defaults
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', sm: '2rem', lg: '3rem', xl: '4rem' },
    },
    extend: {
      colors: {
        // HALSTEAD brand tokens — named, not generic gray-N scales
        ink: '#0B0B0C', // primary dark / dark-mode surface
        paper: '#F3F0E9', // warm bone — primary light surface
        stone: '#B7AFA0', // muted taupe — secondary text, borders
        stone2: '#8A8272',
        moss: '#3F4A38', // signature accent — deep olive
        mossLight: '#5C6B51',
        rust: '#7B3324', // secondary accent — deep brick (sale/alert)
        line: '#DAD4C6', // hairline dividers, light mode
        lineDark: '#232320', // hairline dividers, dark mode
        surfaceDark: '#141413',
        cream: '#FBF9F4',
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'ui-serif', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        widest2: '0.28em',
      },
      fontSize: {
        // fluid display scale for hero/editorial moments
        'display-1': ['clamp(2.75rem, 6vw, 6.5rem)', { lineHeight: '0.98', letterSpacing: '-0.02em' }],
        'display-2': ['clamp(2.25rem, 4.2vw, 4.25rem)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        'display-3': ['clamp(1.75rem, 2.8vw, 2.75rem)', { lineHeight: '1.05', letterSpacing: '-0.01em' }],
      },
      maxWidth: {
        content: '1440px',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-700px 0' },
          '100%': { backgroundPosition: '700px 0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        shimmer: 'shimmer 1.6s linear infinite',
        fadeUp: 'fadeUp 0.6s cubic-bezier(0.22,1,0.36,1) both',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

export default config;
