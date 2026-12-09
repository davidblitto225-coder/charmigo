import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ARTIST_PROFILE, PLATFORM_LINKS } from '../data/artistLinks';
import { ArtistCrest, CHARMIGO_PROFILE_PORTRAIT_URL } from './ArtistCrest';
import { PlatformBrandIcon } from './PlatformIcons';

interface BioModalProps {
  open: boolean;
  onClose: () => void;
}

const APPLE_EASE = [0.16, 1, 0.3, 1] as const;

export function BioModal({ open, onClose }: BioModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="bio-modal-title"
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
            className="relative w-full max-w-lg max-h-[calc(100dvh-1.5rem)] overflow-x-hidden overflow-y-auto overscroll-contain rounded-[30px] bg-white/92 backdrop-blur-3xl border border-white/85 text-[#141715] shadow-[inset_0_1px_0_rgba(255,255,255,0.98),0_32px_90px_-16px_rgba(0,28,16,0.45)]"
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
                  'radial-gradient(circle at 12% 8%, rgba(247,127,0,0.14), transparent 45%), radial-gradient(circle at 88% 92%, rgba(0,158,96,0.14), transparent 45%)',
              }}
            />

            {/* Compact Header */}
            <div className="relative z-10 flex items-center justify-between px-5 py-3.5 bg-white/60 border-b border-black/[0.06]">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.18em] uppercase">
                  <span className="text-[#c85800]">{ARTIST_PROFILE.origin}</span>
                  <span className="mx-1.5 text-[#86868b]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#007a49]">{ARTIST_PROFILE.genre}</span>
                </p>
                <h3
                  id="bio-modal-title"
                  className="font-display-serif text-lg font-semibold tracking-[-0.01em] text-[#141715]"
                >
                  Biographie — {ARTIST_PROFILE.name}
                </h3>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.08, rotate: 90 }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 450, damping: 25 }}
                onClick={onClose}
                aria-label="Fermer la biographie"
                className="w-9 h-9 rounded-full bg-black/[0.05] hover:bg-black/[0.1] flex items-center justify-center text-[#5a635e] hover:text-[#141715] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F77F00]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </motion.button>
            </div>

            {/* Compact Zero-Scroll Editorial Body with Attached Side-Profile Portrait */}
            <div className="relative z-10 px-5 py-4 space-y-3.5">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.05, ease: APPLE_EASE }}
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-gradient-to-r from-[#fff4e8]/90 via-white/90 to-[#eaf8f1]/90 border border-black/[0.06]"
              >
                <div className="p-0.5 rounded-[18px] bg-gradient-to-br from-[#F77F00] via-white to-[#009E60] shadow-sm shrink-0">
                  <ArtistCrest
                    src={CHARMIGO_PROFILE_PORTRAIT_URL}
                    className="w-20 h-20 sm:w-24 sm:h-24"
                    roundedClass="rounded-2xl"
                    imgClassName="object-cover object-center scale-[1.6] origin-top translate-y-1"
                  />
                </div>
                <div className="min-w-0 space-y-1">
                  <p className="text-xs font-semibold text-[#141715]">
                    {ARTIST_PROFILE.role}
                  </p>
                  <p className="text-xs leading-snug text-[#3b423e]">
                    « L’énergie d’Abidjan, la vibration Maïmouna à l’état pur. »
                  </p>
                </div>
              </motion.div>

              <div className="space-y-2.5 text-xs sm:text-[13px] leading-relaxed text-[#3b423e]">
                {ARTIST_PROFILE.extendedBio.map((paragraph, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: 0.1 + index * 0.05,
                      ease: APPLE_EASE,
                    }}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2, ease: APPLE_EASE }}
                className="pt-3 border-t border-black/[0.06]"
              >
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {PLATFORM_LINKS.map((link) => (
                    <motion.a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      className="inline-flex items-center justify-center gap-1 min-h-[40px] px-2 py-1.5 rounded-2xl bg-white/85 border border-black/[0.08] hover:bg-[#007a49] text-[#141715] hover:text-white hover:border-[#007a49] text-[11.5px] sm:text-xs font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] transition-colors"
                    >
                      <PlatformBrandIcon id={link.id} className="w-3.5 h-3.5 shrink-0" />
                      <span>{link.name}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-75 shrink-0" aria-hidden="true" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
