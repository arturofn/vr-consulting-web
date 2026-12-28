import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

const isGitHubPages =
  process.env.GITHUB_ACTIONS === 'true' || process.env.BUILD_TARGET === 'gh-pages';

export default defineConfig({
  site: isGitHubPages ? 'https://arturofn.github.io' : 'https://www.vrconsulting.pe',
  base: isGitHubPages ? '/vr-consulting-web' : '/',
  integrations: [tailwind()],
});
