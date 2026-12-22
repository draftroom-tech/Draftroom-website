'use client';

import { useEffect, useRef, useState, type FocusEvent, type ReactNode } from 'react';
import { Arrow } from './Icons';

/**
 * Strip of clips. The section around it (`.reel`) pins and scrolling the page moves the strip, all in CSS.
 * Where that is not supported, or with reduced motion, it is a normal sideways scroller with two buttons.
 */
export function Rail({ title, note, label, children }: { title: string; note: string; label: string; children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const update = () => {
      const start = el.scrollLeft < 8;
      const end = el.scrollLeft > el.scrollWidth - el.clientWidth - 8;
      setEdge((e) => (e.start === start && e.end === end ? e : { start, end }));
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    // Lazy images only count as near when they are near vertically, so fetch the whole strip just before it arrives.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.querySelectorAll('img').forEach((img) => (img.loading = 'eager'));
        near.disconnect();
      },
      { rootMargin: '100% 0px' },
    );
    near.observe(el);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      near.disconnect();
    };
  }, []);

  const move = (direction: number) => {
    const el = list.current;
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    el?.scrollBy({ left: direction * el.clientWidth * 0.7, behavior: smooth ? 'smooth' : 'auto' });
  };

  // Tabbing to a clip that is off to the side: scroll the page to where the strip shows it.
  const reveal = (e: FocusEvent<HTMLUListElement>) => {
    const el = e.currentTarget;
    const section = el.closest<HTMLElement>('.reel');
    const item = (e.target as Element).closest('li');
    if (!section || !item || getComputedStyle(el).animationName === 'none') return;
    const box = item.getBoundingClientRect();
    if (box.left >= 0 && box.right <= innerWidth) return;
    const travel = el.offsetWidth - innerWidth;
    const progress = Math.min(1, Math.max(0, (item.offsetLeft - (innerWidth - box.width) / 2) / travel));
    const top = section.getBoundingClientRect().top + scrollY;
    window.scrollTo({ top: top + progress * (section.offsetHeight - innerHeight), behavior: 'instant' });
  };

  const button = 'grid size-12 place-items-center border border-line transition-colors hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-35';

  return (
    <>
      <div className="gutter mb-5 flex items-end justify-between gap-6">
        <div>
          <h3 className="subheading">{title}</h3>
          <p className="mt-1.5 text-muted">{note}</p>
        </div>
        <div className="reel-buttons">
          <button type="button" className={button} onClick={() => move(-1)} disabled={edge.start} aria-label={`Previous ${label}`}>
            <Arrow className="size-4 rotate-180" />
          </button>
          <button type="button" className={button} onClick={() => move(1)} disabled={edge.end} aria-label={`Next ${label}`}>
            <Arrow />
          </button>
        </div>
        <div className="reel-progress" aria-hidden />
      </div>
      <ul ref={list} className="rail" onFocus={reveal}>
        {children}
      </ul>
    </>
  );
}
