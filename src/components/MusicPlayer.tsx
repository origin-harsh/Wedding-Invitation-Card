import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Play, Pause, Disc3 } from 'lucide-react';
import { weddingConfig } from '@/weddingConfig';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { WeddingMusic } from '@/lib/weddingMusic';

export function MusicPlayer({ autoPrompt }: { autoPrompt?: boolean }) {
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const musicRef = useRef<WeddingMusic | null>(null);

  // Initialize the music engine once
  useEffect(() => {
    musicRef.current = new WeddingMusic();
    return () => {
      musicRef.current?.destroy();
    };
  }, []);

  // Show a gentle prompt to play music after the invitation opens
  useEffect(() => {
    if (!autoPrompt) return;
    const timer = setTimeout(() => setShowPrompt(true), 1500);
    return () => clearTimeout(timer);
  }, [autoPrompt]);

  const togglePlay = () => {
    if (!musicRef.current) return;
    if (playing) {
      musicRef.current.stop();
      setPlaying(false);
    } else {
      musicRef.current.start();
      setPlaying(true);
      setShowPrompt(false);
    }
  };

  const toggleMute = () => {
    if (!musicRef.current) return;
    const newMuted = !muted;
    musicRef.current.setMuted(newMuted);
    setMuted(newMuted);
  };

  return (
    <>
      {/* Gentle prompt bubble */}
      <AnimatePresence>
        {showPrompt && !playing && (
          <motion.div
            className="fixed bottom-24 right-6 z-50"
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ duration: 0.5 }}
          >
            <button
              onClick={() => { togglePlay(); setExpanded(true); }}
              className="paper-card rounded-2xl px-5 py-4 flex items-center gap-3 max-w-[260px] text-left hover:shadow-lg transition-shadow group"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-300 to-gold-500 flex items-center justify-center text-ivory flex-shrink-0">
                <Disc3 className="w-5 h-5" />
              </div>
              <div>
                <p className="font-sans text-xs text-burgundy leading-snug">
                  Play wedding music
                </p>
                <p className="font-sans text-[0.65rem] text-gold-500 tracking-wide">
                  {weddingConfig.music.title}
                </p>
              </div>
            </button>
            {/* dismiss arrow */}
            <button
              onClick={() => setShowPrompt(false)}
              className="absolute -top-2 -left-2 w-5 h-5 rounded-full bg-ivory border border-gold/30 text-burgundy/50 hover:text-burgundy flex items-center justify-center text-xs"
              aria-label="Dismiss music prompt"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        onHoverStart={() => setExpanded(true)}
      >
        <div className="flex items-center gap-2">
          {/* label */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="paper-card rounded-full px-4 py-2"
              >
                <p className="font-sans text-xs text-burgundy whitespace-nowrap">
                  {weddingConfig.music.title}
                </p>
                <p className="font-sans text-[0.6rem] text-gold-500 tracking-wide">
                  {weddingConfig.music.artist}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* mute toggle */}
          {playing && (
            <button
              onClick={toggleMute}
              className="w-11 h-11 rounded-full paper-card flex items-center justify-center text-burgundy hover:text-gold-500 transition-colors"
              aria-label={muted ? 'Unmute' : 'Mute'}
            >
              {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
          )}

          {/* play/pause */}
          <motion.button
            onClick={() => { togglePlay(); setExpanded(true); }}
            className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-300 to-gold-500 flex items-center justify-center text-ivory shadow-lg hover:shadow-xl transition-shadow"
            aria-label={playing ? 'Pause music' : 'Play music'}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {playing ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5 ml-0.5" />
            )}
          </motion.button>

          {/* spinning disc + equalizer indicator */}
          {playing && (
            <div className="flex items-center gap-1.5 mr-1">
              <motion.div
                animate={reduced ? {} : { rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              >
                <Disc3 className="w-5 h-5 text-gold-500" />
              </motion.div>
              {!muted && (
                <div className="flex items-end gap-0.5 h-6">
                  {[...Array(4)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-0.5 bg-gold-400 rounded-full"
                      animate={reduced ? {} : { height: [4, 14, 4] }}
                      transition={{
                        duration: 0.6 + i * 0.15,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      style={{ height: 4 }}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </>
  );
}
