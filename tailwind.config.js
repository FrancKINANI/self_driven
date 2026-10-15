/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./{app,components,lib,pages,hooks}/**/*.{html,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
        maple: ["var(--font-maple-mono)", "ui-monospace", "SF Mono", "Monaco", "Inconsolata", "Cascadia Mono", "monospace"],
        heading: ["var(--font-maple-mono)", "ui-monospace", "SF Mono", "Monaco", "Inconsolata", "Cascadia Mono", "monospace"],
        body: ["var(--font-sans)", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
      },
      // Tailwind v4 replaced the default palette with oklch values, which shifts
      // the rendered colours (e.g. orange-400 #fb923c -> #ff8805, sky-400 #38bdf8
      // -> #00bdff). These are the exact v3.4 sRGB values the theme was designed
      // with, pinned so the v4 upgrade does not change how the site looks.
      colors: {
        gray: {
          200: "#e5e7eb",
          300: "#d1d5db",
          400: "#9ca3af",
          500: "#6b7280",
          600: "#4b5563",
          700: "#374151",
          800: "#1f2937",
        },
        orange: {
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
        },
        amber: { 400: "#fbbf24" },
        blue: { 600: "#2563eb", 700: "#1d4ed8" },
        emerald: { 400: "#34d399" },
        fuchsia: { 500: "#d946ef" },
        green: { 400: "#4ade80", 600: "#16a34a", 700: "#15803d" },
        rose: { 400: "#fb7185", 500: "#f43f5e" },
        sky: { 400: "#38bdf8" },
      },
    },
  },
  plugins: [],
};
