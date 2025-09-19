/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{html,js}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0f9f0",
          100: "#dcf2dc",
          500: "#22c55e",
          600: "#16a34a",
          900: "#14532d",
        },
        secondary: {
          50: "#fefce8",
          100: "#fef3c7",
          500: "#eab308",
          600: "#ca8a04",
        },
        background: {
          primary: "#ffffff",
          secondary: "#f8fafc",
          dark: "#1e293b",
        },
        text: {
          primary: "#1e293b",
          secondary: "#64748b",
          light: "#94a3b8",
        },
        success: "#10b981",
        warning: "#f59e0b",
        error: "#ef4444",
      },
    },
  },
  plugins: [],
};
