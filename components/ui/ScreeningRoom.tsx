'use client';

import { useState } from 'react';
import type { Clip } from '@/lib/content';
import { poster } from '@/lib/posters';
import { Play } from './Icons';

/**
 * Long-form list beside a large monitor. Pointing at (or tabbing to) a title puts its frame on the
 * monitor; clicking plays it. On phones each row carries its own small poster instead.
 */
export function ScreeningRoom({ clips }: { clips: Clip[] }) {
  const [active, setActive] = useState(clips[0]);
  const p = poster(active);

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="hidden lg:col-span-8 lg:block">
        <button type="button" data-clip={active.id} aria-label={`Play ${active.title}`} tabIndex={-1} className="clip sticky top-[calc(var(--nav)+24px)] aspect-video w-full">
          <img key={active.id} src={p.src} srcSet={p.srcSet} sizes="(min-width: 1024px) 64vw, 1px" width={p.w} height={p.h} alt="" loading="lazy" decoding="async" />
          <span className="clip-play size-16! [&_svg]:size-5">
            <Play />
          </span>
        </button>
      </div>
      <ul className="lg:col-span-4">
        {clips.map((clip) => {
          const row = poster(clip);
          const on = clip.id === active.id;
          return (
            <li key={clip.id} className="border-t border-line last:border-b">
              <button
                type="button"
                data-clip={clip.id}
                onPointerEnter={() => setActive(clip)}
                onFocus={() => setActive(clip)}
                className={`flex w-full items-center gap-4 py-2.5 text-left transition-colors lg:min-h-[54px] lg:justify-between lg:py-3 ${on ? 'lg:text-accent' : 'lg:text-fg'}`}
              >
                <img src={row.src} width={row.w} height={row.h} alt="" loading="lazy" decoding="async" className="aspect-video w-[38%] max-w-52 flex-none object-cover lg:hidden" />
                <span className="flex-1 text-lg leading-snug font-medium">{clip.title}</span>
                <Play className={`size-3.5 flex-none transition-opacity ${on ? '' : 'lg:opacity-0'}`} />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
