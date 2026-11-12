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
      fontSize: {
        "display-2xl": ["clamp(2.75rem, 6vw + 1rem, 5.5rem)", { lineHeight: "1.08", letterSpacing: "-0.03em" }],
        "display-xl": ["clamp(2.25rem, 4vw + 1rem, 4rem)", { lineHeight: "1.12", letterSpacing: "-0.025em" }],
        "display-lg": ["clamp(1.75rem, 3vw + 0.5rem, 3rem)", { lineHeight: "1.18", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(1.35rem, 2vw + 0.5rem, 2.25rem)", { lineHeight: "1.25", letterSpacing: "-0.015em" }],
      },
      boxShadow: {
        subtle: "0 2px 10px rgba(43, 36, 16, 0.04)",
        card: "0 8px 24px -4px rgba(43, 36, 16, 0.08)",
        "card-hover": "0 20px 40px -8px rgba(43, 36, 16, 0.16)",
        dropdown: "0 15px 35px -5px rgba(43, 36, 16, 0.15)",
        tray: "0 -10px 40px rgba(43, 36, 16, 0.12)",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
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
        sheen: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        marquee: "marquee 35s linear infinite",
        "spin-slow": "spinSlow 20s linear infinite",
        sheen: "sheen 1.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
