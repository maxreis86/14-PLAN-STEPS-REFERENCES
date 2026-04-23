import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    screens: {
      sm: '480px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
    },
    extend: {
      colors: {
        ink: {
          DEFAULT: '#181410',
          soft: '#3a322b',
          muted: '#6a5e54',
        },
        paper: {
          DEFAULT: '#f7f3ec',
          warm: '#efe8dd',
        },
        cream: '#f2ead8',
        sand: '#d9c9b0',
        sage: '#a4ad9a',
        ember: {
          DEFAULT: '#a7432a',
          soft: '#c46a4d',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', '"Helvetica Neue"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3.25rem, 10vw, 7rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.25rem, 6vw, 4.25rem)', { lineHeight: '1.02', letterSpacing: '-0.015em' }],
        'display-md': ['clamp(1.75rem, 4vw, 2.75rem)', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
        'eyebrow': ['0.75rem', { lineHeight: '1.2', letterSpacing: '0.22em' }],
      },
      spacing: {
        section: 'clamp(4rem, 8vw, 8rem)',
      },
      maxWidth: {
        measure: '64ch',
        editorial: '76rem',
      },
      borderRadius: {
        card: '18px',
      },
      boxShadow: {
        card: '0 18px 48px -24px rgba(24, 20, 16, 0.28)',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 0.8, 0.32, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
