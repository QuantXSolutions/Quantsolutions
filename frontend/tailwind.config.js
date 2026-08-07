/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'app-bg': '#0A0A0A',
        gold: '#F2B705',
        brand: {
          black: '#0A0A0A',
          dark: '#161616',
          charcoal: '#232323',
          yellow: '#F2B705',
          yellowDark: '#CC9900',
          white: '#FFFFFF',
          offwhite: '#FAFAF8',
          positive: '#4a7a1a',
          negative: '#C4453A'
        },
        // QuantX dark + gold system
        'bg-base': '#EDEEF5',
        'app-bg': '#0A0A0B',
        'app-surface': '#151517',
        gold: '#F2B705',
        navy: '#16233F',
        allocation: {
          realEstate: '#F2B705',
          crypto: '#232323',
          stocks: '#7A9E3A',
          renewable: '#5B7C99',
          privateCredit: '#B8734A'
        }
      },
      fontFamily: {
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"IBM Plex Mono"', 'ui-monospace', 'monospace']
      },
      boxShadow: {
        card: '0 2px 10px rgba(0,0,0,0.06)',
        cardHover: '0 6px 20px rgba(0,0,0,0.10)'
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(20px)', filter: 'blur(4px)' },
          '100%': { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' }
        },
        'fade-in': {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 }
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        }
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fade-in 0.5s ease-out forwards',
        marquee: 'marquee 26s linear infinite'
      }
    }
  },
  plugins: []
};
