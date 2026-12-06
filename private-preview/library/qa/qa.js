import {acceptanceIndex,acceptanceKey} from '../../../explore/sky/catalogue/acceptance.js';
import {legalMedia} from '../../../explore/sky/catalogue/licenses.js';
const btn=document.querySelector('#run'), status=document.querySelector('#status'), output=document.querySelector('#evidence');
const audio=document.querySelector('audio');
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function expect(check,label,limit=9000){
 const start=performance.now();
 do {if(check())return;if(audio.error)throw Error('MediaError '+audio.error.code);await wait(60);} while(performance.now()-start<limit);
 throw Error(label+' timed out');
}
async function response(url){
 const gate=new AbortController(), timer=setTimeout(()=>gate.abort(),6000);
 try {
  const result=await fetch(url,{method:'HEAD',mode:'cors',credentials:'omit',signal:gate.signal});
  return {http:result.status,cors:result.type==='cors',mime:result.headers.get('content-type'),redirected:result.redirected,https:new URL(result.url).protocol==='https:'};
 } catch(error) {return {cors:null,headError:error.name};}
 finally{clearTimeout(timer);}
}
async function play(){
 let timer;
 try {await Promise.race([audio.play(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('play timed out')),9500);})]);}
 finally {clearTimeout(timer);}
}
async function test(track){
 if(track.status==='rights-pending')return {id:track.id,outcome:'BLOCKED',stage:'rights-pending',reason:'Publication rights or recording metadata need review'};
 if(!legalMedia(track))return {id:track.id,outcome:'BLOCKED',stage:'link-only',reason:'No direct playback permitted'};
 let row={id:track.id,stage:'start'};
 const head=await response(track.mediaUrl);
 if(head.http===429)return {...row,...head,outcome:'BLOCKED',reason:'Provider rate limit; queue paused'};
 if(head.http===403)return {...row,...head,outcome:'BLOCKED',reason:'Provider denied the direct source'};
 if(head.http>=500)return {...row,...head,outcome:'FAIL',reason:'Temporary provider error'};
 try{
  const t0=performance.now();
  audio.pause();audio.src=track.mediaUrl;
  await play();await expect(()=>audio.readyState>=2&&Number.isFinite(audio.duration),'decode');
  row={...row,bufferMs:Math.round(performance.now()-t0),durationSec:Math.round(audio.duration*100)/100,decode:true,started:!audio.paused,format:new URL(track.mediaUrl).pathname.split('.').pop()};
  await expect(()=>audio.currentTime>=.14,'first time progression',4000);
  row.progression=true;
  audio.pause();const paused=audio.currentTime;await wait(160);
  row.pause=audio.paused&&Math.abs(audio.currentTime-paused)<.06;
  await play();await expect(()=>audio.currentTime>paused+.12,'resume time progression',4000);row.resume=true;
  row.seek='unsupported';
  if(audio.seekable.length&&audio.seekable.end(0)>=1.25){
   const point=Math.min(1.25,audio.seekable.end(0)-.1);
   audio.currentTime=point;
   try {await expect(()=>!audio.seeking&&audio.currentTime>=point-.09,'seek',3200);row.seek='PASS';} catch{row.seek='FAIL';}
  }
  row.outcome=row.pause&&row.progression&&row.resume&&row.seek!=='FAIL'?'PASS':'FAIL';
 }catch(error){row.outcome='FAIL';row.reason=error.message;}
 finally{audio.pause();audio.removeAttribute('src');audio.load();}
 return {...row,...head};
}
const tracks=(await (await fetch('../candidates.json')).json()).tracks;
const key='catalogue-v4-qa';
const results=Object.create(null);
try {
 const evidence=await fetch('../acceptance.json',{credentials:'same-origin'});
 if(evidence.ok){
  const checks=acceptanceIndex(await evidence.json());
  for(const track of tracks){
   const known=checks.get(track.id);
   if(known?.key===acceptanceKey(track))results[track.id]=known;
  }
 }
} catch { /* A fresh catalogue may not have a deployed QA snapshot yet. */ }
try {
 const local=JSON.parse(localStorage.getItem(key)||'{}');
 for(const track of tracks){
  const known=local[track.id];
  if(!results[track.id]&&known?.key===acceptanceKey(track))results[track.id]=known;
 }
} catch { /* The deployed evidence remains available if local storage is disabled. */ }
function show(){
 const rows=tracks.map(track=>results[track.id]).filter(Boolean);
 document.querySelector('#download').disabled=!rows.length;
 status.textContent=rows.length+' / '+tracks.length;
 output.textContent=JSON.stringify(rows);
}
const retry=document.querySelector('#retry');
show();btn.disabled=false;retry.disabled=false;
function isTransient(row){return row?.outcome==='FAIL'&&(/timed out|Temporary provider error/.test(row.reason)||row.headError==='AbortError');}
async function queue(retryOnly=false) {
 btn.disabled=true;retry.disabled=true;
 for(const track of tracks){
  const last=results[track.id];
  if(retryOnly ? !isTransient(last)||last.attempts>=2 : Boolean(last))continue;
  results[track.id]={...await test(track),key:acceptanceKey(track),attempts:(last?.attempts||0)+1};
  try{localStorage.setItem(key,JSON.stringify(results));}catch{/* Download remains available. */}
  show();
  if(results[track.id].http===429){status.textContent+=' · Provider rate limit';break;}
  await wait(retryOnly?1800:450);
 }
 btn.disabled=false;retry.disabled=false;
}
btn.onclick=()=>queue();
retry.onclick=()=>queue(true);
document.querySelector('#download').onclick=()=>{
 const url=URL.createObjectURL(new Blob([output.textContent],{type:'application/json'}));
 const link=document.createElement('a');link.href=url;link.download='music-playback-checkpoint.json';link.click();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
};
