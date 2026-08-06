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
          green: '#9fff00',
          positive: '#4a7a1a',
          negative: '#C4453A'
        },
        'bg-base': '#EDEEF5',
        allocation: {
          realEstate: '#F2B705',
          crypto: '#232323',
          stocks: '#7A9E3A',
          renewable: '#5B7C99',
          privateCredit: '#B8734A'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      boxShadow: {
        card: '0 2px 10px rgba(0,0,0,0.06)',
        cardHover: '0 6px 20px rgba(0,0,0,0.10)'
      }
    }
  },
  plugins: []
};
