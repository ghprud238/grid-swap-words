/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        island: {
          teal: '#0d9488',
          sand: '#fef3c7',
          sun: '#f59e0b',
          ocean: '#0284c7',
          deep: '#0369a1',
          coral: '#f43f5e',
          leaf: '#10b981',
          jungle: '#047857',
          wood: '#78350f',
          stone: '#334155'
        }
      },
      fontFamily: {
        display: ['ui-rounded', 'Fredoka', 'Quicksand', 'Nunito', 'sans-serif'],
        body: ['ui-rounded', 'Nunito', 'system-ui', 'sans-serif'],
      },
      animation: {
        'bounce-short': 'bounce 0.4s ease-in-out 1',
        'wiggle': 'wiggle 0.5s ease-in-out infinite',
        'pulse-subtle': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 1.5s infinite',
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        }
      }
    },
  },
  plugins: [],
}
