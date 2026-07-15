/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Custom brand palette - deliberately not Tailwind's stock blue-500/600
        brand: {
          50: '#eef4ff',
          100: '#dce8ff',
          200: '#b7d0ff',
          300: '#84aeff',
          400: '#4f83ff',
          500: '#2b5df0', // primary
          600: '#1e46d6',
          700: '#1936ab',
          800: '#182f89',
          900: '#182a6e',
          950: '#101a42',
        },
        ink: {
          50: '#f5f7fb',
          100: '#e9edf5',
          800: '#131a2b',
          900: '#0b1120',
          950: '#070b16',
        },
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px -6px rgba(30, 70, 214, 0.18)',
        'soft-dark': '0 8px 30px -6px rgba(0, 0, 0, 0.5)',
      },
      keyframes: {
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.6' },
          '70%': { transform: 'scale(1.4)', opacity: '0' },
          '100%': { transform: 'scale(1.4)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
      },
      animation: {
        'pulse-ring': 'pulse-ring 1.8s cubic-bezier(0.4,0,0.6,1) infinite',
        shimmer: 'shimmer 1.4s linear infinite',
      },
    },
  },
  plugins: [],
};
