import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          50: "#fff5f7",
          100: "#ffe4ea",
          200: "#ffbdcb",
          300: "#ff94ad",
          400: "#ff6b8f",
          500: "#ff4675",
          600: "#f52c63",
          700: "#c6204d",
          800: "#911538",
          900: "#5b0b23"
        }
      },
      backgroundImage: {
        "romantic-gradient":
          "radial-gradient(circle at top, rgba(255,236,241,0.9), rgba(255,255,255,0.7)), linear-gradient(135deg, rgba(255,110,145,0.25), rgba(104,86,236,0.25))"
      },
      fontFamily: {
        script: ["'Great Vibes'", "cursive"],
        sans: ["'Inter'", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
