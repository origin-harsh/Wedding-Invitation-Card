import { motion } from 'framer-motion';
import { weddingConfig, type WeddingEvent } from '@/weddingConfig';
import { FloralDivider, WatercolorBlob, LeafSprig } from '@/components/FloralOrnaments';
import { useReducedMotion } from '@/lib/useReducedMotion';

const paletteMap: Record<string, { bg: string; blob: string; text: string; accent: string }> = {
  gold: { bg: 'from-gold-50 to-ivory', blob: 'text-gold/20', text: 'text-burgundy', accent: 'text-gold-500' },
  sage: { bg: 'from-sage-50 to-ivory', blob: 'text-sage/25', text: 'text-burgundy', accent: 'text-sage-400' },
  burgundy: { bg: 'from-burgundy-50 to-ivory', blob: 'text-burgundy/15', text: 'text-burgundy', accent: 'text-burgundy-400' },
  rose: { bg: 'from-rose-50 to-ivory', blob: 'text-rose/25', text: 'text-burgundy', accent: 'text-rose-400' },
};

export function WeddingEvents() {
  const reduced = useReducedMotion();
  const { events } = weddingConfig;

  return (
    <section id="events" className="relative py-24 md:py-32 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-10">
        {/* header */}
        <div className="text-center mb-20">
          <p className="section-eyebrow mb-4">The Celebrations</p>
          <h2 className="section-title">Wedding Events</h2>
          <FloralDivider className="w-72 mx-auto text-gold/50 mt-6" />
        </div>

        <div className="space-y-20 md:space-y-28">
          {events.map((event, i) => (
            <EventBlock key={event.name} event={event} index={i} reduced={reduced} />
          ))}
        </div>
      </div>
    </section>
  );
}

