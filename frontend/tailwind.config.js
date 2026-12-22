/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        // Logo colors (nd.png)
        brand: {
          pink: "#ED2A91",
          "pink-dark": "#C81877",
          blue: "#1F5BE0",
          "blue-light": "#4F80F0",
        },
        ink: {
          950: "#07080C",
          900: "#0C0E14",
          800: "#141722",
          700: "#1E2230",
          600: "#2A2F40",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #ED2A91 0%, #1F5BE0 100%)",
      },
    },
  },
  plugins: [],
};
