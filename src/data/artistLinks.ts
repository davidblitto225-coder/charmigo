export type PlatformId =
  | 'spotify'
  | 'youtube'
  | 'deezer'
  | 'apple-music'
  | 'amazon-music'
  | 'tidal'
  | 'snapchat'
  | 'tiktok';
export type PlatformKind = 'streaming' | 'social';
export type PlatformFilter = 'all' | PlatformId;

export interface PlatformLink {
  id: PlatformId;
  kind: PlatformKind;
  name: string;
  actionLabel: string;
  handle: string;
  categoryLabel: string;
  description: string;
  url: string;
}

export interface ArtistProfile {
  name: string;
  subtitle: string;
  role: string;
  genre: string;
  origin: string;
  shortBio: string;
  extendedBio: string[];
  signOff: string;
}

export interface BookingFormValues {
  senderName: string;
  organization: string;
  inquiryType: 'concert' | 'collaboration' | 'media' | 'other';
  message: string;
}

export interface BookingValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof BookingFormValues, string>>;
}

export function normalizeExternalUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return '#';
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export const ARTIST_PROFILE: ArtistProfile = {
  name: 'Charmigo',
  subtitle: 'Officiel',
  role: 'Artiste chanteur · Musique Maïmouna',
  genre: 'Maïmouna',
  origin: 'Côte d’Ivoire',
  shortBio:
    'Chanteur ivoirien porté par les rythmes Maïmouna. Découvrez mes sons et mes clips sur vos plateformes.',
  extendedBio: [
    'Originaire de Côte d’Ivoire, Charmigo incarne la nouvelle vague de la musique Maïmouna en mêlant énergie abidjanaise, percussions entraînantes et écriture vocale chaleureuse.',
    'Entre studio et scène, chaque titre est pensé comme un moment de fête et de partage pour réunir le public d’Abidjan et de toute la diaspora.',
  ],
  signOff: 'Restons connectés !',
};

export interface MaimounaFact {
  id: string;
  title: string;
  detail: string;
}

export const MAIMOUNA_INFO = {
  title: 'La musique Maïmouna',
  subtitle: 'Originaire de Côte d’Ivoire · Scène urbaine d’Abidjan',
  summary:
    'Née en Côte d’Ivoire au début des années 2020, la musique Maïmouna est devenue un mouvement urbain et dansant incontournable auprès de la jeunesse ivoirienne.',
  facts: [
    {
      id: 'fusion',
      title: 'Fusion rap ivoire et coupé-décalé',
      detail:
        'Elle marie l’énergie rythmique et festive du coupé-décalé aux codes percutants de la drill et du rap ivoire.',
    },
    {
      id: 'tempo',
      title: 'Tempo club & percussions (100–118 BPM)',
      detail:
        'Porté par des basses soutenues, shakers, claps et synthés incisifs taillés pour l’ambiance et les soirées.',
    },
    {
      id: 'culture',
      title: 'Esprit Nouchi & chorégraphies virales',
      detail:
        'Nourrie par l’argot ivoirien (Nouchi) et portée par des pas de danse devenus viraux sur TikTok et YouTube.',
    },
  ] as MaimounaFact[],
};

export const PLATFORM_LINKS: PlatformLink[] = [
  {
    id: 'spotify',
    kind: 'streaming',
    name: 'Spotify',
    actionLabel: 'ÉCOUTER SUR SPOTIFY',
    handle: 'Artiste officiel',
    categoryLabel: 'Streaming audio',
    description:
      'Retrouvez mes sons, mes playlists et mes dernières sorties Maïmouna en qualité audio optimale.',
    url: normalizeExternalUrl(
      'https://open.spotify.com/intl-fr/artist/21NdPu0zbCYvdVtRSUovC8?si=JxcXoGahS1qe8KZKE0CpNg'
    ),
  },
  {
    id: 'deezer',
    kind: 'streaming',
    name: 'Deezer',
    actionLabel: 'ÉCOUTER SUR DEEZER',
    handle: 'Chéri coco',
    categoryLabel: 'Streaming audio',
    description:
      'Écoutez Chéri coco et les derniers titres Maïmouna de Charmigo sur Deezer.',
    url: normalizeExternalUrl(
      'https://www.deezer.com/fr/artist/419791302'
    ),
  },
  {
    id: 'apple-music',
    kind: 'streaming',
    name: 'Apple Music',
    actionLabel: 'ÉCOUTER SUR APPLE MUSIC',
    handle: 'Charmigo',
    categoryLabel: 'Streaming audio',
    description:
      'Retrouvez Charmigo, ses chansons et ses sorties Maïmouna sur Apple Music.',
    url: normalizeExternalUrl(
      'https://music.apple.com/us/artist/charmigo/6818469066'
    ),
  },
  {
    id: 'amazon-music',
    kind: 'streaming',
    name: 'Amazon Music',
    actionLabel: 'ÉCOUTER SUR AMAZON MUSIC',
    handle: 'Charmigo',
    categoryLabel: 'Streaming audio',
    description:
      'Écoutez Charmigo et ses titres Maïmouna sur Amazon Music Unlimited.',
    url: normalizeExternalUrl(
      'https://music.amazon.com/artists/B0HLZKPMKG/charmigo'
    ),
  },
  {
    id: 'tidal',
    kind: 'streaming',
    name: 'TIDAL',
    actionLabel: 'ÉCOUTER SUR TIDAL',
    handle: 'Charmigo',
    categoryLabel: 'Streaming audio',
    description:
      'Retrouvez Charmigo et ses titres Maïmouna en haute fidélité sur TIDAL.',
    url: normalizeExternalUrl(
      'https://tidal.com/artist/charmigo/87608393'
    ),
  },
  {
    id: 'youtube',
    kind: 'streaming',
    name: 'YouTube',
    actionLabel: 'REGARDER SUR YOUTUBE',
    handle: '@charmigoofficiel28',
    categoryLabel: 'Clips & concerts',
    description:
      'Découvrez les clips officiels, sessions acoustiques et prestations scéniques sur la chaîne officielle.',
    url: normalizeExternalUrl(
      'https://youtube.com/@charmigoofficiel28?si=lnH5Ezf_PgbETHoX'
    ),
  },
  {
    id: 'tiktok',
    kind: 'social',
    name: 'TikTok',
    actionLabel: 'SUIVRE SUR TIKTOK',
    handle: '@charmi.28',
    categoryLabel: 'Réseau Social',
    description:
      'Extraits exclusifs de studio, challenges Maïmouna et moments spontanés au quotidien.',
    url: normalizeExternalUrl('www.tiktok.com/@charmi.28'),
  },
  {
    id: 'snapchat',
    kind: 'social',
    name: 'Snapchat',
    actionLabel: 'AJOUTER SUR SNAPCHAT',
    handle: '@charmigo25',
    categoryLabel: 'Réseau Social',
    description:
      'Suivez les stories, moments en coulisses et spots exclusifs de Charmigo sur Snapchat.',
    url: normalizeExternalUrl(
      'https://www.snapchat.com/@charmigo25?invite_id=33rYXuPv&locale=fr_US&share_id=51HLj0iYTkmgVTmfFQ6AKQ&sid=d794097280524dcaa388cec8b86ed79a'
    ),
  },
];

