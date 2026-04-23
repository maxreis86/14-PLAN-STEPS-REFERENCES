import { useState } from 'react';

interface CouplePhotoProps {
  src: string;
  alt: string;
  slotLabel: string;
  aspect?: string;
  objectPosition?: string;
  className?: string;
  eager?: boolean;
}

export function CouplePhoto({
  src,
  alt,
  slotLabel,
  aspect = '4 / 5',
  objectPosition = 'center',
  className,
  eager = false,
}: CouplePhotoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={['relative overflow-hidden bg-sand/40', className ?? ''].join(' ').trim()}
      style={{ aspectRatio: aspect }}
    >
      {failed ? (
        <div
          role="img"
          aria-label={`Espaço reservado para ${slotLabel}.`}
          className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-cream to-sand/60"
        >
          <div className="text-center px-6">
            <p className="text-eyebrow uppercase text-ink-muted mb-2">{slotLabel}</p>
            <p className="font-display text-xl text-ink-soft">Foto a substituir</p>
          </div>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition }}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
