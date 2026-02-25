import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FAFAFA",
        "bg-primary": "#FAFAFA",
        "bg-secondary": "#F0F0F0",
        "bg-dark": "#0A0A0A",
        "text-primary": "#1A1A1A",
        "text-secondary": "#6B6B6B",
        "text-inverse": "#FAFAFA",
        accent: "#1E3A5F",
        "accent-hover": "#2A4F7A",
        border: "#E0E0E0",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        sm: "2px",
      },
      animation: {
        fadeIn: "fadeIn 0.3s ease",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
