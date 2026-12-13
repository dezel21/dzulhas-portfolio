'use client';
import Image, { type ImageProps } from 'next/image';
import { useEffect, useRef, useState } from 'react';

/** next/image with a styled Cobalt Grid placeholder on error (PRD §7.3). */
export default function SafeImage({
  fallbackLabel,
  className = '',
  ...props
}: ImageProps & { fallbackLabel: string }) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Catch errors that fired before hydration (onError not yet attached).
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={typeof props.alt === 'string' && props.alt ? props.alt : fallbackLabel}
        className={`grid-placeholder flex items-center justify-center p-4 text-center ${className}`}
        style={{ aspectRatio: `${props.width} / ${props.height}` }}
      >
        <span className="font-mono text-xs text-muted">{fallbackLabel}</span>
      </div>
    );
  }
  // eslint-disable-next-line jsx-a11y/alt-text
  return <Image {...props} ref={imgRef} className={className} onError={() => setFailed(true)} />;
}
