import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FEFBEA", // elegant sacred light yellow background
        cream: "#F8F0CB", // soft golden light yellow accent
        gold: {
          DEFAULT: "#C8912F",
          light: "#F2C766",
          deep: "#85591A",
          metallic: "#D4AF37",
          glow: "#FFE49E",
        },
        navy: {
          DEFAULT: "#0B1A30",
          header: "#0D1E38",
          deep: "#071120",
          soft: "#14284B",
          darkest: "#040913",
        },
        maroon: {
          DEFAULT: "#0B1A30",
          deep: "#071120",
          soft: "#14284B",
          darkest: "#040913",
        },
        plum: {
          DEFAULT: "#0B1A30",
          deep: "#071120",
          soft: "#14284B",
          darkest: "#040913",
        },
        whatsapp: {
          DEFAULT: "#25D366",
          dark: "#128C7E",
          hover: "#20BA56",
          light: "#DCF8C6",
        },
        charcoal: "#2E2E2E",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: { prose: "68ch" },
      boxShadow: {
        soft: "0 18px 50px -24px rgba(11,26,48,0.28)",
        gold: "0 10px 30px -12px rgba(200,145,47,0.45)",
        "gold-glow": "0 0 35px -5px rgba(242,199,102,0.35)",
        "whatsapp-glow": "0 8px 25px -4px rgba(37,211,102,0.45)",
        luxury: "0 20px 60px -15px rgba(7,17,32,0.5)",
      },
      animation: {
        "spin-slow": "spin 35s linear infinite",
        "pulse-subtle": "pulseSubtle 3s ease-in-out infinite",
        "float": "float 5s ease-in-out infinite",
        "shimmer": "shimmer 2.5s infinite linear",
      },
      keyframes: {
        pulseSubtle: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.03)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
