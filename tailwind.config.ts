import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        wood: {
          50: "#faf6f1",
          100: "#f0e6d8",
          200: "#e0cdb3",
          300: "#c9ad87",
          400: "#b08f65",
          500: "#9a7550",
          600: "#7d5d3f",
          700: "#654a34",
          800: "#543e2e",
          900: "#483529",
          950: "#271b14",
        },
        cream: {
          DEFAULT: "#f8f4ef",
          dark: "#ebe4d9",
        },
        accent: {
          gold: "#c9a227",
          copper: "#b87333",
          sage: "#8a9a7b",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-lato)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "wood-grain":
          "linear-gradient(135deg, rgba(72, 53, 41, 0.03) 25%, transparent 25%), linear-gradient(225deg, rgba(72, 53, 41, 0.03) 25%, transparent 25%)",
        "hero-pattern":
          "radial-gradient(ellipse at 20% 50%, rgba(201, 162, 39, 0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(154, 117, 80, 0.1) 0%, transparent 40%)",
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease-out forwards",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
