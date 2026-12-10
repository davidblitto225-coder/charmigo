import { X } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { BioModal } from './components/BioModal';
import { BookingModal } from './components/BookingModal';
import { HeroShowcase } from './components/HeroShowcase';
import { MaimounaModal } from './components/MaimounaModal';
import { PlatformCardsRow } from './components/PlatformCardsRow';
import { ShareModal } from './components/ShareModal';
import { resolveLeaveAction } from './data/artistLinks';

export default function App() {
  const [maimounaOpen, setMaimounaOpen] = useState(false);
  const [bioOpen, setBioOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [copiedQuickLink, setCopiedQuickLink] = useState(false);
  const [leaveNotice, setLeaveNotice] = useState(false);

  const shareUrl = useMemo(() => {
    if (typeof window !== 'undefined' && window.location?.href) {
      return window.location.href;
    }
    return 'https://charmigo-officiel.app';
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMaimounaOpen(false);
        setBioOpen(false);
        setBookingOpen(false);
        setShareOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleQuickCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedQuickLink(true);
      window.setTimeout(() => setCopiedQuickLink(false), 2200);
    } catch {
      setShareOpen(true);
    }
  };

  const handleLeaveSite = () => {
    const action = resolveLeaveAction({
      historyLength: window.history.length,
      referrer: document.referrer,
      currentHref: window.location.href,
    });

    if (action.type === 'history-back') {
      window.history.back();
      return;
    }

    if (action.type === 'referrer') {
      window.location.assign(action.url);
      return;
    }

    window.close();
    window.setTimeout(() => {
      if (!window.closed) {
        setLeaveNotice(true);
        window.setTimeout(() => setLeaveNotice(false), 3400);
      }
    }, 180);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-gradient-to-b from-[#fffbf7] via-[#ffffff] to-[#f6fbf8] text-[#141715] overflow-x-clip">
        {/* Soft Ambient Ivorian Orange & Green Refracted Light Orbs behind Glass Surfaces */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden z-0"
          style={{
            background:
              'radial-gradient(ellipse 20rem 20rem at 0% 54%, rgba(247,127,0,0.12), transparent 70%), radial-gradient(ellipse 24rem 24rem at 100% 60%, rgba(0,158,96,0.12), transparent 70%)',
          }}
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-[#141715] focus:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F77F00]"
        >
          Aller au contenu principal
        </a>
        <main id="main-content" className="relative z-10">
          <HeroShowcase
            onCloseSite={handleLeaveSite}
            onOpenShare={() => setShareOpen(true)}
          />
          <PlatformCardsRow
            copiedQuickLink={copiedQuickLink}
            onOpenMaimouna={() => setMaimounaOpen(true)}
            onOpenBio={() => setBioOpen(true)}
            onOpenBooking={() => setBookingOpen(true)}
            onQuickCopy={handleQuickCopy}
          />
        </main>

        <MaimounaModal open={maimounaOpen} onClose={() => setMaimounaOpen(false)} />
        <BioModal open={bioOpen} onClose={() => setBioOpen(false)} />
        <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
        <ShareModal
          open={shareOpen}
          onClose={() => setShareOpen(false)}
          shareUrl={shareUrl}
        />

        <AnimatePresence>
          {leaveNotice && (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2.5rem)] max-w-sm rounded-full bg-[#141715]/92 text-white backdrop-blur-2xl border border-white/15 px-4 py-2.5 shadow-[0_18px_40px_-10px_rgba(0,0,0,0.45)] flex items-center justify-between gap-3"
            >
              <span className="text-xs font-medium leading-snug">
                Fermez cet onglet pour revenir à votre application.
              </span>
              <button
                type="button"
                onClick={() => setLeaveNotice(false)}
                aria-label="Fermer le message"
                className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
