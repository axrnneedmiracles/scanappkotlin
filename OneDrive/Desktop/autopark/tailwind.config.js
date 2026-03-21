/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#C8FF00',
          50: '#fff2ed',
          100: '#ffe0cc',
          200: '#ffbe99',
          300: '#ff9a66',
          400: '#ff7d42',
          500: '#C8FF00',
          600: '#e5521b',
          700: '#be3d12',
          800: '#962e0e',
          900: '#6b1f08',
        },
        surface: {
          DEFAULT: '#0A0A0A',
          dark: '#000000',
          card: '#111111',
          cardLight: '#1A1A1A',
        },
        accent: {
          green: '#00E87A',
          teal: '#4ECDC4',
          yellow: '#FFE66D',
          pink: '#FF6B9D',
          blue: '#5B8DEF',
          coral: '#FF4D4D',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #FF4D4D 0%, #ff2a2a 100%)',
        'gradient-dark': 'linear-gradient(180deg, #0A0A0A 0%, #000000 100%)',
        'gradient-card': 'linear-gradient(135deg, #111111 0%, #1A1A1A 100%)',
        'gradient-tracker': 'linear-gradient(135deg, #00E87A 0%, #4ECDC4 100%)',
        'gradient-xp': 'linear-gradient(90deg, #C8FF00 0%, #FF6B9D 50%, #FFE66D 100%)',
      },
      boxShadow: {
        'glow': '0 0 24px rgba(200,255,0,0.45)',
        'glow-teal': '0 0 20px rgba(78,205,196,0.4)',
        'glow-green': '0 0 20px rgba(0,232,122,0.4)',
        'glow-pink': '0 0 20px rgba(255,107,157,0.4)',
        'glow-coral': '0 0 24px rgba(255,77,77,0.45)',
        'card': '0 4px 24px rgba(0,0,0,0.35)',
        'bottom-nav': '0 -4px 24px rgba(0,0,0,0.5)',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'bounce-book': 'bounceBook 1.5s ease-in-out infinite',
        'bg-shift': 'bgShift 12s ease-in-out infinite alternate',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 24px rgba(200,255,0,0.45)' },
          '50%': { boxShadow: '0 0 48px rgba(200,255,0,0.8)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        bounceBook: {
          '0%, 100%': { transform: 'scale(1)', boxShadow: '0 0 24px rgba(200,255,0,0.45)' },
          '50%': { transform: 'scale(1.03)', boxShadow: '0 0 48px rgba(200,255,0,0.8)' },
        },
        bgShift: {
          '0%': { transform: 'translate(0%, 0%) scale(1)' },
          '33%': { transform: 'translate(5%, 3%) scale(1.08)' },
          '66%': { transform: 'translate(-3%, 5%) scale(0.95)' },
          '100%': { transform: 'translate(2%, -4%) scale(1.04)' },
        },
      },
    },
  },
  plugins: [],
}
