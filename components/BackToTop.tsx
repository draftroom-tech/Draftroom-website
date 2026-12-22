import { Arrow } from './ui/Icons';

/** Lower right on every screen, once the hero has scrolled away (see `.to-top` in globals.css). */
export function BackToTop() {
  return (
    <a href="#top" className="to-top" aria-label="Back to top">
      <Arrow className="size-5 -rotate-90" />
    </a>
  );
}
