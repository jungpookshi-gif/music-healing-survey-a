import assert from 'node:assert/strict';
import {test} from 'node:test';
import {catalogueSchema, snapshot, validateCatalogue} from '../explore/sky/catalogue/catalogue.js';
import {resolveTrack} from '../explore/sky/catalogue/audio-provider.js';
import {createCatalogue} from '../explore/sky/catalogue/store.js';
import {SearchIndex} from '../explore/sky/catalogue/search-index.js';
import {starBudget,starLayout} from '../explore/sky/catalogue/star-layout.js';
import {acceptanceKey,canApprove} from '../explore/sky/catalogue/acceptance.js';
import {legalMedia} from '../explore/sky/catalogue/licenses.js';
import {readImport} from '../private-preview/library/import.js';
import {applyChange} from '../private-preview/library/journal.js';
import {fixtureTracks} from './catalogue-fixtures.mjs';

test('review transitions, edit resets approval, invalid approvals, disabling and atomic rollback', () => {
  const records = [{...fixtureTracks(1)[0],provider:'commons',
    sourceUrl:'https://commons.wikimedia.org/wiki/File:Example.ogg',
    mediaUrl:'https://upload.wikimedia.org/wikipedia/commons/a/a1/Example.ogg',
    licenseId:'CC0-1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/'}];
  const draft = readImport(JSON.stringify(records), true);
  assert.equal(draft[0].status, 'draft');
  let current = applyChange([], {kind:'import', records:draft}).next;
  const id = draft[0].id;
  assert.throws(() => applyChange(current, {kind:'status', id, status:'published'}), /Invalid status transition/);
  current=applyChange(current,{kind:'status',id,status:'pending'}).next;
  assert.throws(()=>applyChange(current,{kind:'batch-status',ids:[id],status:'approved',evidence:new Map()}),/QA evidence/);
  const evidence=new Map([[id,{key:acceptanceKey(current[0]), outcome:'PASS',metadataVerified:true,sourceVerified:true,
    rightsVerified:true,mode:'B',https:true,cors:true,mime:'audio/ogg',decode:true,started:true,progression:true,pause:true,resume:true,durationSec:20}]]);
  const {culture,releaseYear,...legacy}=current[0];
  assert.equal(canApprove(legacy,evidence.get(id)),true);
  for (const status of ['approved','published']) current=applyChange(current,{kind:'batch-status',ids:[id],status,evidence}).next;
  assert.equal(snapshot(current).tracks.length, 1);
  const edit = applyChange(current, {kind:'edit', record:{...current[0], title:'Edited candidate'}});
  assert.equal(edit.next[0].status,'pending');
  assert.equal(snapshot(edit.next).tracks.length, 0);
  assert.deepEqual(applyChange(edit.next, {kind:'undo', changes:edit.changes}).next,current);
  const disabled = applyChange(current, {kind:'status', id, status:'disabled'});
  assert.equal(snapshot(disabled.next).tracks.length,0);
  const missing = [{...draft[0], status:'pending', evidenceUrl:''}];
  assert.throws(() => applyChange(missing, {kind:'status', id, status:'approved'}), /evidence is required/i);
  assert.throws(() => applyChange(current, {kind:'edit', expected: draft[0],record:current[0]}), /different tab/);
});

test('CSV BOM, commas, deduplication, platform links, and reviewed direct audio', () => {
  const csv='\ufeffid,title,artist,genre,provider,sourceUrl\r\nlocal,"A ""quoted"", title",Name,pop,link,https://example.invalid/a';
  assert.equal(readImport(csv,false)[0].title,'A "quoted", title');
  assert.throws(() => readImport(csv.replace('local,','local,')+'\n'+csv.split('\r\n')[1],false), /Duplicate/);
  const common = {...fixtureTracks(1)[0], provider:'commons',
    sourceUrl:'https://commons.wikimedia.org/wiki/File:Song.ogg', mediaUrl:'https://upload.wikimedia.org/wikipedia/commons/a/a1/Song.ogg',
    licenseId:'CC0-1.0', licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/'};
  assert.equal(legalMedia(common),common.mediaUrl);
  assert.equal(legalMedia({...common,mediaUrl:common.mediaUrl.replace('Song.ogg','Other.ogg')}),null);
  const spotify = {...common,provider:'spotify',sourceUrl:'https://open.spotify.com/track/123',licenseId:'platform-link',mediaUrl:''};
  assert.equal(resolveTrack(spotify,'https://example.invalid/').audio,null);
  assert.ok(resolveTrack(spotify,'https://example.invalid/').source);
});

test('initial request is lazy and same genre reads are deduplicated',async () => {
  const rows=snapshot(fixtureTracks(13)).tracks;
  const paths=[];
  const read=async url=>{
    const file=url.pathname.split('/').pop();
    paths.push(file);
    return {ok:true,json:async()=>file==='manifest.json'?
      {schema:catalogueSchema,counts:{pop:1}}:{schema:catalogueSchema,tracks:rows.filter(r=>r.genre==='pop')}};
  };
  const catalog=createCatalogue({read,base:new URL('https://example.invalid/')});
  assert.deepEqual(paths,[]);
  const [a,b,c]=await Promise.all([catalog.load('pop'),catalog.load('pop'),catalog.load('ballad')]);
  assert.equal(a,b);
  assert.deepEqual(c,[]);
  assert.deepEqual(paths,['manifest.json','pop.json']);
});

test('desktop and compact star budgets preserve unique readable points', () => {
  for (const [width,height] of [[1366,780],[800,550],[390,540],[310,490]]) {
    const n=starBudget(width,height,1);
    for (const [x,y] of [[0,0],[width/2,height/2],[width,height]]) {
      const points=starLayout(n,{width,height,x,y,compact:width<560});
      assert.equal(points.length,n);
      for(const [i,a] of points.entries()) {
        assert.ok(a.x>0 && a.y>0 && a.x<width && a.y<height);
        for(const b of points.slice(i+1)) assert.ok(Math.hypot(a.x-b.x,a.y-b.y)>=23.99);
      }
    }
  }
});

for (const size of [130, 390, 1300, 3250, 6500, 10000]) test('catalogue '+size+' records', () => {
  const rows = validateCatalogue(fixtureTracks(size));
  const index = new SearchIndex(rows);
  assert.equal(index.search().length,size);
  assert.equal(index.search({vocal:'instrumental'}).length,size/2);
  const match = index.search({query:'fixture track '+(size-1)});
  assert.equal(match.length,1);
  assert.equal(match[0].id,'fixture-'+(size-1));
  assert.equal(snapshot(rows).tracks.length,size);
});
