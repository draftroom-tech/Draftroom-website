export const About = () => {
  return (
    <>
      {/* The Studio Behind the Vision Section */}
      <section id="about" className="py-20 md:py-32 bg-black relative overflow-hidden">
        {/* Animated background effect - glowing particles */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-dr-accent/30 rounded-full blur-[120px] animate-pulse-slow" />
          <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-dr-accent2/25 rounded-full blur-[140px] animate-pulse-slower" />
          <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-dr-accent/20 rounded-full blur-[100px] animate-float" />
          <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-dr-accent2/15 rounded-full blur-[110px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
        </div>

        {/* Top gradient divider */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dr-accent to-transparent z-10" />
        
        <div className="container px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
            {/* Left: Title */}
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading uppercase leading-tight tracking-tight">
                The Studio
                <br />
                <span className="text-gradient">Behind the Vision</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-dr-accent to-dr-accent2" />
            </div>

            {/* Right: Content */}
            <div className="space-y-6 text-dr-muted">
              <p className="text-base md:text-lg leading-relaxed">
                <strong className="text-dr-text font-heading">Draftroom</strong> specializes in vlog & reels editing, 
                shoot production, social media management, and digital marketing.
              </p>
              <p className="text-base md:text-lg leading-relaxed">
                We've partnered with YouTubers commanding <span className="text-dr-text font-semibold">800K+ subscribers</span> and 
                brands across travel, lifestyle, events, and wellness. Recently expanded in Hyderabad with projects 
                spanning aviation and government sectors.
              </p>

              {/* Quote block */}
              <blockquote className="border-l-2 border-dr-accent pl-6 py-4 my-8 bg-dr-bg/50 rounded-r-lg">
                <p className="text-lg md:text-xl italic text-dr-text font-light">
                  "We believe in stories that move — emotionally and visually."
                </p>
              </blockquote>
            </div>
          </div>
        </div>

        {/* Bottom gradient divider */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dr-accent to-transparent z-10" />
      </section>

      {/* Meet the Visionaries Section */}
      <section className="relative bg-dr-bg py-20 md:py-32 overflow-hidden">
        {/* Section Title */}
        <div className="container px-4 mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading uppercase tracking-tight text-center">
            Meet the <span className="text-gradient">Visionaries</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-dr-accent to-dr-accent2 mx-auto mt-6"></div>
        </div>

        <div className="container px-4 space-y-24 md:space-y-32 max-w-7xl mx-auto">
          {/* Imran - Photo Right, Quote Left */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            {/* Quote Left */}
            <div className="order-2 md:order-1 flex flex-col justify-start space-y-6 text-left">
              <blockquote className="text-2xl md:text-3xl lg:text-4xl font-light text-dr-text leading-relaxed">
                <span className="text-dr-accent text-5xl leading-none">"</span>
                We trade attention more than we trade money, that's the real economy of our time.
                <span className="text-dr-accent text-5xl leading-none">"</span>
              </blockquote>
              <div className="pt-4">
                <h3 className="text-2xl md:text-3xl font-heading uppercase text-dr-text">Shaik Kareem Imran</h3>
                <p className="text-lg text-dr-accent mt-2">Founder & Creative Director</p>
              </div>
            </div>

            {/* Photo Right */}
            <div className="order-1 md:order-2 flex justify-end md:justify-end">
              <div className="relative">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-dr-accent/20 blur-3xl scale-110"></div>
                
                {/* Square Frame */}
                <div className="relative square-container">
                  <img
                    src="/imran-960.webp"
                    alt="Shaik Kareem Imran"
                    width="480"
                    height="480"
                    loading="lazy"
                    className="square-image"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Akram - Photo Left, Quote Right */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            {/* Photo Left */}
            <div className="flex justify-start md:justify-start">
              <div className="relative">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-dr-accent2/20 blur-3xl scale-110"></div>
                
                {/* Square Frame */}
                <div className="relative square-container">
                  <img
                    src="/akram-960.webp"
                    alt="Mohammed Akram Ali"
                    width="480"
                    height="480"
                    loading="lazy"
                    className="square-image"
                    style={{ objectPosition: 'center top' }}
                  />
                </div>
              </div>
            </div>

            {/* Quote Right */}
            <div className="flex flex-col justify-start space-y-6 text-left">
              <blockquote className="text-2xl md:text-3xl lg:text-4xl font-light text-dr-text leading-relaxed">
                <span className="text-dr-accent2 text-5xl leading-none">"</span>
                The pursuit of a perfect cut is clarity in art, and in ourselves.
                <span className="text-dr-accent2 text-5xl leading-none">"</span>
              </blockquote>
              <div className="pt-4">
                <h3 className="text-2xl md:text-3xl font-heading uppercase text-dr-text">Mohammed Akram Ali</h3>
                <p className="text-lg text-dr-accent2 mt-2">Senior Editor</p>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          .square-container {
            position: relative;
            /* never wider than a small phone's content area */
            width: min(350px, calc(100vw - 2rem));
            aspect-ratio: 1;
          }

          @media (min-width: 768px) {
            .square-container {
              width: 420px;
              height: 420px;
            }
          }

          @media (min-width: 1024px) {
            .square-container {
              width: 480px;
              height: 480px;
            }
          }

          .square-image {
            width: 100%;
            height: 100%;
            object-fit: cover;
            clip-path: polygon(0 0, 85% 0, 100% 15%, 100% 100%, 15% 100%, 0 85%);
            transition: transform 0.3s ease;
          }

          .square-container:hover .square-image {
            transform: scale(1.05);
          }

          .square-container::before {
            content: '';
            position: absolute;
            inset: -3px;
            background: linear-gradient(135deg, #C218FF, #E000FF);
            clip-path: polygon(0 0, 85% 0, 100% 15%, 100% 100%, 15% 100%, 0 85%);
            z-index: -1;
          }
        `}</style>
      </section>
    </>
  );
};
