import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class", "[data-disabled-dark='true']"],
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1280px" },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        display: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
      },
      colors: {
        // Primary brand — emerald green (EduLe-style)
        brand: {
          50: "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          300: "#6ee7b7",
          400: "#34d399",
          500: "#10b981",
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#064e3b",
          950: "#022c22",
        },
        // Soft surface — pale mint for nav/hero
        mint: {
          50: "#f1faf4",
          100: "#e5f3ea",
          200: "#cfe9d8",
          300: "#a9d6b8",
          400: "#7ec094",
          500: "#5aa674",
        },
        // Warm accent — amber/orange for decorative scribbles + ratings
        accent: {
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
        },
        ink: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
          950: "#020617",
        },
      },
      backgroundImage: {
        "grad-brand":
          "linear-gradient(135deg, #10b981 0%, #059669 60%, #047857 100%)",
        "grad-warm":
          "linear-gradient(135deg, #fb923c 0%, #f97316 50%, #ea580c 100%)",
        "grad-soft":
          "linear-gradient(135deg, rgba(16,185,129,0.10) 0%, rgba(52,211,153,0.10) 50%, rgba(249,115,22,0.08) 100%)",
        "grad-mesh":
          "radial-gradient(at 18% 10%, rgba(16,185,129,0.18) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(52,211,153,0.18) 0px, transparent 50%), radial-gradient(at 70% 85%, rgba(249,115,22,0.16) 0px, transparent 50%)",
      },
      boxShadow: {
        glow: "0 20px 60px -10px rgba(16,185,129,0.35)",
        soft: "0 10px 40px -10px rgba(15,23,42,0.12)",
        card: "0 8px 30px -8px rgba(15,23,42,0.12)",
        ring: "0 0 0 8px rgba(16,185,129,0.12)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-12px) rotate(2deg)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(-20px) translateX(10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.95)", opacity: "0.7" },
          "70%": { transform: "scale(1.3)", opacity: "0" },
          "100%": { transform: "scale(0.95)", opacity: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        gradient: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "floatSlow 10s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "pulse-ring": "pulseRing 2s cubic-bezier(0.4,0,0.6,1) infinite",
        marquee: "marquee 30s linear infinite",
        gradient: "gradient 8s ease infinite",
        wiggle: "wiggle 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
