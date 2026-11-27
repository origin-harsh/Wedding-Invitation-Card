
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { weddingConfig } from '@/weddingConfig';
import { FloralDivider, FloralCorner } from '@/components/FloralOrnaments';
import { useReducedMotion } from '@/lib/useReducedMotion';

export function RSVP() {
  const reduced = useReducedMotion();

  const bride = weddingConfig.bride.name;
  const groom = weddingConfig.groom.name;

  return (
    <section
      id="rsvp"
      className="relative py-24 md:py-32 px-5 sm:px-6 overflow-hidden text-ivory"
      style={{
        background:
          'linear-gradient(180deg, #672F3B 0%, #4E2230 60%, #3A1A25 100%)',
      }}
    >
      {/* Decorative floral corners */}
      <FloralCorner className="absolute top-5 left-3 sm:top-8 sm:left-8 w-24 sm:w-32 md:w-40 text-gold/20" />

      <FloralCorner className="absolute bottom-5 right-3 sm:bottom-8 sm:right-8 w-24 sm:w-32 md:w-40 text-gold/20 -scale-100" />

      {/* Background decorative glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full bg-rose-300/5 blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">

        {/* Section Heading */}
        <motion.div
          initial={reduced ? {} : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="flex justify-center items-center gap-3 mb-5">
            <Sparkles className="w-4 h-4 text-gold-300" />

            <p className="font-sans text-[10px] sm:text-xs tracking-[0.35em] uppercase text-gold-300">
              A Message From Our Hearts
            </p>

            <Sparkles className="w-4 h-4 text-gold-300" />
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-ivory mb-4">
            A Note from the Couple
          </h2>

          <p className="font-script text-2xl sm:text-3xl text-rose-200">
            With love, from both of us
          </p>

          <FloralDivider className="w-56 sm:w-64 mx-auto mt-6 text-gold/50" />
        </motion.div>

        {/* Letter Card */}
        <motion.div
          initial={reduced ? {} : { opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative max-w-2xl mx-auto"
        >
          {/* Outer golden border */}
          <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-gold-300/50 via-transparent to-gold-300/30 blur-[1px]" />

          <div className="relative rounded-2xl border border-gold/30 bg-[#FFF9F0]/[0.06] backdrop-blur-md px-6 py-10 sm:px-10 sm:py-14 md:px-16 md:py-16 text-center shadow-2xl">

            {/* Top Heart */}
            <motion.div
              animate={reduced ? {} : { scale: [1, 1.12, 1] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-8 rounded-full border border-gold/40 bg-gold/10 flex items-center justify-center"
            >
              <Heart className="w-7 h-7 sm:w-8 sm:h-8 text-gold-300 fill-gold-300/20" />
            </motion.div>

            {/* Letter Content */}
            <div className="space-y-6">

              <p className="font-script text-3xl sm:text-4xl text-gold-300">
                Dear Family & Friends,
              </p>

              <div className="w-12 h-px bg-gold/50 mx-auto" />

              <p className="font-sans text-sm sm:text-base leading-8 sm:leading-9 text-ivory/85">
                As we begin this beautiful new chapter of our lives,
                our hearts are filled with happiness, gratitude,
                and excitement.
              </p>

              <p className="font-sans text-sm sm:text-base leading-8 sm:leading-9 text-ivory/85">
                We feel truly blessed to have wonderful people like you
                in our lives. Your love, blessings, and presence have
                always made our journey special.
              </p>

              <p className="font-sans text-sm sm:text-base leading-8 sm:leading-9 text-ivory/85">
                As we celebrate the beginning of our forever,
                we would be delighted to have you by our side.
                Your presence will make our special moments
                even more memorable.
              </p>

              <p className="font-sans text-sm sm:text-base leading-8 sm:leading-9 text-ivory/85">
                Thank you for being a part of our story.
                We cannot wait to celebrate this beautiful occasion
                with you!
              </p>

            </div>

            {/* Closing */}
            <div className="mt-10 pt-8 border-t border-gold/20">

              <p className="font-script text-2xl sm:text-3xl text-rose-200 mb-5">
                With all our love,
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
                <span className="font-display text-3xl sm:text-4xl md:text-5xl text-gold-300">
                  {groom}
                </span>

                <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-rose-300 fill-rose-300/40" />

                <span className="font-display text-3xl sm:text-4xl md:text-5xl text-gold-300">
                  {bride}
                </span>
              </div>

              <p className="font-sans text-[10px] sm:text-xs tracking-[0.3em] uppercase text-ivory/50 mt-5">
                Forever Begins Here
              </p>

            </div>

          </div>
        </motion.div>

        {/* Bottom Message */}
        <motion.div
          initial={reduced ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mt-12 md:mt-16"
        >
          <FloralDivider className="w-48 sm:w-56 mx-auto text-gold/40 mb-6" />

          <p className="font-script text-2xl sm:text-3xl text-rose-200">
            Your blessings mean the world to us
          </p>

          <div className="flex justify-center items-center gap-2 mt-4">
            <Heart className="w-3 h-3 text-gold-300 fill-gold-300/50" />
            <span className="font-sans text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-ivory/40">
              Made with Love
            </span>
            <Heart className="w-3 h-3 text-gold-300 fill-gold-300/50" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
