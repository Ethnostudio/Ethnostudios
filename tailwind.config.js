/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0B0C",
        surface: "#141413",
        bone: "#F4F1EC",
        mute: "#9C958A",
        gold: "#FF9000",
        gold2: "#FFB35C",
        line: "#262421"
      },
      fontFamily: {
        display: ["'Unbounded'", "sans-serif"],
        body: ["'Inter'", "sans-serif"]
      },
      letterSpacing: {
        widest2: "0.22em"
      },
      borderRadius: {
        xl2: "1.25rem"
      }
    }
  },
  plugins: []
};
