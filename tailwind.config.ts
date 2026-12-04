import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "rgb(var(--c-paper) / <alpha-value>)",
        latte: "rgb(var(--c-latte) / <alpha-value>)",
        oat: "rgb(var(--c-oat) / <alpha-value>)",
        espresso: "rgb(var(--c-espresso) / <alpha-value>)",
        caramel: "rgb(var(--c-caramel) / <alpha-value>)",
        terracotta: "rgb(var(--c-terracotta) / <alpha-value>)",
        ink: "rgb(30 19 12)",
      },
      fontFamily: {
        display: ['"Archivo Black"', '"Space Grotesk"', "system-ui", "sans-serif"],
        grotesk: ['"Space Grotesk"', "system-ui", "sans-serif"],
        serif: ['"Fraunces"', "Georgia", "serif"],
        mono: ['"Space Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        hard: "6px 6px 0 0 rgb(var(--c-shadow))",
        "hard-lg": "10px 10px 0 0 rgb(var(--c-shadow))",
        "hard-caramel": "6px 6px 0 0 rgb(var(--c-caramel))",
      },
    },
  },
  plugins: [],
} satisfies Config;
