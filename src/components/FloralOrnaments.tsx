// Custom hand-crafted SVG floral ornaments — no external image dependencies.
// These provide the watercolor/line-art botanical accents throughout the site.

type OrnamentProps = {
  className?: string;
};

// A full botanical corner flourish — leaves + small blossoms
export function FloralCorner({ className = '' }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        {/* main stem */}
        <path d="M10 190 Q 30 140, 50 110 Q 70 80, 90 60" />
        {/* branch 1 */}
        <path d="M50 110 Q 40 95, 30 85 Q 25 80, 22 72" />
        <path d="M40 95 Q 48 90, 55 88" />
        {/* branch 2 */}
        <path d="M70 80 Q 80 68, 90 58 Q 98 52, 105 45" />
        <path d="M80 68 Q 74 62, 70 52" />
        {/* leaves */}
        <ellipse cx="30" cy="85" rx="14" ry="5" transform="rotate(-40 30 85)" />
        <ellipse cx="55" cy="88" rx="12" ry="4.5" transform="rotate(20 55 88)" />
        <ellipse cx="70" cy="52" rx="13" ry="5" transform="rotate(60 70 52)" />
        <ellipse cx="105" cy="45" rx="14" ry="5" transform="rotate(-30 105 45)" />
        {/* small blossoms */}
        <g fill="currentColor" opacity="0.5" stroke="none">
          <circle cx="22" cy="72" r="3.5" />
          <circle cx="90" cy="58" r="3" />
          <circle cx="90" cy="60" r="5" opacity="0.3" />
        </g>
      </g>
    </svg>
  );
}

// A horizontal divider with central bloom
export function FloralDivider({ className = '' }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 400 60"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        {/* left line with leaves */}
        <path d="M20 30 Q 60 30, 100 30" />
        <path d="M50 30 Q 48 22, 45 18" />
        <ellipse cx="45" cy="18" rx="6" ry="3" transform="rotate(-50 45 18)" />
        <path d="M70 30 Q 72 38, 75 42" />
        <ellipse cx="75" cy="42" rx="6" ry="3" transform="rotate(50 75 42)" />

        {/* right line with leaves */}
        <path d="M380 30 Q 340 30, 300 30" />
        <path d="M350 30 Q 352 22, 355 18" />
        <ellipse cx="355" cy="18" rx="6" ry="3" transform="rotate(50 355 18)" />
        <path d="M330 30 Q 328 38, 325 42" />
        <ellipse cx="325" cy="42" rx="6" ry="3" transform="rotate(-50 325 42)" />
      </g>

      {/* central bloom */}
      <g transform="translate(200, 30)">
        <g stroke="currentColor" strokeWidth="1" fill="none">
          {/* petals */}
          <ellipse cx="0" cy="-14" rx="7" ry="13" />
          <ellipse cx="0" cy="14" rx="7" ry="13" />
          <ellipse cx="-14" cy="0" rx="13" ry="7" />
          <ellipse cx="14" cy="0" rx="13" ry="7" />
          <ellipse cx="-10" cy="-10" rx="10" ry="6" transform="rotate(-45 -10 -10)" />
          <ellipse cx="10" cy="10" rx="10" ry="6" transform="rotate(-45 10 10)" />
          <ellipse cx="-10" cy="10" rx="10" ry="6" transform="rotate(45 -10 10)" />
          <ellipse cx="10" cy="-10" rx="10" ry="6" transform="rotate(45 10 -10)" />
        </g>
        <circle r="5" fill="currentColor" opacity="0.4" stroke="none" />
        <circle r="2.5" fill="currentColor" opacity="0.7" stroke="none" />
      </g>
    </svg>
  );
}

