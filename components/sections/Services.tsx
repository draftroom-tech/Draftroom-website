import type { CSSProperties } from 'react';
import { SERVICES } from '@/lib/content';

/**
 * The four services as clips on an editing timeline. On large screens the section pins and scrolling
 * moves the playhead across them (all CSS, see "Services timeline" in globals.css). Elsewhere it is a plain list.
 */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="tl border-t border-line">
      <div className="tl-pin gutter max-lg:py-16">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="services-title" className="heading">
            What We <span className="text-accent">Create</span>
          </h2>
          <p className="max-w-sm text-lg text-muted">
            We don&apos;t just create content. We build what people can&apos;t stop watching.
          </p>
        </div>
        <div className="relative">
          <div className="tl-ruler" aria-hidden />
          <ul className="tl-lanes">
            {SERVICES.map((s) => (
              <li key={s.title} className="tl-lane" style={{ '--start': s.start, '--length': s.length } as CSSProperties}>
                <div className="tl-clip">
                  <div className="tl-fill" aria-hidden />
                  <div className="tl-text relative">
                    <h3 className="subheading lg:text-[clamp(0.95rem,1.25vw,1.2rem)]">{s.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-snug text-pretty text-white/85">{s.body}</p>
                  </div>
                  <div className="tl-frames relative flex gap-px overflow-hidden" aria-hidden>
                    {s.frames.map((id) => (
                      <img key={id} src={`/posters/${id}.webp`} alt="" loading="lazy" decoding="async" className="h-full min-w-0 flex-1 object-cover" />
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="tl-head" aria-hidden />
        </div>
      </div>
    </section>
  );
}
