import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#F0F5FA",
          100: "#DDE9F3",
          200: "#B8D1E6",
          300: "#89B2D4",
          400: "#4D85B7",
          500: "#2B6396",
          600: "#1C4A75",
          700: "#1B3D5D",
          800: "#132D46",
          900: "#0D2235",
          950: "#07131F",
        },
        gold: {
          50: "#FDFBF7",
          100: "#FBF4E8",
          200: "#F5E5C9",
          300: "#ECCE99",
          400: "#D8A74E",
          500: "#C9953D",
          600: "#B2812E",
          700: "#93671F",
          800: "#755018",
          900: "#5A3D13",
        },
        offwhite: {
          DEFAULT: "#F7F6F2",
          light: "#FDFDFB",
          dark: "#EFECE6",
        },
        charcoal: {
          DEFAULT: "#161616",
          light: "#262626",
          muted: "#4A4A4A",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "sans-serif"],
      },
      boxShadow: {
        premium: "0 10px 30px -10px rgba(13, 34, 53, 0.08)",
        "premium-hover": "0 20px 40px -15px rgba(13, 34, 53, 0.15)",
        gold: "0 10px 25px -5px rgba(201, 149, 61, 0.25)",
        "gold-hover": "0 15px 30px -5px rgba(201, 149, 61, 0.4)",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #D8A74E 0%, #C9953D 50%, #B2812E 100%)",
        "navy-gradient": "linear-gradient(180deg, rgba(13, 34, 53, 0.85) 0%, rgba(7, 19, 31, 0.95) 100%)",
        "hero-overlay": "linear-gradient(90deg, rgba(7, 19, 31, 0.9) 0%, rgba(13, 34, 53, 0.75) 50%, rgba(13, 34, 53, 0.4) 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
