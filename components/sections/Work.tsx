import type { CSSProperties } from 'react';
import { GOVERNMENT, LONG_FORM, SHORT_FORM, type Clip } from '@/lib/content';
import { poster } from '@/lib/posters';
import { ClipCard } from '../ui/ClipCard';
import { Rail } from '../ui/Rail';
import { ScreeningRoom } from '../ui/ScreeningRoom';

/** Columns of the short form strip: a vertical reel fills one, widescreen clips next to each other share one in pairs. */
const columns = SHORT_FORM.reduce<Clip[][]>((all, clip) => {
  const last = all.at(-1);
  if (poster(clip).wide && last?.length === 1 && poster(last[0]).wide) last.push(clip);
  else all.push([clip]);
  return all;
}, []);
const tall = columns.map(([clip]) => poster(clip)).filter((p) => !p.wide);

/** What globals.css needs to work out how wide the strip is, and so how long the page stays pinned. */
const strip = {
  '--tall': tall.reduce((sum, p) => sum + p.w / p.h, 0),
  '--wide': columns.length - tall.length,
  '--gaps': columns.length - 1,
} as CSSProperties;

export function Work() {
  return (
    <section id="projects" className="border-t border-line pb-(--band)">
      <div className="reel" style={strip}>
        <div className="reel-pin">
          <div className="gutter rise mb-7 flex flex-col gap-3 md:mb-9 md:flex-row md:items-end md:justify-between">
            <h2 className="heading">
              Our <span className="text-accent">Work</span>
            </h2>
            <p className="max-w-sm text-lg text-balance text-muted">Stories that captivate, engage, and inspire action.</p>
          </div>

          <Rail title="Short form" note={`${SHORT_FORM.length} reels, ads and hooks`} label="short form videos">
            {columns.map((clips) => {
              const wide = poster(clips[0]).wide;
              return (
                <li key={clips[0].id}>
                  {clips.map((clip) => (
                    <div key={clip.id}>
                      <ClipCard clip={clip} sizes={wide ? '480px' : '(min-height: 1000px) 460px, 340px'} />
                      <p className={`rail-title ${wide ? 'truncate' : ''}`}>{clip.title}</p>
                    </div>
                  ))}
                </li>
              );
            })}
          </Rail>
        </div>
      </div>

      <div className="gutter mt-10 md:mt-14">
        <h3 className="subheading">Long form</h3>
        <p className="mt-2 mb-6 text-muted">{LONG_FORM.length} vlogs, reviews and explainers</p>
        <ScreeningRoom clips={LONG_FORM} />
      </div>

      <div className="gutter mt-16 md:mt-24">
        <h3 className="subheading">Government projects</h3>
        <ul className="mt-6 grid gap-x-3 gap-y-8 sm:grid-cols-3">
          {GOVERNMENT.map((clip) => (
            <li key={clip.id}>
              <ClipCard clip={clip} sizes="(min-width: 640px) 31vw, 90vw" className="w-full" />
              <p className="mt-3 font-medium">{clip.title}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
