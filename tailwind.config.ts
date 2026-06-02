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
        background: "#FBF8F1",
        foreground: "#813405",
        koundi: {
          cacao: "#813405", // very dark brown
          orange: "#C2450C", // adjusted for WCAG AA compliance (4.5+ ratio on white)
          cafe: "#F9A003", // light orange/yellow
          rose: "#D8DDA4", // light green
          matcha: "#606C38", // dark green
          // Fallbacks pour éviter de casser les composants non modifiés
          dark: "#813405",
          light: "#D8DDA4",
          muted: "#606C38",
          red: "#C2450C",
          border: "#81340533",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
        display: ["var(--font-display)", "ui-sans-serif", "system-ui"],
      },
      animation: {
        marquee: "marquee 25s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