export function getPlatformsByKind(
  links: PlatformLink[],
  kind: PlatformKind
): PlatformLink[] {
  return links.filter((link) => link.kind === kind);
}

export function filterPlatformLinks(
  links: PlatformLink[],
  filter: PlatformFilter
): PlatformLink[] {
  if (filter === 'all') {
    return links;
  }
  return links.filter((link) => link.id === filter);
}

export function validateBookingForm(
  values: BookingFormValues
): BookingValidationResult {
  const errors: Partial<Record<keyof BookingFormValues, string>> = {};

  if (values.senderName.trim().length < 2) {
    errors.senderName = 'Veuillez saisir votre nom (au moins 2 caractères).';
  }

  if (values.message.trim().length < 10) {
    errors.message =
      'Veuillez décrire votre demande (concert, collaboration ou média, 10 caractères min.).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

const INQUIRY_LABELS: Record<BookingFormValues['inquiryType'], string> = {
  concert: 'Concert / Scène',
  collaboration: 'Collaboration musicale',
  media: 'Média / Interview',
  other: 'Autre demande',
};

export function formatBookingBrief(values: BookingFormValues): string {
  const label = INQUIRY_LABELS[values.inquiryType];
  const orgLine = values.organization.trim()
    ? `Structure / Événement : ${values.organization.trim()}\n`
    : '';
  return [
    `Demande pour Charmigo — ${label}`,
    `De : ${values.senderName.trim()}`,
    orgLine.trimEnd(),
    '',
    values.message.trim(),
  ]
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n');
}

export type LeaveAction =
  | { type: 'history-back' }
  | { type: 'referrer'; url: string }
  | { type: 'close-tab' };

export function resolveLeaveAction(options: {
  historyLength: number;
  referrer: string;
  currentHref: string;
}): LeaveAction {
  if (options.historyLength > 1) {
    return { type: 'history-back' };
  }

  const trimmedReferrer = options.referrer.trim();
  if (trimmedReferrer) {
    try {
      const parsed = new URL(trimmedReferrer);
      if (
        (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
        parsed.href !== options.currentHref
      ) {
        return { type: 'referrer', url: parsed.href };
      }
    } catch {
      // Ignore malformed referrer URLs and fall back to closing tab
    }
  }

  return { type: 'close-tab' };
}

export const BOOKING_WHATSAPP_NUMBER = '+225 65 38 01 25';

export const BOOKING_INQUIRY_OPTIONS: Array<{
  id: BookingFormValues['inquiryType'];
  label: string;
}> = [
  { id: 'concert', label: 'Concert / Scène' },
  { id: 'collaboration', label: 'Collaboration' },
  { id: 'media', label: 'Média / Presse' },
  { id: 'other', label: 'Autre demande' },
];

export function buildBookingWhatsAppUrl(
  values: BookingFormValues,
  phoneNumber: string = BOOKING_WHATSAPP_NUMBER
): string {
  const brief = formatBookingBrief(values);
  const digits = phoneNumber.replace(/[^\d]/g, '');
  const encodedText = encodeURIComponent(brief);
  return digits
    ? `https://wa.me/${digits}?text=${encodedText}`
    : `https://wa.me/?text=${encodedText}`;
}
