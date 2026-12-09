import {
  ArrowLeft,
  CalendarDays,
  Check,
  Copy,
  Ellipsis,
  Mic,
  UsersRound,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState, type FormEvent } from 'react';
import {
  BOOKING_INQUIRY_OPTIONS,
  buildBookingWhatsAppUrl,
  formatBookingBrief,
  validateBookingForm,
  type BookingFormValues,
} from '../data/artistLinks';
import { WhatsAppIcon } from './PlatformIcons';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

interface SubmittedBooking {
  brief: string;
  whatsappUrl: string;
}

const INITIAL_VALUES: BookingFormValues = {
  senderName: '',
  organization: '',
  inquiryType: 'concert',
  message: '',
};

const APPLE_EASE = [0.16, 1, 0.3, 1] as const;

const INQUIRY_ICONS = {
  concert: CalendarDays,
  collaboration: UsersRound,
  media: Mic,
  other: Ellipsis,
} as const;

function launchExternalUrl(url: string) {
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

export function BookingModal({ open, onClose }: BookingModalProps) {
  const [values, setValues] = useState<BookingFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormValues, string>>>({});
  const [submitted, setSubmitted] = useState<SubmittedBooking | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [copyError, setCopyError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateBookingForm(values);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    const brief = formatBookingBrief(values);
    const whatsappUrl = buildBookingWhatsAppUrl(values);
    setSubmitted({ brief, whatsappUrl });
    launchExternalUrl(whatsappUrl);
  };

  const handleCopyBrief = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.brief);
      setCopiedBrief(true);
      setCopyError('');
      window.setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      setCopiedBrief(false);
      setCopyError('Copie impossible. Sélectionnez le message pour le copier manuellement.');
    }
  };

  const handleEdit = () => {
    setSubmitted(null);
    setCopiedBrief(false);
    setCopyError('');
  };

  const handleResetAndClose = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitted(null);
    setCopiedBrief(false);
    setCopyError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#0a100d]/55 backdrop-blur-xl overflow-hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleResetAndClose();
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

            {/* Subtle Ambient Liquid Glass Refraction */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 88% 8%, rgba(0,158,96,0.12), transparent 45%), radial-gradient(circle at 12% 92%, rgba(247,127,0,0.12), transparent 45%)',
              }}
            />

            {/* Compact Elevated Glass Header */}
            <div className="relative z-10 flex items-center justify-between px-5 py-3.5 bg-white/60 border-b border-black/[0.06]">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#008f56] to-[#00693f] text-white flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_10px_22px_-8px_rgba(0,122,73,0.45)] shrink-0">
                  <WhatsAppIcon className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#007a49] truncate">
                    Contact &amp; réservations · WhatsApp
                  </p>
                  <h3
                    id="booking-modal-title"
                    className="text-base font-semibold tracking-[-0.01em] text-[#141715] truncate"
                  >
                    Contacter Charmigo
                  </h3>
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.08, rotate: 90 }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 450, damping: 25 }}
                onClick={handleResetAndClose}
                aria-label="Fermer la fenêtre de contact"
                className="w-9 h-9 rounded-full bg-black/[0.05] hover:bg-black/[0.1] flex items-center justify-center text-[#5a635e] hover:text-[#141715] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F77F00]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </motion.button>
            </div>

            {/* Compact Non-Scrollable Content Body */}
            <div className="relative z-10 px-5 py-4">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="booking-whatsapp-ready"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.26, ease: APPLE_EASE }}
                    className="space-y-3"
                  >
                    <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#eaf8f1]/90 border border-[#b9ebd2]">
                      <motion.span
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 450, damping: 22 }}
                        className="w-8 h-8 rounded-full bg-[#007a49] text-white flex items-center justify-center shrink-0"
                      >
                        <Check className="w-4 h-4" aria-hidden="true" />
                      </motion.span>
                      <div>
                        <p className="text-xs sm:text-sm font-semibold text-[#141715]">
                          Message prêt pour WhatsApp
                        </p>
                        <p className="text-[11px] text-[#3b423e]">
                          Cliquez sur Ouvrir dans WhatsApp si besoin.
                        </p>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-white/80 border border-black/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
                      <pre className="whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-[#2d332f]">
                        {submitted.brief}
                      </pre>
                    </div>
                    {copyError && (
                      <p role="status" aria-live="polite" className="text-xs text-[#b91c1c]">
                        {copyError}
                      </p>
                    )}

                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <div className="flex items-center gap-1.5">
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={handleEdit}
                          className="min-h-[40px] px-3 py-1.5 rounded-full border border-black/10 bg-white/75 hover:bg-white text-xs font-medium text-[#141715] inline-flex items-center gap-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F77F00]"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Modifier</span>
                        </motion.button>

                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={handleCopyBrief}
                          className="min-h-[40px] px-3 py-1.5 rounded-full border border-black/10 bg-white/75 hover:bg-white text-xs font-medium text-[#141715] inline-flex items-center gap-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F77F00]"
                        >
                          {copiedBrief ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#007a49]" aria-hidden="true" />
                              <span>Copié</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copier</span>
                            </>
                          )}
                        </motion.button>
                      </div>

                      <motion.a
                        href={submitted.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02, y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        className="group relative overflow-hidden min-h-[40px] px-4 py-2 rounded-full bg-gradient-to-r from-[#008f56] to-[#006e42] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 shadow-[0_12px_26px_-10px_rgba(0,122,73,0.6)] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009E60]"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        />
                        <WhatsAppIcon className="w-3.5 h-3.5 relative z-10" />
                        <span className="relative z-10">Ouvrir dans WhatsApp</span>
                      </motion.a>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="booking-form"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.24, ease: APPLE_EASE }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-3"
                  >
                    {/* Segmented Pill Selector */}
                    <div>
                      <span className="block text-[11.5px] font-medium text-[#3b423e] mb-1.5">
                        Objet du contact
                      </span>
                      <div
                        role="radiogroup"
                        aria-label="Objet du contact"
                        className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-black/[0.04] border border-black/[0.06]"
                      >
                        {BOOKING_INQUIRY_OPTIONS.map((option) => {
                          const isSelected = values.inquiryType === option.id;
                          const InquiryIcon = INQUIRY_ICONS[option.id];
                          return (
                            <button
                              key={option.id}
                              type="button"
                              role="radio"
                              aria-checked={isSelected}
                              onClick={() =>
                                setValues((prev) => ({ ...prev, inquiryType: option.id }))
                              }
                              className={`relative min-h-[34px] px-2.5 py-1 rounded-xl text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F77F00] ${
                                isSelected
                                  ? 'text-white'
                                  : 'text-[#3b423e] hover:text-[#141715]'
                              }`}
                            >
                              {isSelected && (
                                <motion.span
                                  layoutId="booking-inquiry-pill"
                                  transition={{
                                    type: 'spring',
                                    stiffness: 420,
                                    damping: 30,
                                  }}
                                  className="absolute inset-0 rounded-xl bg-[#d86400] shadow-[0_6px_14px_-4px_rgba(216,100,0,0.45)]"
                                />
                              )}
                              <span className="relative z-10 inline-flex items-center justify-center gap-1.5">
                                <InquiryIcon className="w-3.5 h-3.5" aria-hidden="true" />
                                {option.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label
                          htmlFor="booking-sender-name"
                          className="block text-[11.5px] font-medium text-[#3b423e] mb-1"
                        >
                          Votre nom
                        </label>
                        <input
                          id="booking-sender-name"
                          name="senderName"
                          type="text"
                          autoComplete="name"
                          aria-invalid={Boolean(errors.senderName)}
                          aria-describedby={
                            errors.senderName ? 'booking-sender-name-error' : undefined
                          }
                          value={values.senderName}
                          onChange={(e) =>
                            setValues((prev) => ({
                              ...prev,
                              senderName: e.target.value,
                            }))
                          }
                          placeholder="Koné Ibrahim"
                          className="w-full min-h-[40px] px-3 py-1.5 rounded-xl bg-white/80 border border-black/[0.08] text-xs sm:text-sm text-[#141715] placeholder:text-[#7c847f] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] focus:outline-none focus:ring-2 focus:ring-[#F77F00] focus:bg-white transition-colors"
                        />
                        {errors.senderName && (
                          <p
                            id="booking-sender-name-error"
                            role="alert"
                            className="mt-1 text-[11px] text-[#b91c1c] leading-tight"
                          >
                            {errors.senderName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="booking-org"
                          className="block text-[11.5px] font-medium text-[#3b423e] mb-1"
                        >
                          Structure / Événement
                        </label>
                        <input
                          id="booking-org"
                          name="organization"
                          type="text"
                          autoComplete="organization"
                          value={values.organization}
                          onChange={(e) =>
                            setValues((prev) => ({
                              ...prev,
                              organization: e.target.value,
                            }))
                          }
                          placeholder="Festival Abidjan"
                          className="w-full min-h-[40px] px-3 py-1.5 rounded-xl bg-white/80 border border-black/[0.08] text-xs sm:text-sm text-[#141715] placeholder:text-[#7c847f] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] focus:outline-none focus:ring-2 focus:ring-[#F77F00] focus:bg-white transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-message"
                        className="block text-[11.5px] font-medium text-[#3b423e] mb-1"
                      >
                        Votre message
                      </label>
                      <textarea
                        id="booking-message"
                        name="message"
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'booking-message-error' : undefined}
                        rows={2}
                        value={values.message}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, message: e.target.value }))
                        }
                        placeholder="Date, ville, prestation ou collaboration…"
                        className="w-full px-3 py-2 rounded-xl bg-white/80 border border-black/[0.08] text-xs sm:text-sm text-[#141715] placeholder:text-[#7c847f] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] focus:outline-none focus:ring-2 focus:ring-[#F77F00] focus:bg-white transition-colors resize-none"
                      />
                      {errors.message && (
                        <p
                          id="booking-message-error"
                          role="alert"
                          className="mt-1 text-[11px] text-[#b91c1c] leading-tight"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-0.5">
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={handleResetAndClose}
                        className="min-h-[40px] px-4 py-1.5 rounded-full border border-black/10 bg-white/70 hover:bg-white text-xs font-medium text-[#141715] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F77F00]"
                      >
                        Annuler
                      </motion.button>
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02, y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        className="group relative overflow-hidden min-h-[40px] px-4 py-1.5 rounded-full bg-gradient-to-r from-[#008f56] to-[#006e42] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-[0_12px_26px_-10px_rgba(0,122,73,0.55)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009E60]"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        />
                        <WhatsAppIcon className="w-3.5 h-3.5 relative z-10" />
                        <span className="relative z-10">Envoyer via WhatsApp</span>
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
