import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Mail,
  Music2,
  Play,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  PLATFORM_LINKS,
  getPlatformsByKind,
  type PlatformId,
} from '../data/artistLinks';
import { PlatformBrandIcon } from './PlatformIcons';

interface PlatformCardsRowProps {
  copiedQuickLink: boolean;
  onOpenMaimouna: () => void;
  onOpenBio: () => void;
  onOpenBooking: () => void;
  onQuickCopy: () => void;
}

const APPLE_EASE = [0.16, 1, 0.3, 1] as const;

const STREAMING_CARD_STYLES: Partial<
  Record<PlatformId, { bg: string; ctaLabel: string }>
> = {
  spotify: {
    bg: 'bg-gradient-to-br from-[#008f56]/95 via-[#007043]/95 to-[#004d2e]/95',
    ctaLabel: 'Écouter',
  },
  youtube: {
    bg: 'bg-gradient-to-br from-[#d96700]/95 via-[#b55200]/95 to-[#853a00]/95',
    ctaLabel: 'Regarder',
  },
  deezer: {
    bg: 'bg-gradient-to-br from-[#7d12e6]/95 via-[#a711e8]/95 to-[#2f9af6]/95',
    ctaLabel: 'Écouter',
  },
  'apple-music': {
    bg: 'bg-gradient-to-br from-[#ee3c65]/95 via-[#d83a78]/95 to-[#a52b94]/95',
    ctaLabel: 'Écouter',
  },
  'amazon-music': {
    bg: 'bg-gradient-to-br from-[#1f2937]/95 via-[#293849]/95 to-[#00a8e1]/95',
    ctaLabel: 'Écouter',
  },
  tidal: {
    bg: 'bg-gradient-to-br from-[#111111]/95 via-[#181818]/95 to-[#303030]/95',
    ctaLabel: 'Écouter',
  },
};

