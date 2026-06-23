import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "rgb(var(--border) / <alpha-value>)",
        background: "rgb(var(--background) / <alpha-value>)",
        foreground: "rgb(var(--foreground) / <alpha-value>)",
        card: {
          DEFAULT: "rgb(var(--card) / <alpha-value>)",
          foreground: "rgb(var(--card-foreground) / <alpha-value>)",
        },
        suit: {
          home: "rgb(var(--brand-home) / <alpha-value>)",
          out: "rgb(var(--brand-out) / <alpha-value>)",
          caregiving: "rgb(var(--brand-caregiving) / <alpha-value>)",
          magic: "rgb(var(--brand-magic) / <alpha-value>)",
          wild: "rgb(var(--brand-wild) / <alpha-value>)",
          unicorn: "rgb(var(--brand-unicorn) / <alpha-value>)",
        },
      },
      borderRadius: {
        DEFAULT: "var(--radius)",
      },
    },
  },
  plugins: [],
};

export default config;
