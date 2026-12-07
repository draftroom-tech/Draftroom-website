import { useState, useEffect, useCallback } from 'react';
import { setScrollLocked } from '@/lib/scroll';
import { Splash } from '@/components/Splash';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Projects } from '@/components/Projects';
import { Clients } from '@/components/Testimonials';
import { Services } from '@/components/Services';
import { ContactCTA } from '@/components/ContactCTA';
import { Footer } from '@/components/Footer';

const Index = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [contentReady, setContentReady] = useState(false);

  // Prevent scroll during splash
  useEffect(() => {
    setScrollLocked(showSplash);
    return () => setScrollLocked(false);
  }, [showSplash]);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
    setContentReady(true);
  }, []);

  return (
    <>
      {/* Splash Screen - Always renders first */}
      {showSplash && <Splash onComplete={handleSplashComplete} />}
      
      {/* Main Content - Only renders after splash completes */}
      {contentReady && (
        <>
          <Navbar />
          <main 
            className="min-h-screen"
            style={{
              animation: 'fadeInContent 1.2s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            <Hero />
            <About />
            <Projects />
            <Clients />
            <Services />
            <ContactCTA />
            <Footer />
          </main>
        </>
      )}

      <style>{`
        @keyframes fadeInContent {
          0% {
            opacity: 0;
            transform: scale(0.98) translateY(30px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </>
  );
};

export default Index;
