// Resolves asset paths under the GitHub Pages basePath.
//
// NEXT_PUBLIC_BASE_PATH is set in CI (workflow env) to /self_driven; locally it
// is unset -> "". We bake the prefix into <img> srcs directly (plain <img>,
// not next/image) so nothing can strip it at build time — configure-pages
// rewrites next.config but not our markup.
const basePath =
  typeof process !== 'undefined' ? process.env.NEXT_PUBLIC_BASE_PATH || '' : '';

export function assetSrc(path: string): string {
  return `${basePath}${path.startsWith('/') ? path : `/${path}`}`;
}