/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Retro-futuristic productivity tablet palette (dark-first).
        base: {
          900: '#0b1020',
          800: '#111834',
          700: '#1a2344',
          600: '#243055',
        },
        accent: {
          DEFAULT: '#5b8cff',
          bright: '#7aa2ff',
          dim: '#3a5bbf',
        },
        edge: '#2a3763',
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      minWidth: {
        touch: '44px',
        'touch-lg': '64px',
      },
      minHeight: {
        touch: '44px',
        'touch-lg': '64px',
      },
      spacing: {
        'safe-t': 'env(safe-area-inset-top)',
        'safe-b': 'env(safe-area-inset-bottom)',
        'safe-l': 'env(safe-area-inset-left)',
        'safe-r': 'env(safe-area-inset-right)',
      },
    },
  },
  plugins: [],
};
