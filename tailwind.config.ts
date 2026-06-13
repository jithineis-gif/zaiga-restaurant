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
        saffron: "#E8560A",
        crimson: "#C0392B",
        mustard: "#F0A500",
        charcoal: "#1A1A1A",
        "warm-white": "#FAF7F2",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-dm-sans)", "sans-serif"],
      },
      animation: {
        "spin-slow": "spin 3s linear infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
      },
      boxShadow: {
        "glow-saffron": "0 0 30px rgba(232, 86, 10, 0.4)",
        "glow-crimson": "0 0 30px rgba(192, 57, 43, 0.4)",
        "glow-mustard": "0 0 30px rgba(240, 165, 0, 0.5)",
        "street": "4px 4px 0px #1A1A1A",
      },
    },
  },
  plugins: [],
};

export default config;
