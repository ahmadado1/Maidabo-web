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
        navy: {
          DEFAULT: "#1a3a8f",
          deep: "#0f2666",
          soft: "#3d6bc4",
        },
        sky: {
          DEFAULT: "#4fa8e0",
          soft: "#e8f4fb",
        },
        leaf: {
          DEFAULT: "#2e8b3c",
          soft: "#e8f5ea",
        },
        sun: {
          DEFAULT: "#e8b923",
          soft: "#fff8e0",
        },
        sand: {
          DEFAULT: "#f7f3ec",
          warm: "#efe8dc",
          deep: "#d4c4a8",
        },
        ink: {
          DEFAULT: "#2a2a2a",
          muted: "#5c5c5c",
          light: "#7a7a7a",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        prose: "40rem",
        content: "72rem",
      },
      borderRadius: {
        soft: "1.25rem",
        pill: "9999px",
      },
      boxShadow: {
        soft: "0 8px 30px rgba(15, 38, 102, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
