import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        saffron: "#FF9933",
        "deep-red": "#8B0000",
        leaf: "#228B22",
        masala: {
          beige: "#FFF7E8",
          sand: "#F4E6CC",
          charcoal: "#1E1714",
          ink: "#2B1710"
        }
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Georgia", "Cambria", "Times New Roman", "serif"]
      },
      boxShadow: {
        soft: "0 20px 60px rgba(43, 23, 16, 0.10)",
        glow: "0 16px 50px rgba(255, 153, 51, 0.25)"
      },
      backgroundImage: {
        "spice-radial":
          "radial-gradient(circle at 20% 20%, rgba(255,153,51,.22), transparent 35%), radial-gradient(circle at 82% 10%, rgba(34,139,34,.14), transparent 30%), linear-gradient(135deg, #fff7e8 0%, #ffffff 52%, #f9ead3 100%)"
      }
    }
  },
  plugins: [forms]
};

export default config;
