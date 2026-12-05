import {legalMedia, sourceLink} from './licenses.js';

export function resolveTrack(track, skyUrl) {
  const localPreview = track.preview && /^\.\/audio\/[a-z0-9_.-]+\.mp3$/i.test(track.mediaUrl);
  const media = localPreview ? track.mediaUrl : legalMedia(track);
  const external = sourceLink(track.provider, track.sourceUrl);
  return { audio: media ? new URL(media, skyUrl).href : null, source: external?.href ?? null };
}
