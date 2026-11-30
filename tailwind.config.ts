import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#07080A',
        surface: {
          DEFAULT: '#0F1115',
          elevated: '#171A21',
          border: 'rgba(255, 255, 255, 0.08)',
        },
        crawler: {
          lime: '#C4F041',
          cyan: '#38BDF8',
          emerald: '#10B981',
          amber: '#F59E0B',
          coral: '#FA8E66',
          purple: '#A855F7',
          orphan: '#EF4444',
        },
        telemetry: {
          muted: '#8A92A0',
          dark: '#1C212B',
        }
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'crawl-spin': 'spin 12s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
