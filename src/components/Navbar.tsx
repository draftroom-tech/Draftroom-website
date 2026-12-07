import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { scrollToSection as scrollTo, scrollToTop, setScrollLocked } from '@/lib/scroll';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open, and close it with Escape
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    setScrollLocked(true);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      setScrollLocked(false);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const scrollToSection = (id: string) => {
    // Unlock first: a locked page ignores programmatic scrolling
    setScrollLocked(false);
    setIsMobileMenuOpen(false);
    scrollTo(id);
  };

  return (
    <>
      {/* Fixed Navbar Container */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 pointer-events-none">
        <div className="max-w-7xl mx-auto">
          {/* Glassmorphism Pill Navbar */}
          <div 
            className={`
              relative pointer-events-auto
              transition-all duration-500 ease-out
              ${isScrolled ? 'scale-x-[0.85] scale-y-[0.92]' : 'scale-100'}
            `}
          >
            {/* Glow Effect Behind Navbar */}
            <div 
              className="absolute inset-0 rounded-full bg-gradient-to-r from-dr-accent/20 via-dr-accent2/20 to-dr-accent/20 blur-xl opacity-60"
              style={{ transform: 'scale(1.05)' }}
            />
            
            {/* Main Navbar - Fixed slim height */}
            <div className="relative backdrop-blur-xl bg-black/40 border border-white/10 rounded-full px-6 py-3.5 shadow-2xl overflow-visible">
              {/* Three Column Grid */}
              <div className="grid grid-cols-3 items-center gap-4">
                
                {/* Left: Navigation Links (Desktop) */}
                <div className="hidden md:flex items-center gap-6 pl-8">
                  <button
                    onClick={() => scrollToSection('about')}
                    className="font-heading text-[10px] tracking-[0.2em] uppercase text-white/80 hover:text-dr-accent transition-all duration-300 ease-in-out hover:drop-shadow-[0_0_8px_rgba(194,24,255,0.6)]"
                  >
                    About
                  </button>
                  <button
                    onClick={() => scrollToSection('projects')}
                    className="font-heading text-[10px] tracking-[0.2em] uppercase text-white/80 hover:text-dr-accent transition-all duration-300 ease-in-out hover:drop-shadow-[0_0_8px_rgba(194,24,255,0.6)]"
                  >
                    Work
                  </button>
                  <button
                    onClick={() => scrollToSection('services')}
                    className="font-heading text-[10px] tracking-[0.2em] uppercase text-white/80 hover:text-dr-accent transition-all duration-300 ease-in-out hover:drop-shadow-[0_0_8px_rgba(194,24,255,0.6)]"
                  >
                    Services
                  </button>
                </div>

                {/* Left: Hamburger Menu (Mobile) */}
                <div className="md:hidden flex items-center">
                  <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="text-white p-2 hover:text-dr-accent transition-colors duration-300"
                    aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isMobileMenuOpen}
                  >
                    {isMobileMenuOpen ? (
                      <X className="w-5 h-5" />
                    ) : (
                      <Menu className="w-5 h-5" />
                    )}
                  </button>
                </div>

                {/* Center: Logo (Always Centered) - Scaled larger but contained */}
                <div className="flex justify-center items-center relative -my-2">
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      scrollToTop();
                    }}
                    aria-label="Back to top"
                    className="transition-transform duration-300 hover:scale-105 relative z-10"
                  >
                    <img 
                      src="/White text transparent bg.webp"
                      alt="Draftroom"
                      width="200"
                      height="80"
                      loading="eager"
                      className="h-10 md:h-16 w-auto object-contain max-w-[140px] md:max-w-none scale-[1.5] md:scale-[2.1]"
                      onError={(e) => {
                        // Fallback to PNG if WEBP fails
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/White text transparent bg.png';
                      }}
                    />
                  </button>
                </div>

                {/* Right: Contact Button (Desktop Only) */}
                <div className="hidden md:flex justify-end items-center">
                  <button
                    onClick={() => scrollToSection('contact')}
                    className="
                      relative group
                      px-5 py-2
                      bg-dr-accent hover:bg-dr-accent2
                      text-white font-heading text-[10px] tracking-[0.15em] uppercase
                      rounded-full
                      transition-all duration-300
                      shadow-glow hover:shadow-glow-lg
                      overflow-hidden
                      whitespace-nowrap
                    "
                  >
                    <span className="relative z-10">Contact</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-dr-accent2 to-dr-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </button>
                </div>
                
                {/* Right: Empty space for mobile to maintain grid balance */}
                <div className="md:hidden"></div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <div
        className={`
          fixed inset-0 z-40 md:hidden
          transition-opacity duration-500 ease-out
          ${isMobileMenuOpen 
            ? 'opacity-100 pointer-events-auto' 
            : 'opacity-0 pointer-events-none'
          }
        `}
        aria-hidden={!isMobileMenuOpen}
        {...(isMobileMenuOpen ? {} : { inert: '' })}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black/95 backdrop-blur-2xl"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        
        {/* Menu Content */}
        <div className="relative h-full flex flex-col items-center justify-center gap-8 px-8">
          <button
            onClick={() => scrollToSection('about')}
            className={`
              font-heading text-3xl tracking-[0.2em] uppercase text-white/80 hover:text-white
              transition-all duration-300
              ${isMobileMenuOpen ? 'animate-fade-in-up' : ''}
            `}
            style={{ animationDelay: '100ms' }}
          >
            About
          </button>
          <button
            onClick={() => scrollToSection('projects')}
            className={`
              font-heading text-3xl tracking-[0.2em] uppercase text-white/80 hover:text-white
              transition-all duration-300
              ${isMobileMenuOpen ? 'animate-fade-in-up' : ''}
            `}
            style={{ animationDelay: '200ms' }}
          >
            Work
          </button>
          <button
            onClick={() => scrollToSection('services')}
            className={`
              font-heading text-3xl tracking-[0.2em] uppercase text-white/80 hover:text-white
              transition-all duration-300
              ${isMobileMenuOpen ? 'animate-fade-in-up' : ''}
            `}
            style={{ animationDelay: '300ms' }}
          >
            Services
          </button>
          
          {/* Mobile Contact Button */}
          <button
            onClick={() => scrollToSection('contact')}
            className={`
              mt-8 px-10 py-4
              bg-dr-accent hover:bg-dr-accent2
              text-white font-heading text-lg tracking-[0.15em] uppercase
              rounded-full
              transition-all duration-300
              shadow-glow-lg hover:shadow-glow-lg
              ${isMobileMenuOpen ? 'animate-fade-in-up' : ''}
            `}
            style={{ animationDelay: '400ms' }}
          >
            Contact
          </button>
        </div>
      </div>
    </>
  );
};
