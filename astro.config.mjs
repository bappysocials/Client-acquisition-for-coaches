// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // TODO: confirm your live domain (used for canonical URLs, social image and sitemap).
  site: 'https://bappysocials.com',
  // Keep whitespace between inline elements exactly as written in templates.
  compressHTML: false,
  vite: {
    plugins: [tailwindcss()],
  },
});
