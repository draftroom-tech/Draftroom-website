import { useEffect } from 'react';
import Lenis from 'lenis';
import '@/lib/scroll';

export const SmoothScroll = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    // Expose for programmatic scrolling (see src/lib/scroll.ts)
    window.lenis = lenis;

    let rafId = requestAnimationFrame(function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    });

    // Smooth-scroll in-page anchor links
    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest('a[href^="#"]');
      if (!anchor) return;

      e.preventDefault();
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const targetElement = document.getElementById(href.slice(1));
      if (targetElement) {
        lenis.scrollTo(targetElement, { offset: 0, duration: 1.5 });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      lenis.destroy();
      delete window.lenis;
    };
  }, []);

  return <>{children}</>;
};
