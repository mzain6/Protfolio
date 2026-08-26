import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Space Grotesk", "Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "Menlo", "Monaco", "Consolas", "monospace"]
      },
      colors: {
        theme: {
          bg: "#5d75f0",
          gradientFrom: "#506bf0",
          gradientVia: "#667ef8",
          gradientTo: "#889af8",
          navy: "#0a192f",
          darkBtn: "#0f172a",
          coral: "#ff4d30",
          coralHover: "#ff3413",
          lightBg: "#f4f7fc",
          card: "#ffffff",
          textDark: "#1e293b",
          textMuted: "#64748b",
          accentBlue: "#3b82f6"
        }
      },
      boxShadow: {
        badge: "0 10px 30px rgba(0, 0, 0, 0.12)",
        card: "0 12px 36px rgba(15, 23, 42, 0.08)",
        "card-hover": "0 20px 48px rgba(15, 23, 42, 0.14)",
        "dark-btn": "0 10px 25px rgba(15, 23, 42, 0.25)",
        "coral-btn": "0 10px 25px rgba(255, 77, 48, 0.35)"
      },
      animation: {
        "spin-slow": "spin 20s linear infinite",
        float: "float 4s ease-in-out infinite",
        "float-delayed": "float 4s ease-in-out 2s infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
