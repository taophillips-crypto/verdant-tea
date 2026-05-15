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
        background: "#FAF8F3",
        primary: {
          DEFAULT: "#2C5F2E",
          foreground: "#FFFFFF",
        },
        accent: {
          DEFAULT: "#8B6914",
          foreground: "#FFFFFF",
        },
        muted: {
          DEFAULT: "#6B6B6B",
          foreground: "#1A1A1A",
        },
        border: "#E8E2D9",
        ink: "#1A1A1A",
      },
      fontFamily: {
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
