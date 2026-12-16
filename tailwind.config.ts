import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.ts"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0908",
        coal: "#14110d",
        gold: "#c9a227",
        "gold-soft": "#e5c766",
        cream: "#f3ead8",
        muted: "#b8ab90",
        teal: "#1f7a72",
        ember: "#a31621",
        saffron: "#e07b24",
        navy: "#1d3f7a",
      },
      fontFamily: {
        display: ["Georgia", "Times New Roman", "serif"],
        body: ["system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
