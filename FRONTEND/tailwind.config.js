/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: '#0D47A1',
          light: '#1565C0',
          cyan: '#00ACC1',
        },
        accent: {
          orange: '#FFA500',
          dark_orange: '#FF8C00',
        }
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #0D47A1 0%, #1565C0 50%, #00ACC1 100%)',
        'gradient-button': 'linear-gradient(135deg, #0D47A1 0%, #00ACC1 100%)',
        'gradient-orange': 'linear-gradient(135deg, #FFA500 0%, #FF8C00 100%)',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(13, 71, 161, 0.1)',
        'medium': '0 4px 12px rgba(13, 71, 161, 0.15)',
        'glow': '0 0 20px rgba(0, 172, 193, 0.3)',
      },
      animation: {
        'bounce': 'bounce 2s infinite',
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}

