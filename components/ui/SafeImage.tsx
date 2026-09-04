'use client';

import { useState } from 'react';
import { assetSrc } from '@/lib/base-path';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  fill?: boolean;
}

// Plain <img> with the GitHub Pages basePath baked into src. Static export
// friendly: nothing rewrites the markup at build time, and unoptimized local
// PNGs need no next/image machinery.
export default function SafeImage({ src, alt, className, fill = true }: SafeImageProps) {
  const [hidden, setHidden] = useState(false);

  if (hidden) return null;

  return (
    // eslint-disable-next-line @next/next/no-img-element -- plain <img> bakes in the basePath; next/image unoptimized breaks under configure-pages
    <img
      src={assetSrc(src)}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setHidden(true)}
      className={`${fill ? 'absolute inset-0 h-full w-full object-cover' : 'block'} ${className ?? ''}`}
      draggable={false}
    />
  );
}