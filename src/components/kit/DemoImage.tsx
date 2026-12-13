import { useState } from 'react';
import { CakeSlice, Coffee, UtensilsCrossed } from 'lucide-react';
import { DEMO_IMAGES, type DemoImageKey } from '../../data/images';

export interface DemoImageProps {
  imageKey: DemoImageKey;
  label: string;
  altOverride?: string;
  className?: string;
  fallbackClassName?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  iconKind?: 'cake' | 'drink' | 'food';
}

export function DemoImage({
  imageKey,
  label,
  altOverride,
  className = '',
  fallbackClassName = '',
  loading = 'lazy',
  fetchPriority,
  iconKind = 'cake',
}: DemoImageProps) {
  const asset = DEMO_IMAGES[imageKey];
  const [hasError, setHasError] = useState(false);

  if (asset.pendingFallback || hasError) {
    const Icon =
      iconKind === 'drink' ? Coffee : iconKind === 'food' ? UtensilsCrossed : CakeSlice;

    return (
      <div
        role="img"
        aria-label={altOverride ?? asset.alt}
        data-demo-image="true"
        className={`w-full h-full bg-gradient-to-br from-deep-brick to-charcoal flex flex-col items-center justify-center gap-2 p-3 text-center text-cream ${fallbackClassName}`}
      >
        <div className="w-9 h-9 rounded-full bg-pure-white/10 border border-cream/25 flex items-center justify-center shrink-0">
          <Icon className="w-4 h-4 text-cream" aria-hidden="true" />
        </div>
        <span className="font-title text-label-sm sm:text-label-lg leading-tight break-words max-w-full">
          {label}
        </span>
      </div>
    );
  }

  return (
    <img
      src={asset.src}
      alt={altOverride ?? asset.alt}
      width={asset.width}
      height={asset.height}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      data-demo-image="true"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
