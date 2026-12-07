import { scrollToSection as scrollTo, scrollToTop } from '@/lib/scroll';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    if (id === 'home') scrollToTop();
    else scrollTo(id);
  };

  return (
    <footer className="relative bg-black border-t border-dr-border overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-dr-accent/20 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-dr-accent2/15 rounded-full blur-[140px]" />
      </div>

      <div className="container px-4 relative z-10">
        <div className="max-w-7xl mx-auto py-8 md:py-10">
          {/* Top Section: Logo & Navigation */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 mb-8">
            {/* Logo - Left/Center */}
            <div className="flex-shrink-0">
              <img 
                src="/draftroom glow.webp"
                alt="Draftroom"
                width="200"
                height="80"
                loading="lazy"
                className="h-16 md:h-20 w-auto object-contain"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/draftroom glow.png';
                }}
              />
            </div>

            {/* Navigation Links - Right */}
            <nav className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
              {[
                { label: 'Home', id: 'home' },
                { label: 'About', id: 'about' },
                { label: 'Work', id: 'projects' },
                { label: 'Services', id: 'services' },
                { label: 'Contact', id: 'contact' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="font-heading text-[10px] md:text-xs tracking-[0.2em] uppercase text-white/80 hover:text-dr-accent transition-all duration-300 ease-in-out hover:drop-shadow-[0_0_8px_rgba(194,24,255,0.6)]"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Gradient Divider */}
          <div className="relative mb-6">
            <div className="h-px bg-gradient-to-r from-transparent via-dr-accent to-transparent opacity-50" />
          </div>

          {/* Bottom Section: Copyright & Credits */}
          <div className="space-y-4 text-center">
            {/* Copyright */}
            <p className="text-sm text-dr-muted">
              &copy; {currentYear} Draftroom. All Rights Reserved.
            </p>

            {/* Credits */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-sm">
              {/* Produced by */}
              <div className="flex items-center gap-2">
                <span className="text-dr-muted">Produced by</span>
                <a
                  href="https://makebit.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block hover:scale-110 transition-transform duration-300"
                >
                  <img 
                    src="/makebit transparent.webp"
                    alt="makebit.tech"
                    width="120"
                    height="40"
                    loading="lazy"
                    className="h-8 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
                  />
                </a>
              </div>

              {/* Separator */}
              <span className="hidden sm:block text-dr-border">|</span>

              {/* Directed & developed by */}
              <div className="flex items-center gap-2">
                <span className="text-dr-muted">Directed & developed by</span>
                <a
                  href="https://shoaibdev.framer.website"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-dr-accent transition-colors duration-300 font-medium"
                >
                  Mohammed Shoaib Choudry
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
