import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EditorialImageProps {
  src: string;
  alt: string;
  fallbackTitle?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}

export default function EditorialImage({
  src,
  alt,
  fallbackTitle = 'Media preview',
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
  className,
  imgClassName,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={cn('relative overflow-hidden bg-surface', className)}>
      {hasError ? (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-canvas-alt p-6 text-center"
          role="img"
          aria-label={alt}
        >
          <ImageOff className="h-6 w-6 text-cobalt-ink" strokeWidth={1.5} />
          <p className="max-w-[22ch] font-display text-sm font-semibold text-ink">
            {fallbackTitle}
          </p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={cn(
            'absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
            imgClassName
          )}
        />
      )}
    </div>
  );
}
