import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        "midnight-green": "#eff6ff",
        "aurora-cyan": "#0284c7",
        "signal-lime": "#2563eb",
        "solar-gold": "#60a5fa",
        "plasma-rose": "#1d4ed8",
        porcelain: "#f7fbff"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-space)", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 18px 44px rgba(37, 99, 235, 0.2)",
        lift: "0 24px 80px rgba(15, 65, 132, 0.14)"
      },
      backgroundImage: {
        "studio-grid":
          "linear-gradient(rgba(37,99,235,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.08) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
