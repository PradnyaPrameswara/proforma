import type { APIRoute } from 'astro';

/** Without SITE_URL the build is a preview, so search engines are kept out. */
export const GET: APIRoute = ({ site }) =>
  new Response(
    site
      ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`
      : 'User-agent: *\nDisallow: /\n',
  );
