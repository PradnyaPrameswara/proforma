import type { APIRoute } from 'astro';
import { ALLOW_INDEXING } from 'astro:env/server';
import { file } from '../lib/url';

/**
 * Crawling stays allowed even while indexing is off: a crawler has to open a
 * page to see its noindex tag. The sitemap is only announced once it is on.
 */
export const GET: APIRoute = ({ site }) =>
  new Response(
    `User-agent: *\nAllow: /\n${ALLOW_INDEXING && site ? `\nSitemap: ${new URL(file('/sitemap-index.xml'), site).href}\n` : ''}`,
  );
