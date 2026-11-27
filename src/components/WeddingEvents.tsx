
import { motion } from 'framer-motion';
import { weddingConfig, type WeddingEvent } from '@/weddingConfig';
import {
  FloralDivider,
  WatercolorBlob,
  LeafSprig,
} from '@/components/FloralOrnaments';
import { useReducedMotion } from '@/lib/useReducedMotion';

const paletteMap: Record<
  string,
  {
    bg: string;
    blob: string;
    text: string;
    accent: string;
  }
> = {
  gold: {
    bg: 'from-amber-50 to-ivory',
    blob: 'text-gold/20',
    text: 'text-burgundy',
    accent: 'text-amber-600',
  },
  sage: {
    bg: 'from-emerald-50 to-ivory',
    blob: 'text-sage/25',
    text: 'text-burgundy',
    accent: 'text-sage-500',
  },
  burgundy: {
    bg: 'from-rose-100 to-ivory',
    blob: 'text-burgundy/15',
    text: 'text-burgundy',
    accent: 'text-burgundy-500',
  },
  rose: {
    bg: 'from-pink-50 to-ivory',
    blob: 'text-rose/25',
    text: 'text-burgundy',
    accent: 'text-rose-500',
  },
};

export function WeddingEvents() {
  const reduced = useReducedMotion();
  const { events } = weddingConfig;

  return (
    <section
      id="events"
      className="relative py-24 md:py-32 px-6 overflow-hidden bg-ivory"
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-rose-100/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-amber-100/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-20"
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-eyebrow mb-4">
            The Celebrations
          </p>

          <h2 className="section-title">
            Wedding Events
          </h2>

          <FloralDivider className="w-72 mx-auto text-gold/50 mt-6" />

          <p className="mt-6 font-sans text-sm md:text-base text-burgundy/60 max-w-lg mx-auto leading-relaxed">
            A beautiful beginning deserves beautiful celebrations.
            Join us for moments filled with love, laughter and blessings.
          </p>
        </motion.div>

        {/* Event list */}
        <div className="space-y-20 md:space-y-28">
          {events.map((event, i) => (
            <EventBlock
              key={event.name}
              event={event}
              index={i}
              reduced={reduced}
            />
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
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* Event illustration */}
      <div
        className={`relative w-full md:w-[42%] aspect-square flex-shrink-0 rounded-full bg-gradient-to-br ${palette.bg}`}
      >
        <WatercolorBlob
          className={`absolute inset-0 w-full h-full ${palette.blob}`}
        />

        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={reduced ? {} : { rotate: [0, 2, 0] }}
          transition={{
            duration: 8,
            repeat: Infinity,
            delay: index * 0.5,
          }}
        >
          <EventIllustration
            name={event.name}
            palette={event.palette}
          />
        </motion.div>

        {/* Decorative leaves */}
        <LeafSprig className="absolute -bottom-3 -right-3 h-24 text-sage/40 -scale-x-100 -scale-y-100" />

        <LeafSprig className="absolute -top-3 -left-3 h-20 text-sage/30 rotate-45" />

        {/* Small gold decorative dots */}
        <div className="absolute top-5 right-10 w-2 h-2 rounded-full bg-gold/50" />
        <div className="absolute bottom-10 left-6 w-3 h-3 rounded-full bg-rose-300/40" />
      </div>

      {/* Event information */}
      <div className="flex-1 text-center md:text-left">
        <span
          className={`font-sans text-[0.65rem] tracking-[0.35em] uppercase ${palette.accent} block mb-3`}
        >
          {event.date}
        </span>

        <h3 className="font-display text-3xl md:text-4xl text-burgundy mb-4">
          {event.name}
        </h3>

        <div
          className={`flex flex-wrap items-center justify-center md:justify-start gap-3 md:gap-4 mb-4 ${
            isAlt ? 'md:flex-row-reverse' : ''
          }`}
        >
          <span className="font-sans text-sm text-burgundy/60">
            {event.time}
          </span>

          <span className="text-gold/50">✦</span>

          <span className="font-sans text-sm text-burgundy/60">
            {event.venue}
          </span>
        </div>

        <p className="text-burgundy/70 leading-relaxed font-sans text-sm md:text-base max-w-md mx-auto md:mx-0">
          {event.description}
        </p>

        {/* Decorative divider */}
        <div
          className={`flex items-center gap-3 mt-6 justify-center ${
            isAlt ? 'md:justify-end' : 'md:justify-start'
          }`}
        >
          <span className="w-10 h-px bg-gold/40" />
          <span className="text-gold/70 text-xs">✦</span>
          <span className="w-10 h-px bg-gold/40" />
        </div>
      </div>
    </motion.div>
  );
}

// ======================================
// PREMIUM EVENT ILLUSTRATIONSs
// ======================================

function EventIllustration({
  name,
  palette,
}: {
  name: string;
  palette: string;
}) {
  const color =
    palette === 'gold'
      ? '#C6A36B'
      : palette === 'sage'
        ? '#899A7A'
        : palette === 'burgundy'
          ? '#672F3B'
          : '#DDA6A5';

  const eventName = name.toLowerCase();

  return (
    <svg
      viewBox="0 0 300 300"
      className="w-[88%] h-[88%] drop-shadow-sm overflow-visible"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="eventGlow">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>

        <linearGradient id="goldFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F4D99B" />
          <stop offset="100%" stopColor="#B88A43" />
        </linearGradient>
      </defs>

      {/* Watercolor glow */}
      <circle cx="150" cy="150" r="120" fill="url(#eventGlow)" />

      {/* Decorative circular frame */}
      <circle
        cx="150"
        cy="150"
        r="108"
        stroke={color}
        strokeWidth="1"
        strokeDasharray="3 7"
        opacity="0.35"
      />

      <circle
        cx="150"
        cy="150"
        r="96"
        stroke={color}
        strokeWidth="0.8"
        opacity="0.25"
      />

      {/* Sparkles */}
      <g stroke="#C6A36B" strokeWidth="1.5" opacity="0.7">
        <path d="M150 20 V34 M143 27 H157" />
        <path d="M48 100 V110 M43 105 H53" />
        <path d="M250 100 V110 M245 105 H255" />
        <path d="M150 255 V267 M144 261 H156" />
      </g>

      <g
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {eventName.includes('haldi') && (
          <HaldiArt />
        )}

        {eventName.includes('mehendi') && (
          <MehendiArt />
        )}

        {eventName.includes('sangeet') && (
          <SangeetArt />
        )}

        {eventName.includes('wedding') && (
          <WeddingArt />
        )}

        {eventName.includes('reception') && (
          <ReceptionArt />
        )}
      </g>
    </svg>
  );
}

// ======================================
// HALDI ILLUSTRATION
// ======================================

function HaldiArt() {
  return (
    <g>
      {/* Marigold flowers */}
      {[0, 1, 2, 3].map((i) => (
        <g
          key={i}
          transform={`translate(${65 + i * 55}, ${85 + (i % 2) * 12})`}
        >
          {Array.from({ length: 8 }).map((_, j) => (
            <ellipse
              key={j}
              cx="0"
              cy="-9"
              rx="4"
              ry="8"
              fill="#E9B84C"
              stroke="#D59A31"
              transform={`rotate(${j * 45})`}
            />
          ))}
          <circle r="4" fill="#A96F2E" stroke="none" />
        </g>
      ))}

      {/* Brass bowl */}
      <ellipse
        cx="150"
        cy="177"
        rx="58"
        ry="16"
        fill="url(#goldFill)"
        opacity="0.8"
      />

      <path
        d="M92 177 Q100 230 150 232 Q200 230 208 177"
        fill="#E8BD6D"
        stroke="#AD7C39"
        strokeWidth="2"
      />

      <ellipse
        cx="150"
        cy="177"
        rx="58"
        ry="16"
        fill="#F4D77C"
        stroke="#B58A43"
      />

      {/* Turmeric paste */}
      <ellipse
        cx="150"
        cy="174"
        rx="43"
        ry="10"
        fill="#E9AE35"
        stroke="none"
      />

      <path
        d="M120 172 Q150 158 180 172"
        stroke="#FFF0B5"
        opacity="0.7"
      />

      {/* Leaves */}
      <path
        d="M90 180 Q55 135 45 155 Q60 185 90 180Z"
        fill="#A6AE91"
        opacity="0.8"
      />

      <path
        d="M210 180 Q245 135 255 155 Q240 185 210 180Z"
        fill="#A6AE91"
        opacity="0.8"
      />

      {/* Flower petals */}
      {Array.from({ length: 12 }).map((_, i) => (
        <circle
          key={i}
          cx={150 + Math.cos((i * Math.PI) / 6) * 76}
          cy={170 + Math.sin((i * Math.PI) / 6) * 45}
          r="3"
          fill="#E5A83D"
          stroke="none"
        />
      ))}

      {/* Hanging flowers */}
      <path
        d="M110 60 Q120 85 110 100 M190 60 Q180 85 190 100"
        stroke="#A6AE91"
        opacity="0.7"
      />

      <circle cx="110" cy="103" r="7" fill="#E9B84C" />
      <circle cx="190" cy="103" r="7" fill="#E9B84C" />
    </g>
  );
}

// ======================================
// MEHENDI ILLUSTRATION
// ======================================

function MehendiArt() {
  return (
    <g>
      {/* Hand */}
      <path
        d="
          M120 218
          Q105 210 105 192
          L103 137
          Q102 126 110 126
          Q119 126 119 138
          L122 160
          L121 90
          Q121 76 132 76
          Q143 76 143 90
          L145 151
          L148 68
          Q149 54 160 55
          Q171 56 170 70
          L166 153
          L177 92
          Q180 79 190 83
          Q201 87 197 100
          L187 169
          Q184 203 163 220
          Q140 234 120 218Z
        "
        fill="#E8C1A3"
        stroke="#9B6754"
        strokeWidth="2"
      />

      {/* Palm mandala */}
      <circle cx="149" cy="180" r="24" stroke="#672F3B" />
      <circle cx="149" cy="180" r="15" stroke="#672F3B" />
      <circle cx="149" cy="180" r="6" fill="#672F3B" />

      {Array.from({ length: 8 }).map((_, i) => (
        <ellipse
          key={i}
          cx="149"
          cy="164"
          rx="4"
          ry="9"
          fill="#A05C4D"
          opacity="0.8"
          transform={`rotate(${i * 45} 149 180)`}
        />
      ))}

      {/* Finger henna patterns */}
      {[126, 149, 169, 189].map((x, i) => (
        <g key={i}>
          <path
            d={`M${x - 5} ${105 + i * 2} Q${x} ${100 + i * 2} ${x + 5} ${105 + i * 2}`}
            stroke="#672F3B"
            strokeWidth="2"
          />
          <circle
            cx={x}
            cy={113 + i * 2}
            r="2.5"
            fill="#672F3B"
            stroke="none"
          />
        </g>
      ))}

      {/* Wrist bracelet */}
      <path
        d="M112 208 Q145 224 176 207"
        stroke="#C6A36B"
        strokeWidth="3"
      />

      <circle cx="145" cy="216" r="5" fill="#C6A36B" />

      {/* Floral decorations */}
      <path
        d="M70 160 Q90 135 105 145 M195 145 Q215 135 230 160"
        stroke="#899A7A"
      />

      <circle cx="77" cy="151" r="6" fill="#DDA6A5" />
      <circle cx="225" cy="151" r="6" fill="#DDA6A5" />
    </g>
  );
}

// ======================================
// SANGEET ILLUSTRATION
// ======================================

function SangeetArt() {
  return (
    <g>
      {/* Dhol drum */}
      <path
        d="M95 116 Q150 95 205 116 L195 194 Q150 216 105 194Z"
        fill="#B97961"
        stroke="#672F3B"
        strokeWidth="2"
      />

      <ellipse
        cx="150"
        cy="116"
        rx="55"
        ry="17"
        fill="#E9D1A9"
        stroke="#9B7550"
      />

      <ellipse
        cx="150"
        cy="194"
        rx="45"
        ry="13"
        fill="#D6B48A"
        stroke="#9B7550"
      />

      {/* Drum ropes */}
      {[110, 130, 150, 170, 190].map((x) => (
        <path
          key={x}
          d={`M${x} 110 L${x - 4} 198`}
          stroke="#E9D1A9"
          strokeWidth="2"
        />
      ))}

      {/* Drumsticks */}
      <path
        d="M60 85 L125 120"
        stroke="#9A6848"
        strokeWidth="5"
      />

      <path
        d="M240 85 L175 120"
        stroke="#9A6848"
        strokeWidth="5"
      />

      {/* Musical notes */}
      <g fill="#C6A36B" stroke="#C6A36B">
        <circle cx="72" cy="124" r="7" />
        <path
          d="M79 124 V78 Q100 75 102 92"
          strokeWidth="3"
        />

        <circle cx="225" cy="125" r="7" />
        <path
          d="M232 125 V76 Q252 78 253 92"
          strokeWidth="3"
        />
      </g>

      {/* Musical sparkles */}
      <path
        d="M150 45 L150 65 M140 55 H160"
        stroke="#C6A36B"
        strokeWidth="2"
      />

      <path
        d="M55 200 L55 213 M49 206 H61"
        stroke="#672F3B"
      />

      <path
        d="M245 200 L245 213 M239 206 H251"
        stroke="#672F3B"
      />

      {/* Floral decorations */}
      <circle cx="90" cy="235" r="6" fill="#DDA6A5" />
      <circle cx="210" cy="235" r="6" fill="#DDA6A5" />

      <path
        d="M90 235 Q105 215 120 225 M210 235 Q195 215 180 225"
        stroke="#899A7A"
      />
    </g>
  );
}

// ======================================
// WEDDING ILLUSTRATION
// ======================================

function WeddingArt() {
  return (
    <g>
      {/* Mandap roof */}
      <path
        d="M65 104 Q150 32 235 104"
        fill="#DDA6A5"
        fillOpacity="0.35"
        stroke="#C6A36B"
        strokeWidth="3"
      />

      <path
        d="M78 100 Q150 52 222 100"
        stroke="#C6A36B"
        strokeWidth="2"
      />

      {/* Roof decorations */}
      {[95, 115, 135, 165, 185, 205].map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={82 - Math.abs(150 - x) * 0.35}
          r="5"
          fill={i % 2 === 0 ? '#DDA6A5' : '#C6A36B'}
        />
      ))}

      {/* Mandap pillars */}
      {[78, 222].map((x) => (
        <g key={x}>
          <path
            d={`M${x} 103 V218`}
            stroke="#C6A36B"
            strokeWidth="5"
          />

          <path
            d={`M${x - 9} 115 H${x + 9}`}
            stroke="#C6A36B"
            strokeWidth="3"
          />

          <path
            d={`M${x - 12} 215 H${x + 12}`}
            stroke="#C6A36B"
            strokeWidth="4"
          />
        </g>
      ))}

      {/* Flower garlands */}
      {[105, 150, 195].map((x) => (
        <g key={x}>
          <path
            d={`M${x} 96 Q${x - 8} 125 ${x} 143`}
            stroke="#899A7A"
          />

          {[110, 120, 130, 140].map((y) => (
            <circle
              key={y}
              cx={x + (y % 2 ? 3 : -3)}
              cy={y}
              r="4"
              fill="#DDA6A5"
            />
          ))}
        </g>
      ))}

      {/* Sacred fire */}
      <ellipse
        cx="150"
        cy="218"
        rx="34"
        ry="8"
        fill="#C6A36B"
        opacity="0.5"
      />

      <path
        d="
          M150 214
          Q115 190 143 153
          Q140 179 157 166
          Q178 145 164 123
          Q205 172 177 202
          Q165 216 150 214Z
        "
        fill="#E8A34B"
        stroke="#C47B38"
        strokeWidth="2"
      />

      <path
        d="M151 207 Q135 190 151 174 Q164 188 159 204Z"
        fill="#FFF0B0"
        stroke="#E7B65A"
      />

      {/* Mandap base */}
      <path
        d="M105 226 Q150 240 195 226"
        stroke="#C6A36B"
        strokeWidth="2"
      />

      <circle cx="100" cy="225" r="5" fill="#DDA6A5" />
      <circle cx="200" cy="225" r="5" fill="#DDA6A5" />
    </g>
  );
}

