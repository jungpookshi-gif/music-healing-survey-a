import {InvalidStorySummary, StoryHttpError} from './public-summary-v2.js';

const schema = 'music-healing-dna.listening-purpose.v1';
const labels = new Set(['destress','study_work','sleep','commute','entertain','other','none','pooled']);
const shape = (value, keys) => value && typeof value === 'object' && !Array.isArray(value)
  && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value,key));

export function validListeningPurpose(value) {
  if (!shape(value,['schema','sample','rows','sourceModifiedAt'])
    || value.schema !== schema || !Array.isArray(value.rows)
    || !Number.isFinite(Date.parse(value.sourceModifiedAt))) return false;
  if (value.sample === 0) return value.rows.length === 0;
  if (!Number.isSafeInteger(value.sample) || value.sample < 30 || value.sample % 5 !== 0
    || !value.rows.length || value.rows.length > labels.size) return false;
  const keys = new Set();
  for (const row of value.rows) {
    if (!shape(row,['label','percent']) || !labels.has(row.label) || keys.has(row.label)
      || !Number.isInteger(row.percent) || row.percent < 0 || row.percent > 100
      || row.percent % 5 !== 0) return false;
    keys.add(row.label);
  }
  const sum = value.rows.reduce((total,row) => total + row.percent,0);
  return Math.abs(sum - 100) <= 2.5 * value.rows.length;
}

export async function fetchListeningPurpose(endpoint, signal) {
  const url = new URL(endpoint,location.href);
  if (url.origin !== location.origin) throw new InvalidStorySummary();
  const response = await fetch(new Request(url,{
    method:'GET',mode:'same-origin',credentials:'same-origin',redirect:'error',cache:'no-store',signal
  }));
  if (!response.ok) throw new StoryHttpError(response.status);
  const result = await response.json().catch(() => { throw new InvalidStorySummary(); });
  if (!validListeningPurpose(result)) throw new InvalidStorySummary();
  return result;
}
