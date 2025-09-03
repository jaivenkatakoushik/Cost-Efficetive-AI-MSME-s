
import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px'
      }
    },
    extend: {
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        inter: ['Inter', 'sans-serif']
      },
      colors: {
        primary: {
          DEFAULT: '#8B5CF6',
        },
        accent: {
          DEFAULT: '#0EA5E9',
        },
        card: {
          DEFAULT: 'rgba(255,255,255,0.9)',
        },
        glass: {
          DEFAULT: 'rgba(255,255,255,0.15)',
        },
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(31, 38, 135, 0.15)",
        card: "0 2px 8px 0 rgba(110,120,150,0.07)"
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      animation: {
        'fade-in': 'fade-in 0.5s cubic-bezier(0.33,1,0.68,1) both',
      }
    }
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
