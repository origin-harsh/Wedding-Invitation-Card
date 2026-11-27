import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { weddingConfig } from '@/weddingConfig';

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { nav, bride, groom } = weddingConfig;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled ? 'py-3 bg-ivory/85 backdrop-blur-md shadow-sm' : 'py-5 bg-transparent'
        }`}
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          {/* logo / names */}
          <button
            onClick={() => handleClick('#hero')}
            className="flex items-center gap-2"
          >
            <span className="font-script text-2xl text-burgundy">
             {groom.name} <span className="text-gold-400">&amp;</span>  {bride.name}
            </span>
          </button>

          {/* desktop nav */}
          <div className="hidden md:flex items-center gap-7">
            {nav.map((item) => (
              <button
                key={item.href}
                onClick={() => handleClick(item.href)}
                className="font-sans text-xs tracking-[0.2em] uppercase text-burgundy/70 hover:text-gold-500 transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-gold-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </button>
            ))}
          </div>

          {/* mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden text-burgundy"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-30 bg-ivory/95 backdrop-blur-lg md:hidden flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex flex-col items-center gap-8">
              {nav.map((item, i) => (
                <motion.button
                  key={item.href}
                  onClick={() => handleClick(item.href)}
                  className="font-display text-3xl text-burgundy hover:text-gold-500 transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
