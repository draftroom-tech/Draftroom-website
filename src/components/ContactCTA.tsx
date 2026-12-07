import { Mail, Phone } from 'lucide-react';

export const ContactCTA = () => {
  return (
    <section id="contact" className="relative py-24 md:py-40 bg-black overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-dr-accent/15 rounded-full blur-[150px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] bg-dr-accent2/10 rounded-full blur-[160px] animate-pulse-slower" />
        
        {/* Animated light sweep */}
        <div className="absolute inset-0 opacity-20">
          <div className="contact-light-sweep" />
        </div>

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: 'linear-gradient(rgba(194, 24, 255, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(194, 24, 255, 0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }} />
      </div>

      {/* Top gradient divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dr-accent to-transparent z-10" />

      <div className="container px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading uppercase tracking-tight mb-6 leading-[0.9]">
              Let&apos;s Build Something
              <br />
              <span className="text-gradient glow-text inline-block mt-2">Cinematic</span>
            </h2>
            
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-dr-accent to-dr-accent2 blur-xl opacity-50" />
              <div className="relative w-32 h-1 bg-gradient-to-r from-dr-accent via-dr-accent2 to-dr-accent mx-auto" />
            </div>
          </div>

          {/* Main Instagram CTA - Hero Element */}
          <div className="mb-12 md:mb-16">
            <a
              href="https://www.instagram.com/draftroom.biz/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block max-w-3xl mx-auto animate-fade-in-up"
            >
              {/* Massive pulsing glow */}
              <div className="absolute -inset-8 bg-gradient-to-br from-pink-500/40 via-dr-accent/30 to-dr-accent2/40 rounded-[3rem] blur-3xl opacity-60 group-hover:opacity-100 transition-all duration-700 animate-pulse-slow" />
              
              {/* Main card */}
              <div className="relative bg-gradient-to-br from-dr-layer/90 via-dr-layer/80 to-dr-layer/60 backdrop-blur-xl border-4 border-pink-500/50 rounded-3xl p-8 md:p-12 hover:border-pink-500 transition-all duration-500 hover:scale-[1.02] hover:shadow-glow-lg overflow-hidden">
                {/* Animated gradient sweep */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-700">
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-500 via-dr-accent to-dr-accent2 animate-pulse" />
                </div>

                <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
                  {/* Instagram Icon - Large Outline Style */}
                  <div className="relative flex-shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-pink-500 to-dr-accent2 rounded-3xl blur-2xl opacity-70 transition-opacity animate-pulse" />
                    <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-3xl bg-gradient-to-br from-pink-500 via-dr-accent to-dr-accent2 flex items-center justify-center shadow-glow-lg">
                      <svg className="h-16 w-16 md:h-20 md:w-20 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                      </svg>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 text-center">
                    <div className="text-xs md:text-sm uppercase tracking-[0.3em] text-pink-500 mb-3 font-bold group-hover:text-white transition-colors">
                      Follow or Drop a DM
                    </div>
                    <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-heading uppercase text-white group-hover:text-gradient transition-all duration-300">
                      @ draftroom.biz
                    </div>
                  </div>
                </div>

                {/* Decorative corner accents */}
                <div className="absolute top-4 left-4 w-12 h-12 border-l-4 border-t-4 border-pink-500/50 rounded-tl-2xl group-hover:border-pink-500 transition-colors duration-500" />
                <div className="absolute bottom-4 right-4 w-12 h-12 border-r-4 border-b-4 border-dr-accent/50 rounded-br-2xl group-hover:border-dr-accent transition-colors duration-500" />
              </div>
            </a>
          </div>

          {/* Contact Info Pills - Sleek & Minimal */}
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
            {/* Email Pill */}
            <a
              href="mailto:imran@draftroom.biz"
              className="group relative animate-fade-in-up"
              style={{ animationDelay: '200ms', animationFillMode: 'backwards' }}
            >
              <div className="absolute -inset-2 bg-dr-accent/30 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative flex items-center gap-3 px-6 py-4 bg-dr-layer/60 backdrop-blur-sm border border-dr-border rounded-full hover:border-dr-accent hover:bg-dr-layer/80 transition-all duration-300 hover:shadow-glow">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-dr-accent to-dr-accent2 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Mail className="h-5 w-5 text-white" />
                </div>
                <div className="text-left">
                  <div className="text-xs text-dr-muted uppercase tracking-wider">Email</div>
                  <div className="text-white font-medium group-hover:text-gradient transition-colors">imran@draftroom.biz</div>
                </div>
              </div>
            </a>

            {/* Phone Pill */}
            <a
              href="tel:+918341460557"
              className="group relative animate-fade-in-up"
              style={{ animationDelay: '300ms', animationFillMode: 'backwards' }}
            >
              <div className="absolute -inset-2 bg-dr-accent2/30 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative flex items-center gap-3 px-6 py-4 bg-dr-layer/60 backdrop-blur-sm border border-dr-border rounded-full hover:border-dr-accent2 hover:bg-dr-layer/80 transition-all duration-300 hover:shadow-glow">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-dr-accent2 to-purple-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Phone className="h-5 w-5 text-white" />
                </div>
                <div className="text-left">
                  <div className="text-xs text-dr-muted uppercase tracking-wider">Phone</div>
                  <div className="text-white font-medium group-hover:text-gradient transition-colors">+91 8341460557</div>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom gradient divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dr-accent to-transparent z-10" />

      <style>{`
        @keyframes contact-light-sweep {
          0% {
            transform: translateX(-100%) skewX(-15deg);
            opacity: 0;
          }
          30% {
            opacity: 0.25;
          }
          70% {
            opacity: 0.25;
          }
          100% {
            transform: translateX(200%) skewX(-15deg);
            opacity: 0;
          }
        }

        .contact-light-sweep {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(194, 24, 255, 0.12) 30%,
            rgba(224, 0, 255, 0.18) 50%,
            rgba(194, 24, 255, 0.12) 70%,
            transparent 100%
          );
          animation: contact-light-sweep 12s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};
