/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    screens: {
      'xs': '360px',
      'mobile': '390px',
      'mobile-lg': '430px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      'desktop': '1440px',
      '2xl': '1600px',
    },
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        hearth: {
          50: '#fbf9f5',
          100: '#f5f0e6',
          200: '#ebdcc7',
          300: '#dec2a2',
          400: '#cda47b',
          500: '#be895b',
          600: '#af734d',
          700: '#925a3f',
          800: '#764937',
          900: '#603d2f',
          950: '#341f17',
        },
        archive: {
          paper: '#f8f6f0',
          ink: '#1a1917',
          faded: '#7c766b',
          amber: '#c97a2b',
          crimson: '#8b2626',
          slate: '#2c3338',
          dark: '#121417',
          panel: '#1a1d21',
          border: '#2a2f35',
        }
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.03)',
        'elevation': '0 4px 14px 0 rgba(0, 0, 0, 0.08)',
        'modal': '0 10px 30px 0 rgba(0, 0, 0, 0.25)',
      }
    },
  },
  plugins: [],
}
