import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Brand = Gold (from the logo)
        brand: {
          50: "#FFF7D6",
          100: "#FCEEB8",
          200: "#F6DD7B",
          300: "#EACB4E",
          400: "#D4AF37",
          500: "#AE9133",
          600: "#8D7119",
          700: "#6B5201",
          800: "#4A3A00",
          900: "#2E2200"
        },
        // Game palette (UI + map)
        mine: {
          parchment: "#EBE8DD",
          sand: "#C2B897",
          ink: "#0B1F3B",
          charcoal: "#2C2F36",
          sky: "#3FA9F5",
          emerald: "#2DBE7F",
          amber: "#F59E0B",
          coral: "#E76F51",
          purple: "#7B61FF",
          brown: "#6B5201"
        }
      },
      boxShadow: {
        card: "0 10px 30px rgba(11,31,59,0.14)"
      }
    }
  },
  plugins: []
} satisfies Config;

