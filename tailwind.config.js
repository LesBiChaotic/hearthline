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
        stone: {
          50: '#FBFAF6',   // Light Surface
          100: '#F3F1EA',  // Light Canvas
          200: '#E9E6DC',  // Light Secondary
          300: '#D6D3C9',
          400: '#A8ADA5',  // Dark Muted
          500: '#6F756E',  // Light Muted
          600: '#526B73',  // Slate / Info
          700: '#232C27',  // Dark Secondary
          800: '#1A211D',  // Dark Surface
          900: '#1D2420',  // Light Text
          950: '#121714',  // Dark Canvas
        },
        emerald: {
          500: '#78A28C',  // Dark Green
          600: '#315A49',  // Light Green
          700: '#224033',
        },
        rose: {
          500: '#C38368',  // Dark Rust
          600: '#9A5E45',  // Light Rust
        },
        amber: {
          500: '#C2A068',  // Dark Ochre
          600: '#A98347',  // Light Ochre
          700: '#8A6832',
        },
        // We can leave legacy hearth/archive for the specific legacy mini-games if used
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
          panel: '#1A211D', // Map to surface
          border: '#232C27', // Map to secondary
        }
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '20px',
      },
      boxShadow: {
        'subtle': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'elevation': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'modal': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },
      transitionDuration: {
        '160': '160ms',
        '220': '220ms',
      }
    },
  },
  plugins: [],
}
