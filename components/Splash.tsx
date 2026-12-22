/** Opening frame, over content that is already on the page. Plays on every page load. All motion and timing is in globals.css. */
export function Splash() {
  return (
    <div className="splash" aria-hidden data-lenis-prevent>
      <div className="splash-dust" />
      <div className="splash-logo">
        <div className="relative">
          <div className="splash-glow" />
          <img src="/brand/draftroom-lg.webp" alt="" width={1120} height={87} fetchPriority="high" className="relative w-full" />
        </div>
        <p className="splash-late mt-7 text-xs leading-relaxed font-medium tracking-[0.25em] text-balance text-white/90 uppercase md:relative md:left-1/2 md:mt-10 md:w-max md:-translate-x-1/2 md:text-sm md:tracking-[0.3em] lg:text-base">
          By every frame, the story is in motion
        </p>
      </div>
      <div className="splash-export splash-late">
        <p className="mb-4 text-sm font-semibold tracking-[0.2em] uppercase md:text-base">Exporting…</p>
        <div className="splash-track">
          <div className="splash-beam" />
          <div className="splash-spark" />
        </div>
        <p className="splash-count mt-3 text-xs font-medium tracking-widest tabular-nums" />
      </div>
    </div>
  );
}
