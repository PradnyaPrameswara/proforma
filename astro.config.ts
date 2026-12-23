import { defineConfig, envField } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { base, pagePath, site } from './site-url.ts';

if (!site && process.argv.includes('build')) {
  console.warn('SITE_URL is not set: building a preview for the root of a domain, without canonical links or sitemap.');
}

export default defineConfig({
  ...(site && { site }),
  base: base || '/',
  // Hosts serve each page from a folder. Linking with the slash avoids a redirect.
  trailingSlash: 'always',
  env: {
    schema: {
      ALLOW_INDEXING: envField.boolean({ context: 'server', access: 'public', default: false }),
    },
  },
  integrations: [
    react(),
    // The style guide is internal, so it stays out of the sitemap.
    ...(site ? [sitemap({ filter: (page) => !page.endsWith('/style-guide/') })] : []),
  ],
  image: {
    layout: 'constrained',
    breakpoints: [480, 800, 1200, 1600, 1920],
  },
  markdown: {
    processor: satteri({
      mdastPlugins: [
        {
          // Markdown links are written as /faq, like the ones in components.
          name: 'site-links',
          link(node, context) {
            if (node.url.startsWith('/')) context.setField(node, 'url', pagePath(node.url));
          },
        },
      ],
    }),
  },
  vite: { plugins: [tailwindcss()] },
});
