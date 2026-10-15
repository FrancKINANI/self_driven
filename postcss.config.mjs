// Tailwind CSS v4 moved the PostCSS plugin into @tailwindcss/postcss, which also
// handles vendor prefixing (Lightning CSS), so autoprefixer is no longer needed.
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  }
}

export default config;
