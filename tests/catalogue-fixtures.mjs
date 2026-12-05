import {genreKeys} from '../explore/sky/genre-systems.js';

export function fixtureTracks(size) {
  return Array.from({length: size}, (_, i) => ({
    id: 'fixture-' + i, title: 'Fixture track ' + i, artist: 'Fixture artist ' + (i % 91),
    genre: genreKeys[i % genreKeys.length], subgenre: 'Fixture subgenre ' + (i % 7),
    vocal: i % 2 ? 'vocal' : 'instrumental', language: i % 2 ? ['ko', 'vi', 'en', 'zh', 'mn'][i % 5] : '',
    provider: 'link', sourceId: String(i), sourceUrl: 'https://example.invalid/recordings/' + i,
    licenseId: 'platform-link', attribution: 'Synthetic fixture', evidenceUrl: 'https://example.invalid/rights',
    reviewedAt: '2026-12-06', rightsNote: 'Isolated test data', status: 'published'
  }));
}
