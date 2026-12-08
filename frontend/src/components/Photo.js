import { useState } from 'react';

// Shows a real photo from /images/photos/. Until that file exists, falls back to the
// existing illustration so the layout never shows a broken image.
export default function Photo({ name, fallback, alt, className, eager = false }) {
  const [src, setSrc] = useState(`/images/photos/${name}`);
  return (
    <img src={src} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'}
      onError={() => { if (fallback && src !== fallback) setSrc(fallback); }} />
  );
}
