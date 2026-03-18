import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-foreground py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div>
            <h3 className="font-display text-3xl text-primary-foreground mb-4">Inkberry</h3>
            <p className="font-display text-lg text-primary-foreground/50 italic">by Namrata</p>
          </div>

          <div className="flex flex-col md:flex-row gap-12">
            <div>
              <p className="font-body text-xs uppercase tracking-[0.3em] text-primary-foreground/40 mb-4">Navigate</p>
              <div className="space-y-3">
                {['Moments', 'Experiences', 'The Artist', 'Begin Your Piece'].map((item) => (
                  <button
                    key={item}
                    className="block font-body text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
                    onClick={() => {
                      const map: Record<string, string> = {
                        'Moments': '#gallery',
                        'Experiences': '#services',
                        'The Artist': '#about',
                        'Begin Your Piece': '#contact',
                      };
                      document.querySelector(map[item])?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-body text-xs uppercase tracking-[0.3em] text-primary-foreground/40 mb-4">Connect</p>
              <div className="space-y-3">
                <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="block font-body text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                  WhatsApp
                </a>
                <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" className="block font-body text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                  Instagram
                </a>
                <a href="mailto:hello@inkberry.studio" className="block font-body text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                  Email
                </a>
              </div>
            </div>
          </div>
        </div>

        <motion.div
          className="mt-16 pt-8 border-t border-primary-foreground/10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="font-body text-xs text-primary-foreground/30 text-center">
            © {new Date().getFullYear()} Inkberry by Namrata. Every stroke, a story.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