// ======================================
// RECEPTION ILLUSTRATION
// ======================================

function ReceptionArt() {
  return (
    <g>
      {/* Chandelier chain */}
      <path
        d="M150 32 V65"
        stroke="#C6A36B"
        strokeWidth="3"
      />

      {/* Chandelier body */}
      <path
        d="M110 75 Q150 55 190 75 Q185 93 150 95 Q115 93 110 75Z"
        fill="url(#goldFill)"
        stroke="#A77B3C"
      />

      {/* Chandelier arms */}
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 115 + i * 17.5;

        return (
          <g key={i}>
            <path
              d={`M150 88 Q${x} 100 ${x} 125`}
              stroke="#C6A36B"
              strokeWidth="2"
            />

            <circle
              cx={x}
              cy="127"
              r="6"
              fill="#F5D78E"
              stroke="#C6A36B"
            />

            <path
              d={`M${x} 133 L${x - 4} 145 L${x + 4} 145Z`}
              fill="#E7D6AF"
              stroke="#C6A36B"
            />
          </g>
        );
      })}

      {/* Elegant table */}
      <ellipse
        cx="150"
        cy="202"
        rx="83"
        ry="20"
        fill="#E8CBA0"
        stroke="#B58A43"
      />

      <path
        d="M67 202 Q75 240 150 245 Q225 240 233 202"
        fill="#F1DCC0"
        stroke="#B58A43"
      />

      <path
        d="M95 243 L90 258 M205 243 L210 258"
        stroke="#B58A43"
        strokeWidth="3"
      />

      <path
        d="M90 258 H210"
        stroke="#B58A43"
      />

      {/* Floral centerpiece */}
      <path
        d="M150 190 Q130 165 118 176 M150 190 Q170 165 182 176"
        stroke="#899A7A"
        strokeWidth="2"
      />

      {[130, 150, 170].map((x, i) => (
        <g key={x}>
          <circle
            cx={x}
            cy={175 - (i === 1 ? 15 : 0)}
            r="8"
            fill="#DDA6A5"
          />

          <circle
            cx={x}
            cy={175 - (i === 1 ? 15 : 0)}
            r="3"
            fill="#F5D78E"
          />
        </g>
      ))}

      {/* Candles */}
      <path
        d="M90 180 V160 M210 180 V160"
        stroke="#C6A36B"
        strokeWidth="3"
      />

      <path
        d="M90 160 Q83 150 90 143 Q97 150 90 160Z"
        fill="#E9B85D"
        stroke="none"
      />

      <path
        d="M210 160 Q203 150 210 143 Q217 150 210 160Z"
        fill="#E9B85D"
        stroke="none"
      />

      {/* Crystal sparkles */}
      <path
        d="M50 85 L55 95 L60 85 L55 75Z"
        fill="#E9D7AF"
        stroke="#C6A36B"
      />

      <path
        d="M245 85 L250 95 L255 85 L250 75Z"
        fill="#E9D7AF"
        stroke="#C6A36B"
      />
    </g>
  );
}
