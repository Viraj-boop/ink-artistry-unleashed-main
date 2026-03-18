import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const InkLevelIndicator = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY / scrollHeight;
      setProgress(scrolled);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden md:block">
      <div className="w-px h-32 bg-foreground/10 relative overflow-hidden rounded-full">
        <motion.div
          className="absolute bottom-0 left-0 w-full bg-accent rounded-full"
          style={{ height: `${(1 - progress) * 100}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>
    </div>
  );
};

export default InkLevelIndicator;
