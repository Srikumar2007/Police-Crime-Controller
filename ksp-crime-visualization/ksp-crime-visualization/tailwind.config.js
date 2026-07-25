/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // KSP "dossier" palette — deep navy case-file background with
        // brass/badge gold and an alert red used sparingly for risk signals.
        ink: {
          950: "#080B10",
          900: "#0B0F16",
          800: "#121826",
          700: "#1A2233",
          600: "#232D42",
        },
        brass: {
          400: "#E4C567",
          500: "#C9A227",
          600: "#A6821C",
        },
        alert: {
          400: "#E0685F",
          500: "#C1443C",
          600: "#9A332C",
        },
        signal: {
          teal: "#3FA79A",
        },
        paper: {
          100: "#F3EFE6",
          300: "#D9D3C4",
        },
        mute: {
          400: "#7A8290",
          500: "#5C6474",
        },
      },
      fontFamily: {
        display: ["Oswald", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        panel: "0 1px 0 rgba(228,197,103,0.08), 0 8px 24px rgba(0,0,0,0.35)",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(rgba(228,197,103,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(228,197,103,0.05) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "28px 28px",
      },
    },
  },
  plugins: [],
};