// A single watercolor-style bloom — used as section accent
export function SingleBloom({ className = '' }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g transform="translate(60, 60)">
        {/* layered petals */}
        <g stroke="currentColor" strokeWidth="1" opacity="0.3">
          <ellipse cx="0" cy="-32" rx="14" ry="28" />
          <ellipse cx="0" cy="32" rx="14" ry="28" />
          <ellipse cx="-32" cy="0" rx="28" ry="14" />
          <ellipse cx="32" cy="0" rx="28" ry="14" />
        </g>
        <g stroke="currentColor" strokeWidth="1.2" opacity="0.6">
          <ellipse cx="0" cy="-22" rx="10" ry="20" />
          <ellipse cx="0" cy="22" rx="10" ry="20" />
          <ellipse cx="-22" cy="0" rx="20" ry="10" />
          <ellipse cx="22" cy="0" rx="20" ry="10" />
          <ellipse cx="-16" cy="-16" rx="16" ry="9" transform="rotate(-45 -16 -16)" />
          <ellipse cx="16" cy="16" rx="16" ry="9" transform="rotate(-45 16 16)" />
          <ellipse cx="-16" cy="16" rx="16" ry="9" transform="rotate(45 -16 16)" />
          <ellipse cx="16" cy="-16" rx="16" ry="9" transform="rotate(45 16 -16)" />
        </g>
        <circle r="8" fill="currentColor" opacity="0.35" stroke="none" />
        <circle r="4" fill="currentColor" opacity="0.7" stroke="none" />
      </g>
    </svg>
  );
}

// A sprig of eucalyptus-style leaves
export function LeafSprig({ className = '' }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 100 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
        <path d="M50 5 Q 52 50, 50 100 Q 48 150, 50 195" />
        {[20, 40, 60, 80, 100, 120, 140, 160, 180].map((y, i) => {
          const side = i % 2 === 0 ? 1 : -1;
          const len = 18 + Math.sin(i) * 4;
          return (
            <g key={y}>
              <path d={`M50 ${y} Q ${50 + side * len / 2} ${y + 5}, ${50 + side * len} ${y + 12}`} />
              <ellipse
                cx={50 + side * len}
                cy={y + 12}
                rx="11"
                ry="5"
                transform={`rotate(${side * 35} ${50 + side * len} ${y + 12})`}
              />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

// A delicate mandala-style medallion
export function Mandala({ className = '' }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g transform="translate(100, 100)" stroke="currentColor" strokeWidth="0.8">
        <circle r="90" opacity="0.2" />
        <circle r="70" opacity="0.3" />
        <circle r="45" opacity="0.4" />
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const x1 = Math.cos(angle) * 45;
          const y1 = Math.sin(angle) * 45;
          const x2 = Math.cos(angle) * 90;
          const y2 = Math.sin(angle) * 90;
          return (
            <g key={i}>
              <path d={`M${x1} ${y1} L${x2} ${y2}`} opacity="0.3" />
              <ellipse
                cx={Math.cos(angle) * 67}
                cy={Math.sin(angle) * 67}
                rx="12"
                ry="5"
                transform={`rotate(${i * 30} ${Math.cos(angle) * 67} ${Math.sin(angle) * 67})`}
                opacity="0.4"
              />
            </g>
          );
        })}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * 45 * Math.PI) / 180;
          return (
            <ellipse
              key={i}
              cx={Math.cos(angle) * 30}
              cy={Math.sin(angle) * 30}
              rx="14"
              ry="6"
              transform={`rotate(${i * 45} ${Math.cos(angle) * 30} ${Math.sin(angle) * 30})`}
              opacity="0.5"
            />
          );
        })}
        <circle r="12" fill="currentColor" opacity="0.25" stroke="none" />
      </g>
    </svg>
  );
}

// A watercolor splash blob — used behind illustrations
export function WatercolorBlob({ className = '' }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 300 300"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M150 20 C 200 30, 260 60, 275 120 C 290 180, 260 240, 200 270 C 140 300, 70 280, 35 230 C 5 185, 10 120, 50 75 C 80 40, 120 15, 150 20 Z"
        fill="currentColor"
        opacity="0.15"
      />
      <path
        d="M150 50 C 190 58, 235 80, 248 130 C 260 180, 235 225, 190 250 C 140 275, 85 260, 58 215 C 32 175, 38 120, 72 85 C 95 60, 130 45, 150 50 Z"
        fill="currentColor"
        opacity="0.1"
      />
    </svg>
  );
}
