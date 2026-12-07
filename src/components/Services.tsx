const services = [
  {
    title: 'Video Editing',
    description: 'From viral reels to cinematic masterpieces — we turn footage into stories people can\'t stop watching.',
    gradient: 'from-purple-500 via-dr-accent to-pink-500',
    glowColor: 'rgba(194, 24, 255, 0.4)',
  },
  {
    title: 'Shoot Production',
    description: 'Full-scale production from concept to final cut. We handle the chaos so your vision stays crystal clear.',
    gradient: 'from-dr-accent via-dr-accent2 to-purple-500',
    glowColor: 'rgba(224, 0, 255, 0.4)',
  },
  {
    title: 'Social Media Management',
    description: 'We don\'t just post — we build brands that dominate feeds and turn scrollers into followers.',
    gradient: 'from-pink-500 via-dr-accent2 to-dr-accent',
    glowColor: 'rgba(194, 24, 255, 0.35)',
  },
  {
    title: 'Digital Marketing',
    description: 'Data meets creativity. Campaigns that don\'t just reach audiences — they convert them into communities.',
    gradient: 'from-dr-accent2 via-purple-500 to-dr-accent',
    glowColor: 'rgba(224, 0, 255, 0.35)',
  },
];

export const Services = () => {
  return (
    <section id="services" className="relative py-24 md:py-40 bg-black overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating gradient orbs */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-dr-accent/20 rounded-full blur-[140px] animate-float" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-dr-accent2/15 rounded-full blur-[150px] animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[120px] animate-pulse-slow" />
        
        {/* Animated light sweep */}
        <div className="absolute inset-0 opacity-20">
          <div className="light-sweep" />
        </div>

        {/* Subtle grid overlay */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: 'linear-gradient(rgba(194, 24, 255, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(194, 24, 255, 0.3) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Top gradient divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dr-accent to-transparent z-10" />

      <div className="container px-4 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading uppercase tracking-tight mb-6 leading-[0.9]">
            What We
            <br />
            <span className="text-gradient glow-text inline-block mt-2">Create</span>
          </h2>
          
          <div className="relative inline-block mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-dr-accent to-dr-accent2 blur-xl opacity-50" />
            <div className="relative w-32 h-1 bg-gradient-to-r from-dr-accent via-dr-accent2 to-dr-accent mx-auto" />
          </div>

          <p className="text-sm md:text-base lg:text-lg text-white/90 max-w-3xl mx-auto leading-relaxed font-medium">
            We don&apos;t just create content — we build what people{' '}
            <span className="text-gradient font-semibold">can&apos;t stop watching</span>.
          </p>
        </div>

        {/* Services Grid - Staggered Layout */}
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {services.map((service, index) => (
                <div
                  key={index}
                  className="group relative animate-fade-in-up"
                  style={{ 
                    animationDelay: `${index * 150}ms`,
                    animationFillMode: 'backwards'
                  }}
                >
                  {/* Floating glow orb */}
                  <div 
                    className="absolute -inset-6 rounded-3xl blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-700 -z-10"
                    style={{ background: service.glowColor }}
                  />

                  {/* Card */}
                  <div className="relative h-full bg-gradient-to-br from-dr-layer/80 to-dr-layer/40 backdrop-blur-sm border-2 border-dr-border rounded-2xl p-8 hover:border-dr-accent transition-all duration-500 hover:-translate-y-2 hover:shadow-glow-lg overflow-hidden group">
                    {/* Animated gradient overlay */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500">
                      <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient}`} />
                    </div>

                    {/* Scan line effect on hover */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-20 overflow-hidden">
                      <div className="scan-line-horizontal" />
                    </div>

                    {/* Content */}
                    <div className="relative z-10">
                      {/* Number badge - repositioned to not interfere with text */}
                      <div className="absolute -top-2 -right-2 text-9xl font-heading text-white/20 group-hover:text-dr-accent/30 transition-colors duration-500 pointer-events-none select-none">
                        {index + 1}
                      </div>

                      {/* Title */}
                      <h3 className="text-xl md:text-2xl font-heading uppercase mb-3 text-white group-hover:text-gradient transition-all duration-300 relative z-20">
                        {service.title}
                      </h3>

                      {/* Divider */}
                      <div className="w-12 h-0.5 bg-gradient-to-r from-dr-accent to-transparent mb-4 group-hover:w-20 transition-all duration-500 relative z-20" />

                      {/* Description */}
                      <p className="text-[15px] text-dr-muted/90 leading-relaxed group-hover:text-white/80 transition-colors duration-300 relative z-20">
                        {service.description}
                      </p>
                    </div>

                    {/* Corner accents */}
                    <div className="absolute top-3 left-3 w-6 h-6 border-l-2 border-t-2 border-dr-accent/30 rounded-tl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-3 right-3 w-6 h-6 border-r-2 border-b-2 border-dr-accent2/30 rounded-br opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dr-accent to-transparent z-10" />

      <style>{`
        @keyframes light-sweep {
          0% {
            transform: translateX(-100%) skewX(-20deg);
            opacity: 0;
          }
          30% {
            opacity: 0.3;
          }
          70% {
            opacity: 0.3;
          }
          100% {
            transform: translateX(200%) skewX(-20deg);
            opacity: 0;
          }
        }

        .light-sweep {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(194, 24, 255, 0.15) 30%,
            rgba(224, 0, 255, 0.2) 50%,
            rgba(194, 24, 255, 0.15) 70%,
            transparent 100%
          );
          animation: light-sweep 10s ease-in-out infinite;
        }

        @keyframes scan-horizontal {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(300%);
          }
        }

        .scan-line-horizontal {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(194, 24, 255, 0.8) 50%,
            transparent 100%
          );
          animation: scan-horizontal 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};
