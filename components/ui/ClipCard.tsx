import type { CSSProperties } from 'react';
import type { Clip } from '@/lib/content';
import { poster } from '@/lib/posters';
import { Play } from './Icons';

type Props = {
  clip: Clip;
  /** The `sizes` attribute: how wide the poster is on screen. */
  sizes: string;
  className?: string;
};

/** A video poster in its true shape. `data-clip` opens it in the Player. */
export function ClipCard({ clip, sizes, className = '' }: Props) {
  const p = poster(clip);
  return (
    <button
      type="button"
      data-clip={clip.id}
      data-wide={p.wide || undefined}
      aria-label={`Play ${clip.title}`}
      className={`clip ${className}`}
      style={{ '--ratio': `${p.w} / ${p.h}`, aspectRatio: 'var(--ratio)' } as CSSProperties}
    >
      <img src={p.src} srcSet={p.srcSet} sizes={sizes} width={p.w} height={p.h} alt="" loading="lazy" decoding="async" />
      <span className="clip-play">
        <Play />
      </span>
    </button>
  );
}
