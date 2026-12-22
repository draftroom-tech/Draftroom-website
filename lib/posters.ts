import type { Clip } from './content';
import data from './posters.json';

const posters: Record<string, { w: number; h: number } | undefined> = data;

/** Poster files and shape of a clip. Clips without a saved poster fall back to Google's copy, at 16:9. */
export function poster(clip: Pick<Clip, 'id' | 'drive'>) {
  const size = posters[clip.id];
  if (!size) {
    const src = `https://lh3.googleusercontent.com/d/${clip.drive}=w960`;
    return { src, srcSet: undefined, w: 1280, h: 720, wide: true };
  }
  const wide = size.w >= size.h;
  const [small, large] = wide ? [480, Math.min(960, size.w)] : [360, 720];
  const base = `/posters/${clip.id}`;
  return { src: `${base}.webp`, srcSet: `${base}.webp ${small}w, ${base}-lg.webp ${large}w`, ...size, wide };
}
