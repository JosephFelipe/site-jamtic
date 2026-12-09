import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';

export default defineConfig({
  site: 'https://josephfelipe.github.io',
  base: '/site-jamtic',
  integrations: [preact()],
  output: 'static',
});
