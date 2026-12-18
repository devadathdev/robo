import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          teal: "var(--color-primary)",
          "teal-dark": "var(--color-primary-dark)",
          mint: "var(--color-secondary)",
          cyan: "var(--color-accent)",
          navy: "var(--color-dark-surface)",
          "navy-deep": "var(--color-dark-bg)",
          bg: "var(--color-bg)",
          surface: "var(--color-surface)",
          ink: "var(--color-text)",
          muted: "var(--color-text-muted)",
          border: "var(--color-border)",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(8, 36, 43, 0.12)",
        glow: "0 0 40px -8px rgba(6, 182, 212, 0.3)",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.7" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "float-slow": "floatSlow 5s ease-in-out infinite",
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
