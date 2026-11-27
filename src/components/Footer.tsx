import { motion } from 'framer-motion';
import { Heart, Share2, Download } from 'lucide-react';
import { weddingConfig } from '@/weddingConfig';
import { FloralDivider, LeafSprig } from '@/components/FloralOrnaments';
import { useReducedMotion } from '@/lib/useReducedMotion';

export function Footer() {
  const reduced = useReducedMotion();
  const { bride, groom, hashtag, weddingDateDisplay, weddingLocation } = weddingConfig;

  const handleWhatsAppShare = () => {
    const text = `You're invited! ${bride.name} & ${groom.name} are getting married on ${weddingDateDisplay} in ${weddingLocation}. Join us in celebrating their love!`;
    const url = encodeURIComponent(window.location.href);
    const shareUrl = `https://wa.me/?text=${encodeURIComponent(text)}%20${url}`;
    window.open(shareUrl, '_blank', 'noopener,noreferrer');
  };

  const handleDownloadPDF = () => {
    // Generate a printable invitation via the browser's print dialog
    const printContent = `
      <html>
        <head>
          <title>Wedding Invitation — ${bride.name} & ${groom.name}</title>
          <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=Tangerine:wght@700&display=swap" rel="stylesheet">
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body {
              background: #FFF9F0;
              display: flex; align-items: center; justify-content: center;
              min-height: 100vh; padding: 40px;
              font-family: 'Cormorant Garamond', Georgia, serif;
              color: #672F3B;
            }
            .card {
              max-width: 500px; width: 100%;
              border: 2px solid #C6A36B;
              padding: 60px 40px;
              text-align: center;
              background: linear-gradient(180deg, #FFFDF8, #FDF3E5);
            }
            .inner { border: 1px solid #C6A36B; padding: 40px 30px; }
            .eyebrow { font-family: 'Poppins', sans-serif; font-size: 10px; letter-spacing: 4px; text-transform: uppercase; color: #9A7A48; margin-bottom: 20px; }
            .bride, .groom { font-family: 'Tangerine', cursive; font-size: 56px; color: #672F3B; line-height: 1; }
            .amp { font-size: 36px; color: #C6A36B; margin: 8px 0; }
            .date { font-size: 22px; margin-top: 20px; }
            .loc { font-size: 14px; color: #9A7A48; letter-spacing: 2px; text-transform: uppercase; margin-top: 8px; }
            .hashtag { font-family: 'Tangerine', cursive; font-size: 28px; color: #C6A36B; margin-top: 20px; }
            .parents { font-size: 13px; color: #672F3B; margin-top: 16px; line-height: 1.6; }
            .divider { width: 60px; height: 1px; background: #C6A36B; margin: 20px auto; }
          </style>
        </head>
        <body>
          <div class="card">
            <div class="inner">
              <p class="eyebrow">Together with their families</p>
              <div class="bride">${bride.name}</div>
              <div class="amp">&amp;</div>
              <div class="groom">${groom.name}</div>
              <div class="divider"></div>
              <p class="date">${weddingDateDisplay}</p>
              <p class="loc">${weddingLocation}</p>
              <p class="hashtag">${hashtag}</p>
              <div class="divider"></div>
              <p class="parents">${bride.parents}<br/>${groom.parents}</p>
            </div>
          </div>
        </body>
      </html>
    `;
    const printWin = window.open('', '_blank', 'noopener,noreferrer');
    if (printWin) {
      printWin.document.write(printContent);
      printWin.document.close();
      printWin.focus();
      setTimeout(() => printWin.print(), 500);
    }
  };

  return (
    <footer className="relative py-20 px-6 bg-gradient-to-b from-ivory to-beige/40 overflow-hidden">
      <LeafSprig className="absolute left-6 bottom-6 h-32 text-sage/30" />

      <div className="max-w-2xl mx-auto text-center relative z-10">
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="font-script text-5xl text-burgundy">
            {bride.name} <span className="text-gold-400">&amp;</span> {groom.name}
          </p>

          <FloralDivider className="w-64 mx-auto text-gold/50 my-6" />

          <p className="font-sans text-xs tracking-[0.3em] uppercase text-burgundy/60 mb-2">
            {weddingDateDisplay}
          </p>
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-burgundy/60 mb-8">
            {weddingLocation}
          </p>

          {/* share buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
            <button
              onClick={handleWhatsAppShare}
              className="btn-outline"
            >
              <Share2 className="w-4 h-4" />
              Share on WhatsApp
            </button>
            <button
              onClick={handleDownloadPDF}
              className="btn-outline"
            >
              <Download className="w-4 h-4" />
              Download Invitation
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 text-burgundy/50">
            <span className="font-sans text-xs tracking-wide">
              Made with
            </span>
            <Heart className="w-3.5 h-3.5 fill-rose-300 text-rose-400" />
            <span className="font-sans text-xs tracking-wide">
              for our celebration
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
