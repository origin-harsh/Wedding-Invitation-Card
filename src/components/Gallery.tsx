import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { weddingConfig } from '@/weddingConfig';
import { FloralDivider } from '@/components/FloralOrnaments';
import { useReducedMotion } from '@/lib/useReducedMotion';

// Generate gallery illustrations — watercolor scenes that match each alt description
const galleryScenes = [
  { alt: 'Couple by the lake', colors: ['#DDA6A5', '#C6A36B', '#A6AE91'], scene: 'couple' },
  { alt: 'Bride in lehenga', colors: ['#672F3B', '#C6A36B', '#DDA6A5'], scene: 'bride' },
  { alt: 'Groom in sherwani', colors: ['#C6A36B', '#672F3B', '#A6AE91'], scene: 'groom' },
  { alt: 'Mandap with flowers', colors: ['#DDA6A5', '#A6AE91', '#C6A36B'], scene: 'mandap' },
  { alt: 'Haldi ceremony', colors: ['#C6A36B', '#A6AE91', '#DDA6A5'], scene: 'haldi' },
  { alt: 'Sangeet dance', colors: ['#672F3B', '#C6A36B', '#DDA6A5'], scene: 'sangeet' },
  { alt: 'Mehendi henna', colors: ['#A6AE91', '#672F3B', '#C6A36B'], scene: 'mehendi' },
  { alt: 'Garland exchange', colors: ['#DDA6A5', '#C6A36B', '#672F3B'], scene: 'garland' },
];

export function Gallery() {
  const reduced = useReducedMotion();
  const [lightbox, setLightbox] = useState<number | null>(null);

  const close = useCallback(() => setLightbox(null), []);
  const next = useCallback(
    () => setLightbox((prev) => (prev === null ? prev : (prev + 1) % galleryScenes.length)),
    []
  );
  const prev = useCallback(
    () => setLightbox((prev) => (prev === null ? prev : (prev - 1 + galleryScenes.length) % galleryScenes.length)),
    []
  );

  return (
    <section id="gallery" className="relative py-24 md:py-32 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* header */}
        <div className="text-center mb-16">
          <p className="section-eyebrow mb-4">Captured Moments</p>
          <h2 className="section-title">Wedding Gallery</h2>
          <FloralDivider className="w-72 mx-auto text-gold/50 mt-6" />
        </div>

        {/* masonry grid */}
        <div className="columns-2 md:columns-3 gap-4 md:gap-6 space-y-4 md:space-y-6">
          {galleryScenes.map((scene, i) => (
            <motion.button
              key={i}
              onClick={() => setLightbox(i)}
              className="relative w-full block rounded-xl overflow-hidden group break-inside-avoid"
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1 }}
              style={{ aspectRatio: i % 3 === 0 ? '3/4' : i % 3 === 1 ? '4/5' : '1/1' }}
              aria-label={scene.alt}
            >
              <GalleryIllustration scene={scene.scene} colors={scene.colors} />
              {/* hover overlay */}
              <div className="absolute inset-0 bg-burgundy/0 group-hover:bg-burgundy/30 transition-all duration-500 flex items-end p-4">
                <p className="text-ivory text-sm font-sans opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400">
                  {scene.alt}
                </p>
              </div>
              {/* border frame */}
              <div className="absolute inset-2 rounded-lg border border-gold/0 group-hover:border-gold/30 transition-all duration-500 pointer-events-none" />
            </motion.button>
          ))}
        </div>
      </div>

      {/* lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-burgundy-600/90 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            {/* close */}
            <button
              onClick={close}
              className="absolute top-6 right-6 text-ivory/80 hover:text-ivory transition-colors z-10"
              aria-label="Close gallery"
            >
              <X className="w-7 h-7" />
            </button>

            {/* prev */}
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 md:left-8 text-ivory/60 hover:text-ivory transition-colors z-10"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            {/* image */}
            <motion.div
              key={lightbox}
              className="relative max-w-2xl w-full aspect-[4/3] rounded-xl overflow-hidden"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <GalleryIllustration
                scene={galleryScenes[lightbox].scene}
                colors={galleryScenes[lightbox].colors}
                large
              />
            </motion.div>

            {/* next */}
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 md:right-8 text-ivory/60 hover:text-ivory transition-colors z-10"
              aria-label="Next image"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            {/* caption */}
            <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ivory/80 font-sans text-sm tracking-wide">
              {galleryScenes[lightbox].alt}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// Watercolor-style illustration generator for gallery items
function GalleryIllustration({
  scene,
  colors,
  large = false,
}: {
  scene: string;
  colors: string[];
  large?: boolean;
}) {
  return (
    <div
      className="w-full h-full"
      style={{
        background: `linear-gradient(135deg, ${colors[0]}33 0%, ${colors[1]}33 50%, ${colors[2]}33 100%)`,
      }}
    >
      <svg viewBox="0 0 400 300" className="w-full h-full" fill="none" preserveAspectRatio="xMidYMid slice">
        {/* watercolor wash background */}
        <ellipse cx="100" cy="80" rx="120" ry="80" fill={colors[0]} opacity="0.15" />
        <ellipse cx="300" cy="220" rx="130" ry="90" fill={colors[1]} opacity="0.15" />
        <ellipse cx="200" cy="150" rx="100" ry="70" fill={colors[2]} opacity="0.1" />

        {renderScene(scene, colors)}
      </svg>
    </div>
  );
}

