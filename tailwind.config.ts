import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FCFBF8",
        sage: "#EFF4F1",
        mist: "#D9E2DD",
        emeraldDeep: "#143D34",
        emeraldInk: "#0E2B25",
        emeraldHover: "#1D5246",
        gold: "#B5823B",
        goldSoft: "#D9B47A",
        goldHover: "#9A6D2E",
        ink: "#16221F",
        slateMuted: "#4B5B56",
        // legacy aliases
        alabaster: "#FCFBF8",
        linen: "#EFF4F1",
        sand: "#D9E2DD",
        taupe: "#B5823B",
        charcoal: "#143D34",
        muted: "#4B5B56",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
      },
      keyframes: {
        kenburns: {
          "0%": { transform: "scale(1.08) translate(0,0)" },
          "100%": { transform: "scale(1.18) translate(-1.5%, -1%)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(110%)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        pulseRing: {
          "0%": { transform: "scale(1)", opacity: "0.6" },
          "100%": { transform: "scale(1.9)", opacity: "0" },
        },
        scrollDot: {
          "0%": { transform: "translateY(0)", opacity: "1" },
          "100%": { transform: "translateY(14px)", opacity: "0" },
        },
      },
      animation: {
        kenburns: "kenburns 14s ease-out forwards",
        marquee: "marquee 38s linear infinite",
        rise: "rise 1s cubic-bezier(.2,.7,.2,1) both",
        fadeIn: "fadeIn .4s ease both",
        pulseRing: "pulseRing 2s ease-out infinite",
        scrollDot: "scrollDot 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
