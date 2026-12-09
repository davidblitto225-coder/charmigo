import { ArrowLeft, ArrowRight, Share2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { ARTIST_PROFILE } from '../data/artistLinks';
import { CHARMIGO_PORTRAIT_URL } from './ArtistCrest';

interface HeroShowcaseProps {
  onCloseSite: () => void;
  onOpenShare: () => void;
}

const APPLE_EASE = [0.16, 1, 0.3, 1] as const;

export function HeroShowcase({ onCloseSite, onOpenShare }: HeroShowcaseProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      aria-label="Présentation de Charmigo"
      className="relative w-full overflow-hidden rounded-b-[36px] sm:rounded-b-[46px] bg-[#0f1612] text-white shadow-[0_24px_60px_-20px_rgba(0,45,28,0.42)]"
    >
      {/* Subtle 3px Côte d'Ivoire Tricolor Top Hairline (Orange · Blanc · Vert) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px]"
        style={{
          background:
            'linear-gradient(90deg, #F77F00 0% 33.33%, #FFFFFF 33.33% 66.66%, #009E60 66.66% 100%)',
        }}
      />

      {/* Ambient Ivorian Orange & Green Studio Glow (compositor-only transform & opacity) */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: [0.32, 0.5, 0.32],
          scale: [1, 1.06, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute -left-24 -bottom-24 w-96 h-96 rounded-full bg-[#F77F00]/35 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: [0.25, 0.42, 0.25],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute -right-20 top-8 w-80 h-80 rounded-full bg-[#009E60]/30 blur-3xl"
      />

      {/* Background Portrait Layer */}
      {!imgError && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: APPLE_EASE }}
          className="pointer-events-none absolute inset-0 flex justify-center md:justify-end"
        >
          <div className="relative w-full md:w-[58%] h-full">
            <img
              src={CHARMIGO_PORTRAIT_URL}
              width={1280}
              height={1280}
              alt=""
              referrerPolicy="no-referrer"
              fetchPriority="high"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top"
            />
            {/* Seamless editorial vignette & gradient scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f1612] via-[#0f1612]/65 to-[#0f1612]/25" />
            <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#0f1612] via-[#0f1612]/50 to-transparent" />
          </div>
        </motion.div>
      )}

      {/* Subtle Bottom Specular Glass Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-[#F77F00]/40 via-white/35 to-[#009E60]/40"
      />

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 pt-6 pb-7 sm:pb-9 min-h-[455px] sm:min-h-[430px] flex flex-col justify-between">
        {/* Top page controls */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: APPLE_EASE }}
          role="group"
          aria-label="Actions de la page"
          className="flex items-center justify-between"
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            onClick={onCloseSite}
            aria-label="Quitter la page et revenir en arrière"
            title="Quitter et revenir en arrière"
            className="w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-2xl border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_24px_rgba(0,0,0,0.28)] text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F77F00]"
          >
            <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            onClick={onOpenShare}
            aria-label="Partager la page de Charmigo"
            className="w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-2xl border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_24px_rgba(0,0,0,0.28)] text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009E60]"
          >
            <Share2 className="w-[18px] h-[18px]" aria-hidden="true" />
          </motion.button>
        </motion.div>

        {/* Bottom Editorial Typography & Frosted Liquid Glass Capsule CTA */}
        <div className="pt-28 sm:pt-20 space-y-4 max-w-lg">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05, ease: APPLE_EASE }}
            className="text-[11px] font-semibold tracking-[0.24em] uppercase text-white/90"
          >
            <span className="text-[#ff9c38]">{ARTIST_PROFILE.origin}</span>
            <span className="mx-2 text-white/60" aria-hidden="true">·</span>
            <span className="text-[#4ade9e]">{ARTIST_PROFILE.genre}</span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.1, ease: APPLE_EASE }}
            className="font-display-serif text-[40px] sm:text-5xl lg:text-[54px] font-semibold leading-[1.03] tracking-[-0.02em] text-white text-balance"
          >
            {ARTIST_PROFILE.name},
            <span className="block">l’âme du Maïmouna.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16, ease: APPLE_EASE }}
            className="text-[13.5px] sm:text-sm leading-relaxed text-white/85 max-w-sm"
          >
            {ARTIST_PROFILE.shortBio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22, ease: APPLE_EASE }}
            className="pt-1"
          >
            <motion.a
              href="#streaming"
              whileHover={{ scale: 1.015, y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              className="group w-full max-w-sm h-14 pl-6 pr-2 rounded-full bg-white/92 hover:bg-white backdrop-blur-2xl border border-white/80 text-[#141715] flex items-center justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_16px_38px_-10px_rgba(0,0,0,0.48)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F77F00]"
            >
              <span className="text-sm font-semibold tracking-normal">
                Écouter mes sons
              </span>
              <span className="w-10 h-10 rounded-full bg-[#d86400] group-hover:bg-[#b85200] text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
