import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '@/weddingConfig';
import { FloralDivider, Mandala } from '@/components/FloralOrnaments';
import { useReducedMotion } from '@/lib/useReducedMotion';

function getTimeRemaining(target: string) {
  const total = Date.parse(target) - Date.now();
  if (total <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
  }
  return {
    days: Math.floor(total / (1000 * 60 * 60 * 24)),
    hours: Math.floor((total / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((total / (1000 * 60)) % 60),
    seconds: Math.floor((total / 1000) % 60),
    total,
  };
}

export function Countdown() {
  const reduced = useReducedMotion();
  const [time, setTime] = useState(() => getTimeRemaining(weddingConfig.weddingDate));

  useEffect(() => {
    const id = setInterval(() => {
      setTime(getTimeRemaining(weddingConfig.weddingDate));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: 'Days', value: time.days },
    { label: 'Hours', value: time.hours },
    { label: 'Minutes', value: time.minutes },
    { label: 'Seconds', value: time.seconds },
  ];

  return (
    <section
      id="countdown"
      className="relative py-24 md:py-32 px-6 overflow-hidden text-ivory"
      style={{
        background:
          'linear-gradient(180deg, #672F3B 0%, #4E2230 50%, #3A1A25 100%)',
      }}
    >
      {/* mandala watermark */}
      <Mandala className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] md:w-[700px] text-gold/10 animate-spin-slow" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <p className="font-sans text-xs tracking-[0.4em] uppercase text-gold-300 mb-4">
          The Big Day
        </p>
        <h2 className="font-display text-4xl md:text-6xl text-ivory mb-2">
          Counting Down
        </h2>
        <p className="font-script text-3xl text-rose-200 mb-10">
          {weddingConfig.weddingDateDisplay}
        </p>

        <FloralDivider className="w-72 mx-auto text-gold/50 mb-12" />

        {/* time units — typography-based, not boxes */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {units.map((unit, i) => (
            <motion.div
              key={unit.label}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.8 }}
              className="text-center"
            >
              <div className="relative">
                <motion.div
                  key={unit.value}
                  initial={reduced ? {} : { opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="font-display text-6xl md:text-8xl text-gradient-gold tabular-nums leading-none"
                >
                  {String(unit.value).padStart(2, '0')}
                </motion.div>
              </div>
              <p className="font-sans text-[0.65rem] md:text-xs tracking-[0.4em] uppercase text-gold-200/80 mt-3">
                {unit.label}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="font-script text-3xl text-rose-200/80 mt-12"
          initial={reduced ? {} : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Until forever begins
        </motion.p>
      </div>
    </section>
  );
}
