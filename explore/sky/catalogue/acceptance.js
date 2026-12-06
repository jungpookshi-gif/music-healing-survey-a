import {isReviewed,legalMedia} from './licenses.js';

export const acceptanceSchema='music-healing-dna.playback-acceptance.v1';
export function acceptanceKey(track) {
  return JSON.stringify([track.id,track.title,track.artist,track.genre,track.subgenre,track.vocal,
    track.language,track.culture??'',track.releaseYear??null,track.sourceUrl,track.mediaUrl,track.licenseId,track.licenseUrl,track.attribution]);
}

export function canApprove(track, evidence) {
  return Boolean(evidence && evidence.key===acceptanceKey(track) &&
    evidence.outcome==='PASS' && evidence.metadataVerified===true && evidence.sourceVerified===true &&
    evidence.rightsVerified===true && evidence.mode==='B' && evidence.https===true &&
    evidence.cors===true && /^(audio\/|application\/ogg\b)/i.test(evidence.mime??'') &&
    evidence.decode===true && evidence.started===true && evidence.progression===true &&
    evidence.pause===true && evidence.resume===true && evidence.seek!=='FAIL' &&
    Number.isFinite(evidence.durationSec) && evidence.durationSec>0 &&
    isReviewed(track) && legalMedia(track));
}

export function acceptanceIndex(data) {
  if(data?.schema!==acceptanceSchema||!Array.isArray(data.records))throw Error('Invalid playback evidence');
  const index=new Map();
  for(const row of data.records){
    if(!row||typeof row.id!=='string'||index.has(row.id))throw Error('Duplicate or missing QA identifier');
    index.set(row.id,row);
  }
  return index;
}
