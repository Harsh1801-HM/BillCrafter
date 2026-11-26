/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#111827", // Deep Navy
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#E2E8F0",
          800: "#1E293B",
          900: "#111827"
        },
        secondary: {
          DEFAULT: "#2563EB", // Electric Blue
          light: "#3B82F6",
          dark: "#1D4ED8"
        },
        accent: {
          DEFAULT: "#14B8A6", // Teal
          light: "#2DD4BF",
          dark: "#0F766E"
        },
        surface: "#FFFFFF",
        background: "#F8FAFC",
        textPrimary: "#111827",
        textSecondary: "#64748B",
        border: "#E2E8F0",
        danger: "#EF4444",
        success: "#10B981",
        warning: "#F59E0B"
      }
    }
  },
  plugins: []
};
