/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./{app,components,lib,pages,hooks}/**/*.{html,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        pacifico: ["var(--font-pacifico)", "cursive"],
        courgette: ["var(--font-courgette)", "cursive"],
        heading: ["var(--font-pacifico)", "cursive"],
        body: ["var(--font-courgette)", "cursive"],
      },
    },
  },
  plugins: [],
}
