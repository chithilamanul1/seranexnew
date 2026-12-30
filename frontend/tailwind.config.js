/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx,html}"],
  darkMode: "class",
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: "#0b001a",
        ink: "#03001a",
        "indigo-bar": "#2b2163",
        "violet-brand": "#6d23e0",
        lilac: "#b79cff",
        mist: "#b5b0cc",
        line: "#2a2742",
        tile: "#f3f4f6",
        whatsapp: "#25d366",
        secondary: "#b380ff",
        dimWhite: "rgba(255, 255, 255, 0.7)",
        dimBlue: "rgba(179, 128, 255, 0.1)",
        lightPrimary: "#ffffff",
        lightText: "#111827",
        lightDimText: "#4b5563",
        lightBg: "#f9fafb",
      },
      fontFamily: {
        poppins: ["Poppins", "Outfit", "sans-serif"],
        display: ["Poppins", "Outfit", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
      },
      transitionTimingFunction: {
        strong: "cubic-bezier(0.23, 1, 0.32, 1)",
      },
      animation: {
        'coil-float': 'coil-float 6s ease-in-out infinite alternate',
      },
      keyframes: {
        'coil-float': {
          '0%': { transform: 'translateY(0px)' },
          '100%': { transform: 'translateY(-16px)' },
        },
      },
    },
    screens: {
      xs: "480px",
      ss: "620px",
      sm: "768px",
      md: "1060px",
      lg: "1200px",
      xl: "1700px",
    },
  },
  plugins: [],
};
