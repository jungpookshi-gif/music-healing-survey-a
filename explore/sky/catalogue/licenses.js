export const statuses = ['draft', 'pending', 'approved', 'published', 'failed', 'rights-pending', 'disabled'];
export const vocals = ['vocal', 'instrumental', 'unknown'];
export const providers = ['commons', 'original', 'jamendo', 'spotify', 'youtube', 'link'];

const cc = 'https://creativecommons.org/';
export const licenses = {
  'CC0-1.0': cc + 'publicdomain/zero/1.0/',
  'CC-BY-4.0': cc + 'licenses/by/4.0/',
  'CC-BY-SA-4.0': cc + 'licenses/by-sa/4.0/',
  'CC-BY-3.0': cc + 'licenses/by/3.0/',
  'CC-BY-SA-3.0': cc + 'licenses/by-sa/3.0/',
  'CC-BY-2.0': cc + 'licenses/by/2.0/',
  'CC-BY-SA-2.0': cc + 'licenses/by-sa/2.0/',
  'PD-US': 'https://creativecommons.org/publicdomain/mark/1.0/',
  'CC-BY-NC-4.0': cc + 'licenses/by-nc/4.0/',
  'CC-BY-NC-SA-4.0': cc + 'licenses/by-nc-sa/4.0/',
  'CC-BY-ND-4.0': cc + 'licenses/by-nd/4.0/',
  permission: null,
  'platform-link': null,
  unknown: null
};

const commercialOpen = new Set(['CC0-1.0', 'CC-BY-4.0', 'CC-BY-SA-4.0', 'CC-BY-3.0',
  'CC-BY-SA-3.0', 'CC-BY-2.0', 'CC-BY-SA-2.0']);

export function safeHttps(value) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && !url.username && !url.password && !url.port) return url;
  } catch { /* an empty or malformed link is never playable */ }
  return null;
}

export function sourceLink(provider, value) {
  const url = safeHttps(value);
  if (!url) return null;
  const host = url.hostname;
  const allowed = {
    commons: host === 'commons.wikimedia.org' && url.pathname.startsWith('/wiki/File:'),
    jamendo: ['www.jamendo.com', 'jamendo.com'].includes(host) && url.pathname.startsWith('/track/'),
    spotify: host === 'open.spotify.com' && /^\/track\/[0-9A-Za-z]+\/?$/.test(url.pathname),
    youtube: (['www.youtube.com', 'youtube.com'].includes(host) && url.pathname === '/watch' && /^[\w-]{11}$/.test(url.searchParams.get('v') || ''))
      || (host === 'youtu.be' && /^\/[\w-]{11}\/?$/.test(url.pathname)),
    original: true,
    link: true
  };
  return Object.hasOwn(allowed, provider) && allowed[provider] ? url : null;
}

export function legalMedia(track) {
  if (track.provider === 'commons') {
    const url = safeHttps(track.mediaUrl);
    const file = sourceLink('commons', track.sourceUrl);
    if (file && url?.hostname === 'upload.wikimedia.org' && url.pathname.startsWith('/wikipedia/commons/') &&
      commercialOpen.has(track.licenseId) && /\.(ogg|oga|mp3|flac|wav)$/i.test(url.pathname)) {
      try {
        const fileName = decodeURIComponent(file.pathname.slice('/wiki/File:'.length)).replace(/ /g, '_');
        if (decodeURIComponent(url.pathname.split('/').pop()) === fileName) return url.href;
      } catch { /* Invalid URL escaping is not a playable source. */ }
    }
  }
  if (track.provider === 'original' &&
      (commercialOpen.has(track.licenseId) || track.licenseId === 'permission') &&
      /^\.\/audio\/[a-z0-9_.-]+\.(mp3|ogg|oga|flac|wav)$/i.test(track.mediaUrl)) return track.mediaUrl;
  return null;
}

export function isReviewed(track) {
  if (!sourceLink(track.provider, track.sourceUrl) || track.licenseId === 'unknown' ||
      !track.attribution || !track.evidenceUrl || !safeHttps(track.evidenceUrl) ||
      !track.reviewedAt || !track.rightsNote) return false;
  if (licenses[track.licenseId] && licenses[track.licenseId] !== track.licenseUrl) return false;
  if (track.licenseId === 'platform-link' &&
      !['spotify', 'youtube', 'jamendo', 'link'].includes(track.provider)) return false;
  return !track.mediaUrl || Boolean(legalMedia(track));
}
