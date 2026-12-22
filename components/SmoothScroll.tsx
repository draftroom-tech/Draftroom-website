'use client';

import { useEffect } from 'react';

/**
 * Lenis for mouse and trackpad users only. Phones and reduced motion keep native scrolling and
 * never download it. In-page links work without it too (`scroll-padding-top` in globals.css).
 */
export function SmoothScroll() {
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    let stop: (() => void) | undefined;
    let cancelled = false;

    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({ autoRaf: true, lerp: 0.11, anchors: true });
      // The player and the menu are modal dialogs: hold the page still while one is open.
      const observer = new MutationObserver(() => {
        if (document.querySelector('dialog[open]')) lenis.stop();
        else lenis.start();
      });
      document.querySelectorAll('dialog').forEach((d) => observer.observe(d, { attributeFilter: ['open'] }));
      stop = () => {
        observer.disconnect();
        lenis.destroy();
      };
    });

    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);
  return null;
}
