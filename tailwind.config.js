/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#FBF9F5', // warm ivory
          dark: '#121110', // rich deep charcoal
          card: '#FFFFFF',
          cardDark: '#1A1816',
          secondary: '#F4EFEA',
          secondaryDark: '#23201D',
          elevated: '#F9F5F0',
          elevatedDark: '#2A2622',
        },
        stone: {
          50: '#FAF8F5',
          100: '#F3EFEA',
          200: '#E6DFD5',
          300: '#D5CABE',
          400: '#B8A896',
          500: '#96836F',
          600: '#7A6856',
          700: '#5F4F41',
          800: '#42372D',
          900: '#2A221C',
          950: '#17130F',
        },
        sand: {
          50: '#FAF7F2',
          100: '#F3EDE2',
          200: '#E7DCB9',
          300: '#DAC7A4',
          400: '#C7AE83',
          500: '#B09264',
          600: '#8E7348',
          700: '#6C5635',
          800: '#4A3B24',
          900: '#2F2516',
        },
        gold: {
          50: '#FDFBF4',
          100: '#FAF4E3',
          200: '#F3E6BF',
          300: '#EAD496',
          400: '#DEC06B',
          500: '#C9A444',
          600: '#A68230',
          700: '#7F6221',
          800: '#5B4518',
          900: '#3D2D0F',
        },
        charcoal: {
          50: '#F6F6F6',
          100: '#E7E7E7',
          200: '#D1D1D1',
          300: '#B0B0B0',
          400: '#888888',
          500: '#636363',
          600: '#474747',
          700: '#323232',
          800: '#201F1E',
          900: '#141312',
          950: '#0C0B0A',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Newsreader', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(32, 28, 24, 0.05)',
        'medium': '0 8px 30px -4px rgba(32, 28, 24, 0.08)',
        'luxury': '0 20px 40px -10px rgba(32, 28, 24, 0.12)',
        'glow-gold': '0 0 30px -5px rgba(201, 164, 68, 0.25)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        'pulse-subtle': 'pulseSubtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'ripple': 'ripple 4s cubic-bezier(0, 0.2, 0.8, 1) infinite',
        'wave': 'wave 1.5s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.88', transform: 'scale(1.02)' },
        },
        ripple: {
          '0%': { transform: 'scale(0.95)', opacity: '0.8' },
          '100%': { transform: 'scale(1.35)', opacity: '0' },
        },
      }
    },
  },
  plugins: [],
}
