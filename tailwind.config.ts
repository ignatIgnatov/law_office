import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#B89E6A", // Dark Gold
          hover: "#A38B5A",
        },
        secondary: "#333333", // Graphite Gray
        "brand-background": "#FDFCF9", // Warm White
      },
      fontFamily: {
        sans: ["var(--font-manrope)"],
        serif: ["var(--font-cormorant)"],
      },
    },
  },
  plugins: [],
};

export default config;
