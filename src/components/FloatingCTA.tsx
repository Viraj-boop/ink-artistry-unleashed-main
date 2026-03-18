import { motion } from 'framer-motion';

const FloatingCTA = () => {
  return (
    <motion.button
      className="fixed bottom-8 right-8 z-50 px-6 py-3 bg-foreground text-primary-foreground font-body text-xs uppercase tracking-[0.2em] embossed"
      style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 3, duration: 0.8 }}
      whileHover={{
        borderRadius: '30% 70% 60% 40% / 40% 70% 30% 60%',
        scale: 1.05,
      }}
      whileTap={{ scale: 0.95 }}
      onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
    >
      Inquire
    </motion.button>
  );
};

export default FloatingCTA;
