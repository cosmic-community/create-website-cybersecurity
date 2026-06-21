/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0e14',
        foreground: '#e2e8f0',
        surface: '#11171f',
        'surface-light': '#1a2230',
        border: '#1f2937',
        primary: {
          DEFAULT: '#00e5c0',
          dark: '#00b89a',
          foreground: '#0a0e14',
        },
        accent: {
          DEFAULT: '#3b82f6',
          dark: '#2563eb',
        },
        muted: '#94a3b8',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(0,229,192,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,192,0.05) 1px, transparent 1px)',
        'hero-glow':
          'radial-gradient(ellipse at top, rgba(0,229,192,0.15), transparent 60%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}