import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://arturofn.github.io',
  base: '/vr-consulting-web',
  integrations: [tailwind()],
});