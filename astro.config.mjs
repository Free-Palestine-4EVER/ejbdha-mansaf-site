// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages PROJECT site: https://Free-Palestine-4EVER.github.io/ejbdha-mansaf-site/
export default defineConfig({
  site: 'https://Free-Palestine-4EVER.github.io',
  base: '/ejbdha-mansaf-site/',
  output: 'static',
  trailingSlash: 'always',
  build: {
    inlineStylesheets: 'auto',
  },
  image: {
    // local photos only, no remote domains
    remotePatterns: [],
  },
});
