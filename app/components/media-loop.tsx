'use client';

import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

// A silent loop that plays inline. Anyone who prefers reduced motion gets
// the poster frame instead, and so does the server render.
export default function MediaLoop({
  video,
  poster,
  alt,
  width,
  height,
}: {
  video: string;
  poster: string;
  alt: string;
  width: number;
  height: number;
}) {
  const reduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => true,
  );

  const frame = 'block w-full h-auto border border-border bg-surface';

  if (reduced) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={poster} alt={alt} width={width} height={height} className={frame} />;
  }

  return (
    <video
      src={video}
      poster={poster}
      width={width}
      height={height}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={alt}
      className={frame}
    />
  );
}
