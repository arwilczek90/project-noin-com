// @ts-check
import { defineConfig } from 'astro/config';

// Static site (default output). No SSR adapter needed — Cloudflare Pages serves dist/ directly.
export default defineConfig({
  site: 'https://project-noin.com',
});
