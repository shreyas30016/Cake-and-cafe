import { useEffect, useRef, useState } from 'react';
import { DEMO_IMAGES, type DemoImageKey } from '../../data/images';

export interface DemoImageProps {
  imageKey: DemoImageKey;
  label?: string;
  altOverride?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  sizes?: string;
  onBroken?: () => void;
  iconKind?: 'cake' | 'drink' | 'food';
}

export function DemoImage({
  imageKey,
  altOverride,
  className = '',
  loading = 'eager',
  fetchPriority,
  sizes = '(max-width: 767px) 92vw, 45vw',
  onBroken,
}: DemoImageProps) {
  const asset = DEMO_IMAGES[imageKey];
  const imgRef = useRef<HTMLImageElement>(null);
  const isPriorityHigh = fetchPriority === 'high';
  const [loaded, setLoaded] = useState(isPriorityHigh);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const el = imgRef.current;
    if (isPriorityHigh || (el && el.complete && el.naturalWidth > 0)) {
      setLoaded(true);
    }
  }, [imageKey, isPriorityHigh]);

  if (!asset || hasError) {
    return null;
  }

  return (
    <>
      {!loaded && !isPriorityHigh && (
        <div
          aria-hidden="true"
          style={{
            background: 'linear-gradient(135deg, #2A1E1A 0%, #3D2B24 100%)',
          }}
          className="absolute inset-0 motion-safe:animate-pulse"
        />
      )}
      <img
        ref={imgRef}
        src={asset.mobileSrc}
        srcSet={`${asset.mobileSrc} ${asset.mobileWidth}w, ${asset.src} ${asset.width}w`}
        sizes={sizes}
        alt={altOverride ?? asset.alt}
        width={asset.width}
        height={asset.height}
        loading={loading}
        decoding={isPriorityHigh ? 'sync' : 'async'}
        fetchPriority={fetchPriority}
        data-demo-image="true"
        onLoad={() => setLoaded(true)}
        onError={() => {
          setHasError(true);
          onBroken?.();
        }}
        className={
          isPriorityHigh
            ? className
            : `${className} transition-opacity duration-200 ${loaded ? 'opacity-100' : 'opacity-0'}`
        }
      />
    </>
  );
}
