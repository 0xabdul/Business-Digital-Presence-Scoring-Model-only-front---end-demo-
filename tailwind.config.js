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
        darkbg: '#0B0F19',
        darkcard: '#161B22',
        darkborder: '#262D3D',
        sunset: {
          DEFAULT: '#FF5841',
          hover: '#E04832',
          light: '#FFF0ED',
          border: '#FFDbd3',
        },
        violet: {
          DEFAULT: '#C53678',
          hover: '#A82B64',
          light: '#FBEBEE',
          border: '#F5D0DD',
        },
        primary: {
          50: '#FFF0ED',
          100: '#FFDbd3',
          500: '#FF5841',
          600: '#FF5841',
          700: '#E04832',
        },
        secondary: {
          50: '#FBEBEE',
          100: '#F5D0DD',
          500: '#C53678',
          600: '#C53678',
          700: '#A82B64',
        }
      },
      borderRadius: {
        'xl': '12px',
        'lg': '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.06), 0 2px 6px -1px rgba(0, 0, 0, 0.04)',
        'glow-green': '0 0 25px -5px rgba(16, 185, 129, 0.4)',
        'glow-orange': '0 0 25px -5px rgba(255, 88, 65, 0.4)',
        'glow-blue': '0 0 25px -5px rgba(59, 130, 246, 0.4)',
        'glow-purple': '0 0 25px -5px rgba(168, 85, 247, 0.4)',
      }
    },
  },
  plugins: [],
}
