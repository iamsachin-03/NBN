import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        /* Warm orange brand — North Bihar / Mithila (not alarm red) */
        brand: {
          DEFAULT: "#EA580C",
          dark: "#C2410C",
          light: "#FFEDD5",
          muted: "#FDBA74",
        },
        mithila: {
          crimson: "#EA580C",
          deep: "#9A3412",
          saffron: "#F97316",
          gold: "#D97706",
          sun: "#F59E0B",
          indigo: "#1E3A5F",
          teal: "#0F766E",
          leaf: "#15803D",
          cream: "#FDF6E3",
          parchment: "#FAF7F2",
          earth: "#78350F",
          line: "#1C1917",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "mithila-border":
          "repeating-linear-gradient(90deg, #EA580C 0, #EA580C 14px, #F97316 14px, #F97316 28px, #F59E0B 28px, #F59E0B 42px, #15803D 42px, #15803D 56px, #1E3A5F 56px, #1E3A5F 70px)",
        "hero-mithila":
          "linear-gradient(135deg, #1E3A5F 0%, #9A3412 32%, #EA580C 68%, #FBBF24 100%)",
        "hero-dark":
          "linear-gradient(135deg, #1a1a2e 0%, #312E81 40%, #9A3412 100%)",
      },
      boxShadow: {
        brand: "0 4px 14px -2px rgba(234, 88, 12, 0.3)",
        card: "0 1px 3px rgba(120, 53, 15, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
