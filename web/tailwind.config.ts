import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        /* Driven by region theme variables in src/styles/experience.css */
        brand: {
          DEFAULT: "rgb(var(--brand-rgb) / <alpha-value>)",
          dark: "rgb(var(--brand-dark-rgb) / <alpha-value>)",
          light: "rgb(var(--brand-light-rgb) / <alpha-value>)",
          muted: "rgb(var(--brand-muted-rgb) / <alpha-value>)",
        },
        mithila: {
          crimson: "rgb(var(--brand-rgb) / <alpha-value>)",
          deep: "rgb(var(--brand-deep-rgb) / <alpha-value>)",
          saffron: "rgb(var(--brand-muted-rgb) / <alpha-value>)",
          gold: "rgb(var(--accent-rgb) / <alpha-value>)",
          sun: "#F59E0B",
          indigo: "rgb(var(--secondary-rgb) / <alpha-value>)",
          teal: "#0F766E",
          leaf: "rgb(var(--leaf-rgb) / <alpha-value>)",
          cream: "rgb(var(--cream-rgb) / <alpha-value>)",
          parchment: "#FAF7F2",
          earth: "rgb(var(--earth-rgb) / <alpha-value>)",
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
          "linear-gradient(135deg, rgb(var(--brand-deep-rgb)) 0%, rgb(var(--brand-dark-rgb)) 45%, rgb(var(--brand-rgb)) 100%)",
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
