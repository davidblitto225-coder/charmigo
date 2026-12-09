import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ARTIST_PROFILE,
  MAIMOUNA_INFO,
  PLATFORM_LINKS,
  buildBookingWhatsAppUrl,
  filterPlatformLinks,
  formatBookingBrief,
  getPlatformsByKind,
  normalizeExternalUrl,
  resolveLeaveAction,
  validateBookingForm,
} from './artistLinks';

test('normalizeExternalUrl prepends https:// when protocol is missing', () => {
  assert.equal(
    normalizeExternalUrl('www.tiktok.com/@charmi.28'),
    'https://www.tiktok.com/@charmi.28'
  );
  assert.equal(
    normalizeExternalUrl('https://youtube.com/@charmigoofficiel28?si=lnH5Ezf_PgbETHoX'),
    'https://youtube.com/@charmigoofficiel28?si=lnH5Ezf_PgbETHoX'
  );
  assert.equal(normalizeExternalUrl('   '), '#');
});

test('PLATFORM_LINKS contains the eight exact Charmigo platforms with valid https URLs', () => {
  assert.equal(PLATFORM_LINKS.length, 8);
  const ids = PLATFORM_LINKS.map((p) => p.id);
  assert.deepEqual(ids, ['spotify', 'deezer', 'apple-music', 'amazon-music', 'tidal', 'youtube', 'tiktok', 'snapchat']);
  for (const link of PLATFORM_LINKS) {
    assert.ok(link.url.startsWith('https://'), `${link.id} should start with https://`);
  }
  assert.equal(
    PLATFORM_LINKS[0]?.url,
    'https://open.spotify.com/intl-fr/artist/21NdPu0zbCYvdVtRSUovC8?si=JxcXoGahS1qe8KZKE0CpNg'
  );
  assert.equal(
    PLATFORM_LINKS.find((p) => p.id === 'deezer')?.url,
    'https://www.deezer.com/fr/artist/419791302'
  );
  assert.equal(
    PLATFORM_LINKS.find((p) => p.id === 'apple-music')?.url,
    'https://music.apple.com/us/artist/charmigo/6818469066'
  );
  assert.equal(
    PLATFORM_LINKS.find((p) => p.id === 'amazon-music')?.url,
    'https://music.amazon.com/artists/B0HLZKPMKG/charmigo'
  );
  assert.equal(
    PLATFORM_LINKS.find((p) => p.id === 'tidal')?.url,
    'https://tidal.com/artist/charmigo/87608393'
  );
  assert.equal(
    PLATFORM_LINKS.find((p) => p.id === 'snapchat')?.url,
    'https://www.snapchat.com/@charmigo25?invite_id=33rYXuPv&locale=fr_US&share_id=51HLj0iYTkmgVTmfFQ6AKQ&sid=d794097280524dcaa388cec8b86ed79a'
  );
  assert.equal(ARTIST_PROFILE.name, 'Charmigo');
  assert.equal(ARTIST_PROFILE.genre, 'Maïmouna');
  assert.equal(ARTIST_PROFILE.origin, 'Côte d’Ivoire');
});

test('getPlatformsByKind separates streaming platforms from social networks', () => {
  const streaming = getPlatformsByKind(PLATFORM_LINKS, 'streaming');
  const social = getPlatformsByKind(PLATFORM_LINKS, 'social');
  assert.deepEqual(
    streaming.map((p) => p.id),
    ['spotify', 'deezer', 'apple-music', 'amazon-music', 'tidal', 'youtube']
  );
  assert.deepEqual(
    social.map((p) => p.id),
    ['tiktok', 'snapchat']
  );
});

test('filterPlatformLinks returns all or matching platform only', () => {
  assert.equal(filterPlatformLinks(PLATFORM_LINKS, 'all').length, 8);
  const onlyYoutube = filterPlatformLinks(PLATFORM_LINKS, 'youtube');
  assert.equal(onlyYoutube.length, 1);
  assert.equal(onlyYoutube[0]?.id, 'youtube');
});

test('validateBookingForm rejects empty inputs and accepts complete inquiries', () => {
  const invalid = validateBookingForm({
    senderName: 'A',
    organization: '',
    inquiryType: 'concert',
    message: 'Bonjour',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.senderName);
  assert.ok(invalid.errors.message);

  const valid = validateBookingForm({
    senderName: 'Kouadio Yao',
    organization: 'Festival Abidjan',
    inquiryType: 'concert',
    message: 'Nous aimerions vous inviter pour une prestation Maïmouna le mois prochain.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});

  const brief = formatBookingBrief({
    senderName: 'Kouadio Yao',
    organization: 'Festival Abidjan',
    inquiryType: 'concert',
    message: 'Nous aimerions vous inviter pour une prestation Maïmouna le mois prochain.',
  });
  assert.match(brief, /Charmigo/);
  assert.match(brief, /Festival Abidjan/);
});

test('resolveLeaveAction chooses history-back, valid referrer, or close-tab fallback', () => {
  assert.deepEqual(
    resolveLeaveAction({
      historyLength: 3,
      referrer: 'https://www.tiktok.com/@charmi.28',
      currentHref: 'https://charmigo.app/',
    }),
    { type: 'history-back' }
  );

  assert.deepEqual(
    resolveLeaveAction({
      historyLength: 1,
      referrer: 'https://www.tiktok.com/@charmi.28',
      currentHref: 'https://charmigo.app/',
    }),
    { type: 'referrer', url: 'https://www.tiktok.com/@charmi.28' }
  );

  assert.deepEqual(
    resolveLeaveAction({
      historyLength: 1,
      referrer: 'javascript:alert(1)',
      currentHref: 'https://charmigo.app/',
    }),
    { type: 'close-tab' }
  );

  assert.deepEqual(
    resolveLeaveAction({
      historyLength: 1,
      referrer: '',
      currentHref: 'https://charmigo.app/',
    }),
    { type: 'close-tab' }
  );
});

test('buildBookingWhatsAppUrl formats encoded WhatsApp link with or without phone digits', () => {
  const values = {
    senderName: 'Kouadio Yao',
    organization: 'Festival Abidjan',
    inquiryType: 'concert' as const,
    message: 'Prestation Maïmouna souhaitée en décembre.',
  };

  const withoutPhone = buildBookingWhatsAppUrl(values, '');
  assert.ok(withoutPhone.startsWith('https://wa.me/?text='));
  assert.match(decodeURIComponent(withoutPhone), /Charmigo/);
  assert.match(decodeURIComponent(withoutPhone), /Festival Abidjan/);

  const withPhone = buildBookingWhatsAppUrl(values, '+225 07 12 34 56 78');
  assert.ok(withPhone.startsWith('https://wa.me/2250712345678?text='));

  const withDefaultNumber = buildBookingWhatsAppUrl(values);
  assert.ok(withDefaultNumber.startsWith('https://wa.me/22565380125?text='));
});

test('MAIMOUNA_INFO explains Ivorian origins and rhythmic identity accurately', () => {
  assert.match(MAIMOUNA_INFO.subtitle, /Côte d’Ivoire/i);
  assert.match(MAIMOUNA_INFO.summary, /Côte d’Ivoire/i);
  assert.equal(MAIMOUNA_INFO.facts.length, 3);
  assert.ok(MAIMOUNA_INFO.facts.some((f) => /Coupé-Décalé/i.test(f.title + f.detail)));
  assert.ok(MAIMOUNA_INFO.facts.some((f) => /Nouchi/i.test(f.title + f.detail)));
});
