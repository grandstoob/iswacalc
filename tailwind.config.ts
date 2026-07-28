import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#0d0f17",
        foreground: "#f1f3f4",
        casio: {
          blue: "#2962ff",
          "blue-hover": "#1e53e5",
          gold: "#ffd700",
          silver: "#4b5563",
          bg: "#0d0f17",
          card: "#161b26",
          border: "#262f40",
          accent: "#38bdf8",
        },
      },
      boxShadow: {
        "key-blue": "0 3px 0 #0d47a1",
        "key-blue-active": "0 1px 0 #0d47a1",
        "key-silver": "0 3px 0 #1f2937",
        "key-silver-active": "0 1px 0 #1f2937",
        "key-default": "0 3px 0 #111827",
        "key-default-active": "0 1px 0 #111827",
        "glow-blue": "0 0 25px -5px rgba(41, 98, 255, 0.4)",
      },
    },
  },
  plugins: [],
};
export default config;
