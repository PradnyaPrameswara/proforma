const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/**
 * Turns a site path such as /faq into a link that works wherever the site is
 * hosted. Anchors on the current page are returned as they are.
 */
export const to = (path: string) => (path.startsWith('/') ? `${base}${path.replace(/\/*$/, '/')}` : path);

/** The same for a file in public/, which takes no trailing slash. */
export const file = (path: string) => `${base}${path}`;
