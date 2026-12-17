'use client';

import { useState } from 'react';
import { assetSrc } from '@/lib/base-path';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
}

// Plain <img> with the GitHub Pages basePath baked into src. Static export
// friendly: nothing rewrites the markup at build time.
export default function SafeImage({ src, alt, className }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={`${alt} (image unavailable)`}
        className="flex h-full w-full items-center justify-center bg-[var(--paper-2)] p-4 text-center text-xs text-[var(--muted)]"
      >
        Image unavailable
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- plain <img> bakes in the basePath; next/image unoptimized drops it under configure-pages
    <img
      src={assetSrc(src)}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
      draggable={false}
    />
  );
}
