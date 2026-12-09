import { Disc3, Drum, Footprints, Music2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MAIMOUNA_INFO, PLATFORM_LINKS } from '../data/artistLinks';
import { PlatformBrandIcon } from './PlatformIcons';

interface MaimounaModalProps {
  open: boolean;
  onClose: () => void;
}

const APPLE_EASE = [0.16, 1, 0.3, 1] as const;

const FACT_ICONS = [Music2, Drum, Footprints] as const;

export function MaimounaModal({ open, onClose }: MaimounaModalProps) {
  const spotifyUrl = PLATFORM_LINKS.find((p) => p.id === 'spotify')?.url ?? '#streaming';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="maimouna-modal-title"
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

            {/* Ambient Glass Refraction */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 12% 8%, rgba(247,127,0,0.14), transparent 45%), radial-gradient(circle at 88% 92%, rgba(0,158,96,0.14), transparent 45%)',
              }}
            />

            {/* Header */}
            <div className="relative z-10 flex items-center justify-between px-5 py-3.5 bg-white/60 border-b border-black/[0.06]">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#F77F00] to-[#c85800] text-white flex items-center justify-center shadow-[0_8px_18px_-6px_rgba(216,100,0,0.45)] shrink-0">
                  <Disc3 className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#c85800] truncate">
                    Créé en Côte d’Ivoire
                  </p>
                  <h3
                    id="maimouna-modal-title"
                    className="font-display-serif text-lg font-semibold tracking-[-0.01em] text-[#141715] truncate"
                  >
                    {MAIMOUNA_INFO.title}
                  </h3>
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.08, rotate: 90 }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 450, damping: 25 }}
                onClick={onClose}
                aria-label="Fermer la fenêtre Maïmouna"
                className="w-9 h-9 rounded-full bg-black/[0.05] hover:bg-black/[0.1] flex items-center justify-center text-[#5a635e] hover:text-[#141715] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F77F00]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </motion.button>
            </div>

            {/* Compact Zero-Scroll Body */}
            <div className="relative z-10 px-5 py-4 space-y-3">
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.04, ease: APPLE_EASE }}
                className="text-xs sm:text-[13px] leading-relaxed text-[#2d332f]"
              >
                {MAIMOUNA_INFO.summary}
              </motion.p>

              <div className="space-y-2">
                {MAIMOUNA_INFO.facts.map((fact, idx) => {
                  const Icon = FACT_ICONS[idx % FACT_ICONS.length];
                  const isGreen = idx === 1;
                  return (
                    <motion.div
                      key={fact.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: 0.08 + idx * 0.05,
                        ease: APPLE_EASE,
                      }}
                      className="flex items-start gap-2.5 p-2.5 rounded-2xl bg-white/80 border border-black/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]"
                    >
                      <span
                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                          isGreen
                            ? 'bg-[#eaf8f1] text-[#007a49]'
                            : 'bg-[#fff3e6] text-[#c85800]'
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#141715]">
                          {fact.title}
                        </p>
                        <p className="text-[11.5px] leading-snug text-[#4d5550] mt-0.5">
                          {fact.detail}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="pt-1 flex items-center justify-between gap-2.5">
                <span className="text-[11px] font-medium text-[#5a635e]">
                  {MAIMOUNA_INFO.subtitle}
                </span>
                <motion.a
                  href={spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="min-h-[38px] px-4 py-1.5 rounded-full bg-[#007a49] hover:bg-[#00613a] text-white text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 shadow-[0_8px_20px_-8px_rgba(0,122,73,0.55)] transition-colors"
                >
                  <PlatformBrandIcon id="spotify" className="w-3.5 h-3.5" />
                  Écouter sur Spotify
                </motion.a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
