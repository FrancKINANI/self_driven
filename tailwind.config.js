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
    },
  },
  plugins: [],
}