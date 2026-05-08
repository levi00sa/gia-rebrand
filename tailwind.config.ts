import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          pink: "#BF1550",
          rose: "#EFD0DC",
          ink: "#19192E",
          cream: "#F6EFE4",
          mist: "#F6F7FB"
        }
      },
      boxShadow: {
        soft: "0 18px 50px rgba(25, 25, 46, 0.08)"
      },
      fontFamily: {
        sans: ["GIA Helvetica Neue", "Helvetica Neue", "Helvetica", "Arial", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Instrument Serif", "Georgia", "serif"],
        bootzy: ["Bootzy", "Brush Script MT", "Segoe Script", "cursive"],
        script: ["Brush Script MT", "Segoe Script", "cursive"]
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" }
        }
      },
      animation: {
        rise: "rise 560ms ease-out both",
        shimmer: "shimmer 1.5s infinite"
      }
    }
  },
  plugins: []
};

export default config;
