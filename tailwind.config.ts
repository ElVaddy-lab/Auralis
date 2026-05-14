import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        auralis: {
          black: "#050505",
          ink: "#F4F1E8",
          accent: "#D6FF72",
          panel: "#111111",
          line: "rgba(244, 241, 232, 0.14)",
          muted: "rgba(244, 241, 232, 0.62)",
        },
      },
      fontFamily: {
        sans: ['"Space Grotesk"', "Inter", "sans-serif"],
        serif: ['"Instrument Serif"', "serif"],
      },
      keyframes: {
        "grid-drift": {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "100%": { transform: "translate3d(0, 72px, 0)" },
        },
        "mask-drift": {
          "0%, 100%": { transform: "translate3d(-2%, -1%, 0) rotate(0deg)" },
          "50%": { transform: "translate3d(2%, 1%, 0) rotate(1deg)" },
        },
        "scroll-dot": {
          "0%": { transform: "translateY(0)", opacity: "0" },
          "18%": { opacity: "1" },
          "80%": { opacity: "1" },
          "100%": { transform: "translateY(46px)", opacity: "0" },
        },
      },
      animation: {
        "grid-drift": "grid-drift 7s linear infinite",
        "mask-drift": "mask-drift 16s ease-in-out infinite",
        "scroll-dot": "scroll-dot 1.7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
