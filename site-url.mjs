/**
 * The one place that reads SITE_URL. The Astro config, the output guard and
 * the browser test all use it, so they always agree on the public address.
 */
import { existsSync } from 'node:fs';

// Real environment variables, such as those set in CI, win over the file.
if (existsSync('.env')) process.loadEnvFile('.env');

const value = process.env.SITE_URL?.trim();
const url = value && URL.canParse(value) ? new URL(value) : undefined;

if (value && (url?.protocol !== 'https:' || url.search || url.hash)) {
  throw new Error(`SITE_URL must be an https address, such as https://example.com or https://name.github.io/repo. Received "${value}".`);
}

/** Origin of the public site, or undefined for a preview. @type {string | undefined} */
export const site = url?.origin;

/** Folder the site is served from, without a trailing slash. Empty at the root of a domain. */
export const base = url ? url.pathname.replace(/\/+$/, '') : '';

/** Adds the base folder and the trailing slash to a page path such as /faq. @param {string} path */
export const pagePath = (path) => {
  const [page, anchor] = path.split('#');
  return `${base}${page.replace(/\/*$/, '/')}${anchor ? `#${anchor}` : ''}`;
};
