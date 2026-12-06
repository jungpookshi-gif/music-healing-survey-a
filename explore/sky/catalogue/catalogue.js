import {genreKeys} from '../genre-systems.js';
import {isReviewed, legalMedia, licenses, providers, safeHttps, sourceLink, statuses, vocals} from './licenses.js';

export const catalogueSchema = 'music-healing-dna.catalogue.v1';
export const fields = ['id', 'title', 'artist', 'genre', 'subgenre', 'vocal', 'language', 'bpm',
  'duration', 'culture', 'releaseYear', 'provider', 'sourceId', 'sourceUrl', 'mediaUrl', 'licenseId', 'licenseUrl',
  'attribution', 'evidenceUrl', 'reviewedAt', 'rightsNote', 'status'];

export function normalizeText(value) {
  return String(value ?? '').normalize('NFKD').toLowerCase().replace(/\p{M}/gu, '').replace(/đ/g, 'd').trim();
}

function scalar(value, max) {
  if (value == null) return '';
  if (typeof value !== 'string' || value.length > max || /[\u0000-\u001f\u007f]/.test(value)) throw Error('Invalid text');
  return value.trim();
}

function number(value, maximum) {
  if (value == null || value === '') return null;
  if (typeof value !== 'number' && (typeof value !== 'string' || !/^\d+(\.\d+)?$/.test(value))) throw Error('Invalid number');
  const converted = Number(value);
  if (!Number.isFinite(converted) || converted <= 0 || converted > maximum) throw Error('Number out of range');
  return converted;
}

export function normalizeTrack(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw) || Object.keys(raw).some(key => !fields.includes(key))) throw Error('Unknown record field');
  const track = Object.fromEntries(fields.map(key => [key, '']));
  for (const key of fields) {
    if (['bpm','duration','releaseYear'].includes(key)) continue;
    track[key] = scalar(raw[key], key.endsWith('Url') ? 1000 : key === 'rightsNote' ? 800 : 250);
  }
  track.status ||= 'draft';
  track.vocal ||= 'unknown';
  track.licenseId ||= 'unknown';
  track.bpm = number(raw.bpm, 600);
  track.duration = number(raw.duration, 86400);
  track.releaseYear = number(raw.releaseYear, 9999);
  if (track.releaseYear != null && (!Number.isInteger(track.releaseYear) || track.releaseYear < 1000)) throw Error('Invalid release year');
  if (!/^[a-z0-9][a-z0-9_.-]{0,79}$/.test(track.id) || track.id.startsWith('phase9-') ||
      !track.title || !track.artist || !genreKeys.includes(track.genre)) throw Error('An ID, title, artist and valid genre are required');
  if (!statuses.includes(track.status) || !vocals.includes(track.vocal) ||
      !providers.includes(track.provider) || !Object.hasOwn(licenses, track.licenseId)) throw Error('Unknown status, vocal, provider or license');
  if (track.language) {
    try { track.language = Intl.getCanonicalLocales(track.language)[0]; } catch { throw Error('Invalid BCP 47 language'); }
    if (track.vocal === 'instrumental') throw Error('Instrumental recordings have no vocal language');
  }
  if (track.sourceUrl && !sourceLink(track.provider, track.sourceUrl)) throw Error('Invalid source link for this provider');
  if (track.mediaUrl && (/^\.\/audio\/[\w.-]+$/i.test(track.mediaUrl) === false && !safeHttps(track.mediaUrl))) throw Error('Invalid media URL');
  for (const key of ['licenseUrl', 'evidenceUrl']) if (track[key] && !safeHttps(track[key])) throw Error('Invalid license or evidence link');
  if (track.reviewedAt && (!/^\d{4}-\d{2}-\d{2}$/.test(track.reviewedAt) ||
      !Number.isFinite(Date.parse(track.reviewedAt)) ||
      new Date(track.reviewedAt).toISOString().slice(0, 10) !== track.reviewedAt)) throw Error('Invalid review date');
  if (['approved', 'published'].includes(track.status) && !isReviewed(track)) throw Error('Approval needs an admissible source, license and review evidence');
  return track;
}

function duplicateKeys(track) {
  const keys = ['id:' + track.id, 'recording:' + [track.title, track.artist].map(normalizeText).join('|')];
  if (track.sourceId) keys.push('provider:' + track.provider + ':' + track.sourceId);
  const url = sourceLink(track.provider, track.sourceUrl);
  if (url) {
    if (track.provider === 'youtube') keys.push('youtube:' + (url.searchParams.get('v') || url.pathname.slice(1)));
    else keys.push('source:' + url.origin + decodeURI(url.pathname).replace(/\/+$/, ''));
  }
  return keys;
}

export function validateCatalogue(rows) {
  if (!Array.isArray(rows)) throw Error('Expected a list of tracks');
  const index = new Map();
  return rows.map((raw, i) => {
    try {
      const record = normalizeTrack(raw);
      for (const key of duplicateKeys(record)) {
        if (index.has(key)) throw Error('Duplicate of row ' + index.get(key));
        index.set(key, i + 1);
      }
      return record;
    } catch (error) {
      throw Error('Row ' + (i + 1) + ': ' + error.message);
    }
  });
}

export function snapshot(rows) {
  const published = validateCatalogue(rows).filter(track => track.status === 'published');
  return {schema: catalogueSchema, tracks: published.map(track => {
    const {rightsNote, reviewedAt, evidenceUrl, ...visible} = track;
    visible.mediaUrl = legalMedia(track) || '';
    return visible;
  })};
}

export function validReleasedTracks(payload, genre) {
  if (payload?.schema !== catalogueSchema || !Array.isArray(payload.tracks)) throw Error('Catalogue schema mismatch');
  const normalized = validateCatalogue(payload.tracks.map(track => {
    if (track?.status !== 'published' || track.genre !== genre) throw Error('Invalid public release row');
    return {...track, status: 'pending'};
  }));
  return normalized.map(track => {
    if (!sourceLink(track.provider, track.sourceUrl) ||
        track.licenseId === 'unknown' ||
        (licenses[track.licenseId] && licenses[track.licenseId] !== track.licenseUrl) ||
        (track.mediaUrl && !legalMedia(track))) throw Error('Invalid public release rights');
    return {...track, status: 'published'};
  });
}

export function privatePhase9(tracks) {
  return tracks.map(track => ({
    id: 'phase9-' + track.file.split('/').pop(), title: track.name, artist: 'Music Healing DNA · Phase 9',
    genre: track.genre, subgenre: 'Phase 9', vocal: 'instrumental', language: '', bpm: track.bpm,
    duration: track.seconds, mediaUrl: track.file, preview: true
  }));
}
