'use client';

import { useEffect, useRef, useState } from 'react';
import { REELS } from '@/lib/player';
import { poster } from '@/lib/posters';
import { Arrow, Close } from './ui/Icons';

/**
 * The one video player of the site. Any element with `data-clip="<id>"` opens it, so the sections
 * stay server components. The Google Drive player only loads when a video is opened.
 */
export function Player() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<{ reel: number; index: number } | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const id = (e.target as Element).closest<HTMLElement>('[data-clip]')?.dataset.clip;
      if (!id) return;
      const reel = REELS.findIndex((clips) => clips.some((c) => c.id === id));
      if (reel < 0) return;
      setCurrent({ reel, index: REELS[reel].findIndex((c) => c.id === id) });
      dialog.current?.showModal();
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const clips = current ? REELS[current.reel] : [];
  const clip = current && clips[current.index];
  const shape = clip && poster(clip);
  const step = (by: number) =>
    setCurrent((c) => c && { ...c, index: (c.index + by + REELS[c.reel].length) % REELS[c.reel].length });

  return (
    <dialog
      ref={dialog}
      aria-label={clip ? clip.title : 'Video player'}
      onClose={() => setCurrent(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
    >
      {clip && shape && (
        <div className="grid h-full grid-rows-[auto_minmax(0,1fr)_auto]">
          <div className="gutter flex h-16 items-center justify-between gap-4">
            <p className="truncate font-medium">{clip.title}</p>
            <button type="button" onClick={() => dialog.current?.close()} className="-mr-3 grid size-12 flex-none place-items-center hover:text-accent" aria-label="Close video">
              <Close />
            </button>
          </div>
          <div className="grid min-h-0 place-items-center px-3 [container-type:size]">
            <iframe
              key={clip.id}
              src={`https://drive.google.com/file/d/${clip.drive}/preview`}
              title={clip.title}
              allow="autoplay; fullscreen"
              allowFullScreen
              className="border-0 bg-panel"
              style={{ aspectRatio: `${shape.w} / ${shape.h}`, width: `min(100cqw, 100cqh * ${shape.w / shape.h})` }}
            />
          </div>
          <div className="gutter flex h-20 items-center justify-between gap-4">
            <button type="button" onClick={() => step(-1)} className="flex min-h-12 items-center gap-3 hover:text-accent">
              <Arrow className="size-4 rotate-180" /> Previous
            </button>
            <p className="text-sm tabular-nums text-muted" aria-live="polite">
              {current.index + 1} of {clips.length}
            </p>
            <button type="button" onClick={() => step(1)} className="flex min-h-12 items-center gap-3 hover:text-accent">
              Next <Arrow />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
