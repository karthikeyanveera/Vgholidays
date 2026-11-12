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
        brand: {
          yellow: "#F5B700",
          "yellow-hover": "#E0A600",
          "yellow-light": "#FFF7D6",
          cream: "#FFF3C4",
          brown: "#2B2410",
          "brown-light": "#4A3F20",
          "brown-muted": "#6E6243",
          bg: "#FFFDF5",
          surface: "#FFFFFF",
          sand: "#F8F4EA",
          border: "#EADFC7",
          dark: "#1A1509",
        },
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 2px 10px rgba(43, 36, 16, 0.04)",
        card: "0 10px 30px -5px rgba(43, 36, 16, 0.08)",
        "card-hover": "0 20px 40px -10px rgba(43, 36, 16, 0.16)",
        dropdown: "0 15px 35px -5px rgba(43, 36, 16, 0.15)",
        hanging: "0 25px 50px -12px rgba(43, 36, 16, 0.18)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        sway: {
          "0%, 100%": { transform: "rotate(-1.5deg)" },
          "50%": { transform: "rotate(1.5deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        marquee: "marquee 35s linear infinite",
        "spin-slow": "spinSlow 20s linear infinite",
        sway: "sway 4s ease-in-out infinite",
        float: "float 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;

