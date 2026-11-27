import { motion } from 'framer-motion';
import { weddingConfig } from '@/weddingConfig';
import { FloralDivider, LeafSprig } from '@/components/FloralOrnaments';
import { useReducedMotion } from '@/lib/useReducedMotion';

export function OurStory() {
  const reduced = useReducedMotion();
  const { story } = weddingConfig;

  return (
    <section
      id="story"
      className="relative py-24 md:py-32 px-6 bg-gradient-to-b from-ivory via-beige/40 to-ivory overflow-hidden"
    >
      {/* decorative side sprigs */}
      <LeafSprig className="absolute left-0 top-20 h-64 text-sage/30 hidden md:block" />
      <LeafSprig className="absolute right-0 bottom-20 h-64 text-rose/25 hidden md:block -scale-x-100" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* header */}
        <div className="text-center mb-20">
          <p className="section-eyebrow mb-4">The Journey</p>
          <h2 className="section-title">Our Story</h2>
          <FloralDivider className="w-72 mx-auto text-gold/50 mt-6" />
        </div>

        {/* timeline */}
        <div className="relative">
          {/* central line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent md:-translate-x-1/2" />

          {story.map((entry, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={entry.title}
                className={`relative flex items-center mb-16 md:mb-24 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* node dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                  <div className="w-4 h-4 rounded-full bg-ivory border-2 border-gold flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                  </div>
                </div>

                {/* card */}
                <div
                  className={`ml-12 md:ml-0 md:w-[45%] ${
                    isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12'
                  }`}
                >
                  <div className="paper-card rounded-lg p-6 md:p-8">
                    {/* date pill */}
                    <span
                      className={`inline-block font-sans text-[0.65rem] tracking-[0.3em] uppercase text-gold-500 mb-3 ${
                        isLeft ? 'md:ml-auto' : ''
                      }`}
                    >
                      {entry.date}
                    </span>
                    <h3 className="font-display text-2xl md:text-3xl text-burgundy mb-3">
                      {entry.title}
                    </h3>
                    <p className="text-burgundy/70 leading-relaxed font-sans text-sm md:text-base">
                      {entry.description}
                    </p>
                  </div>
                </div>

                {/* spacer for other side on desktop */}
                <div className="hidden md:block md:w-[45%]" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
