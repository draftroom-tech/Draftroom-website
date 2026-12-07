import type Lenis from 'lenis';

declare global {
  interface Window {
    lenis?: Lenis;
  }
}

/** Height reserved for the floating navbar when jumping to a section. */
const NAV_OFFSET = 120;

const scrollToY = (top: number) => {
  if (window.lenis) {
    // Lenis caches the page height; refresh it in case content just changed
    window.lenis.resize();
    window.lenis.scrollTo(top, { duration: 1.2 });
  } else {
    window.scrollTo({ top, behavior: 'smooth' });
  }
};

export const scrollToTop = () => scrollToY(0);

export const scrollToSection = (id: string, offset = NAV_OFFSET) => {
  const element = document.getElementById(id);
  if (!element) return;
  scrollToY(Math.max(0, element.getBoundingClientRect().top + window.scrollY - offset));
};

/** Lock/unlock page scrolling (keeps Lenis and the native scrollbar in sync). */
export const setScrollLocked = (locked: boolean) => {
  document.body.style.overflow = locked ? 'hidden' : '';
  if (locked) window.lenis?.stop();
  else window.lenis?.start();
};
