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
        aws: {
          orange: '#FF9900',
          dark: '#232F3E',
          squid: '#131921',
          blue: '#146EB4',
          accent: '#FFB84D',
          hover: '#E88B00'
        },
        devops: {
          teal: '#00F2FE',
          cyan: '#4FACFE',
          purple: '#7928CA',
          emerald: '#10B981',
          codeBg: '#0D1117',
          border: '#30363D'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 15px rgba(255, 153, 0, 0.3)' },
          '100%': { boxShadow: '0 0 25px rgba(255, 153, 0, 0.7)' },
        }
      }
    },
  },
  plugins: [],
}
