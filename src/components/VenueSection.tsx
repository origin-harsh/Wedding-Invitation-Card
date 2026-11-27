import { motion } from 'framer-motion';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';
import { weddingConfig } from '@/weddingConfig';
import { FloralDivider, LeafSprig, WatercolorBlob } from '@/components/FloralOrnaments';
import { useReducedMotion } from '@/lib/useReducedMotion';

export function VenueSection() {
  const reduced = useReducedMotion();
  const { venue } = weddingConfig;
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  venue.mapQuery
)}&travelmode=driving`;

const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
  venue.mapEmbedQuery
)}&z=15&output=embed`;

  return (
    <section
      id="venue"
      className="relative py-24 md:py-32 px-6 bg-gradient-to-b from-ivory via-beige/30 to-ivory overflow-hidden"
    >
      <LeafSprig className="absolute right-0 top-10 h-48 text-sage/25 hidden md:block -scale-x-100" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* header */}
        <div className="text-center mb-16">
          <p className="section-eyebrow mb-4">The Destination</p>
          <h2 className="section-title">Venue &amp; Location</h2>
          <FloralDivider className="w-72 mx-auto text-gold/50 mt-6" />
        </div>

        <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center">
          {/* left: details */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="font-display text-3xl md:text-4xl text-burgundy mb-4">
              {venue.name}
            </h3>
            <div className="flex items-start gap-3 mb-6">
              <MapPin className="w-5 h-5 text-gold-500 mt-1 flex-shrink-0" />
              <p className="text-burgundy/70 font-sans text-sm leading-relaxed">
                {venue.address}
              </p>
            </div>
            <p className="text-burgundy/70 leading-relaxed font-sans text-sm md:text-base mb-8">
              {venue.description}
            </p>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              <Navigation className="w-4 h-4" />
              Get Directions
            </a>
          </motion.div>

          {/* right: venue illustration */}
          <motion.div
            className="relative aspect-[4/3] rounded-2xl overflow-hidden"
            initial={reduced ? { opacity: 1 } : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <VenueIllustration />
          </motion.div>
        </div>

        {/* map */}
        <motion.div
          className="mt-12 rounded-2xl overflow-hidden paper-card"
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <div className="relative w-full h-[300px] md:h-[400px]">
            <iframe
              title="Venue location map"
              src={mapEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={{ filter: 'sepia(0.2) saturate(0.9) hue-rotate(-10deg)' }}
            />
          </div>
          <div className="p-4 text-center bg-ivory/60">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-sans text-sm text-gold-500 hover:text-gold-600 transition-colors"
            >
              Open in Google Maps
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// A watercolor-style illustration of the Taj Lake Palace

function VenueIllustration() {
  return (
    <div className="relative w-full h-full overflow-hidden bg-rose-50">
      <img
        src="/image/hall.png"
        alt="Wedding banquet hall"
        className="w-full h-full object-cover object-center"
        loading="lazy"
      />

      {/* Elegant subtle overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-burgundy/20 via-transparent to-transparent pointer-events-none" />

      {/* Decorative border */}
      <div className="absolute inset-3 border border-white/50 rounded-xl pointer-events-none" />
    </div>
  );
}


