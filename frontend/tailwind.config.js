/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#0A0A0A',
          dark: '#161616',
          charcoal: '#232323',
          yellow: '#F2B705',
          yellowDark: '#CC9900',
          white: '#FFFFFF',
          offwhite: '#FAFAF8',
          green: '#9fff00'
        },
        'bg-base': '#EDEEF5',
        'app-bg': '#F5F5F5',
        // QuantX institutional-fintech palette
        ink: '#12141B',
        paper: '#F6F6F4',
        'paper-raised': '#FFFFFF',
        gold: '#F2B705',
        navy: '#16233F',
        slate: '#6B7280'
      },
      fontFamily: {
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace']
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