function EventBlock({
  event,
  index,
  reduced,
}: {
  event: WeddingEvent;
  index: number;
  reduced: boolean;
}) {
  const palette = paletteMap[event.palette] ?? paletteMap.gold;
  const isAlt = index % 2 === 1;

  return (
    <motion.div
      className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-12 ${
        isAlt ? 'md:flex-row-reverse' : ''
      }`}
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* watercolor illustration */}
      <div className={`relative w-full md:w-[42%] aspect-square flex-shrink-0`}>
        <WatercolorBlob
          className={`absolute inset-0 w-full h-full ${palette.blob}`}
        />
        <motion.div
          className={`absolute inset-0 flex items-center justify-center`}
          animate={reduced ? {} : { rotate: [0, 2, 0] }}
          transition={{ duration: 8, repeat: Infinity, delay: index * 0.5 }}
        >
          <EventIllustration name={event.name} palette={event.palette} />
        </motion.div>
        {/* small sprig accents */}
        <LeafSprig className="absolute -bottom-3 -right-3 h-24 text-sage/40 -scale-x-100 -scale-y-100" />
      </div>

      {/* text content */}
      <div className="flex-1 text-center md:text-left">
        <span className={`font-sans text-[0.65rem] tracking-[0.35em] uppercase ${palette.accent} block mb-3`}>
          {event.date}
        </span>
        <h3 className="font-display text-3xl md:text-4xl text-burgundy mb-4">
          {event.name}
        </h3>
        <div className={`flex items-center justify-center md:justify-start gap-4 mb-4 ${isAlt ? 'md:flex-row-reverse' : ''}`}>
          <span className="font-sans text-sm text-burgundy/60">
            {event.time}
          </span>
          <span className="text-gold/40">•</span>
          <span className="font-sans text-sm text-burgundy/60">
            {event.venue}
          </span>
        </div>
        <p className="text-burgundy/70 leading-relaxed font-sans text-sm md:text-base max-w-md mx-auto md:mx-0">
          {event.description}
        </p>
      </div>
    </motion.div>
  );
}

// Custom watercolor-style illustration per event
function EventIllustration({ name, palette }: { name: string; palette: string }) {
  const color =
    palette === 'gold' ? '#C6A36B'
    : palette === 'sage' ? '#A6AE91'
    : palette === 'burgundy' ? '#672F3B'
    : '#DDA6A5';

  return (
    <svg viewBox="0 0 200 200" className="w-3/4 h-3/4" fill="none">
      <g stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.7">
        {name.includes('Haldi') && <HaldiArt />}
        {name.includes('Mehendi') && <MehendiArt />}
        {name.includes('Sangeet') && <SangeetArt />}
        {name.includes('Wedding') && <WeddingArt />}
        {name.includes('Reception') && <ReceptionArt />}
      </g>
    </svg>
  );
}

function HaldiArt() {
  return (
    <g>
      {/* bowl */}
      <ellipse cx="100" cy="130" rx="45" ry="12" />
      <path d="M55 130 Q 55 160, 100 165 Q 145 160, 145 130" />
      {/* turmeric paste */}
      <path d="M70 125 Q 100 115, 130 125" fill="#C6A36B" opacity="0.3" />
      {/* leaves around */}
      <ellipse cx="50" cy="110" rx="14" ry="6" transform="rotate(-30 50 110)" fill="#A6AE91" opacity="0.3" />
      <ellipse cx="150" cy="110" rx="14" ry="6" transform="rotate(30 150 110)" fill="#A6AE91" opacity="0.3" />
      {/* small flowers */}
      <circle cx="48" cy="95" r="5" fill="#DDA6A5" opacity="0.4" stroke="none" />
      <circle cx="152" cy="95" r="5" fill="#DDA6A5" opacity="0.4" stroke="none" />
      {/* steam/sparkle */}
      <path d="M90 100 Q 88 85, 92 75" opacity="0.3" />
      <path d="M110 100 Q 112 85, 108 75" opacity="0.3" />
    </g>
  );
}

function MehendiArt() {
  return (
    <g>
      {/* hand outline */}
      <path d="M100 50 Q 85 60, 85 80 L 85 120 Q 80 130, 75 140 Q 72 145, 78 148 Q 85 148, 88 140 L 90 130 L 90 145 Q 88 152, 94 155 Q 100 155, 100 148 L 100 135 L 100 150 Q 98 158, 104 160 Q 112 160, 112 152 L 112 138 L 114 145 Q 112 152, 118 154 Q 126 154, 126 146 L 120 130 L 120 80 Q 115 60, 100 50 Z" />
      {/* henna patterns */}
      <circle cx="100" cy="90" r="10" />
      <circle cx="100" cy="90" r="5" fill="#672F3B" opacity="0.3" stroke="none" />
      <path d="M85 110 Q 100 105, 115 110" />
      <path d="M88 125 Q 100 120, 112 125" />
      <path d="M90 100 Q 95 95, 100 100 Q 105 95, 110 100" opacity="0.5" />
      {/* dots */}
      {[...Array(8)].map((_, i) => (
        <circle key={i} cx={85 + (i % 4) * 10} cy={75 + Math.floor(i / 4) * 50} r="1.5" fill="#672F3B" opacity="0.5" stroke="none" />
      ))}
    </g>
  );
}

function SangeetArt() {
  return (
    <g>
      {/* dhol drum */}
      <ellipse cx="100" cy="80" rx="35" ry="10" />
      <path d="M65 80 L 70 140 Q 100 150, 130 140 L 135 80" />
      <ellipse cx="100" cy="80" rx="35" ry="10" fill="#672F3B" opacity="0.2" stroke="#672F3B" />
      {/* drumsticks */}
      <path d="M40 50 L 80 75" strokeWidth="2" />
      <path d="M160 50 L 120 75" strokeWidth="2" />
      {/* musical notes */}
      <g opacity="0.5">
        <circle cx="50" cy="140" r="4" />
        <path d="M54 140 L 54 110" />
        <circle cx="150" cy="140" r="4" />
        <path d="M154 140 L 154 110" />
        <path d="M54 110 Q 104 100, 154 110" />
      </g>
      {/* sparkles */}
      <path d="M100 30 L 100 40 M 95 35 L 105 35" opacity="0.4" />
      <path d="M70 25 L 70 30 M 130 25 L 130 30" opacity="0.3" />
    </g>
  );
}

function WeddingArt() {
  return (
    <g>
      {/* mandap pillars */}
      <path d="M50 60 L 50 160" strokeWidth="2" />
      <path d="M150 60 L 150 160" strokeWidth="2" />
      {/* canopy */}
      <path d="M40 60 Q 100 30, 160 60" strokeWidth="2" />
      <path d="M40 60 Q 100 40, 160 60" fill="#DDA6A5" opacity="0.2" stroke="#DDA6A5" />
      {/* decorative drape */}
      <path d="M55 60 Q 100 75, 145 60" opacity="0.5" />
      {/* fire/agni in center */}
      <g transform="translate(100, 120)">
        <path d="M0 20 Q -15 10, -10 -5 Q -5 5, 0 -10 Q 5 5, 10 -5 Q 15 10, 0 20 Z" fill="#C6A36B" opacity="0.4" stroke="#C6A36B" />
        <path d="M0 15 Q -8 8, -5 -3 Q 0 3, 5 -3 Q 8 8, 0 15 Z" fill="#672F3B" opacity="0.3" stroke="none" />
      </g>
      {/* flowers hanging */}
      <circle cx="65" cy="70" r="4" fill="#DDA6A5" opacity="0.4" stroke="none" />
      <circle cx="135" cy="70" r="4" fill="#DDA6A5" opacity="0.4" stroke="none" />
      <path d="M65 74 L 65 82" opacity="0.3" />
      <path d="M135 74 L 135 82" opacity="0.3" />
    </g>
  );
}

function ReceptionArt() {
  return (
    <g>
      {/* chandelier */}
      <path d="M100 30 L 100 50" strokeWidth="2" />
      <ellipse cx="100" cy="55" rx="20" ry="8" />
      <path d="M80 55 Q 100 70, 120 55" />
      {/* crystals */}
      {[...Array(5)].map((_, i) => (
        <g key={i}>
          <path d={`M${85 + i * 8} 62 L ${85 + i * 8} ${72 + i % 2 * 4}`} opacity="0.6" />
          <circle cx={85 + i * 8} cy={74 + i % 2 * 4} r="2" fill="#C6A36B" opacity="0.5" stroke="none" />
        </g>
      ))}
      {/* table */}
      <ellipse cx="100" cy="150" rx="50" ry="10" />
      <path d="M50 150 L 55 170 M 150 150 L 145 170" />
      <path d="M55 170 L 145 170" />
      {/* glasses */}
      <path d="M80 140 L 78 150 L 86 150 L 84 140 Z" />
      <path d="M82 140 L 82 135" />
      <path d="M115 140 L 113 150 L 121 150 L 119 140 Z" />
      <path d="M117 140 L 117 135" />
      {/* sparkles */}
      <path d="M40 80 L 42 82 L 44 80 L 42 78 Z" opacity="0.4" />
      <path d="M160 80 L 162 82 L 164 80 L 162 78 Z" opacity="0.4" />
    </g>
  );
}
