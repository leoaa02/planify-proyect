export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        turquoise: '#1ABC9C',
        darkblue: '#2C3E50',
        orange: '#F39C12',
        lightgray: '#ECF0F1',
        mediumgray: '#BDC3C7',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'montserrat': ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
