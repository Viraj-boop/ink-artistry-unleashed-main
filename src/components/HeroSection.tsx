import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  const [phase, setPhase] = useState(0); // 0=blank, 1=drop, 2=spread, 3=reveal
  const inkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 400),
      setTimeout(() => setPhase(2), 1200),
      setTimeout(() => setPhase(3), 2000),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-background">
      {/* Paper texture base */}
      <div className="absolute inset-0" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='400' height='400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.04' numOctaves='5'/%3E%3CfeDiffuseLighting in='noise' lighting-color='%23f8f5f0' surfaceScale='2'%3E%3CfeDistantLight azimuth='45' elevation='60'/%3E%3C/feDiffuseLighting%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paper)'/%3E%3C/svg%3E")`,
      }} />

      {/* Ink drop */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          ref={inkRef}
          className="rounded-full bg-foreground"
          initial={{ width: 0, height: 0, opacity: 0 }}
          animate={
            phase >= 1
              ? phase >= 2
                ? { width: '300vmax', height: '300vmax', opacity: 0.97 }
                : { width: 20, height: 20, opacity: 1 }
              : {}
          }
          transition={
            phase >= 2
              ? { duration: 1.8, ease: [0.76, 0, 0.24, 1] }
              : { duration: 0.3 }
          }
        />
      </div>

      {/* Content revealed after ink spread */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center z-10 px-6"
        initial={{ opacity: 0 }}
        animate={phase >= 3 ? { opacity: 1 } : {}}
        transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
      >
        <motion.p
          className="font-body text-xs md:text-sm uppercase tracking-[0.4em] text-primary-foreground mb-6 md:mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={phase >= 3 ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 1 }}
        >
          Luxury Calligraphy & Engraving
        </motion.p>

        <motion.h1
          className="font-display text-6xl md:text-8xl lg:text-[10rem] text-primary-foreground text-center leading-none"
          initial={{ opacity: 0, scale: 0.9, filter: 'blur(20px)' }}
          animate={phase >= 3 ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
          transition={{ delay: 0.5, duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
        >
          Inkberry
        </motion.h1>

        <motion.p
          className="font-display text-xl md:text-3xl text-primary-foreground italic mt-4 md:mt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={phase >= 3 ? { opacity: 0.8, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 1 }}
        >
          by Namrata
        </motion.p>

        <motion.p
          className="font-body text-sm md:text-base text-primary-foreground/60 mt-8 md:mt-12 max-w-md text-center"
          initial={{ opacity: 0 }}
          animate={phase >= 3 ? { opacity: 1 } : {}}
          transition={{ delay: 1.2, duration: 1 }}
        >
          Your story, inscribed in soul.
        </motion.p>

        <motion.button
          className="mt-10 md:mt-14 px-8 py-4 border border-primary-foreground/30 text-primary-foreground font-body text-sm uppercase tracking-[0.3em] relative overflow-hidden group"
          style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}
          initial={{ opacity: 0, y: 30 }}
          animate={phase >= 3 ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.5, duration: 1 }}
          whileHover={{
            borderRadius: '30% 70% 60% 40% / 40% 70% 30% 60%',
            scale: 1.02,
          }}
          whileTap={{ scale: 0.97 }}
          onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="relative z-10">Create Your Story</span>
          <motion.div
            className="absolute inset-0 bg-primary-foreground"
            initial={{ scaleX: 0 }}
            whileHover={{ scaleX: 1 }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            style={{ transformOrigin: 'left' }}
          />
          <motion.span
            className="absolute inset-0 flex items-center justify-center text-foreground font-body text-sm uppercase tracking-[0.3em] z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            Create Your Story
          </motion.span>
        </motion.button>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={phase >= 3 ? { opacity: 1 } : {}}
        transition={{ delay: 2.5 }}
      >
        <motion.div
          className="w-px h-16 bg-primary-foreground/30 mx-auto"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: 'top' }}
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
