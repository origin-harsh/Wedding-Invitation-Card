
import { motion } from 'framer-motion';
import {
  MapPin,
  Navigation,
  ExternalLink,
} from 'lucide-react';

import { weddingConfig } from '@/weddingConfig';
import {
  FloralDivider,
  LeafSprig,
} from '@/components/FloralOrnaments';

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
      className="relative py-16 sm:py-20 md:py-32 px-4 sm:px-6 bg-gradient-to-b from-ivory via-beige/30 to-ivory overflow-hidden"
    >
      {/* Background decorations */}
      <LeafSprig className="absolute right-0 top-10 h-48 text-sage/25 hidden md:block -scale-x-100" />

      <div className="max-w-5xl mx-auto relative z-10">

        {/* Section header */}
        <motion.div
          className="text-center mb-10 sm:mb-14 md:mb-16"
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-eyebrow mb-3 sm:mb-4">
            The Destination
          </p>

          <h2 className="section-title">
            Venue &amp; Location
          </h2>

          <FloralDivider className="w-52 sm:w-72 max-w-full mx-auto text-gold/50 mt-5 sm:mt-6" />
        </motion.div>

        {/* Venue content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 md:gap-14 items-center">

          {/* Venue details */}
          <motion.div
            className="w-full text-center md:text-left order-2 md:order-1"
            initial={reduced ? { opacity: 1 } : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <h3 className="font-display text-2xl sm:text-3xl md:text-4xl text-burgundy mb-4 leading-snug">
              {venue.name}
            </h3>

            {/* Address */}
            <div className="flex items-start justify-center md:justify-start gap-3 mb-5 sm:mb-6">
              <MapPin className="w-5 h-5 text-gold-500 mt-1 flex-shrink-0" />

              <p className="text-burgundy/70 font-sans text-sm sm:text-base leading-relaxed max-w-md">
                {venue.address}
              </p>
            </div>

            {/* Description */}
            <p className="text-burgundy/70 leading-relaxed font-sans text-sm sm:text-base mb-7 sm:mb-8 max-w-md mx-auto md:mx-0">
              {venue.description}
            </p>

            {/* Directions button */}
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold w-full sm:w-auto min-h-12 px-7 py-3 inline-flex items-center justify-center gap-2 rounded-xl text-sm"
            >
              <Navigation className="w-4 h-4 flex-shrink-0" />
              <span>Get Directions</span>
            </a>
          </motion.div>

          {/* Venue photograph */}
          <motion.div
            className="relative w-full order-1 md:order-2"
            initial={reduced ? { opacity: 1 } : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] md:aspect-[4/3] rounded-2xl overflow-hidden shadow-xl bg-rose-50">
              <VenueIllustration />
            </div>

            {/* Decorative accent */}
            <div className="absolute -bottom-3 -right-3 w-20 h-20 border-r-2 border-b-2 border-gold/40 rounded-br-2xl pointer-events-none hidden sm:block" />
          </motion.div>

        </div>

        {/* Google Maps */}
        <motion.div
          className="mt-12 sm:mt-16 md:mt-20 rounded-2xl overflow-hidden paper-card shadow-lg"
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          {/* Map heading */}
          <div className="px-4 py-4 sm:px-6 sm:py-5 bg-ivory/80 text-center">
            <h3 className="font-display text-xl sm:text-2xl text-burgundy">
              Find Our Venue
            </h3>

            <p className="font-sans text-xs sm:text-sm text-burgundy/60 mt-1">
              We look forward to welcoming you
            </p>
          </div>

          {/* Responsive map */}
          <div className="relative w-full h-[260px] sm:h-[320px] md:h-[420px] bg-rose-50">
            <iframe
              title="Wedding venue location map"
              src={mapEmbedUrl}
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          {/* Map footer */}
          <div className="p-4 sm:p-5 text-center bg-ivory/80">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 font-sans text-sm sm:text-base text-gold-500 hover:text-gold-600 transition-colors"
            >
              <Navigation className="w-4 h-4" />
              Get Directions on Google Maps
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

// ======================================
// VENUE PHOTOGRAPH
// ======================================

function VenueIllustration() {
  return (
    <div className="relative w-full h-full overflow-hidden bg-rose-50">
      <img
        src="/image/hall.png"
        alt="Wedding banquet hall"
        className="absolute inset-0 w-full h-full object-cover object-center"
        loading="lazy"
      />

      {/* Elegant image overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-burgundy/25 via-transparent to-transparent pointer-events-none" />

      {/* Decorative inner border */}
      <div className="absolute inset-2 sm:inset-3 border border-white/60 rounded-xl pointer-events-none" />
    </div>
  );
}
