import { useEffect, useRef, useState } from 'react';

interface SplashProps {
  onComplete: () => void;
}

export const Splash = ({ onComplete }: SplashProps) => {
  const [isVisible, setIsVisible] = useState(true);
  const [logoLoaded, setLogoLoaded] = useState(false);
  const [animationStarted, setAnimationStarted] = useState(false);
  const [progress, setProgress] = useState(0);

  // Keep the latest callback without restarting the timers below
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Never let a slow or failed logo request hold the whole site hostage
  useEffect(() => {
    const fallback = setTimeout(() => setLogoLoaded(true), 2500);
    return () => clearTimeout(fallback);
  }, []);

  useEffect(() => {
    // Only start the timer once logo is loaded
    if (!logoLoaded) return;

    setAnimationStarted(true);

    // Animate progress bar smoothly
    const progressInterval = setInterval(() => {
      setProgress((prev) => Math.min(100, prev + 0.8)); // 0 → 100 in ~5s
    }, 40);

    let fadeTimer: ReturnType<typeof setTimeout>;
    const timer = setTimeout(() => {
      setIsVisible(false);
      fadeTimer = setTimeout(() => onCompleteRef.current(), 1000);
    }, 5000); // 5s animation, then a 1s fade-out

    return () => {
      clearTimeout(timer);
      clearTimeout(fadeTimer);
      clearInterval(progressInterval);
    };
  }, [logoLoaded]);

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden transition-all duration-1000 ease-out ${
        isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
      }`}
      style={{
        background: 'linear-gradient(180deg, rgba(0, 0, 0, 1) 0%, rgba(10, 0, 15, 1) 100%)',
      }}
    >
      {/* Veil-style light sweep effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="veil-sweep" />
      </div>

      {/* Subtle particle ambience */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <div className="splash-particles" />
      </div>

      {/* Centered content container */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
        {/* Logo container - Perfectly centered */}
        <div className={`relative z-10 flex flex-col items-center transition-all duration-1000 ${animationStarted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <div className="relative flex items-center justify-center">
            {/* Electric glow effect behind logo */}
            <div className="absolute inset-0 blur-3xl opacity-50 animate-pulse-slow">
              <div className="w-full h-full bg-gradient-to-r from-[#C218FF] via-[#E000FF] to-[#C218FF]" />
            </div>
            
            {/* Logo - Preload to ensure smooth animation */}
            <img
              src="/White text transparent bg.png"
              alt="Draftroom"
              width="500"
              height="200"
              className="relative w-[280px] md:w-[400px] lg:w-[500px] h-auto drop-shadow-[0_0_50px_rgba(194,24,255,0.7)] animate-logo-entrance"
              onLoad={() => setLogoLoaded(true)}
              onError={() => setLogoLoaded(true)}
              loading="eager"
            />
          </div>

          {/* Tagline - Revised for cinematic impact */}
          <p className="mt-6 md:mt-10 text-center text-xs md:text-sm lg:text-base text-white/90 tracking-[0.25em] md:tracking-[0.3em] uppercase font-medium animate-fade-in-delayed px-4">
            By Every Frame, The Story is in Motion
          </p>
        </div>

        {/* Modern Loading Bar - Fixed at bottom */}
        {animationStarted && (
          <div className="absolute bottom-16 md:bottom-24 left-1/2 -translate-x-1/2 w-full max-w-xl px-6 md:px-8 animate-fade-in-delayed">
            <div className="relative">
              {/* Exporting text - Above the bar - Increased size */}
              <p className="text-white text-sm md:text-base font-semibold mb-3 md:mb-4 text-center tracking-[0.2em] uppercase">
                Exporting…
              </p>
              
              {/* Stylized progress bar - Thin glowing beam */}
              <div className="relative h-[2px] bg-white/5 rounded-full overflow-visible">
                {/* Neon glow trail */}
                <div
                  className="absolute inset-y-0 left-0 rounded-full transition-all duration-200 ease-out glow-beam"
                  style={{
                    width: `${progress}%`,
                    background: 'linear-gradient(90deg, #C218FF 0%, #E000FF 50%, #C218FF 100%)',
                    boxShadow: `
                      0 0 10px rgba(194, 24, 255, 0.8),
                      0 0 20px rgba(224, 0, 255, 0.6),
                      0 0 30px rgba(194, 24, 255, 0.4),
                      0 0 40px rgba(224, 0, 255, 0.2)
                    `,
                  }}
                />
                
                {/* Leading edge glow */}
                <div 
                  className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full transition-all duration-200 ease-out"
                  style={{
                    left: `${progress}%`,
                    background: 'radial-gradient(circle, #E000FF 0%, transparent 70%)',
                    boxShadow: '0 0 15px rgba(224, 0, 255, 0.9), 0 0 30px rgba(194, 24, 255, 0.6)',
                    opacity: progress > 0 ? 1 : 0,
                  }}
                />
              </div>

              {/* Progress percentage - Solid white for maximum contrast */}
              <div className="mt-2 md:mt-3 text-center text-[11px] md:text-xs text-white font-medium tracking-widest">
                {Math.round(progress)}%
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(0.98);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.02);
          }
        }

        @keyframes logo-entrance {
          0% {
            opacity: 0;
            transform: scale(0.92) translateY(30px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        @keyframes fade-in-delayed {
          0% {
            opacity: 0;
          }
          50% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes veil-sweep {
          0% {
            transform: translateX(-100%) skewX(-15deg);
            opacity: 0;
          }
          20% {
            opacity: 0.15;
          }
          80% {
            opacity: 0.15;
          }
          100% {
            transform: translateX(200%) skewX(-15deg);
            opacity: 0;
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }

        @keyframes shimmer-sweep {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(150%);
          }
        }

        @keyframes glow-pulse {
          0%, 100% {
            filter: brightness(1);
          }
          50% {
            filter: brightness(1.3);
          }
        }

        @keyframes particles {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.2;
          }
          90% {
            opacity: 0.2;
          }
          100% {
            transform: translateY(-100vh) translateX(30px);
            opacity: 0;
          }
        }

        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }

        .animate-logo-entrance {
          animation: logo-entrance 1.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .animate-fade-in-delayed {
          animation: fade-in-delayed 2.5s ease-out forwards;
        }

        .veil-sweep {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(194, 24, 255, 0.08) 30%,
            rgba(224, 0, 255, 0.12) 50%,
            rgba(194, 24, 255, 0.08) 70%,
            transparent 100%
          );
          animation: veil-sweep 6s ease-in-out infinite;
        }

        .shimmer-effect {
          animation: shimmer 2s ease-in-out infinite;
        }

        .shimmer-sweep {
          animation: shimmer-sweep 2.5s ease-in-out infinite;
        }

        .glow-beam {
          animation: glow-pulse 1.5s ease-in-out infinite;
        }

        .splash-particles::before,
        .splash-particles::after {
          content: '';
          position: absolute;
          width: 1px;
          height: 1px;
          background: rgba(194, 24, 255, 0.4);
          border-radius: 50%;
          box-shadow: 
            0 0 8px rgba(194, 24, 255, 0.6),
            120px 180px 0 rgba(194, 24, 255, 0.3),
            240px 90px 0 rgba(224, 0, 255, 0.3),
            360px 270px 0 rgba(194, 24, 255, 0.25),
            -120px 140px 0 rgba(224, 0, 255, 0.3),
            -240px 220px 0 rgba(194, 24, 255, 0.25),
            180px -40px 0 rgba(224, 0, 255, 0.3),
            300px 60px 0 rgba(194, 24, 255, 0.25);
          animation: particles 10s linear infinite;
        }

        .splash-particles::after {
          animation-delay: 5s;
          left: 50%;
        }
      `}</style>
    </div>
  );
};
