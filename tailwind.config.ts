import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        gold: {
          50: "hsl(40 60% 97%)",
          100: "hsl(40 55% 92%)",
          200: "hsl(39 55% 82%)",
          300: "hsl(38 60% 70%)",
          400: "hsl(38 70% 58%)",
          500: "hsl(38 85% 45%)",
          600: "hsl(35 85% 38%)",
          700: "hsl(32 80% 32%)",
          800: "hsl(28 75% 26%)",
          900: "hsl(25 70% 22%)",
        },
        burgundy: {
          50: "hsl(350 40% 97%)",
          100: "hsl(350 40% 92%)",
          200: "hsl(350 40% 82%)",
          300: "hsl(350 42% 65%)",
          400: "hsl(350 45% 45%)",
          500: "hsl(350 45% 35%)",
          600: "hsl(350 45% 25%)",
          700: "hsl(350 45% 20%)",
          800: "hsl(350 45% 15%)",
          900: "hsl(350 45% 10%)",
        },
        earth: {
          50: "hsl(150 20% 97%)",
          100: "hsl(150 25% 92%)",
          200: "hsl(150 28% 80%)",
          300: "hsl(150 30% 60%)",
          400: "hsl(150 32% 45%)",
          500: "hsl(150 35% 30%)",
          600: "hsl(150 35% 25%)",
          700: "hsl(150 35% 20%)",
          800: "hsl(150 35% 15%)",
          900: "hsl(150 35% 10%)",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "typing-blink": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "typing-blink": "typing-blink 1s step-end infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
