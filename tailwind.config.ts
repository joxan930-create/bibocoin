import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bibo: {
          primary: "#9333EA",
          bright: "#A855F7",
          dark: "#090611",
          card: "#171020",
          secondary: "#21152E",
          muted: "#A89BB8",
        },
      },
      boxShadow: {
        glow: "0 0 24px -4px rgba(147, 51, 234, 0.45)",
        "glow-sm": "0 0 12px -2px rgba(168, 85, 247, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
