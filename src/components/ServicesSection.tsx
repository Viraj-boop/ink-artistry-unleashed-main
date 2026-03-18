import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import galleryWedding from '@/assets/gallery-wedding.jpg';
import galleryEngraving from '@/assets/gallery-engraving.jpg';
import galleryEvents from '@/assets/gallery-events.jpg';
import galleryWorkshop from '@/assets/gallery-workshop.jpg';

const services = [
  {
    title: 'Weddings',
    subtitle: 'Where love meets letterform',
    description: 'Bespoke wedding suites crafted with intention — invitations, vow books, place cards, and live calligraphy that transforms your celebration into a tactile love letter.',
    image: galleryWedding,
    mood: 'romantic',
    accent: 'hsl(350, 20%, 88%)',
  },
  {
    title: 'Engraving',
    subtitle: 'Precision etched in permanence',
    description: 'From luxury accessories to corporate gifts, each piece is engraved with meticulous care — transforming everyday objects into cherished heirlooms.',
    image: galleryEngraving,
    mood: 'precise',
    accent: 'hsl(43, 46%, 60%)',
  },
  {
    title: 'Events',
    subtitle: 'Moments made tangible',
    description: 'Live calligraphy experiences for galas, launches, and celebrations. Your guests leave with a personalized piece of art — and a memory of magic.',
    image: galleryEvents,
    mood: 'dynamic',
    accent: 'hsl(36, 33%, 80%)',
  },
  {
    title: 'Workshops',
    subtitle: 'Discover the art within',
    description: 'Intimate group sessions and private tutorials. Learn the meditative art of calligraphy in a warm studio environment. All materials provided.',
    image: galleryWorkshop,
    mood: 'warm',
    accent: 'hsl(36, 40%, 75%)',
  },
];

const ServicesSection = () => {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="services" className="relative py-24 md:py-40 px-6 md:px-12 bg-background">
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1 }}
      >
        <motion.p
          className="font-body text-xs uppercase tracking-[0.4em] text-muted-foreground mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Experiences
        </motion.p>
        <motion.h2
          className="font-display text-5xl md:text-7xl lg:text-8xl text-foreground mb-16 md:mb-24"
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        >
          The Craft
        </motion.h2>

        <div className="space-y-2">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              className="group cursor-pointer border-t border-border/50 relative"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              <div className="py-8 md:py-12 flex items-center justify-between relative z-10">
                <div className="flex-1">
                  <div className="flex items-baseline gap-4 md:gap-8">
                    <span className="font-body text-xs text-muted-foreground">
                      0{i + 1}
                    </span>
                    <h3 className="font-display text-3xl md:text-5xl lg:text-6xl text-foreground group-hover:text-accent transition-colors duration-500">
                      {service.title}
                    </h3>
                  </div>
                  <AnimatePresence>
                    {active === i && (
                      <motion.p
                        className="font-display text-lg md:text-xl italic text-muted-foreground ml-8 md:ml-16 mt-2"
                        initial={{ opacity: 0, height: 0, y: -10 }}
                        animate={{ opacity: 1, height: 'auto', y: 0 }}
                        exit={{ opacity: 0, height: 0, y: -10 }}
                        transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                      >
                        {service.subtitle}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Arrow */}
                <motion.div
                  className="text-foreground"
                  animate={{ x: active === i ? 10 : 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </motion.div>
              </div>

              {/* Expanded content */}
              <AnimatePresence>
                {active === i && (
                  <motion.div
                    className="overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                  >
                    <div className="pb-8 md:pb-12 flex flex-col md:flex-row gap-6 md:gap-12 ml-8 md:ml-16">
                      <div className="md:w-1/3">
                        <div
                          className="aspect-[4/3] overflow-hidden embossed"
                          style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}
                        >
                          <motion.img
                            src={service.image}
                            alt={service.title}
                            className="w-full h-full object-cover"
                            initial={{ scale: 1.2, filter: 'blur(10px)' }}
                            animate={{ scale: 1, filter: 'blur(0px)' }}
                            transition={{ duration: 0.8 }}
                          />
                        </div>
                      </div>
                      <div className="md:w-2/3 flex flex-col justify-center">
                        <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
                          {service.description}
                        </p>
                        <button
                          className="mt-6 font-body text-xs uppercase tracking-[0.3em] text-foreground self-start relative group/btn"
                          onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                          Commission a Masterpiece
                          <span className="absolute bottom-0 left-0 w-full h-px bg-foreground transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-500 origin-left" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Background color on hover */}
              <motion.div
                className="absolute inset-0 -z-0"
                style={{ backgroundColor: service.accent }}
                initial={{ opacity: 0 }}
                animate={{ opacity: active === i ? 0.15 : 0 }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default ServicesSection;
