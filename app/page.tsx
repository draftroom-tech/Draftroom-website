import type { Metadata } from 'next';
import { BackToTop } from '@/components/BackToTop';
import { Navbar } from '@/components/Navbar';
import { Player } from '@/components/Player';
import { SmoothScroll } from '@/components/SmoothScroll';
import { Splash } from '@/components/Splash';
import { About } from '@/components/sections/About';
import { Clients } from '@/components/sections/Clients';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { Team } from '@/components/sections/Team';
import { Work } from '@/components/sections/Work';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  // Lets Google and others show the large picture and the full text. Here and not in the layout, so the 404 page stays out of search.
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
};

export default function Home() {
  return (
    <>
      <Splash />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Work />
        <Services />
        <Clients />
        <Team />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <Player />
      <SmoothScroll />
    </>
  );
}
