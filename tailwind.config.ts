import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg:     "#F7F5F0",
        card:   "#EFECEA",
        border: "#E0DDD6",
        ink:    "#0D0D0D",
        dim:    "#6B6B6B",
        lo:     "#A8A49E",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
