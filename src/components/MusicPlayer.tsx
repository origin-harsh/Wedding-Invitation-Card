
import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Disc3, Volume2, VolumeX } from 'lucide-react';
import { weddingConfig } from '@/weddingConfig';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { WeddingMusic } from '@/lib/weddingMusic';

export function MusicPlayer({ autoPrompt }: { autoPrompt?: boolean }) {
  const reduced = useReducedMotion();

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const musicRef = useRef<WeddingMusic | null>(null);

  // Initialize music engine
  useEffect(() => {
    musicRef.current = new WeddingMusic();

    return () => {
      musicRef.current?.destroy();
    };
  }, []);

  // Automatically start music when invitation card opens
  useEffect(() => {
    if (!autoPrompt || !musicRef.current) return;

    try {
      musicRef.current.start();
      setPlaying(true);
    } catch (error) {
      console.warn('Music autoplay was blocked:', error);
      setPlaying(false);
    }
  }, [autoPrompt]);

  // Play / Pause
  const togglePlay = () => {
    if (!musicRef.current) return;

    if (playing) {
      musicRef.current.stop();
      setPlaying(false);
    } else {
      musicRef.current.start();
      musicRef.current.setMuted(muted);
      setPlaying(true);
    }
  };

  // Mute / Unmute
  const toggleMute = () => {
    if (!musicRef.current) return;

    const newMuted = !muted;
    musicRef.current.setMuted(newMuted);
    setMuted(newMuted);
  };

  return (
    <motion.div
      className="fixed bottom-5 right-5 z-[100] flex items-center gap-2"
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Mute / Unmute */}
      {playing && (
        <button
          onClick={toggleMute}
          className="w-9 h-9 rounded-full bg-[#672F3B]/90 border border-[#D4AF70]/60 text-[#F8E8C8] flex items-center justify-center shadow-lg backdrop-blur-sm"
          aria-label={muted ? 'Unmute music' : 'Mute music'}
        >
          {muted ? (
            <VolumeX className="w-4 h-4" />
          ) : (
            <Volume2 className="w-4 h-4" />
          )}
        </button>
      )}

      {/* Compact music logo / ON-OFF button */}
      <motion.button
        onClick={togglePlay}
        className="relative w-11 h-11 rounded-full bg-gradient-to-br from-[#E8C982] to-[#B88943] border border-[#FFF1C9] text-[#672F3B] flex items-center justify-center shadow-xl"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        aria-label={playing ? 'Turn music off' : 'Turn music on'}
        title={playing ? 'Turn music off' : 'Turn music on'}
      >
        {playing ? (
          <motion.div
            animate={reduced ? {} : { rotate: 360 }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <Disc3 className="w-6 h-6" />
          </motion.div>
        ) : (
          <Disc3 className="w-6 h-6 opacity-70" />
        )}

        {/* ON / OFF indicator */}
        <span
          className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#E8C982] ${
            playing ? 'bg-green-500' : 'bg-red-500'
          }`}
        />
      </motion.button>
    </motion.div>
  );
}
