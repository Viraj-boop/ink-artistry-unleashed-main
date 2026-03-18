import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { label: 'Moments', href: '#gallery' },
  { label: 'Experiences', href: '#services' },
  { label: 'The Artist', href: '#about' },
  { label: 'Begin Your Piece', href: '#contact' },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollTo = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
        <div className="flex items-center justify-between px-6 md:px-12 py-6">
          <motion.a
            href="#"
            className="font-display text-2xl md:text-3xl text-primary-foreground tracking-tight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            Inkberry
          </motion.a>

          {/* Desktop nav */}
          <motion.div
            className="hidden md:flex items-center gap-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2, duration: 1 }}
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollTo(item.href)}
                className="font-body text-sm uppercase tracking-[0.2em] text-primary-foreground relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-full h-px bg-primary-foreground transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </button>
            ))}
          </motion.div>

          {/* Mobile burger */}
          <motion.button
            className="md:hidden flex flex-col gap-1.5 z-50"
            onClick={() => setIsOpen(!isOpen)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2 }}
          >
            <motion.span
              className="block w-6 h-px bg-primary-foreground"
              animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 4 : 0 }}
            />
            <motion.span
              className="block w-6 h-px bg-primary-foreground"
              animate={{ opacity: isOpen ? 0 : 1 }}
            />
            <motion.span
              className="block w-6 h-px bg-primary-foreground"
              animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -4 : 0 }}
            />
          </motion.button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-foreground flex items-center justify-center"
            initial={{ clipPath: 'circle(0% at 95% 5%)' }}
            animate={{ clipPath: 'circle(150% at 95% 5%)' }}
            exit={{ clipPath: 'circle(0% at 95% 5%)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex flex-col items-center gap-8">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.label}
                  onClick={() => scrollTo(item.href)}
                  className="font-display text-4xl text-primary-foreground"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
