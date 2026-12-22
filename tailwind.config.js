/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        coastal: {
          teal: '#2296A4',
          tealDark: '#176D78',
          tealLight: '#73C2C5',
          coral: '#F07C60',
          coralLight: '#F4A28C',
          sand: '#F6F1E7',
          yellow: '#F2CE6E',
          ink: '#16282E',
        },
      },
      fontFamily: {
        display: ['"Outfit"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
