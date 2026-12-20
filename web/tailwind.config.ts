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
          sun: "var(--haldi)",
          indigo: "rgb(var(--secondary-rgb) / <alpha-value>)",
          teal: "#0F766E",
          leaf: "rgb(var(--leaf-rgb) / <alpha-value>)",
          cream: "rgb(var(--cream-rgb) / <alpha-value>)",
          parchment: "var(--surface-2)",
          earth: "rgb(var(--earth-rgb) / <alpha-value>)",
          line: "var(--ink)",
        },
        paper: "var(--paper)",
        surface: { DEFAULT: "var(--surface)", 2: "var(--surface-2)" },
        ink: { DEFAULT: "var(--ink)", muted: "var(--ink-muted)" },
        hairline: { DEFAULT: "var(--hairline)", strong: "var(--hairline-strong)" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "var(--radius-card)",
      },
      backgroundImage: {
        "mithila-border":
          "repeating-linear-gradient(90deg, rgb(var(--brand-rgb)) 0 7px, transparent 7px 12px)",
        "hero-mithila":
          "linear-gradient(150deg, rgb(var(--brand-deep-rgb)) 0%, rgb(var(--brand-dark-rgb)) 55%, rgb(var(--brand-rgb)) 100%)",
        "hero-dark":
          "linear-gradient(150deg, #14110e 0%, rgb(var(--brand-deep-rgb)) 100%)",
      },
      boxShadow: {
        brand: "var(--shadow-2)",
        card: "var(--shadow-1)",
        lift: "var(--shadow-2)",
      },
    },
  },
  plugins: [],
};

export default config;
