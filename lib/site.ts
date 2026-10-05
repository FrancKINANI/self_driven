// Canonical deployed origin + basePath (GitHub Pages project site).
// Single source of truth for absolute URLs in the sitemap, RSS feed and JSON-LD.
export const SITE_URL = 'https://franckinani.github.io/self_driven';

/** Build an absolute URL from an in-site path. Tolerates a missing leading slash. */
export function absoluteUrl(path = '/'): string {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}
