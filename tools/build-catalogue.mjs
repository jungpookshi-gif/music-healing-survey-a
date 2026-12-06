import {access, mkdir, readFile, writeFile} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import {acceptanceIndex,canApprove} from '../explore/sky/catalogue/acceptance.js';
import {catalogueSchema, snapshot,validateCatalogue} from '../explore/sky/catalogue/catalogue.js';
import {genreKeys} from '../explore/sky/genre-systems.js';

const [, , backup, evidencePath, output, audioRoot] = process.argv;
if (!backup || !evidencePath || !output) throw Error('Usage: node tools/build-catalogue.mjs PRIVATE_BACKUP ACCEPTANCE_JSON NEW_OUTPUT_DIRECTORY [VERIFIED_AUDIO_DIRECTORY]');
const source = JSON.parse(await readFile(backup, 'utf8'));
if (source.schema !== catalogueSchema) throw Error('Unexpected backup schema');
const evidence=acceptanceIndex(JSON.parse(await readFile(evidencePath,'utf8')));
const rows=validateCatalogue(source.tracks);
for(const row of rows){
  if(row.status==='published'&&!canApprove(row,evidence.get(row.id)))throw Error('Verified rights and playback required for: '+row.id);
}
const release = snapshot(rows);
for (const track of release.tracks) {
  if (track.mediaUrl.startsWith('./audio/')) {
    if (!audioRoot) throw Error('Local audio requires an explicit verified audio directory');
    await access(join(resolve(audioRoot), track.mediaUrl.split('/').pop()));
  }
}
await mkdir(output);
const counts = {};
for (const genre of genreKeys) {
  const tracks = release.tracks.filter(track => track.genre === genre);
  if (!tracks.length) continue;
  counts[genre] = tracks.length;
  await writeFile(join(output, genre + '.json'), JSON.stringify({schema: catalogueSchema, tracks}) + '\n');
}
await writeFile(join(output, 'manifest.json'), JSON.stringify({schema: catalogueSchema, counts}) + '\n');
console.log(release.tracks.length + ' reviewed tracks projected into ' + Object.keys(counts).length + ' genre files');
