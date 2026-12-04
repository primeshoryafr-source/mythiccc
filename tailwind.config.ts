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
        background: {
          primary: "#09090B",
          surface: "#111114",
        },
        brand: {
          primary: "#6C3CE9",
          secondary: "#2B59FF",
        },
        text: {
          primary: "#F4F4F5",
          secondary: "#A1A1AA",
        },
      },
    },
  },
  plugins: [],
};
export default config;
