import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Mistral-inspired colors for modern tech-retro theme
        background: "var(--background)",
        foreground: "var(--foreground)",
        mistral: {
          orange: "#FF6B35",
          dark: "#1A1A1A",
          gray: "#2D2D2D",
        },
      },
      fontFamily: {
        monospace: ["var(--font-mono)", "monospace"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
