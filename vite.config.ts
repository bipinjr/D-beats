import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Link previews need an absolute URL. On Vercel it comes from the project's production domain;
// set SITE_URL to override (e.g. once a custom domain is live).
const siteUrl = (site: string): Plugin => ({ name: 'site-url', transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', site) });

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const site = env.SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : '');
  return { plugins: [react(), tailwindcss(), siteUrl(site)] };
});
