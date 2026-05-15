import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#070b14",
        card: "#0f172a",
        primary: "#3b82f6",
        accent: "#22d3ee"
      }
    }
  },
  plugins: []
} satisfies Config;
