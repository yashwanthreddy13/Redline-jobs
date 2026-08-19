/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        redline: {
          bg: '#080808',
          card: '#121212',
          secondary: '#181818',
          border: '#292929',
          primary: '#B5121B',
          darkRed: '#780A10',
          white: '#F5F5F5',
          gray: '#929292',
          success: '#35C759',
          warning: '#FFB020',
          // aliases for compatibility
          racing: '#B5121B',
          dark: '#780A10',
          black: '#080808',
          charcoal: '#121212',
          darkgray: '#292929',
          metallic: '#929292',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
      },
      boxShadow: {
        'red-glow': '0 0 20px rgba(181, 18, 27, 0.4)',
        'red-glow-lg': '0 0 35px rgba(181, 18, 27, 0.65)',
        'red-glow-subtle': '0 0 12px rgba(181, 18, 27, 0.25)',
        'metallic': 'inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 4px 12px rgba(0, 0, 0, 0.5)',
      },
      animation: {
        'pulse-fast': 'pulse 1.2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'rev-sweep': 'revSweep 2.5s ease-in-out infinite',
        'particle-flow': 'particleFlow 3s linear infinite',
      },
      keyframes: {
        revSweep: {
          '0%, 100%': { transform: 'rotate(-45deg)' },
          '50%': { transform: 'rotate(45deg)' },
        },
        particleFlow: {
          '0%': { strokeDashoffset: '100' },
          '100%': { strokeDashoffset: '0' },
        }
      }
    },
  },
  plugins: [],
}
