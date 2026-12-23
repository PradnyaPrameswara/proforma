import { existsSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Astro does not load .env files for its own config. Real environment
// variables, such as those set by a host, win over the file.
if (existsSync('.env')) process.loadEnvFile('.env');

/**
 * SITE_URL is the only source for the public address. Canonical links, social
 * image URLs, the sitemap and robots.txt all read it through Astro's `site`.
 */
function readSiteUrl() {
  const value = process.env.SITE_URL?.trim();
  if (!value) {
    if (process.argv.includes('build')) {
      console.warn('SITE_URL is not set: building a preview without canonical links or sitemap, closed to search engines.');
    }
    return undefined;
  }
  const url = URL.canParse(value) ? new URL(value) : undefined;
  if (url?.protocol !== 'https:' || url.href !== `${url.origin}/`) {
    throw new Error(`SITE_URL must be an https address without a path, such as https://example.com. Received "${value}".`);
  }
  return url.origin;
}

const site = readSiteUrl();

export default defineConfig({
  site,
  integrations: [
    react(),
    // The style guide is marked noindex, so it stays out of the sitemap too.
    ...(site ? [sitemap({ filter: (page) => !page.endsWith('/style-guide/') })] : []),
  ],
  image: {
    layout: 'constrained',
    breakpoints: [480, 800, 1200, 1600, 1920],
  },
  vite: { plugins: [tailwindcss()] },
});
