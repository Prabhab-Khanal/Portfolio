// postcss.config.cjs
module.exports = {
  plugins: {
    "@tailwindcss/postcss": {}, // ← use the v4 PostCSS plugin
    autoprefixer: {},
  },
};