export function PlatformCardsRow({
  copiedQuickLink,
  onOpenMaimouna,
  onOpenBio,
  onOpenBooking,
  onQuickCopy,
}: PlatformCardsRowProps) {
  const streamingPlatforms = getPlatformsByKind(PLATFORM_LINKS, 'streaming');
  const socialNetworks = getPlatformsByKind(PLATFORM_LINKS, 'social');

  const quickActions = [
    {
      id: 'maimouna',
      label: 'Maïmouna',
      onClick: onOpenMaimouna,
      tone: 'orange' as const,
      icon: <Music2 className="w-6 h-6" aria-hidden="true" />,
    },
    {
      id: 'contact',
      label: 'Contact',
      onClick: onOpenBooking,
      tone: 'white' as const,
      icon: <Mail className="w-6 h-6" aria-hidden="true" />,
    },
    {
      id: 'bio',
      label: 'Biographie',
      onClick: onOpenBio,
      tone: 'white' as const,
      icon: <BookOpen className="w-6 h-6" aria-hidden="true" />,
    },
    {
      id: 'copy',
      label: copiedQuickLink ? 'Copié' : 'Copier lien',
      onClick: onQuickCopy,
      tone: 'green' as const,
      icon: copiedQuickLink ? (
        <Check className="w-6 h-6 text-[#007a49]" aria-hidden="true" />
      ) : (
        <Copy className="w-6 h-6" aria-hidden="true" />
      ),
    },
  ];

  const getTileStyle = (tone: 'orange' | 'white' | 'green') => {
    if (tone === 'orange') {
      return 'bg-[#fff3e6]/90 border border-[#fbd7b3] text-[#c85800] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_24px_-12px_rgba(247,127,0,0.28)]';
    }
    if (tone === 'green') {
      return 'bg-[#eaf8f1]/90 border border-[#b9ebd2] text-[#007a49] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_24px_-12px_rgba(0,158,96,0.22)]';
    }
    return 'bg-white/85 border border-black/[0.06] text-[#1a1516] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_24px_-12px_rgba(20,23,21,0.12)]';
  };

  return (
    <div className="relative max-w-4xl mx-auto px-5 sm:px-8 pt-6 pb-12 space-y-7">
      {/* 4-Icon Apple Liquid Glass Utility Row (Maïmouna · Contact · Biographie · Copier lien) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, delay: 0.12, ease: APPLE_EASE }}
        role="group"
        aria-label="Actions rapides"
        className="grid grid-cols-4 gap-2 sm:gap-5 max-w-xl mx-auto"
      >
        {quickActions.map((action, index) => (
          <motion.button
            key={action.id}
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.36,
              delay: 0.14 + index * 0.04,
              ease: APPLE_EASE,
            }}
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={action.onClick}
            className="group flex flex-col items-center gap-2 rounded-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F77F00] focus-visible:ring-offset-2"
          >
            <span
              className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl backdrop-blur-2xl flex items-center justify-center transition-colors duration-150 ${getTileStyle(
                action.tone
              )}`}
            >
              {action.icon}
            </span>
            <span className="text-[11.5px] font-medium text-[#3b423e] group-hover:text-[#141715]">
              {action.label}
            </span>
          </motion.button>
        ))}
      </motion.div>

      {/* SECTION 1: Plateformes de streaming — CIV Vert (Spotify) & CIV Orange (YouTube) Glass Cards */}
      <motion.section
        id="streaming"
        aria-labelledby="streaming-heading"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.46, delay: 0.2, ease: APPLE_EASE }}
        className="space-y-3.5"
      >
        <h2
          id="streaming-heading"
          className="text-base sm:text-lg font-semibold tracking-[-0.01em] text-[#141715]"
        >
          Plateformes de streaming
        </h2>

        <div className="grid grid-cols-1 min-[361px]:grid-cols-2 gap-3 sm:gap-5">
          {streamingPlatforms.map((platform, idx) => {
            const style = STREAMING_CARD_STYLES[platform.id] ?? {
              bg: 'bg-[#141715]/95',
              ctaLabel: 'Écouter',
            };
            return (
              <motion.a
                key={platform.id}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${style.ctaLabel} sur ${platform.name} (${platform.handle})`}
                initial={{ opacity: 0, y: 14, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.42,
                  delay: 0.24 + idx * 0.06,
                  ease: APPLE_EASE,
                }}
                whileHover={{ y: -4, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className={`group relative min-h-[158px] sm:min-h-[182px] rounded-3xl overflow-hidden p-4 sm:p-6 flex flex-col justify-between text-white backdrop-blur-2xl border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_18px_40px_-14px_rgba(0,0,0,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F77F00] ${style.bg}`}
              >
                {/* Specular glass reflection sheen on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/15 to-transparent"
                />

                <div className="relative z-10 flex items-center justify-between gap-2 max-[429px]:gap-1">
                  <span className="w-10 h-10 sm:w-11 sm:h-11 max-[429px]:w-8 max-[429px]:h-8 shrink-0 rounded-2xl bg-white/18 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
                    <PlatformBrandIcon
                      id={platform.id}
                      className="w-5 h-5 max-[429px]:w-4 max-[429px]:h-4 text-white"
                    />
                  </span>
                  <span className="inline-flex items-center gap-1.5 max-[429px]:gap-1 text-[11px] max-[429px]:text-[10px] font-semibold uppercase tracking-wider max-[429px]:tracking-normal text-white bg-black/20 backdrop-blur-md border border-white/25 px-3 max-[429px]:px-2 py-1.5 rounded-full whitespace-nowrap shrink-0 group-hover:bg-white group-hover:text-[#141715] transition-colors">
                    <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                    <span>{style.ctaLabel}</span>
                  </span>
                </div>

                <div className="relative z-10 min-w-0 pt-4">
                  <p className="text-base sm:text-lg font-semibold tracking-[-0.01em] text-white">
                    {platform.name}
                  </p>
                  <p className="text-xs text-white/90 mt-0.5 leading-snug">
                    {platform.categoryLabel}
                    <span className="hidden md:inline"> · {platform.handle}</span>
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>
      </motion.section>

      {/* SECTION 2: Réseaux sociaux — Clean Pure White Frosted Apple Glass Social Bar */}
      <motion.section
        id="reseaux"
        aria-labelledby="social-heading"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.46, delay: 0.3, ease: APPLE_EASE }}
        className="space-y-3 pt-1"
      >
        <h2
          id="social-heading"
          className="text-base sm:text-lg font-semibold tracking-[-0.01em] text-[#141715]"
        >
          Réseaux sociaux
        </h2>

        <div className="space-y-2.5">
          {socialNetworks.map((network) => (
            <motion.a
              key={network.id}
              href={network.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Suivre Charmigo sur ${network.name} (${network.handle})`}
              whileHover={{ y: -2, scale: 1.005 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              className="group w-full min-h-[64px] px-4 py-3 rounded-3xl bg-white/85 hover:bg-white backdrop-blur-2xl border border-black/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_30px_-12px_rgba(20,23,21,0.1)] flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009E60]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${
                  network.id === 'snapchat'
                    ? 'bg-[#FFFC00] text-[#141715] border border-[#E8E400]/80 shadow-[0_6px_14px_-4px_rgba(232,228,0,0.38)]'
                    : 'bg-[#141715] text-white shadow-[0_6px_14px_-4px_rgba(0,0,0,0.28)]'
                }`}>
                  <PlatformBrandIcon
                    id={network.id}
                    className="w-[18px] h-[18px]"
                  />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#141715] truncate">
                    {network.name}
                  </p>
                  <p className="text-xs text-[#5a635e] truncate">
                    {network.handle}
                    <span className="hidden sm:inline"> · Vidéos &amp; coulisses</span>
                  </p>
                </div>
              </div>

              <span className="min-h-[38px] px-4 py-1.5 rounded-full bg-[#f5f7f6] border border-black/[0.08] text-xs font-semibold text-[#141715] inline-flex items-center gap-1 group-hover:bg-[#007a49] group-hover:text-white group-hover:border-[#007a49] transition-colors shrink-0">
                <span>Suivre</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </motion.a>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
