
import { motion } from 'framer-motion';
import { Heart, Share2, Download } from 'lucide-react';
import { weddingConfig } from '@/weddingConfig';
import { FloralDivider, LeafSprig } from '@/components/FloralOrnaments';
import { useReducedMotion } from '@/lib/useReducedMotion';

export function Footer() {
  const reduced = useReducedMotion();

  const {
    bride,
    groom,
    hashtag,
    weddingDateDisplay,
    weddingLocation,
  } = weddingConfig;

  // WhatsApp Share
  const handleWhatsAppShare = () => {
    const text = `You're invited! ${groom.name} & ${bride.name} are getting married on ${weddingDateDisplay} at ${weddingLocation}. Join us in celebrating their love!`;

    const url = encodeURIComponent(window.location.href);

    const shareUrl = `https://wa.me/?text=${encodeURIComponent(text)}%20${url}`;

    window.open(shareUrl, '_blank', 'noopener,noreferrer');
  };

  // Escape dynamic content before inserting into HTML
  const escapeHTML = (value: unknown): string => {
    return String(value ?? '').replace(/[&<>"']/g, (char) => {
      const entities: Record<string, string> = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      };

      return entities[char];
    });
  };

  // Download / Print Invitation
  const handleDownloadPDF = () => {
    const groomName = escapeHTML(groom.name);
    const brideName = escapeHTML(bride.name);
    const groomParents = escapeHTML(groom.parents);
    const brideParents = escapeHTML(bride.parents);
    const weddingDate = escapeHTML(weddingDateDisplay);
    const weddingVenue = escapeHTML(weddingLocation);
    const weddingHashtag = escapeHTML(hashtag);

    const printContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />

          <title>Wedding Invitation - ${groomName} & ${brideName}</title>

          <link
            href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Tangerine:wght@400;700&display=swap"
            rel="stylesheet"
          />

          <style>
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }

            body {
              min-height: 100vh;
              background: #FFF9F0;
              display: flex;
              justify-content: center;
              align-items: center;
              padding: 30px;
              font-family: 'Cormorant Garamond', Georgia, serif;
              color: #672F3B;
            }

            .card {
              width: 100%;
              max-width: 650px;
              padding: 12px;
              border: 2px solid #C6A36B;
              background: #FFFDF8;
              text-align: center;
            }

            .inner {
              border: 1px solid #C6A36B;
              padding: 55px 30px;
              background: linear-gradient(
                180deg,
                #FFFDF8,
                #FDF3E5
              );
            }

            .ornament {
              color: #C6A36B;
              font-size: 32px;
              margin-bottom: 22px;
            }

            .eyebrow {
              font-size: 11px;
              letter-spacing: 5px;
              text-transform: uppercase;
              color: #9A7A48;
              margin-bottom: 30px;
            }

            .person-name {
              font-family: 'Tangerine', cursive;
              font-size: 76px;
              line-height: 1.1;
              color: #672F3B;
            }

            .relationship {
              font-size: 13px;
              letter-spacing: 2px;
              text-transform: uppercase;
              color: #9A7A48;
              margin-top: 12px;
            }

            .parents {
              font-size: 17px;
              line-height: 1.7;
              color: #672F3B;
              margin-top: 7px;
            }

            .amp {
              font-size: 42px;
              color: #C6A36B;
              margin: 25px 0;
            }

            .divider {
              width: 80px;
              height: 1px;
              background: #C6A36B;
              margin: 30px auto;
            }

            .invite-text {
              font-size: 19px;
              line-height: 1.7;
              margin: 20px auto;
              max-width: 430px;
            }

            .date {
              font-size: 26px;
              margin-top: 25px;
              color: #672F3B;
            }

            .location {
              font-size: 13px;
              color: #9A7A48;
              letter-spacing: 2px;
              text-transform: uppercase;
              margin-top: 12px;
            }

            .hashtag {
              font-family: 'Tangerine', cursive;
              font-size: 36px;
              color: #C6A36B;
              margin-top: 25px;
            }

            .footer {
              font-size: 11px;
              letter-spacing: 3px;
              color: #9A7A48;
              margin-top: 25px;
            }

            @media print {
              @page {
                size: A4 portrait;
                margin: 12mm;
              }

              html, body {
                min-height: auto;
                padding: 0;
                print-color-adjust: exact;
                -webkit-print-color-adjust: exact;
              }

              .card {
                max-width: 100%;
                break-inside: avoid;
              }
            }

            @media screen and (max-width: 480px) {
              body {
                padding: 12px;
              }

              .inner {
                padding: 40px 15px;
              }

              .person-name {
                font-size: 58px;
              }

              .invite-text {
                font-size: 16px;
              }
            }
          </style>
        </head>

        <body>
          <div class="card">
            <div class="inner">

              <div class="ornament">❦</div>

              <p class="eyebrow">
                Together with their families
              </p>

              <!-- GROOM FIRST -->

              <div class="person-name">
                ${groomName}
              </div>

              <p class="relationship">
                Son of
              </p>

              <p class="parents">
                ${groomParents}
              </p>

              <!-- AMPERSAND -->

              <div class="amp">
                &amp;
              </div>

              <!-- BRIDE SECOND -->

              <div class="person-name">
                ${brideName}
              </div>

              <p class="relationship">
                Daughter of
              </p>

              <p class="parents">
                ${brideParents}
              </p>

              <div class="divider"></div>

              <p class="invite-text">
                Request the pleasure of your presence
                as we celebrate the beginning of
                their beautiful journey together.
              </p>

              <p class="date">
                ${weddingDate}
              </p>

              <p class="location">
                ${weddingVenue}
              </p>

              <p class="hashtag">
                ${weddingHashtag}
              </p>

              <div class="divider"></div>

              <p class="footer">
                WITH LOVE &amp; BLESSINGS
              </p>

              <div
                class="ornament"
                style="margin-top:25px;margin-bottom:0;"
              >
                ❦
              </div>

            </div>
          </div>

          <script>
            window.onload = function() {
              setTimeout(function() {
                window.print();
              }, 1000);
            };
          </script>
        </body>
      </html>
    `;

    const printWin = window.open('', '_blank');

    if (!printWin) {
      alert(
        'Please allow pop-ups for this website to download your invitation.'
      );
      return;
    }

    printWin.document.open();
    printWin.document.write(printContent);
    printWin.document.close();
  };

  return (
    <footer className="relative py-20 px-6 bg-gradient-to-b from-ivory to-beige/40 overflow-hidden">

      <LeafSprig className="absolute left-6 bottom-6 h-32 text-sage/30" />

      <div className="max-w-2xl mx-auto text-center relative z-10">

        <motion.div
          initial={
            reduced
              ? { opacity: 1 }
              : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >

          {/* Couple Names */}

          <p className="font-script text-5xl text-burgundy">
            {bride.name}{' '}
            <span className="text-gold-400">&amp;</span>{' '}
            {groom.name}
          </p>

          <FloralDivider className="w-64 mx-auto text-gold/50 my-6" />

          {/* Wedding Date */}

          <p className="font-sans text-xs tracking-[0.3em] uppercase text-burgundy/60 mb-2">
            {weddingDateDisplay}
          </p>

          <p className="font-sans text-xs tracking-[0.3em] uppercase text-burgundy/60 mb-8">
            {weddingLocation}
          </p>

          {/* Action Buttons */}

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 mb-10">

            <button
              onClick={handleWhatsAppShare}
              className="btn-outline w-full sm:w-auto"
            >
              <Share2 className="w-4 h-4" />
              Share on WhatsApp
            </button>

            <button
              onClick={handleDownloadPDF}
              className="btn-outline w-full sm:w-auto"
            >
              <Download className="w-4 h-4" />
              Download Invitation
            </button>

          </div>

          {/* Footer Credit */}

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
