'use client';

import { useEffect, useRef, useState } from 'react';

/** The hero's grid tunnel. The effect itself is in lib/grid-scan.ts and loads after the page. */
export function GridScan() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let stop: (() => void) | null = null;
    let cancelled = false;
    import('@/lib/grid-scan')
      .then(({ createGridScan }) => {
        if (cancelled || !canvas.current) return;
        const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
        stop = createGridScan(canvas.current, { still: reduced ? 3 : undefined, onReady: () => setVisible(true) });
      })
      .catch((error) => console.warn('Hero background unavailable:', error));
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className={`absolute inset-0 size-full transition-opacity duration-1000 ${visible ? 'opacity-100' : 'opacity-0'}`}
    />
  );
}
