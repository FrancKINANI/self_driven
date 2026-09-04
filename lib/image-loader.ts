// Custom loader for next/image, configured in next.config.mjs via
// `images.loader = 'custom'` + `images.loaderFile`.
//
// On GitHub Pages the site is served under /self_driven, which CI injects via
// the NEXT_PUBLIC_BASE_PATH env var. The loader prepends it to every image src,
// so /covers/... becomes /self_driven/covers/... in production, while staying
// root-relative in local dev (env var unset -> basePath "").
const basePath =
  typeof process !== 'undefined' ? process.env.NEXT_PUBLIC_BASE_PATH || '' : '';

interface LoaderArgs {
  src: string;
  width?: number;
  quality?: number;
}

export default function imageLoader({ src }: LoaderArgs): string {
  return `${basePath}${src.startsWith('/') ? src : `/${src}`}`;
}