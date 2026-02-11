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

        // NEW: Brand colors
        brand: {
          primary: "#F29422",      // 橙红色
          secondary: "#F26B1D",    // 深橙色
          tertiary: "#F2561D",     // 橙红色
          error: "#F22F1D",       // 红橙色
        },

        // NEW: Text colors
        text: {
          primary: "#260404",     // 深紫黑
          secondary: "#5a5050",   // 中灰
          tertiary: "#8a8080",    // 浅灰
        },

        // NEW: Background colors
        bg: {
          primary: "#FFFFFF",      // 白色（主内容）
          secondary: "#d9d6d0",  // 浅灰紫（次要背景）
          dark: "#260404",       // 深紫黑（深色主题）
        },

        // Updated legacy colors
        mistral: {
          orange: "#F29422",  // Updated
          dark: "#260404",    // Updated
          gray: "#5a5050",   // Updated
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
