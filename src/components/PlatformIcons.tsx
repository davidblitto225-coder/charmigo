import type { PlatformId } from '../data/artistLinks';

interface IconProps {
  className?: string;
}

export function SpotifyIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.58 14.42a.62.62 0 0 1-.86.21c-2.35-1.44-5.31-1.76-8.8-.96a.62.62 0 1 1-.28-1.22c3.82-.87 7.1-.5 9.73 1.11.3.18.39.56.21.86Zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.69-1.65-6.79-2.13-9.97-1.17a.78.78 0 1 1-.45-1.49c3.63-1.1 8.15-.57 11.23 1.33.37.22.48.7.26 1.07Zm.1-2.83c-3.22-1.91-8.54-2.09-11.62-1.15a.93.93 0 1 1-.54-1.78c3.54-1.07 9.41-.86 13.11 1.34a.93.93 0 0 1-.95 1.59Z" />
    </svg>
  );
}

export function YouTubeIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.8 28.8 0 0 0 1.96 12c0 1.62.16 3.24.46 4.81a2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95c.3-1.57.46-3.19.46-4.81 0-1.62-.16-3.24-.46-4.81ZM10.02 15.04V8.96L15.3 12l-5.28 3.04Z" />
    </svg>
  );
}

export function TikTokIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19.32 6.53a4.83 4.83 0 0 1-3.38-4.18h-3.15v12.81a2.7 2.7 0 1 1-1.93-2.59V9.34a5.88 5.88 0 1 0 5.08 5.82V8.81a7.93 7.93 0 0 0 4.65 1.5V7.16a4.8 4.8 0 0 1-1.27-.63Z" />
    </svg>
  );
}

export function DeezerIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 15.2h4v2H2v-2Zm5.3 0h4v2h-4v-2Zm5.3 0h4v2h-4v-2Zm5.3 0h4v2h-4v-2ZM2 12h4v2H2v-2Zm5.3 0h4v2h-4v-2Zm5.3 0h4v2h-4v-2Zm5.3 0h4v2h-4v-2ZM7.3 8.8h4v2h-4v-2Zm5.3 0h4v2h-4v-2Zm5.3 0h4v2h-4v-2ZM12.6 5.6h4v2h-4v-2Zm5.3-3.2h4v2h-4v-2Z" />
    </svg>
  );
}

export function AppleMusicIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.9 3.1v12.2a3.7 3.7 0 1 1-2.1-3.34V6.42l-7.1 1.63v8.03a3.7 3.7 0 1 1-2.1-3.34V5.31l11.3-2.21ZM16.8 7.48v-2l-7.1 1.63v2l7.1-1.63Z" />
    </svg>
  );
}

export function AmazonMusicIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M8.2 3.5c.35-.72 1.2-1.04 1.9-.7l8.2 3.98c.75.36 1.23 1.12 1.23 1.95v7.02c0 1.12-.91 2.03-2.03 2.03h-.38v-9.8L9.2 4.72V3.5H8.2Zm-1.13 5.54 7.93 3.83v6.12c0 1.12-.91 2.03-2.03 2.03H8.1A2.03 2.03 0 0 1 6.07 18.99v-7.1c0-.83.5-1.58 1.26-1.9l-.26.05Zm5.3 7.84a2.9 2.9 0 1 0-5.8 0 2.9 2.9 0 0 0 5.8 0Zm-2.9-1.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z" />
    </svg>
  );
}

export function TidalIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="m12 2 5 5-5 5-5-5 5-5Zm-6 6 5 5-5 5-5-5 5-5Zm12 0 5 5-5 5-5-5 5-5Zm-6 6 5 5-5 5-5-5 5-5Z" />
    </svg>
  );
}

export function SnapchatIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2.2c-2.95 0-5.35 2.22-5.35 5.18 0 1.15.35 2.18.65 3.06.18.55.12.96-.2 1.28-.35.34-.9.48-1.42.63-.55.16-1.07.34-1.07.84 0 .45.43.62 1.02.73.62.12 1.32.28 1.48.9.17.66.2 1.25 1.25 1.25.41 0 .75-.14 1.03-.27.69-.31 1.53-.69 2.61-.69s1.92.38 2.61.69c.28.13.62.27 1.03.27 1.05 0 1.08-.59 1.25-1.25.16-.62.86-.78 1.48-.9.59-.11 1.02-.28 1.02-.73 0-.5-.52-.68-1.07-.84-.52-.15-1.07-.29-1.42-.63-.32-.32-.38-.73-.2-1.28.3-.88.65-1.91.65-3.06 0-2.96-2.4-5.18-5.35-5.18Z" />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.03 2a10 10 0 0 0-8.65 15l-1.33 4.86 4.98-1.3A10 10 0 1 0 12.03 2Zm5.82 14.12c-.25.7-1.45 1.34-2 1.42-.52.08-1.18.11-1.9-.12a17.4 17.4 0 0 1-1.72-.64c-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.12 0-1.49.78-2.22 1.05-2.52.28-.3.61-.38.81-.38.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.61.86 2.1.93 2.25.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.52.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.08.13.08.73-.17 1.43Z" />
    </svg>
  );
}

export function PlatformBrandIcon({
  id,
  className = 'w-5 h-5',
}: {
  id: PlatformId;
  className?: string;
}) {
  if (id === 'spotify') return <SpotifyIcon className={className} />;
  if (id === 'youtube') return <YouTubeIcon className={className} />;
  if (id === 'deezer') return <DeezerIcon className={className} />;
  if (id === 'apple-music') return <AppleMusicIcon className={className} />;
  if (id === 'amazon-music') return <AmazonMusicIcon className={className} />;
  if (id === 'tidal') return <TidalIcon className={className} />;
  if (id === 'snapchat') return <SnapchatIcon className={className} />;
  return <TikTokIcon className={className} />;
}
