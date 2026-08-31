/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        warm: {
          bg: '#FFF8EE',
          card: '#FFF3E0',
          border: '#E8D5C4',
          accent: '#FB923C',
          brown: '#8B5E3C',
          darkbrown: '#5C382A',
          sage: '#84A98C',
          sagedark: '#52796F',
          apricot: '#FDBA74',
          rose: '#F43F5E',
          yellow: '#FBBF24',
          dusk: '#4A3B52',
        }
      },
      fontFamily: {
        sans: ['"Comic Neue"', '"Quicksand"', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'],
      },
      boxShadow: {
        'warm': '0 8px 24px -4px rgba(139, 94, 60, 0.12), 0 4px 8px -2px rgba(139, 94, 60, 0.08)',
        'warm-sm': '0 4px 12px -2px rgba(139, 94, 60, 0.1)',
        'warm-lg': '0 12px 32px -6px rgba(139, 94, 60, 0.18)',
        'button': '0 4px 0 0 #6B4226',
        'button-active': '0 1px 0 0 #6B4226',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}
