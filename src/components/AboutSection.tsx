import { motion } from 'framer-motion';
import artistPortrait from '@/assets/artist-portrait.jpg';

const AboutSection = () => {
  return (
    <section id="about" className="relative py-24 md:py-40 px-6 md:px-12 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.p
          className="font-body text-xs uppercase tracking-[0.4em] text-muted-foreground mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          The Artist
        </motion.p>

        <div className="flex flex-col md:flex-row gap-12 md:gap-20 items-center">
          {/* Portrait */}
          <motion.div
            className="md:w-2/5"
            initial={{ opacity: 0, x: -50, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          >
            <div
              className="overflow-hidden embossed"
              style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}
            >
              <img
                src={artistPortrait}
                alt="Namrata — Calligraphy Artist"
                className="w-full aspect-[3/4] object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            className="md:w-3/5"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
          >
            <h2 className="font-display text-5xl md:text-7xl text-foreground mb-8">
              Namrata
            </h2>

            <div className="space-y-6 font-body text-base md:text-lg text-muted-foreground leading-relaxed">
              <p>
                Every stroke carries intention. Every curve holds a story. For over a decade,
                I've devoted my craft to the belief that handwritten art possesses a power
                no digital medium can replicate.
              </p>
              <p>
                From intimate wedding suites to grand-scale brand installations, my work
                lives at the intersection of tradition and modern luxury — where the ancient
                art of calligraphy meets contemporary design sensibility.
              </p>
              <p>
                Each piece begins with deep listening. Understanding your vision, your emotion,
                your moment — and translating it into something you can hold, feel, and treasure.
              </p>
            </div>

            {/* Signature flourish */}
            <motion.svg
              viewBox="0 0 300 60"
              className="w-48 md:w-64 mt-8 text-accent"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: [0.76, 0, 0.24, 1] }}
            >
              <motion.path
                d="M10 40 Q 30 10, 60 35 T 120 30 T 180 35 T 240 25 Q 260 20, 280 30"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: 0.5 }}
              />
            </motion.svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
