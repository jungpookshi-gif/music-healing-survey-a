import {catalogueSchema, validReleasedTracks} from './catalogue.js';

export function createCatalogue({read = fetch, base = new URL('./release/', import.meta.url), preview = []} = {}) {
  const requests = new Map();
  const previews = new Map();
  for (const row of preview) {
    if (!previews.has(row.genre)) previews.set(row.genre, []);
    previews.get(row.genre).push(row);
  }
  let index;
  function catalogueIndex() {
    index ??= read(new URL('manifest.json', base), {credentials: 'same-origin'}).then(async response => {
        if (!response.ok) throw Error('No catalogue');
        const value = await response.json();
        if (value.schema !== catalogueSchema || !value.counts || typeof value.counts !== 'object') throw Error('Invalid catalogue index');
        return value.counts;
      }).catch(error => { index = undefined; throw error; });
    return index;
  }
  function load(genre) {
    if (!requests.has(genre)) {
      const request = catalogueIndex().then(async counts => {
        if (!Number.isSafeInteger(counts[genre]) || counts[genre] < 1) return [];
        const response = await read(new URL(encodeURIComponent(genre) + '.json', base), {credentials: 'same-origin'});
        if (!response.ok) throw Error('Catalogue shard unavailable');
        const rows = validReleasedTracks(await response.json(), genre);
        if (rows.length !== counts[genre]) throw Error('Catalogue shard size mismatch');
        return rows;
      }).then(rows => [...rows, ...(previews.get(genre) || [])]).catch(error => {
        requests.delete(genre);
        if (previews.has(genre)) return previews.get(genre);
        throw error;
      });
      requests.set(genre, request);
    }
    return requests.get(genre);
  }
  return {load,async publishedCount() {
    const values=Object.values(await catalogueIndex());
    if(values.some(value=>!Number.isSafeInteger(value)||value<0))throw Error('Invalid catalogue count');
    return values.reduce((sum,value)=>sum+value,0);
  }};
}
