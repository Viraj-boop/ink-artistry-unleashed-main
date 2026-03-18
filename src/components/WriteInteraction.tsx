import { useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

const WriteInteraction = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasDrawn, setHasDrawn] = useState(false);
  const isDrawing = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });

  const getPos = useCallback((e: MouseEvent | TouchEvent, canvas: HTMLCanvasElement) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * (canvas.width / rect.width),
      y: (clientY - rect.top) * (canvas.height / rect.height),
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 800;
    canvas.height = 300;

    ctx.strokeStyle = 'hsl(220, 40%, 10%)';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const startDraw = (e: MouseEvent | TouchEvent) => {
      e.preventDefault();
      isDrawing.current = true;
      const pos = getPos(e, canvas);
      lastPos.current = pos;
      setHasDrawn(true);
    };

    const draw = (e: MouseEvent | TouchEvent) => {
      e.preventDefault();
      if (!isDrawing.current) return;
      const pos = getPos(e, canvas);
      const dx = pos.x - lastPos.current.x;
      const dy = pos.y - lastPos.current.y;
      const speed = Math.sqrt(dx * dx + dy * dy);
      const lineWidth = Math.max(1, Math.min(6, 30 / (speed + 1)));

      ctx.beginPath();
      ctx.lineWidth = lineWidth;
      ctx.moveTo(lastPos.current.x, lastPos.current.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
      lastPos.current = pos;
    };

    const stopDraw = () => {
      isDrawing.current = false;
    };

    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDraw);
    canvas.addEventListener('mouseleave', stopDraw);
    canvas.addEventListener('touchstart', startDraw, { passive: false });
    canvas.addEventListener('touchmove', draw, { passive: false });
    canvas.addEventListener('touchend', stopDraw);

    return () => {
      canvas.removeEventListener('mousedown', startDraw);
      canvas.removeEventListener('mousemove', draw);
      canvas.removeEventListener('mouseup', stopDraw);
      canvas.removeEventListener('mouseleave', stopDraw);
      canvas.removeEventListener('touchstart', startDraw);
      canvas.removeEventListener('touchmove', draw);
      canvas.removeEventListener('touchend', stopDraw);
    };
  }, [getPos]);

  return (
    <section className="relative py-24 md:py-40 px-6 md:px-12 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <motion.p
          className="font-body text-xs uppercase tracking-[0.4em] text-muted-foreground mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Your Turn
        </motion.p>
        <motion.h2
          className="font-display text-4xl md:text-6xl text-foreground mb-6"
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        >
          Leave Your Mark
        </motion.h2>
        <motion.p
          className="font-body text-muted-foreground mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          Draw, write, express — this is how your event could feel.
        </motion.p>

        <motion.div
          className="relative embossed mx-auto"
          style={{ borderRadius: '3% 5% 4% 3% / 4% 3% 5% 4%' }}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <canvas
            ref={canvasRef}
            className="w-full cursor-crosshair bg-card"
            style={{
              aspectRatio: '8/3',
              borderRadius: '3% 5% 4% 3% / 4% 3% 5% 4%',
            }}
          />
          {!hasDrawn && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <p className="font-display text-2xl md:text-4xl text-muted-foreground/30 italic">
                Write something beautiful...
              </p>
            </div>
          )}
        </motion.div>

        {hasDrawn && (
          <motion.button
            className="mt-8 px-8 py-4 bg-foreground text-primary-foreground font-body text-sm uppercase tracking-[0.3em]"
            style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{
              borderRadius: '30% 70% 60% 40% / 40% 70% 30% 60%',
              scale: 1.02,
            }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Begin Your Piece
          </motion.button>
        )}
      </div>
    </section>
  );
};

export default WriteInteraction;
