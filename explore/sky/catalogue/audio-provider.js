import {legalMedia, sourceLink} from './licenses.js';

export function resolveTrack(track, skyUrl) {
  const media = legalMedia(track);
  const external = sourceLink(track.provider, track.sourceUrl);
  return { audio: media ? new URL(media, skyUrl).href : null, source: external?.href ?? null };
}
