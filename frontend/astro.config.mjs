import { defineConfig } from 'astro/config';

const base = process.env.NEXT_PUBLIC_BASE_PATH || '/';

export default defineConfig({
  site: 'https://mdasifinit.github.io',
  base,
  output: 'static',
  outDir: './out',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'never',
  },
});
