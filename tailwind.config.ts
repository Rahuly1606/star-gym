import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#050505",
          2: "#0B0B0B",
          card: "#121212",
          elevated: "#191919",
        },
        accent: {
          DEFAULT: "#F0442E",
          hover: "#FF553F",
        },
        fg: {
          DEFAULT: "#FFFFFF",
          2: "#A0A0A0",
          muted: "#666666",
        },
        line: "rgba(255,255,255,0.10)",
        strong: "rgba(255,255,255,0.22)",
      },
      borderColor: {
        DEFAULT: "rgba(255,255,255,0.10)",
        line: "rgba(255,255,255,0.10)",
        strong: "rgba(255,255,255,0.22)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.045em",
        editorial: "-0.03em",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-out-expo": "cubic-bezier(0.87, 0, 0.13, 1)",
      },
      screens: {
        "3xl": "1920px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
