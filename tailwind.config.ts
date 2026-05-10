import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-syne)", "sans-serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      colors: {
        bg: "#050508",
        surface: "#0d0d14",
        "surface-2": "#13131e",
        "surface-3": "#1a1a28",
        border: "rgba(255,255,255,0.07)",
        "accent-blue": "#00C8FF",
        "accent-violet": "#8B5CF6",
        "accent-cyan": "#06FFF0",
        "text-primary": "#F0F0FF",
        "text-secondary": "rgba(240,240,255,0.58)",
        "text-muted": "rgba(240,240,255,0.32)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "glow-blue":
          "radial-gradient(ellipse at center, rgba(0,200,255,0.15) 0%, transparent 70%)",
        "glow-violet":
          "radial-gradient(ellipse at center, rgba(139,92,246,0.15) 0%, transparent 70%)",
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite",
        "pulse-ring": "pulseRing 2.5s cubic-bezier(0,0,0.2,1) infinite",
        "dash-flow": "dashFlow 1.8s linear infinite",
        "dash-flow-slow": "dashFlow 3s linear infinite",
        "fade-up": "fadeUp 0.6s ease forwards",
        "gradient-shift": "gradientShift 8s ease infinite",
        "spin-slow": "spin 12s linear infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        pulseRing: {
          "0%": { transform: "scale(1)", opacity: "1" },
          "100%": { transform: "scale(2.2)", opacity: "0" },
        },
        dashFlow: {
          to: { strokeDashoffset: "-24" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        shimmer: {
          from: { backgroundPosition: "-200% center" },
          to: { backgroundPosition: "200% center" },
        },
      },
      boxShadow: {
        "glow-blue": "0 0 40px rgba(0,200,255,0.2), 0 0 80px rgba(0,200,255,0.08)",
        "glow-violet":
          "0 0 40px rgba(139,92,246,0.2), 0 0 80px rgba(139,92,246,0.08)",
        "glow-sm": "0 0 20px rgba(0,200,255,0.15)",
        card: "0 1px 0 rgba(255,255,255,0.06), 0 20px 60px rgba(0,0,0,0.4)",
      },
    },
  },
  plugins: [],
};

export default config;
