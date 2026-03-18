import { useEffect } from 'react';
import Lenis from 'lenis';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import GallerySection from '@/components/GallerySection';
import ServicesSection from '@/components/ServicesSection';
import AboutSection from '@/components/AboutSection';
import WriteInteraction from '@/components/WriteInteraction';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import PaperTexture from '@/components/PaperTexture';
import InkCursor from '@/components/InkCursor';
import FloatingCTA from '@/components/FloatingCTA';
import InkLevelIndicator from '@/components/InkLevelIndicator';

const Index = () => {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative">
      <PaperTexture />
      <InkCursor />
      <Navigation />
      <FloatingCTA />
      <InkLevelIndicator />

      <main>
        <HeroSection />
        <GallerySection />
        <ServicesSection />
        <AboutSection />
        <WriteInteraction />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
