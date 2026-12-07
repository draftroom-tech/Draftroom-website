import { DriveVideo } from './DriveVideo';
import { scrollToSection } from '@/lib/scroll';

const testimonials = [
  {
    id: 1,
    videoUrl: 'https://drive.google.com/file/d/1KYMSx0gZvnGKywkMhYE8DDuCVIDlznLu/view?usp=sharing',
  },
  {
    id: 2,
    videoUrl: 'https://drive.google.com/file/d/1DD4CyB0YXFb0FYOJIHdpJGmpgpz6gS1D/view?usp=sharing',
  },
  {
    id: 3,
    videoUrl: 'https://drive.google.com/file/d/1Ry45YNbmx2P15Kdl7DchpVeQmNAF-qWz/view?usp=sharing',
  },
];

// Individual testimonial card with optimized lazy loading
const TestimonialVideoCard = ({ 
  testimonial, 
  index 
}: { 
  testimonial: typeof testimonials[0]; 
  index: number; 
}) => {
  return (
    <div
      className="group relative animate-fade-in-up"
      style={{ 
        animationDelay: `${index * 150}ms`,
        animationFillMode: 'backwards'
      }}
    >
      {/* Floating glow orb behind card */}
      <div className="absolute -inset-4 bg-gradient-to-br from-dr-accent/30 via-dr-accent2/20 to-dr-accent/30 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-700 -z-10 animate-pulse-slow" />
      
      {/* Card container */}
      <div className="relative bg-dr-layer border-2 border-dr-border rounded-xl overflow-hidden shadow-2xl hover:border-dr-accent hover:shadow-glow-lg transition-all duration-500 hover:-translate-y-2">
        {/* Video container */}
        <div className="relative aspect-video bg-black overflow-hidden">
          <DriveVideo
            videoUrl={testimonial.videoUrl}
            title={`Client Testimonial ${testimonial.id}`}
            index={index}
          />
        </div>

        {/* Corner accent decorations - inside card */}
        <div className="absolute top-2 left-2 w-6 h-6 border-l-2 border-t-2 border-dr-accent rounded-tl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        <div className="absolute bottom-2 right-2 w-6 h-6 border-r-2 border-b-2 border-dr-accent2 rounded-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </div>
    </div>
  );
};

export const Clients = () => {
  return (
    <section className="py-20 md:py-32 bg-dr-bg relative overflow-hidden">
      {/* Animated background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-dr-accent/20 rounded-full blur-[150px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-dr-accent2/15 rounded-full blur-[140px] animate-pulse-slower" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-dr-accent/10 rounded-full blur-[120px] animate-float" />
      </div>

      {/* Top gradient divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dr-accent to-transparent z-10" />

      <div className="container px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading uppercase tracking-tight mb-6">
            What Our Clients
            <br />
            <span className="text-gradient glow-text">Have to Say</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-dr-accent via-dr-accent2 to-dr-accent mx-auto mb-6 animate-glow" />
          <p className="text-dr-muted text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Real stories from real creators who trust us with their vision.
          </p>
        </div>

        {/* Testimonial Video Cards - using optimized lazy-loaded cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <TestimonialVideoCard
              key={testimonial.id}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 md:mt-20">
          <button
            onClick={() => scrollToSection('contact', 0)}
            className="group relative px-8 py-4 bg-gradient-to-r from-dr-accent to-dr-accent2 text-white font-heading text-sm tracking-wider uppercase rounded-full overflow-hidden hover:shadow-glow-lg transition-all duration-300 hover:scale-105"
          >
            <span className="relative z-10">Start Your Project</span>
            <div className="absolute inset-0 bg-gradient-to-r from-dr-accent2 to-dr-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>
      </div>

      {/* Bottom gradient divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dr-accent to-transparent z-10" />
    </section>
  );
};
