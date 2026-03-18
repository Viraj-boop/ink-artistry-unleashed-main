import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import galleryWedding from '@/assets/gallery-wedding.jpg';
import galleryEngraving from '@/assets/gallery-engraving.jpg';
import galleryArt from '@/assets/gallery-art.jpg';
import galleryEvents from '@/assets/gallery-events.jpg';
import galleryWorkshop from '@/assets/gallery-workshop.jpg';

const images = [
  { src: galleryWedding, alt: 'Wedding calligraphy', rotate: -3 },
  { src: galleryEngraving, alt: 'Luxury engraving', rotate: 2 },
  { src: galleryArt, alt: 'Calligraphy art', rotate: -1.5 },
  { src: galleryEvents, alt: 'Event calligraphy', rotate: 3 },
  { src: galleryWorkshop, alt: 'Calligraphy workshop', rotate: -2 },
];

const GalleryImage = ({ src, alt, index }: { src: string; alt: string; index: number }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [images[index].rotate - 2, images[index].rotate, images[index].rotate + 2]);

  return (
    <motion.div
      ref={ref}
      className="relative group cursor-pointer"
      style={{ y, rotate }}
      whileHover={{ scale: 1.05, zIndex: 10 }}
      transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
    >
      <div
        className="overflow-hidden embossed"
        style={{
          borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
          boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)',
        }}
      >
        <motion.img
          src={src}
          alt={alt}
          className="w-full h-full object-cover aspect-[3/4]"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.8 }}
          loading="lazy"
        />
      </div>
    </motion.div>
  );
};

const GallerySection = () => {
  return (
    <section id="gallery" className="relative py-24 md:py-40 px-6 md:px-12 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.p
          className="font-body text-xs uppercase tracking-[0.4em] text-muted-foreground mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Moments
        </motion.p>
        <motion.h2
          className="font-display text-5xl md:text-7xl lg:text-8xl text-foreground mb-16 md:mb-24"
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        >
          A Living Gallery
        </motion.h2>

        {/* Staggered masonry-like grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
          <div className="space-y-6 md:space-y-10 mt-0">
            <GalleryImage src={images[0].src} alt={images[0].alt} index={0} />
            <GalleryImage src={images[3].src} alt={images[3].alt} index={3} />
          </div>
          <div className="space-y-6 md:space-y-10 mt-12 md:mt-20">
            <GalleryImage src={images[1].src} alt={images[1].alt} index={1} />
            <GalleryImage src={images[4].src} alt={images[4].alt} index={4} />
          </div>
          <div className="hidden md:block space-y-10 mt-8">
            <GalleryImage src={images[2].src} alt={images[2].alt} index={2} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
