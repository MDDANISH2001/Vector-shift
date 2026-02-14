/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        node: {
          input: '#3b82f6',
          output: '#10b981',
          llm: '#8b5cf6',
          text: '#f59e0b',
          api: '#ec4899',
          filter: '#06b6d4',
          transform: '#84cc16',
          merge: '#f97316',
          conditional: '#6366f1',
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
