import { Check, Copy, Share2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { ARTIST_PROFILE } from '../data/artistLinks';
import { ArtistCrest } from './ArtistCrest';
import { WhatsAppIcon } from './PlatformIcons';

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
  shareUrl: string;
}

const APPLE_EASE = [0.16, 1, 0.3, 1] as const;

export function ShareModal({ open, onClose, shareUrl }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setCopyError('');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
      setCopyError('Copie impossible. Sélectionnez le lien pour le copier manuellement.');
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${ARTIST_PROFILE.name} — Officiel | ${ARTIST_PROFILE.genre}`,
          text: ARTIST_PROFILE.shortBio,
          url: shareUrl,
        });
      } catch {
        // User cancelled native share sheet
      }
    } else {
      await handleCopy();
    }
  };

  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `Découvrez les sons Maïmouna de ${ARTIST_PROFILE.name} sur Spotify, Deezer, Apple Music, Amazon Music, TIDAL, YouTube, TikTok et Snapchat : ${shareUrl}`
  )}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="share-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#0a100d]/55 backdrop-blur-xl overflow-hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30, mass: 0.9 }}
            className="relative w-full max-w-md max-h-[calc(100dvh-1.5rem)] overflow-x-hidden overflow-y-auto overscroll-contain rounded-[30px] bg-white/92 backdrop-blur-3xl border border-white/85 text-[#141715] shadow-[inset_0_1px_0_rgba(255,255,255,0.98),0_32px_90px_-16px_rgba(0,28,16,0.45)]"
          >
            {/* Côte d'Ivoire Tricolor Top Hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none h-[3px] w-full"
              style={{
                background:
                  'linear-gradient(90deg, #F77F00 0% 33.33%, #FFFFFF 33.33% 66.66%, #009E60 66.66% 100%)',
              }}
            />

            {/* Ambient Liquid Glass Refraction */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 88% 8%, rgba(247,127,0,0.13), transparent 45%), radial-gradient(circle at 12% 92%, rgba(0,158,96,0.13), transparent 45%)',
              }}
            />

            {/* Header */}
            <div className="relative z-10 flex items-center justify-between px-6 py-4 bg-white/55 border-b border-black/[0.06]">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#c85800]">
                  Lien officiel · Bio
                </p>
                <h3
                  id="share-modal-title"
                  className="text-base font-semibold tracking-[-0.01em] text-[#141715]"
                >
                  Partager Charmigo
                </h3>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.08, rotate: 90 }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 450, damping: 25 }}
                onClick={onClose}
                aria-label="Fermer la fenêtre de partage"
                className="w-10 h-10 rounded-full bg-black/[0.05] hover:bg-black/[0.1] flex items-center justify-center text-[#5a635e] hover:text-[#141715] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F77F00]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </motion.button>
            </div>

            <div className="relative z-10 px-6 py-5 space-y-4">
              {/* Mini Artist Card Preview */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.05, ease: APPLE_EASE }}
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-gradient-to-r from-[#fff4e8]/85 via-white/90 to-[#eaf8f1]/85 border border-black/[0.06]"
              >
                <ArtistCrest className="w-12 h-12 shrink-0" roundedClass="rounded-xl" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#141715] truncate">
                    {ARTIST_PROFILE.name} — Officiel
                  </p>
                  <p className="text-xs text-[#5a635e] truncate">
                    {ARTIST_PROFILE.origin} · {ARTIST_PROFILE.genre}
                  </p>
                </div>
              </motion.div>

              <p className="text-xs text-[#424245] leading-relaxed">
                Copiez ce lien pour vos bios TikTok, YouTube et Instagram, ou envoyez-le directement à vos proches.
              </p>

              {/* Link Input + Copy Button */}
              <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-black/[0.04] border border-black/[0.06]">
                <input
                  type="text"
                  readOnly
                  aria-label="Lien officiel de la bio Charmigo"
                  value={shareUrl}
                  name="shareUrl"
                  className="flex-1 min-w-0 bg-transparent px-2.5 text-xs text-[#141715] focus:outline-none"
                />
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleCopy}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-[#d86400] hover:bg-[#b85200] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-[0_6px_14px_-4px_rgba(216,100,0,0.4)] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F77F00]"
                >
                  <AnimatePresence mode="wait">
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.85 }}
                        className="inline-flex items-center gap-1.5"
                      >
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copié</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.85 }}
                        className="inline-flex items-center gap-1.5"
                      >
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copier</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>
              {copyError && (
                <p role="status" aria-live="polite" className="text-xs text-[#b91c1c]">
                  {copyError}
                </p>
              )}

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <motion.a
                  href={whatsappShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.97 }}
                  className="min-h-[44px] px-4 py-2.5 rounded-full border border-black/10 bg-white/85 hover:bg-white text-xs font-semibold text-[#141715] flex items-center justify-center gap-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#007a49]" />
                  <span>WhatsApp</span>
                </motion.a>
                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleNativeShare}
                  className="group relative overflow-hidden min-h-[44px] px-4 py-2.5 rounded-full bg-gradient-to-r from-[#008f56] to-[#006e42] text-xs font-semibold text-white flex items-center justify-center gap-2 shadow-[0_12px_26px_-10px_rgba(0,122,73,0.5)] cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />
                  <Share2 className="w-4 h-4 relative z-10" aria-hidden="true" />
                  <span className="relative z-10">Partager</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
