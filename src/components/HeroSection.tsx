import { motion } from 'framer-motion';
import { weddingConfig } from '@/weddingConfig';
import { FloralCorner, FloralDivider } from '@/components/FloralOrnaments';
import { useReducedMotion } from '@/lib/useReducedMotion';

export function HeroSection() {
  const reduced = useReducedMotion();
  const { bride, groom, hero } = weddingConfig;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 overflow-hidden"
    >
      {/* corner ornaments */}
      <FloralCorner className="absolute top-6 left-6 w-24 md:w-36 text-sage/50" />
      <FloralCorner className="absolute top-6 right-6 w-24 md:w-36 text-sage/50 -scale-x-100" />
      <FloralCorner className="absolute bottom-6 left-6 w-24 md:w-36 text-rose/40 -scale-y-100" />
      <FloralCorner className="absolute bottom-6 right-6 w-24 md:w-36 text-rose/40 -scale-100" />

      <motion.div
        className="relative z-10 text-center max-w-3xl mx-auto"
        initial={reduced ? { opacity: 1 } : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* intro */}
        <motion.p
          className="font-sans text-xs md:text-sm tracking-[0.4em] uppercase text-gold-500 mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          {hero.intro}
        </motion.p>

     
      {/* groom name */}
        <motion.h1
          className="font-script text-7xl md:text-9xl text-burgundy leading-[0.85]"
          initial={reduced ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 1 }}
        >
          {groom.name}
        </motion.h1>

        {/* ampersand */}
        <motion.div
          className="my-2 md:my-4"
          initial={reduced ? {} : { opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-16 md:w-28 bg-gradient-to-r from-transparent to-gold/50" />
            <span className="font-display text-4xl md:text-6xl text-gradient-gold italic">
              &amp;
            </span>
            <span className="h-px w-16 md:w-28 bg-gradient-to-l from-transparent to-gold/50" />
          </div>
   {/* bride name */}
        </motion.div>
            <motion.h1
          className="font-script text-7xl md:text-9xl text-burgundy leading-[0.85]"
          initial={reduced ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          {bride.name}
        </motion.h1>

      

        {/* date + location */}
        <motion.div
          className="mt-10 mb-6"
          initial={reduced ? {} : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.3, duration: 1 }}
        >
          <FloralDivider className="w-72 md:w-96 mx-auto text-gold/60 mb-6" />
          <p className="font-display text-2xl md:text-3xl text-burgundy tracking-wide">
            {hero.dateLabel}
          </p>
          <p className="font-sans text-sm tracking-[0.25em] uppercase text-sage mt-2">
            {hero.locationLabel}
          </p>
        </motion.div>

        {/* hashtag */}
        <motion.p
          className="font-script text-3xl text-gold-500 mt-2"
          initial={reduced ? {} : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.6, duration: 1 }}
        >
          {weddingConfig.hashtag}
        </motion.p>
      </motion.div>

      {/* scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 2 }}
      >
        <div className="flex flex-col items-center gap-2 text-gold-500">
          <span className="font-sans text-[0.6rem] tracking-[0.3em] uppercase">
            Scroll
          </span>
          <svg width="18" height="28" viewBox="0 0 18 28" fill="none">
            <rect x="1" y="1" width="16" height="26" rx="8" stroke="currentColor" strokeWidth="1" opacity="0.5" />
            <motion.circle
              cx="9"
              cy="9"
              r="2"
              fill="currentColor"
              animate={reduced ? {} : { cy: [9, 16, 9] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
