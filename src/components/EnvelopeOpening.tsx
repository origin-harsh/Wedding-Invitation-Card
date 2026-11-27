
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { weddingConfig } from '@/weddingConfig';
import { useReducedMotion } from '@/lib/useReducedMotion';

type Phase = 'sealed' | 'breaking' | 'opening' | 'revealing' | 'done';

export function EnvelopeOpening({ onOpen }: { onOpen: () => void }) {
  const [phase, setPhase] = useState<Phase>('sealed');
  const reduced = useReducedMotion();
  const { bride, groom, envelope } = weddingConfig;

  const handleOpen = () => {
    if (reduced) {
      setPhase('done');
      onOpen();
      return;
    }

    setPhase('breaking');
    setTimeout(() => setPhase('opening'), 600);
    setTimeout(() => setPhase('revealing'), 1300);

    setTimeout(() => {
      setPhase('done');
      onOpen();
    }, 2800);
  };

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
          style={{
            backgroundImage: `
              linear-gradient(
                135deg,
                rgba(28, 9, 18, 0.82) 0%,
                rgba(75, 25, 43, 0.68) 45%,
                rgba(25, 8, 16, 0.88) 100%
              ),
              url('/image/wedding-images.jpeg')
            `,
            backgroundSize: 'cover',
            backgroundPosition: 'center center',
            backgroundRepeat: 'no-repeat',
            backgroundColor: '#190810',
          }}
          exit={{ opacity: 0, transition: { duration: 0.8 } }}
        >
          {/* Ambient golden glow */}
          <motion.div
            className="absolute w-[600px] h-[600px] rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(198,163,107,0.15) 0%, transparent 70%)',
            }}
            animate={
              reduced
                ? {}
                : { scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }
            }
            transition={{ duration: 6, repeat: Infinity }}
          />

          {/* Floating petals */}
          {!reduced && <FloatingPetals />}

          {/* Heading and couple names */}
          <motion.div
            className="absolute top-[9%] sm:top-[11%] text-center z-10 px-4 w-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: phase === 'sealed' ? 1 : 0.3, y: 0 }}
            transition={{ duration: 1.5, delay: 0.3 }}
          >
            <p className="font-script text-[clamp(2.5rem,7vw,4.5rem)] text-gold-100 mb-3 leading-tight drop-shadow-[0_3px_8px_rgba(0,0,0,0.9)]">
              {envelope.subtitle}
            </p>

            <div className="flex items-center justify-center gap-3 text-gold-400 mt-3">
              <span className="h-px w-8 sm:w-12 bg-gold-400/50" />

              <span className="font-sans text-sm sm:text-base md:text-lg tracking-[0.18em] uppercase drop-shadow-lg max-w-[75vw] break-words leading-relaxed">
                {groom.name} &amp; {bride.name}
              </span>

              <span className="h-px w-8 sm:w-12 bg-gold-400/50" />
            </div>
          </motion.div>

          {/* Main envelope */}
          <div
            className="relative z-10"
            style={{ perspective: '1200px' }}
          >
            <Envelope3D phase={phase} />

            {/* Wax seal */}
            <AnimatePresence>
              {phase === 'sealed' && (
                <motion.button
                  onClick={handleOpen}
                  className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 200, delay: 0.5 }}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Open your invitation"
                >
                  <WaxSeal initials={envelope.initials} />
                </motion.button>
              )}
            </AnimatePresence>

            {/* Seal breaking animation */}
            <AnimatePresence>
              {phase === 'breaking' && (
                <>
                  <motion.div
                    className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 z-30"
                    initial={{ scale: 1, opacity: 1 }}
                    animate={{
                      scale: [1, 1.3, 0],
                      opacity: [1, 0.5, 0],
                      rotate: [0, -15, -40],
                    }}
                    transition={{ duration: 0.6 }}
                  >
                    <WaxSeal initials={envelope.initials} />
                  </motion.div>

                  {/* Crack particles */}
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute left-1/2 top-[55%] w-1.5 h-1.5 rounded-full bg-gold-300 z-30"
                      initial={{ x: 0, y: 0, opacity: 1 }}
                      animate={{
                        x: (i - 2.5) * 40,
                        y: -30 - i * 8,
                        opacity: 0,
                      }}
                      transition={{ duration: 0.8 }}
                    />
                  ))}
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Open invitation text */}
          {phase === 'sealed' && (
            <motion.div
              className="absolute bottom-[9%] sm:bottom-[12%] text-center z-10 px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
            >
              <p className="font-sans text-xs sm:text-sm tracking-[0.25em] sm:tracking-[0.35em] uppercase text-gold-200/80 mb-3 drop-shadow-lg">
                {envelope.buttonText}
              </p>

              <motion.div
                className="text-gold-300 text-2xl mx-auto flex justify-center"
                animate={reduced ? {} : { y: [0, -6, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 5v14M6 13l6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>
            </motion.div>
          )}

          {/* Invitation card reveal */}
          <AnimatePresence>
            {phase === 'revealing' && (
              <motion.div
                className="absolute inset-0 z-40 flex items-center justify-center px-4 py-6"
                initial={{ scale: 0.7, opacity: 0, rotateX: -90 }}
                animate={{ scale: 1, opacity: 1, rotateX: 0 }}
                transition={{
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <InvitationCard />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* =========================================
   RESPONSIVE 3D ENVELOPE
========================================= */

function Envelope3D({ phase }: { phase: Phase }) {
  const flapOpen = phase === 'opening' || phase === 'revealing';
  const letterOut = phase === 'revealing';

  return (
    <div
      className="relative"
      style={{
        width: 'min(82vw, 420px)',
        aspectRatio: '15 / 11',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Letter inside */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 bg-ivory rounded-sm z-10"
        style={{
          width: '90%',
          height: '82%',
          top: '4.5%',
          boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
        }}
        animate={
          letterOut
            ? {
                y: -200,
                opacity: 0,
                transition: { duration: 0.8, delay: 0.3 },
              }
            : { y: 0, opacity: 1 }
        }
      >
        <div className="h-full flex items-center justify-center p-3 sm:p-4">
          <div className="text-center w-full">
            <div className="font-script text-xs sm:text-sm md:text-5xl text-burgundy leading-tight break-words">
              {weddingConfig.groom.name} &amp; {weddingConfig.bride.name}
            </div>

            <div className="text-gold-500 text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] mt-2 font-sans">
              {weddingConfig.weddingDateDisplay}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Envelope body */}
      <div
        className="absolute inset-0 rounded-sm"
        style={{
          background: 'linear-gradient(135deg, #b08e57 0%, #9a7a48 100%)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
        }}
      />

      {/* Envelope front */}
      <div
        className="absolute inset-0 rounded-sm z-20"
        style={{
          background: 'linear-gradient(135deg, #dcc39a 0%, #c6a36b 100%)',
          clipPath:
            'polygon(0 30%, 50% 100%, 100% 30%, 100% 100%, 0 100%)',
        }}
      />

      {/* Top flap */}
      <motion.div
        className="absolute inset-0 z-25"
        style={{
          background: 'linear-gradient(135deg, #dcc39a 0%, #b08e57 100%)',
          clipPath: 'polygon(0 0, 100% 0, 50% 60%)',
          transformOrigin: 'top',
        }}
        animate={{ rotateX: flapOpen ? 180 : 0 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      />

      {/* Gold border */}
      <div
        className="absolute inset-2 rounded-sm pointer-events-none z-15"
        style={{
          border: '1px solid rgba(255,249,240,0.3)',
        }}
      />
    </div>
  );
}

/* =========================================
   RESPONSIVE WAX SEAL
========================================= */

function WaxSeal({ initials }: { initials: string }) {
  return (
    <div
      className="relative rounded-full flex items-center justify-center"
      style={{
        width: 'clamp(4.5rem, 18vw, 7rem)',
        height: 'clamp(4.5rem, 18vw, 7rem)',
        background:
          'radial-gradient(circle at 35% 35%, #834150 0%, #672F3B 50%, #4E2230 100%)',
        boxShadow:
          '0 4px 12px rgba(0,0,0,0.4), inset 0 2px 4px rgba(255,255,255,0.15), inset 0 -2px 4px rgba(0,0,0,0.3)',
      }}
    >
      {/* Embossed ring */}
      <div
        className="absolute inset-2 rounded-full"
        style={{
          border: '1.5px solid rgba(198,163,107,0.4)',
        }}
      />

      <span className="font-display text-2xl sm:text-3xl text-gold-200 tracking-wider">
        {initials}
      </span>
    </div>
  );
}

/* =========================================
   RESPONSIVE INVITATION CARD
========================================= */

function InvitationCard() {
  return (
    <div
      className="w-[min(88vw,400px)] max-h-[82dvh] overflow-y-auto p-5 sm:p-8 rounded-sm text-center"
      style={{
        background: 'linear-gradient(180deg, #FFFDF8 0%, #FDF3E5 100%)',
        boxShadow:
          '0 30px 80px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(198,163,107,0.3)',
      }}
    >
      <p className="font-sans text-[0.6rem] sm:text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase text-gold-500 mb-4">
        Together with their families
      </p>

      {/* Groom First */}
      <div className="font-script text-5xl sm:text-6xl md:text-7xl text-burgundy leading-tight break-words">
        {weddingConfig.groom.name}
      </div>

      <div className="font-display text-3xl sm:text-4xl text-gold-400 my-2">
        &amp;
      </div>

      {/* Bride Second */}
      <div className="font-script text-5xl sm:text-6xl md:text-7xl text-burgundy leading-tight break-words">
        {weddingConfig.bride.name}
      </div>

      <div className="flex items-center justify-center gap-2 sm:gap-3 my-5 text-gold-400">
        <span className="h-px w-6 sm:w-10 bg-gold-400/40" />

        <span className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] font-sans uppercase">
          {weddingConfig.weddingDateDisplay}
        </span>

        <span className="h-px w-6 sm:w-10 bg-gold-400/40" />
      </div>

      <p className="text-burgundy/70 text-xs sm:text-sm font-sans break-words">
        {weddingConfig.weddingLocation}
      </p>
    </div>
  );
}

/* =========================================
   FLOATING PETALS
========================================= */

function FloatingPetals() {
  const petals = [...Array(12)];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {petals.map((_, i) => {
        const left = (i * 8.3) % 100;
        const delay = (i * 0.7) % 6;
        const duration = 8 + (i % 4) * 2;
        const size = 12 + (i % 3) * 6;

        const color =
          i % 3 === 0
            ? '#DDA6A5'
            : i % 3 === 1
              ? '#C6A36B'
              : '#EDE2D2';

        return (
          <motion.div
            key={i}
            className="absolute"
            style={{ left: `${left}%`, top: '-30px' }}
            initial={{ y: -30, rotate: 0, opacity: 0 }}
            animate={{
              y: '100vh',
              rotate: 360,
              opacity: [0, 0.7, 0.7, 0],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <Petal size={size} color={color} />
          </motion.div>
        );
      })}
    </div>
  );
}

function Petal({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <path
        d="M10 2 C 14 4, 18 8, 16 14 C 14 18, 10 18, 8 16 C 4 12, 4 6, 10 2 Z"
        fill={color}
        opacity="0.6"
      />
    </svg>
  );
}

/* =========================================
   PAGE PETALS OVERLAY
========================================= */

export function PetalsOverlay() {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (reduced || !mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[5] overflow-hidden">
      {[...Array(8)].map((_, i) => {
        const left = (i * 12.5) % 100;
        const delay = (i * 1.5) % 10;
        const duration = 14 + (i % 3) * 4;
        const size = 10 + (i % 3) * 5;

        const color =
          i % 3 === 0
            ? '#DDA6A5'
            : i % 3 === 1
              ? '#C6A36B'
              : '#EDE2D2';

        return (
          <motion.div
            key={i}
            className="absolute"
            style={{ left: `${left}%`, top: '-30px' }}
            initial={{ y: -30, rotate: 0, opacity: 0 }}
            animate={{
              y: '110vh',
              rotate: 320,
              opacity: [0, 0.5, 0.5, 0],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <Petal size={size} color={color} />
          </motion.div>
        );
      })}
    </div>
  );
}
