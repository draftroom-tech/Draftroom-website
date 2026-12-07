import { lazy, Suspense } from 'react';

const GridScan = lazy(() => import('./GridScan').then(module => ({ default: module.GridScan })));

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* GridScan Background Effect */}
      <div className="absolute inset-0 w-full h-full">
        <Suspense fallback={<div className="w-full h-full bg-black" />}>
          <GridScan
            sensitivity={0.55}
            lineThickness={1}
            linesColor="#392e4e"
            gridScale={0.1}
            scanColor="#FF9FFC"
            scanOpacity={0.4}
            enablePost
            bloomIntensity={0.6}
            chromaticAberration={0.002}
            noiseIntensity={0.01}
          />
        </Suspense>
      </div>

      <div className="container relative z-10 px-4 sm:px-6 py-32 md:py-40 pointer-events-none">
        <div className="max-w-5xl mx-auto text-center space-y-8 md:space-y-10">
          {/* Main headline with staggered animation */}
          <h1 className="space-y-3 md:space-y-5 text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-heading uppercase leading-[0.9] md:leading-[0.85] tracking-tighter">
            <span className="block animate-fade-in-up">Where Edits</span>
            <span
              className="block animate-fade-in-up"
              style={{ animationDelay: '0.2s', animationFillMode: 'backwards' }}
            >
              <span className="text-gradient glow-text">Hit Different</span>
            </span>
          </h1>

          {/* Subheadline with fade-in */}
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white max-w-3xl mx-auto font-light leading-relaxed animate-fade-in-up"
             style={{ animationDelay: '0.4s', animationFillMode: 'backwards' }}>
            From raw footage to real stories.
            <br className="hidden sm:block" />
            <span className="sm:inline block mt-2 sm:mt-0 text-dr-text/80">We don't just cut videos - we craft experiences.</span>
          </p>
        </div>
      </div>
    </section>
  );
};