function renderScene(scene: string, colors: string[]) {
  const [c1, c2, c3] = colors;
  switch (scene) {
    case 'couple':
      return (
        <g stroke={c2} strokeWidth="1.5" opacity="0.6">
          {/* two figures */}
          <ellipse cx="160" cy="120" rx="14" ry="16" fill={c1} opacity="0.3" />
          <path d="M146 136 Q 160 145, 174 136 L 178 230 L 142 230 Z" fill={c1} opacity="0.25" />
          <ellipse cx="230" cy="118" rx="14" ry="16" fill={c2} opacity="0.3" />
          <path d="M216 134 Q 230 145, 244 134 L 248 230 L 212 230 Z" fill={c2} opacity="0.25" />
          {/* mandap hint */}
          <path d="M100 100 Q 200 70, 300 100" opacity="0.3" />
          {/* ground flowers */}
          <circle cx="110" cy="250" r="5" fill={c1} opacity="0.3" stroke="none" />
          <circle cx="290" cy="250" r="5" fill={c3} opacity="0.3" stroke="none" />
          <circle cx="180" cy="260" r="4" fill={c1} opacity="0.3" stroke="none" />
        </g>
      );
    case 'bride':
      return (
        <g stroke={c1} strokeWidth="1.5" opacity="0.6">
          {/* bride figure with veil */}
          <ellipse cx="200" cy="100" rx="18" ry="22" fill={c1} opacity="0.3" />
          {/* veil */}
          <path d="M180 110 Q 160 150, 155 220 L 245 220 Q 240 150, 220 110" fill={c3} opacity="0.2" />
          {/* lehenga */}
          <path d="M175 130 Q 200 140, 225 130 L 250 250 L 150 250 Z" fill={c1} opacity="0.3" />
          {/* dupatta */}
          <path d="M160 140 Q 200 120, 240 140" fill={c2} opacity="0.15" stroke={c2} />
          {/* jewelry dots */}
          <circle cx="194" cy="95" r="1.5" fill={c2} opacity="0.6" stroke="none" />
          <circle cx="206" cy="95" r="1.5" fill={c2} opacity="0.6" stroke="none" />
          {/* flowers in hair */}
          <circle cx="185" cy="82" r="4" fill={c3} opacity="0.4" stroke="none" />
          <circle cx="215" cy="82" r="4" fill={c3} opacity="0.4" stroke="none" />
        </g>
      );
    case 'groom':
      return (
        <g stroke={c1} strokeWidth="1.5" opacity="0.6">
          {/* groom with turban */}
          <path d="M175 80 Q 200 55, 225 80" fill={c2} opacity="0.35" stroke={c2} />
          <ellipse cx="200" cy="100" rx="16" ry="18" fill={c1} opacity="0.3" />
          {/* sherwani */}
          <path d="M180 120 Q 200 130, 220 120 L 235 250 L 165 250 Z" fill={c1} opacity="0.25" />
          {/* turban ornament */}
          <circle cx="200" cy="68" r="3" fill={c2} opacity="0.5" stroke="none" />
          {/* stole */}
          <path d="M175 130 Q 200 145, 225 130" fill={c3} opacity="0.15" stroke={c3} />
        </g>
      );
    case 'mandap':
      return (
        <g stroke={c2} strokeWidth="1.5" opacity="0.5">
          {/* mandap structure */}
          <path d="M80 80 L 80 240" strokeWidth="2" />
          <path d="M320 80 L 320 240" strokeWidth="2" />
          <path d="M60 80 Q 200 40, 340 80" strokeWidth="2" fill={c1} opacity="0.15" />
          {/* drapes */}
          <path d="M85 85 Q 200 100, 315 85" fill={c1} opacity="0.2" stroke={c1} />
          <path d="M85 100 Q 200 120, 315 100" opacity="0.3" />
          {/* flowers columns */}
          {[110, 160, 200, 240, 290].map((x) => (
            <circle key={x} cx={x} cy="95" r="5" fill={c1} opacity="0.35" stroke="none" />
          ))}
          {/* fire */}
          <path d="M195 200 Q 185 190, 190 175 Q 200 185, 210 175 Q 215 190, 205 200 Z" fill={c2} opacity="0.4" stroke={c2} />
          {/* floor */}
          <ellipse cx="200" cy="250" rx="120" ry="8" fill={c3} opacity="0.15" stroke="none" />
        </g>
      );
    case 'haldi':
      return (
        <g stroke={c1} strokeWidth="1.5" opacity="0.6">
          {/* bowl */}
          <ellipse cx="200" cy="180" rx="60" ry="15" fill={c1} opacity="0.3" />
          <path d="M140 180 Q 145 230, 200 235 Q 255 230, 260 180" fill={c1} opacity="0.2" />
          {/* paste */}
          <ellipse cx="200" cy="175" rx="50" ry="10" fill={c1} opacity="0.5" stroke="none" />
          {/* leaves */}
          <ellipse cx="120" cy="160" rx="18" ry="7" transform="rotate(-30 120 160)" fill={c3} opacity="0.3" stroke={c3} />
          <ellipse cx="280" cy="160" rx="18" ry="7" transform="rotate(30 280 160)" fill={c3} opacity="0.3" stroke={c3} />
          {/* flowers */}
          <circle cx="115" cy="140" r="6" fill={c2} opacity="0.4" stroke="none" />
          <circle cx="285" cy="140" r="6" fill={c2} opacity="0.4" stroke="none" />
          {/* splashes */}
          <circle cx="150" cy="120" r="4" fill={c1} opacity="0.3" stroke="none" />
          <circle cx="250" cy="115" r="3" fill={c1} opacity="0.3" stroke="none" />
        </g>
      );
    case 'sangeet':
      return (
        <g stroke={c1} strokeWidth="1.5" opacity="0.6">
          {/* dancing figures */}
          <ellipse cx="150" cy="110" rx="12" ry="14" fill={c2} opacity="0.3" />
          <path d="M138 124 Q 150 150, 165 130 L 175 220 L 125 220 Z" fill={c2} opacity="0.25" />
          {/* arm raised */}
          <path d="M140 130 Q 120 100, 110 80" strokeWidth="2" />
          <ellipse cx="250" cy="105" rx="12" ry="14" fill={c1} opacity="0.3" />
          <path d="M238 119 Q 250 145, 265 125 L 275 220 L 225 220 Z" fill={c1} opacity="0.25" />
          <path d="M262 125 Q 285 95, 295 75" strokeWidth="2" />
          {/* musical notes */}
          <g opacity="0.4" fill={c3} stroke="none">
            <circle cx="80" cy="80" r="5" />
            <circle cx="310" cy="70" r="5" />
            <circle cx="100" cy="200" r="4" />
            <circle cx="300" cy="190" r="4" />
          </g>
          {/* stage spotlight */}
          <ellipse cx="200" cy="230" rx="100" ry="10" fill={c2} opacity="0.15" stroke="none" />
        </g>
      );
    case 'mehendi':
      return (
        <g stroke={c1} strokeWidth="1.5" opacity="0.6">
          {/* hand */}
          <path d="M200 60 Q 180 75, 178 100 L 178 170 Q 172 185, 165 200 Q 160 208, 168 212 Q 178 212, 182 200 L 185 185 L 185 205 Q 182 215, 190 218 Q 200 218, 200 208 L 200 190 L 200 210 Q 197 220, 205 223 Q 216 223, 216 212 L 214 195 L 218 205 Q 215 215, 223 218 Q 234 218, 234 207 L 225 185 L 225 100 Q 218 75, 200 60 Z"
            fill={c1} opacity="0.15" />
          {/* patterns */}
          <g stroke={c1} opacity="0.5" strokeWidth="1">
            <circle cx="200" cy="120" r="12" />
            <circle cx="200" cy="120" r="6" fill={c1} opacity="0.3" stroke="none" />
            <path d="M178 150 Q 200 145, 222 150" />
            <path d="M180 165 Q 200 160, 220 165" />
            <path d="M190 100 Q 200 95, 210 100" />
          </g>
          {/* dots */}
          {[...Array(10)].map((_, i) => (
            <circle key={i} cx={175 + (i % 5) * 12} cy={85 + Math.floor(i / 5) * 60} r="1.5" fill={c1} opacity="0.5" stroke="none" />
          ))}
        </g>
      );
    case 'garland':
      return (
        <g stroke={c2} strokeWidth="1.5" opacity="0.6">
          {/* two figures close */}
          <ellipse cx="160" cy="110" rx="14" ry="16" fill={c1} opacity="0.3" />
          <path d="M146 126 Q 160 140, 174 126 L 178 230 L 142 230 Z" fill={c1} opacity="0.25" />
          <ellipse cx="240" cy="110" rx="14" ry="16" fill={c3} opacity="0.3" />
          <path d="M226 126 Q 240 140, 254 126 L 258 230 L 222 230 Z" fill={c3} opacity="0.25" />
          {/* garland - flower string between them */}
          <path d="M170 125 Q 200 145, 230 125" fill={c1} opacity="0.2" stroke={c1} />
          {[180, 195, 210, 225].map((x) => (
            <circle key={x} cx={x} cy={140 - Math.abs(x - 200) * 0.15} r="6" fill={c1} opacity="0.4" stroke="none" />
          ))}
          {/* petals falling */}
          <circle cx="100" cy="80" r="3" fill={c1} opacity="0.3" stroke="none" />
          <circle cx="300" cy="90" r="3" fill={c3} opacity="0.3" stroke="none" />
          <circle cx="120" cy="200" r="2.5" fill={c2} opacity="0.3" stroke="none" />
        </g>
      );
    default:
      return null;
  }
}
