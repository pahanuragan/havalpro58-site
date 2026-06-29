import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        carbon: "#03070a",
        panel: "#071015",
        line: "rgba(255,255,255,0.12)",
        danger: "#ef1f1f"
      },
      boxShadow: {
        glow: "0 18px 70px rgba(0, 153, 255, 0.13)"
      }
    }
  },
  plugins: []
};

export default config;
