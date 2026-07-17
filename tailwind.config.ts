import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      colors: {
        gold: {
          DEFAULT: "#F4C542",
          hover: "#e0b430",
          light: "rgba(244, 197, 66, 0.12)",
          lighter: "rgba(244, 197, 66, 0.06)",
          soft: "#FDF3D0",
        },
        cream: {
          DEFAULT: "#FAF9F6",
          light: "#FDFCFA",
          dark: "#F5F2ED",
        },
        charcoal: {
          DEFAULT: "#121212",
          soft: "#1A1A1A",
          light: "#2C2C2C",
          muted: "#3A3A3A",
        },
        grey: {
          subtle: "#E8E7E4",
          light: "#F3F2EF",
          soft: "#F5F5F7",
          medium: "#D4D2CE",
        },
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
      },
      borderRadius: {
        xl: "16px",
        "2xl": "24px",
        "3xl": "32px",
        "4xl": "40px",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(3.2rem, 6vw, 5.5rem)", { lineHeight: "1.02", letterSpacing: "-0.035em" }],
        "display-lg": ["clamp(2.8rem, 5vw, 4.5rem)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "heading-xl": ["clamp(2.2rem, 3.8vw, 3.5rem)", { lineHeight: "1.08", letterSpacing: "-0.025em" }],
        "heading-lg": ["clamp(1.8rem, 3vw, 2.8rem)", { lineHeight: "1.12", letterSpacing: "-0.02em" }],
        "heading-md": ["clamp(1.4rem, 2vw, 1.8rem)", { lineHeight: "1.2", letterSpacing: "-0.015em" }],
        "body-lg": ["1.125rem", { lineHeight: "1.7" }],
        "body-base": ["1rem", { lineHeight: "1.7" }],
        "body-sm": ["0.875rem", { lineHeight: "1.6" }],
        caption: ["0.75rem", { lineHeight: "1.5" }],
      },
      spacing: {
        "section-sm": "100px",
        "section-md": "140px",
        "section-lg": "180px",
        "section-xl": "220px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.92) translateY(20px)" },
          "100%": { opacity: "1", transform: "scale(1) translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "pulse-gold": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(244, 197, 66, 0.4)" },
          "50%": { boxShadow: "0 0 0 20px rgba(244, 197, 66, 0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "loader-progress": {
          "0%": { width: "0%" },
          "50%": { width: "70%" },
          "100%": { width: "100%" },
        },
      },
      transitionTimingFunction: {
        "premium": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fade-in 0.6s ease forwards",
        "scale-in": "scale-in 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 8s ease-in-out infinite",
        "pulse-gold": "pulse-gold 2s infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "spin-slow": "spin-slow 20s linear infinite",
      },
      boxShadow: {
        ambient: "0 10px 40px rgba(0, 0, 0, 0.03)",
        card: "0 20px 50px rgba(18, 18, 18, 0.04)",
        "card-hover": "0 30px 70px rgba(18, 18, 18, 0.08)",
        dark: "0 30px 60px rgba(0, 0, 0, 0.25)",
        glass: "0 8px 32px rgba(0, 0, 0, 0.06)",
        "glass-lg": "0 16px 48px rgba(0, 0, 0, 0.08)",
        gold: "0 8px 32px rgba(244, 197, 66, 0.15)",
        "gold-lg": "0 16px 48px rgba(244, 197, 66, 0.2)",
        inner: "inset 0 1px 0 rgba(255, 255, 255, 0.1)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gold-glow": "radial-gradient(ellipse at center, rgba(244, 197, 66, 0.15) 0%, transparent 70%)",
        "charcoal-glow": "radial-gradient(ellipse at center, rgba(18, 18, 18, 0.03) 0%, transparent 70%)",
        "noise": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
