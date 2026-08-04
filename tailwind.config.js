module.exports = {
  content: ["./app/**/*.{ts,tsx,js,jsx}", "./components/**/*.{ts,tsx,js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        tangedco: {
          50: "#f6fbff",
          100: "#e6f2ff",
          300: "#92c1ff",
          500: "#0077b6",
          700: "#003f5c"
        }
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0077b6 0%, #00b4d8 50%, #90e0ef 100%)'
      }
    }
  },
  plugins: []
};
