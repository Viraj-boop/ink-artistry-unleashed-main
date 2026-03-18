import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
  { question: "What occasion are we celebrating?", options: ['Wedding', 'Corporate Event', 'Brand Project', 'Personal Gift', 'Workshop', 'Other'] },
  { question: "When is the moment?", type: 'date' },
  { question: "Tell us about your vision", type: 'textarea' },
  { question: "How shall we reach you?", type: 'contact' },
];

const ContactSection = () => {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const next = () => {
    if (step < steps.length - 1) setStep(step + 1);
    else setSubmitted(true);
  };

  const currentStep = steps[step];

  return (
    <section id="contact" className="relative py-24 md:py-40 px-6 md:px-12 bg-foreground min-h-screen flex items-center">
      <div className="max-w-3xl mx-auto w-full">
        <motion.p
          className="font-body text-xs uppercase tracking-[0.4em] text-primary-foreground/50 mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Begin Your Piece
        </motion.p>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -30, filter: 'blur(8px)' }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            >
              {/* Progress */}
              <div className="flex gap-2 mb-12">
                {steps.map((_, i) => (
                  <div
                    key={i}
                    className="h-px flex-1 transition-colors duration-500"
                    style={{
                      backgroundColor: i <= step
                        ? 'hsl(43, 46%, 60%)'
                        : 'hsl(220, 40%, 10%, 0.3)',
                    }}
                  />
                ))}
              </div>

              <h3 className="font-display text-3xl md:text-5xl text-primary-foreground mb-10">
                {currentStep.question}
              </h3>

              {currentStep.options && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {currentStep.options.map((opt) => (
                    <button
                      key={opt}
                      className={`py-4 px-6 border font-body text-sm uppercase tracking-[0.15em] transition-all duration-300 ${
                        formData.occasion === opt
                          ? 'border-accent text-accent bg-accent/10'
                          : 'border-primary-foreground/20 text-primary-foreground/70 hover:border-primary-foreground/50'
                      }`}
                      style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}
                      onClick={() => {
                        setFormData({ ...formData, occasion: opt });
                        setTimeout(next, 300);
                      }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}

              {currentStep.type === 'date' && (
                <div className="space-y-6">
                  <input
                    type="date"
                    className="w-full bg-transparent border-b border-primary-foreground/30 text-primary-foreground font-body text-lg py-4 focus:outline-none focus:border-accent transition-colors"
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                  <button
                    onClick={next}
                    className="mt-8 font-body text-xs uppercase tracking-[0.3em] text-accent relative group"
                  >
                    Continue
                    <span className="absolute bottom-0 left-0 w-full h-px bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </button>
                </div>
              )}

              {currentStep.type === 'textarea' && (
                <div className="space-y-6">
                  <textarea
                    rows={4}
                    className="w-full bg-transparent border-b border-primary-foreground/30 text-primary-foreground font-body text-lg py-4 focus:outline-none focus:border-accent transition-colors resize-none"
                    placeholder="Every detail matters to us..."
                    onChange={(e) => setFormData({ ...formData, vision: e.target.value })}
                  />
                  <button
                    onClick={next}
                    className="font-body text-xs uppercase tracking-[0.3em] text-accent relative group"
                  >
                    Continue
                    <span className="absolute bottom-0 left-0 w-full h-px bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </button>
                </div>
              )}

              {currentStep.type === 'contact' && (
                <div className="space-y-6">
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full bg-transparent border-b border-primary-foreground/30 text-primary-foreground font-body text-lg py-4 focus:outline-none focus:border-accent transition-colors"
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full bg-transparent border-b border-primary-foreground/30 text-primary-foreground font-body text-lg py-4 focus:outline-none focus:border-accent transition-colors"
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                  <motion.button
                    onClick={next}
                    className="mt-8 px-10 py-5 bg-accent text-foreground font-body text-sm uppercase tracking-[0.3em]"
                    style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}
                    whileHover={{
                      borderRadius: '30% 70% 60% 40% / 40% 70% 30% 60%',
                      scale: 1.02,
                    }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Send Your Letter
                  </motion.button>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
              className="text-center"
            >
              <h3 className="font-display text-4xl md:text-6xl text-primary-foreground mb-6">
                Thank You
              </h3>
              <p className="font-body text-primary-foreground/60 text-lg max-w-lg mx-auto">
                Your message is being carried to the studio.
                Expect a response with the next tide.
              </p>
              {/* Flourish */}
              <motion.svg
                viewBox="0 0 200 40"
                className="w-32 mx-auto mt-8 text-accent"
              >
                <motion.path
                  d="M10 20 Q 50 5, 100 20 T 190 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: [0.76, 0, 0.24, 1] }}
                />
              </motion.svg>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ContactSection;
