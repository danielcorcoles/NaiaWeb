import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { HeroSection } from './components/HeroSection';
import { WhatIsNaia } from './components/WhatIsNaia';
import { BottlesShowcase } from './components/BottlesShowcase';
import { WhyNaia } from './components/WhyNaia';
import { TrustedBy } from './components/TrustedBy';
import { Timeline } from './components/Timeline';
import { ImpactStats } from './components/ImpactStats';
import { PartnerSection } from './components/PartnerSection';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { ScrollProgress } from './components/ScrollProgress';
import { CustomCursor } from './components/CustomCursor';

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative bg-white text-neutral-900 overflow-hidden">
      <CustomCursor />
      <ScrollProgress scaleX={scaleX} />
      
      <HeroSection />
      <WhatIsNaia />
      <BottlesShowcase />
      <WhyNaia />
      <TrustedBy />
      <Timeline />
      <ImpactStats />
      <PartnerSection />
      <ContactForm />
      <Footer />

      {/* Floating scroll to top button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: showScrollTop ? 1 : 0, 
          scale: showScrollTop ? 1 : 0 
        }}
        transition={{ duration: 0.3 }}
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 z-50 bg-gradient-to-r from-emerald-500 to-cyan-500 p-4 rounded-full shadow-2xl hover:shadow-emerald-500/50 transition-shadow"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ArrowUp className="w-6 h-6 text-white" />
      </motion.button>
    </div>
  );
}
