import { GridScan } from '../GridScan';

/** Approved look and copy: change neither without asking. */
export function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh items-center justify-center overflow-hidden">
      <GridScan />
      <div className="gutter pointer-events-none relative py-32 text-center">
        <h1 className="font-display text-[clamp(1.75rem,8.2vw,6rem)] leading-none tracking-[-0.05em] uppercase">
          <span className="hero-line block">Where Edits</span>{' '}
          <span className="hero-line mt-[0.24em] block" style={{ '--d': '0.12s' } as React.CSSProperties}>
            <span className="hero-gradient">Hit Different</span>
          </span>
        </h1>
        <p className="hero-line mx-auto mt-10 max-w-3xl text-base leading-relaxed font-light text-balance sm:text-lg md:text-2xl" style={{ '--d': '0.24s' } as React.CSSProperties}>
          From raw footage to real stories.
          <br />
          We don&apos;t just cut videos. We craft experiences.
        </p>
      </div>
    </section>
  );
}
