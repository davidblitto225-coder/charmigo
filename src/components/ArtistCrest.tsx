import { useState } from 'react';

export const CHARMIGO_PORTRAIT_URL =
  '/assets/charmigo-hero.webp';

export const CHARMIGO_PROFILE_PORTRAIT_URL =
  '/assets/charmigo-bio-profile.webp';

export function ArtistCrest({
  className = 'w-20 h-20',
  roundedClass = 'rounded-full',
  src = CHARMIGO_PORTRAIT_URL,
  imgClassName = 'object-cover object-top',
}: {
  className?: string;
  roundedClass?: string;
  src?: string;
  imgClassName?: string;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`relative ${roundedClass} overflow-hidden border border-black/10 bg-[#1d1d1f] shadow-[0_10px_24px_-8px_rgba(0,0,0,0.28)] flex items-center justify-center shrink-0 ${className}`}
    >
      {!imgError ? (
        <img
          src={src}
          width={1280}
          height={1280}
          alt="Portrait officiel de Charmigo"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`w-full h-full ${imgClassName}`}
        />
      ) : (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="apple-vinyl" cx="38%" cy="32%" r="72%">
              <stop offset="0%" stopColor="#3a3a3c" />
              <stop offset="55%" stopColor="#1d1d1f" />
              <stop offset="100%" stopColor="#0d0d0f" />
            </radialGradient>
            <linearGradient id="apple-coral" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff4d63" />
              <stop offset="100%" stopColor="#fa233b" />
            </linearGradient>
          </defs>
          <rect width="120" height="120" fill="url(#apple-vinyl)" />
          <circle cx="60" cy="60" r="52" fill="none" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1" />
          <circle cx="60" cy="60" r="24" fill="url(#apple-coral)" />
          <text
            x="60"
            y="71"
            textAnchor="middle"
            fill="#ffffff"
            style={{
              fontFamily: '"Plus Jakarta Sans", -apple-system, sans-serif',
              fontWeight: 700,
              fontSize: '32px',
              letterSpacing: '-0.04em',
            }}
          >
            C
          </text>
        </svg>
      )}
    </div>
  );
}

export function MaimounaRhythmGraphic() {
  return (
    <svg
      viewBox="0 0 360 72"
      className="w-full h-12 text-[#fa233b]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="apple-wave-fade" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1d1d1f" stopOpacity="0.12" />
          <stop offset="50%" stopColor="#fa233b" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#1d1d1f" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      <line x1="12" y1="36" x2="348" y2="36" stroke="#1d1d1f" strokeOpacity="0.08" strokeWidth="1" />
      {[
        10, 18, 28, 16, 36, 48, 26, 56, 38, 62, 44, 30, 58, 40, 50, 28, 42, 22,
        34, 20, 26, 14, 10,
      ].map((height, index) => {
        const x = 22 + index * 14;
        const y = 36 - height / 2;
        return (
          <rect
            key={x}
            x={x}
            y={y}
            width="4.5"
            height={height}
            rx="2.25"
            fill="url(#apple-wave-fade)"
          />
        );
      })}
    </svg>
  );
}
