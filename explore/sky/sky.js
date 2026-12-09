import {createJourney} from './journey.js?v=expanded-v2-sky-20261209';
import {cameraEase,clamp,panInView,projectPoint,viewportScale} from './camera.js';
import {resolveQuality,visualDesign} from './design.js';
import {bindSkyInteraction} from './interaction-controls.js';
import {createMusicPlayer} from './music-player.js';
import {performanceProbe} from './performance-probe.js';
import {createResearchData} from './research-data.js?v=expanded-v2-20261209';
import {v2Words} from '../../story/v2-words.js?v=expanded-v2-20261209';
import {genres as G,genreKeys as GENRE_KEYS,groups} from './genre-systems.js';
import {words} from './localization.js';
import {genres as releaseGenres, translations as releaseText} from '../../assets/scripts/i18n/results.js';
import {galaxyRenderer} from './galaxy-renderer.js';
import {createStarlight} from './starlight.js';
import {researchContent} from './research-view.js';
import {createCatalogue} from './catalogue/store.js';
import {createLibraryView,libraryText,trackUrls} from './catalogue/library-view.js';
import {starLayout} from './catalogue/star-layout.js';
import {languages as langs} from '../../assets/scripts/i18n/languages.js';

'use strict';
const params=new URLSearchParams(location.search);
const embedded=params.has('embed')&&parent!==window;
document.documentElement.classList.toggle('is-embedded',embedded);
let lang=0;
try{lang=Math.max(0,langs.indexOf(localStorage.getItem('mhd.language')))}catch{}
const $=id=>document.getElementById(id);const tr=k=>(words[k]||libraryText[k])[lang];let selected=2,query='',mode='music',flat=false,drift=false,zoom=visualDesign.camera.zoom,yaw=visualDesign.camera.yaw,pitch=visualDesign.camera.pitch,targetYaw=yaw,targetPitch=pitch,targetZoom=zoom,center=[0,0,0],targetCenter=[0,0,0],W=0,H=0,dpr=1,visible=[],hover=-1;const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
let reduced=reduceMotion.matches, active=true, storyJourney;
const cv=$('sky'),ctx=cv.getContext('2d');let seed=419;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const dust=Array.from({length:matchMedia('(max-width:820px)').matches?visualDesign.dustCount.compact:visualDesign.dustCount.desktop},(_,i)=>{const r=.10+Math.sqrt(rand())*3.45,a=(rand()+rand()-1)*(.37+r*.09)+(i%4)*Math.PI/2+r*1.48,spread=(rand()-.5)*.43;return {p:[Math.cos(a)*r+spread,Math.sin(a)*r*.64+spread*.55,(rand()-.5)*.72],r:i%43===0?2.1:.58+rand()*.92,a:.25+rand()*.60,c:i%7===0?'#d3a4ff':i%5===0?'#7fe0eb':'#d5e0fc'}});
const nebulaColors=visualDesign.nebulaColors;
const nebulaSprites=nebulaColors.map(color=>{
 const stamp=document.createElement('canvas');stamp.width=128;stamp.height=128;
 const paint=stamp.getContext('2d'),fade=paint.createRadialGradient(64,64,0,64,64,64);
 fade.addColorStop(0,color+'df');fade.addColorStop(.42,color+'65');fade.addColorStop(1,color+'00');
 paint.fillStyle=fade;paint.fillRect(0,0,128,128);return stamp;
});
const nebula=Array.from({length:visualDesign.nebulaCount},(_,i)=>{
 const r=.08+Math.sqrt(rand())*3.1,arm=i%4,theta=arm*Math.PI/2+r*1.48+(rand()-.5)*.29;
 return {p:[Math.cos(theta)*r,Math.sin(theta)*r*.64,(rand()-.5)*.5],color:(arm+Math.floor(r*2))%nebulaColors.length,radius:21+rand()*43,alpha:.12+rand()*.18};
});
function drawNebula(){
 ctx.globalCompositeOperation='screen';
 const n=Math.floor(nebula.length*Math.min(1,renderDetail+.18));
 for(let i=0;i<n;i++){
   const cloud=nebula[i],p=project(cloud.p);
   const size=cloud.radius*p.s*Math.sqrt(zoom);
   ctx.globalAlpha=cloud.alpha*Math.min(1.15,glowScale)*nebulaScale;
   ctx.drawImage(nebulaSprites[cloud.color],p.x-size,p.y-size,size*2,size*2);
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}
const halos=G.map(g=>Array.from({length:100},()=>{const a=rand()*6.283,r=Math.sqrt(rand())*.27;return {p:[g.p[0]+Math.cos(a)*r,g.p[1]+Math.sin(a)*r*.7,g.p[2]+(rand()-.5)*.29],r:.35+rand()*.95,a:.14+rand()*.59}}));
function currentQuality(){return resolveQuality($('quality').value,W<720,navigator,autoDetail)}
function resize(){
 const rect=cv.getBoundingClientRect();W=rect.width;H=rect.height;
 const nextDpr=Math.min(devicePixelRatio||1,currentQuality().dpr);
 const width=Math.round(W*nextDpr),height=Math.round(H*nextDpr);
 dpr=nextDpr;
 if(cv.width!==width||cv.height!==height){cv.width=width;cv.height=height;}
 ctx.setTransform(dpr,0,0,dpr,0,0);
 if(mode==='story')updateFrameLoop();
}
const matches=g=>!query||g.names.some(n=>n.toLowerCase().includes(query));
const project=point=>projectPoint(point,{center,yaw,pitch,flat:flat&&mode!=='story',width:W,height:H,zoom});
function dot(x,y,r,color,a=1){ctx.globalAlpha=a;ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1}
function glow(x,y,r,color,a){let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color+'00');ctx.globalAlpha=a;ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.globalAlpha=1}
// Decorative lights have no correspondence to the catalogue or research data.
const paintStarlight=createStarlight(ctx,dust);
let decorationCount=0,animationFrame=0;
function twinkleFor(quality){
 return active&&mode==='music'&&!reduced&&quality.name!=='low'&&brightness>0?twinkleScale:0;
}
function storyCameraMoving(){
 return Math.abs(targetYaw-yaw)>.001||Math.abs(targetPitch-pitch)>.001||Math.abs(targetZoom-zoom)>.001||
   center.some((value,index)=>Math.abs(value-targetCenter[index])>.001);
}
function updateFrameLoop(){
 if(active&&!document.hidden&&(mode==='music'||(mode==='story'&&(storyCameraMoving()||!lastRenderKey)))){
   if(!animationFrame)animationFrame=requestAnimationFrame(frame);
 }else{
   if(animationFrame)cancelAnimationFrame(animationFrame);
   animationFrame=0;last=0;
 }
}
let lastRenderKey="";function draw(time=performance.now()){if(!W||!H)return;const quality=currentQuality(),twinkle=twinkleFor(quality);
const starlightTick=twinkle>0?Math.floor(time/(quality.name==='high'?1000/30:50)):0;const renderKey=[W,H,dpr,yaw.toFixed(4),pitch.toFixed(4),zoom.toFixed(4),...center.map(x=>x.toFixed(4)),flat,selected,hover,query,group,level,lang,starScale,glowScale,density,nebulaScale,brightness,twinkle,colorSpeed,bloomSpread,quality.name,audio.paused,gpuOK,renderDetail,probe.active,mode,starlightTick,player.current()?.id,journeyLine?.join(",")].join("|");if(renderKey===lastRenderKey&&!probe.active)return false;lastRenderKey=renderKey;ctx.clearRect(0,0,W,H);renderer?.draw({width:W,height:H,dpi:dpr,center,angle:[yaw,pitch],scale:viewportScale(W,H,zoom),flat:flat&&mode!=='story',glow:glowScale*nebulaScale,density,detail:mode==='story'?Math.min(renderDetail,.68):renderDetail});if(!gpuOK){drawNebula();const n=Math.floor(dust.length*density*renderDetail);for(let i=0;i<n;i++){const s=dust[i],p=project(s.p);if(p.x<0||p.x>W||p.y<0||p.y>H)continue;const r=s.r*clamp(p.s,.6,1.5);ctx.fillStyle=s.c;ctx.globalAlpha=s.a*.72;ctx.fillRect(p.x-r/2,p.y-r/2,r,r);}ctx.globalAlpha=1;}
// The WebGL scene already supplies background stars in Story Journey. Keep
// the Canvas starlight layer for the fallback and for Music Universe.
if(mode==='story'&&gpuOK)return true;
decorationCount=paintStarlight(time,project,{width:W,height:H,density,detail:renderDetail,
 size:starScale,brightness,glow:glowScale,twinkle,colorSpeed,bloomSpread,quality:quality.name});
if(mode==='story')return true;
let stars=G.map(g=>({...g,q:project(g.p)})).sort((a,b)=>b.q.z-a.q.z);visible=[];for(const g of stars){const p=g.q,ok=matches(g),alpha=ok&&groupVisible(g.i)?(level==='system'&&g.i!==selected?.17:1):.09,active=g.i===selected;const rr=clamp((active?6.8:4.5)*p.s*starScale,3.5,17);if(p.x<-80||p.x>W+80||p.y<-80||p.y>H+80)continue;glow(p.x,p.y,clamp(42*p.s* Math.sqrt(zoom),24,100),g.c,alpha*(active?.23:.10)*glowScale);if(!gpuOK&&alpha>.1)for(const s of halos[g.i].slice(0,Math.ceil(halos[g.i].length*renderDetail))){const q=project(s.p);dot(q.x,q.y,s.r*clamp(q.s,.6,1.5),g.c,s.a*alpha*.65)}dot(p.x,p.y,rr*2.7,g.c,.11*alpha);dot(p.x,p.y,rr,g.c,.95*alpha);dot(p.x,p.y,rr*.4,'#ffffff',.95*alpha);if(active||hover===g.i){ctx.strokeStyle=g.c;ctx.globalAlpha=alpha*.75;ctx.lineWidth=1;ctx.setLineDash([3,5]);ctx.beginPath();ctx.arc(p.x,p.y,rr+10,0,6.283);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1}visible.push({g,x:p.x,y:p.y,r:Math.max(18,rr+10)});}
// Stable depth-sorted point marks; label placement avoids overlap with previously placed text.
const rects=[];let labels=visible.slice().sort((a,b)=>(b.g.i===selected)-(a.g.i===selected)||(b.g.i===hover)-(a.g.i===hover));ctx.textAlign='center';ctx.textBaseline='top';for(const v of labels){if(!matches(v.g)||!groupVisible(v.g.i)||(level==='system'&&v.g.i!==selected))continue;const a=v.g.i===selected, h=v.g.i===hover;ctx.font=`${a?650:500} ${W<500?10:12}px system-ui`;const text=v.g.names[lang];let tw=ctx.measureText(text).width+10,yy=v.y+v.r+3;const rect={x:v.x-tw/2,y:yy,w:tw,h:17};if(!a&&!h&&(rect.x<2||rect.x+rect.w>W-2||rect.y>H-58||rects.some(r=>r.x<rect.x+rect.w&&r.x+r.w>rect.x&&r.y<rect.y+rect.h&&r.y+r.h>rect.y)))continue;rects.push(rect);ctx.fillStyle='#080d18bb';ctx.fillRect(rect.x,rect.y-2,rect.w,17);ctx.fillStyle=a?'#f3e5c7':v.g.c;ctx.fillText(text,v.x,yy)}
drawDeep();drawJourney();$('zoomRead').textContent=zoom.toFixed(1)+'×';$('angleRead').textContent=Math.round(yaw*180/Math.PI)%360+'°';return true;}
let last=0,lastDraw=0,frameSamples=0,spent=0,autoDetail=.82,renderDetail=.82,renderer;
let gpuName=null,canRestore=false,rendererReason='starting',rendererVersion=null,rendererError=null;
function frame(t){
 animationFrame=0;
 if(!active||document.hidden||mode==='data'){last=0;return;}
 updateFrameLoop();
 if(!W||!H){last=t;return;}
 const quality=currentQuality();
 if(quality.fpsCap&&t-lastDraw<1000/quality.fpsCap-1)return;
 const elapsed=last?t-last:16,dt=Math.min(60,elapsed);
 lastDraw=last=t;
 renderDetail=quality.detail;
 const moving=drift||journey||interaction.moving||Math.abs(targetYaw-yaw)>.002||
   Math.abs(targetPitch-pitch)>.002||Math.abs(targetZoom-zoom)>.002||
   (mode==='story'&&storyCameraMoving());
 if(quality.name==='auto'&&(moving||twinkleFor(quality)>0)&&elapsed<500){
   frameSamples++;spent+=elapsed;
   if(frameSamples>=45){
     const hz=1000*frameSamples/spent;
     if(hz<36)autoDetail=Math.max(.38,autoDetail-.11);
     else if(hz>57)autoDetail=Math.min(1,autoDetail+.04);
     frameSamples=spent=0;updateMetrics();
   }
 }
 if(drift&&!flat&&mode==='music'&&!reduced){
   targetYaw+=dt*.00017;
   if(t-driftAt>6500){
     driftAt=t;
     const visibleGenres=G.filter(g=>groupVisible(g.i));
     if(visibleGenres.length){
       const next=visibleGenres[(visibleGenres.findIndex(g=>g.i===selected)+1)%visibleGenres.length];
       if(next.i!==selected){
         choose(next.i,false);
         driftVisit={genre:GENRE_KEYS[selected],arrived:false};
       }
       targetCenter=[...next.p];targetZoom=1.55;
     }
   }
 }
 advanceJourney(t);
 const k=cameraEase(dt,reduced);
 const previewOrbit=probe.active&&!reduced ? dt*.00022 : 0;
 yaw+=(targetYaw-yaw)*k+previewOrbit;
 if(previewOrbit)targetYaw+=previewOrbit;
 pitch+=(targetPitch-pitch)*k;zoom+=(targetZoom-zoom)*k;
 center=center.map((value,i)=>value+(targetCenter[i]-value)*k);
 if(driftVisit&&!driftVisit.arrived&&center.every((value,i)=>Math.abs(value-targetCenter[i])<.03)&&
     Math.abs(zoom-targetZoom)<.03) arriveAtDriftStar(driftVisit);
 if(mode==='music')library.resize(W,H,renderDetail);
 const start=performance.now(),rendered=draw(t);
 probe.record(t,performance.now()-start,rendered===true);
}

function renderList(){const filtered=G.filter(g=>matches(g)&&groupVisible(g.i));$('count').textContent=filtered.length+' / 13';$('genreList').replaceChildren();if(!filtered.length){const p=document.createElement('p');p.className='muted';p.textContent=tr('empty');$('genreList').append(p);return}for(const g of filtered){const b=document.createElement('button');b.className='genre-item';b.style.setProperty('--star',g.c);b.setAttribute('aria-pressed',String(g.i===selected));b.dataset.genre=g.i;const dot=document.createElement('span');dot.className='dot';const name=document.createElement('span');name.textContent=g.names[lang];const num=document.createElement('span');num.className='num';num.textContent=String(g.i+1).padStart(2,'0');b.append(dot,name,num);b.addEventListener('click',()=>choose(g.i,true));$('genreList').append(b)}}
function details(){const g=G[selected];syncLibrary();syncLevel();$('orb').style.setProperty('--star',g.c);$('name').textContent=g.names[lang];$('subname').textContent=g.names[lang===2?0:2];$('desc').textContent=g.description[lang];$('announce').textContent=g.names[lang];for(const b of $('genreList').querySelectorAll('button'))b.setAttribute('aria-pressed',String(+b.dataset.genre===selected))}
function choose(i,fly=false){if(i!==selected){stopAudio();level='galaxy';}selected=i;details();if(fly)enterSystem();}
function focus(){if(mode!=='music')setMode('music');targetCenter=[...G[selected].p];targetZoom=flat?1.5:1.85;stopDrift()}
function reset(){level='galaxy';stopJourney();syncLevel();targetCenter=[0,0,0];targetZoom=visualDesign.camera.zoom;targetYaw=flat?0:visualDesign.camera.yaw;targetPitch=flat?0:visualDesign.camera.pitch;stopDrift()}
function setMode(m){mode=m; if(m==='data'){stopAudio();stopJourney();} $('trackList').closest('.player').hidden=m==='data'; $('music').setAttribute('aria-pressed',String(m==='music'));$('data').setAttribute('aria-pressed',String(m==='data'));$('dataNotice').hidden=m==='music';$('map').dataset.mode=m;for(const id of ['minus','plus','reset','drift','flat','focus','next'])$(id).disabled=m==='data';if(m==='data'){$('tip').hidden=true;stopDrift()}else reset()}
function localize(){document.documentElement.lang=langs[lang];$('lang').value=langs[lang];document.querySelectorAll('[data-t]').forEach(e=>e.textContent=tr(e.dataset.t));$('search').placeholder=tr('search');renderList();details()}
$('lang').addEventListener('change',e=>{lang=langs.indexOf(e.target.value);try{localStorage.setItem('mhd.language',langs[lang])}catch{}localize();if(embedded)parent.postMessage({type:'mhd:sky-language',language:langs[lang]},location.origin)});$('search').addEventListener('input',e=>{query=e.target.value.trim().toLowerCase();renderList()});$('search').addEventListener('keydown',e=>{if(e.key==='Enter'){const g=G.find(g=>matches(g)&&groupVisible(g.i));if(g)choose(g.i,true)}});$('music').onclick=()=>setMode('music');$('data').onclick=()=>setMode('data');$('backMusic').onclick=()=>setMode('music');$('focus').onclick=focus;$('next').onclick=()=>{const list=G.filter(g=>matches(g)&&groupVisible(g.i));if(list.length)choose(list[(list.findIndex(g=>g.i===selected)+1)%list.length].i,true)};$('reset').onclick=reset;$('drift').onclick=toggleDrift;$('flat').onclick=()=>{flat=!flat;$('flat').setAttribute('aria-pressed',String(flat));reset()};const changeZoom=delta=>{targetZoom=clamp(targetZoom*delta,visualDesign.camera.zoomMin,visualDesign.camera.zoomMax)};$('plus').onclick=()=>changeZoom(1.22);$('minus').onclick=()=>changeZoom(1/1.22);
let level='galaxy',starScale=1,glowScale=1,density=1,nebulaScale=1,brightness=1,twinkleScale=.65,colorSpeed=visualDesign.star.colorSpeed,bloomSpread=visualDesign.star.bloomSpread,group='all',gpuOK=false,driftAt=0;
let deepHits=[],journey=null,journeyLine=null,lastHover=-1,driftVisit=null;
const groupVisible=i=>group==='all'||groups[i]===group;
const audio=$('audioPlayer');
const catalogue=createCatalogue();
catalogue.publishedCount().then(count=>{$('publishedTracks').textContent=String(count);})
 .catch(()=>{$('publishedTracks').textContent='—';});
const player=createMusicPlayer({
 audio,resolve:trackUrls,allowed:()=>mode==='music'&&active&&!document.hidden,render:()=>library.render(),
 onError:()=>toast(tr('audioError')),
 controls:{previous:$('prevTrack'),next:$('nextTrack'),repeat:$('repeat'),autonext:$('autoNext'),
   mute:$('mute'),hover:$('hoverPlay'),volume:$('volume')}
});
const library=createLibraryView({catalogue,player,get:$,tr,urls:trackUrls,onChange:()=>{lastRenderKey='';deepHits=[];}});
const stopAudio=player.stop;
const playTrack=player.play;
function toggleDrift(){
 if(drift){stopDrift();return;}
 if(reduced){toast(tr('reduceHint'));return;}
 drift=true;
 driftAt=performance.now();
 level='galaxy';
 syncLevel();
 stopJourney();
 $('drift').setAttribute('aria-pressed','true');
 if(flat){flat=false;$('flat').setAttribute('aria-pressed','false');}
 // Start the selected star from the user's click when its tracks are already loaded.
 driftVisit={genre:GENRE_KEYS[selected],arrived:false};
 arriveAtDriftStar(driftVisit);
}
function stopDrift(){
 if(drift)stopAudio();
 drift=false;
 driftVisit=null;
 $('drift').setAttribute('aria-pressed','false');
}
function arriveAtDriftStar(visit){
 visit.arrived=true;
 const playRandomTrack=()=>{
   if(visit!==driftVisit||!active||document.hidden||GENRE_KEYS[selected]!==visit.genre)return false;
   const playable=player.list().map((track,index)=>trackUrls(track).audio?index:-1)
     .filter(index=>index>=0);
   if(!playable.length)return false;
   playTrack(playable[Math.floor(Math.random()*playable.length)]);
   return true;
 };
 if(!playRandomTrack())library.pending().then(playRandomTrack);
}
function syncLibrary(){library.select(GENRE_KEYS[selected]);}
const hit=(x,y)=>visible.filter(item=>matches(item.g)&&groupVisible(item.g.i)&&Math.hypot(item.x-x,item.y-y)<item.r)
 .sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];
const interaction=bindSkyInteraction(cv,{
 enabled:()=>mode==='music',
 zoom:changeZoom,
 begin:()=>{stopJourney();stopDrift();$('tip').hidden=true;},
 drag:(dx,dy,shift)=>{
   if(flat||shift)targetCenter=panInView(targetCenter,dx,dy,viewportScale(W,H,targetZoom),targetYaw,targetPitch);
   else{targetYaw+=dx*.006;targetPitch=clamp(targetPitch+dy*.006,-1.45,1.45);}
 },
 select:(x,y)=>{
   if(level==='system'&&pickTrack(x,y))return;
   const star=hit(x,y);
   if(star){choose(star.g.i,false);enterSystem();}
 },
 hover:(x,y)=>{
   const track=level==='system'&&deepHits.find(point=>Math.hypot(point.x-x,point.y-y)<point.r);
   if(track){
     const item=track.track;
     $('tip').hidden=!item;
     if(item){
       $('tip').textContent=item.title+' · '+item.artist;
       $('tip').style.left=clamp(x+12,4,Math.max(4,W-180))+'px';
       $('tip').style.top=clamp(y-39,45,Math.max(45,H-55))+'px';
     }
     if(!track.cluster&&lastHover!=='track-'+track.i&&player.hover){
       lastHover='track-'+track.i;playTrack(track.i);
     }
     return;
   }
   const star=hit(x,y);
   hover=star?star.g.i:-1;$('tip').hidden=!star;
   if(!star){lastHover=-1;return;}
   $('tip').textContent=star.g.names[lang];
   $('tip').style.left=clamp(x+12,4,Math.max(4,W-180))+'px';
   $('tip').style.top=clamp(y-39,45,Math.max(45,H-55))+'px';
   if(!drift&&player.hover&&lastHover!==hover&&level==='galaxy'){
     lastHover=hover;choose(hover,false);
     const genre=GENRE_KEYS[hover];
     library.pending().then(()=>{if(!drift&&player.hover&&level==='galaxy'&&hover===lastHover&&GENRE_KEYS[selected]===genre)playTrack(0);});
   }
 },
 leave:()=>{hover=-1;lastHover=-1;$('tip').hidden=true;},
 keyRotate:(x,y)=>{targetYaw+=x;targetPitch=clamp(targetPitch+y,-1.45,1.45);},
 focus,reset,togglePlayer:()=>player.toggle(player.index),fullscreen:()=>$('fullscreen').click(),mute:()=>$('mute').click()
});
function syncLevel(){$('levelName').textContent=level==='system'?G[selected].names[lang]:'';$('enterSystem').setAttribute('aria-pressed',String(level==='system'));$('backGalaxy').setAttribute('aria-pressed',String(level==='galaxy'));}
function enterSystem(){if(!research.state.release)refreshRelease();if(mode!=='music')setMode('music');stopJourney();level='system';targetCenter=[...G[selected].p];targetZoom=2.6;stopDrift();syncLevel()}
$('enterSystem').onclick=enterSystem;$('backGalaxy').onclick=reset;
function drawDeep(){
 deepHits=[];
 if(level!=='system'||mode!=='music')return;
 const genre=G[selected],center=project(genre.p),tracks=library.pageTracks();
 if(!tracks.length)return;
 const clusters=zoom<3?library.focusGroups():[];
 const marks=clusters.length?clusters:tracks;
 const points=starLayout(marks.length,{width:W,height:H,x:center.x,y:center.y,compact:W<560});
 for(let i=0;i<points.length;i++){
   const {x,y}=points[i],track=tracks[i],cluster=clusters[i];
   const active=!cluster&&player.current()?.id===track.id;
   const playing=active&&!audio.paused;
   if(cluster){
     glow(x,y,22,genre.c,.28*glowScale);dot(x,y,6,genre.c);
     ctx.font='600 10px system-ui';ctx.textAlign='center';ctx.textBaseline='top';ctx.fillStyle='#f3e5c7';
     const label=cluster.label.length>20?cluster.label.slice(0,19)+'…':cluster.label;
     ctx.fillText(label+' · '+cluster.count,x,y+12);
     deepHits.push({x,y,cluster,r:12});
     continue;
   }
   glow(x,y,playing?37:active?23:14,genre.c,(playing?.68:active?.40:.25)*glowScale);
   if(playing)dot(x,y,10,genre.c,.30);
   dot(x,y,active?6:4,genre.c);
   dot(x,y,1.9,'#fff');
   if(active&&W>500){
     ctx.font='600 11px system-ui';ctx.textAlign='center';ctx.textBaseline='top';
     const name=track.title.length>36?track.title.slice(0,35)+'…':track.title;
     const width=ctx.measureText(name).width+16;
     ctx.fillStyle='#0c1424ee';ctx.fillRect(x-width/2,y+9,width,19);
     ctx.fillStyle='#f3e5c7';ctx.fillText(name,x,y+12);
   }
   deepHits.push({x,y,track,i:library.start()+i,r:11});
 }
}
function pickTrack(x,y){const t=deepHits.find(t=>Math.hypot(t.x-x,t.y-y)<t.r);if(!t)return false;if(t.cluster){library.refine(t.cluster);targetZoom=t.cluster.field==='artist'?3.4:2.9;}else playTrack(t.i);return true}
function toast(s){$('toast').textContent=s;$('toast').hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').hidden=true,3000)}
function panel(id,toggle){const open=$(id).hidden;for(const [i,b] of [['settings','settingsToggle'],['journeyBox','journeyToggle']]){$(i).hidden=true;$(b).setAttribute('aria-expanded','false')}$(id).hidden=!open;$(toggle).setAttribute('aria-expanded',String(open))}
$('settingsToggle').onclick=()=>panel('settings','settingsToggle');$('journeyToggle').onclick=()=>panel('journeyBox','journeyToggle');$('closeSettings').onclick=()=>{$('settings').hidden=true;$('settingsToggle').setAttribute('aria-expanded','false')};
for(const [id,fn] of [['starSize',v=>starScale=v],['glowSize',v=>glowScale=v],['density',v=>density=v],['nebulaScale',v=>nebulaScale=v],['starBrightness',v=>brightness=v],['twinkleIntensity',v=>twinkleScale=v],['colorSpeed',v=>colorSpeed=v],['bloomSpread',v=>bloomSpread=v]])$(id).oninput=e=>fn(+e.target.value);
$('resetDesign').onclick=()=>{({size:starScale,glow:glowScale,density,nebula:nebulaScale,brightness,twinkle:twinkleScale,colorSpeed,bloomSpread}=visualDesign.star);for(const [id,value] of [['starSize',starScale],['glowSize',glowScale],['density',density],['nebulaScale',nebulaScale],['starBrightness',brightness],['twinkleIntensity',twinkleScale],['colorSpeed',colorSpeed],['bloomSpread',bloomSpread]])$(id).value=value;group='all';renderGroups();renderList()};
function renderGroups(){$('groupFilter').replaceChildren(...['all','voice','beat','instrument','heritage'].map(k=>{const b=document.createElement('button');b.textContent=tr(k);b.type='button';b.dataset.group=k;b.setAttribute('aria-pressed',String(group===k));b.onclick=()=>{group=k;renderGroups();renderList();if(!groupVisible(selected)){const next=G.find(g=>groupVisible(g.i));if(next)choose(next.i,false)}};return b}))}
function fillJourney(){for(const [id,def] of [['fromStar',selected],['toStar',(selected+1)%G.length]]){const el=$(id),old=el.options.length?el.value:String(def);el.replaceChildren(...G.map(g=>{const opt=document.createElement('option');opt.value=g.i;opt.textContent=g.names[lang];return opt}));el.value=old}}
function stopJourney(){journey=null;journeyLine=null;$('journeyProgress').textContent=''}
$('startJourney').onclick=()=>{const a=+$('fromStar').value,b=+$('toStar').value;if(a===b){toast(tr('same'));return}if(mode!=='music')setMode('music');level='galaxy';stopDrift();group='all';renderGroups();renderList();choose(a,false);targetCenter=[...G[a].p];targetZoom=1.65;journey={a,b,t:performance.now(),duration:reduced?1:visualDesign.camera.journeyMs};journeyLine=[a,b];$('journeyProgress').textContent=tr('flight')+' · '+G[a].names[lang]+' → '+G[b].names[lang];syncLevel()};$('stopJourney').onclick=stopJourney;
function advanceJourney(t){if(!journey)return;const {a,b,duration}=journey,u=clamp((t-journey.t)/duration,0,1),v=u*u*(3-2*u);targetCenter=G[a].p.map((x,i)=>x+(G[b].p[i]-x)*v);targetZoom=1.65-.45*Math.sin(Math.PI*u);if(u===1){choose(b,false);targetCenter=[...G[b].p];targetZoom=1.85;journey=null;$('journeyProgress').textContent=tr('arrived')+' · '+G[b].names[lang]}}
function drawJourney(){if(!journeyLine||mode!=='music')return;const [a,b]=journeyLine.map(i=>project(G[i].p));ctx.strokeStyle='#e5d0a6';ctx.lineWidth=1.4;ctx.globalAlpha=.68;ctx.setLineDash([4,7]);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1}
const map=$('map');
function setExpanded(value){
 map.classList.toggle('viewport-expanded',value);
 document.documentElement.classList.toggle('sky-expanded',value);
 $('fullscreen').setAttribute('aria-pressed',String(value||Boolean(document.fullscreenElement)));
 if(embedded)parent.postMessage({type:'mhd:sky-expanded',expanded:value},location.origin);
}
$('fullscreen').onclick=async()=>{
 if(map.classList.contains('viewport-expanded')){setExpanded(false);return}
 try{
   if(document.fullscreenElement){await document.exitFullscreen();return}
   if(!document.fullscreenEnabled)throw Error('Fullscreen API unavailable');
   await map.requestFullscreen();
 }catch{setExpanded(true)}
};
document.addEventListener('fullscreenchange',()=>setExpanded(false));
window.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&map.classList.contains('viewport-expanded'))setExpanded(false);
});
const oldLocalize=localize;localize=function(){oldLocalize();renderGroups();fillJourney();syncLevel();library.redraw()};
function updateMetrics(){
 if(!params.has('diagnostics'))return;
 const name=gpuOK?rendererVersion+' + Canvas':'Canvas';
 const quality=currentQuality();
 $('rendererMetrics').textContent=[name,gpuName,rendererReason,rendererError,
   tr('qualityEffective')+' '+tr({auto:'qualityAuto',high:'qualityHigh',balanced:'qualityBalanced',low:'qualityLow'}[quality.name]),
   Math.round(quality.detail*100)+'%'].filter(Boolean).join(' · ');
 $('testContext').disabled=!gpuOK||!canRestore;
}
renderer=galaxyRenderer($('gpu'),G,(ok,name,restorable,reason,version,error)=>{
 rendererVersion=version;rendererError=error;gpuOK=ok;gpuName=name;canRestore=restorable;rendererReason=reason;lastRenderKey='';
 $('gpu').hidden=!ok;
 $('engine').textContent=ok?'WEBGL + CANVAS':'CANVAS FALLBACK';
 $('engine').dataset.engine=ok?'webgl':'canvas';
 $('engine').dataset.reason=reason;
 $('sj-engine').textContent=ok?'WebGL':'Canvas';
 if(mode==='story')updateFrameLoop();
 updateMetrics();
},params.has('canvas'));
const probe=performanceProbe({
 start:$('runProbe'),output:$('performanceResult'),t:tr,drawState:()=>active&&mode==='music'&&W>0,
 readResources:()=>({
   renderer:gpuOK?rendererVersion+' + Canvas':'Canvas',
   objects:{genres:visible.length,tracks:deepHits.length,gpuPoints:renderer.objectCount(),
     canvasBackgroundBudget:gpuOK?0:Math.floor(dust.length*density*renderDetail), decorativeStars:decorationCount},
   quality:currentQuality().name,
   bufferMiB:(cv.width*cv.height*4+renderer.bufferBytes())/1048576,
   heapMiB:performance.memory?.usedJSHeapSize/1048576
 })
});
$('rendererDiagnostics').hidden=!params.has('diagnostics');
$('testContext').onclick=()=>renderer.testRestore();
$('quality').onchange=()=>{resize();updateMetrics();};
let motionOpt=false;
try{motionOpt=localStorage.getItem('mhd-sky-reduced-motion')==='1';}catch{}
function updateMotion(){
 reduced=reduceMotion.matches||motionOpt;
 $('reduceMotion').checked=reduced;
 $('reduceMotion').disabled=reduceMotion.matches;
 if(reduced&&drift)$('drift').click();
 storyJourney?.motion(reduced,reduceMotion.matches);
}
$('reduceMotion').onchange=event=>{
 motionOpt=event.target.checked;
 try{localStorage.setItem('mhd-sky-reduced-motion',motionOpt?'1':'0');}catch{}
 updateMotion();
};
reduceMotion.addEventListener('change',updateMotion);
updateMotion();
new ResizeObserver(resize).observe(cv);
resize();
document.addEventListener('visibilitychange',updateFrameLoop);
let dataLayout='galaxy',dataAngle=10;
const research=createResearchData(()=>renderRelease());
const refreshRelease=research.refresh;
const rt=key=>releaseText[key][lang];
function make(tag,text){const node=document.createElement(tag);if(text!==undefined)node.textContent=text;return node}
function renderRelease(){
 const {release:publicRelease,status:releaseState,received:releaseTime,pending}=research.state;
 $('refreshData').disabled=pending;
 $('researchStatus').setAttribute('aria-busy',String(pending));
 const source=publicRelease?.review?'ownerReview':publicRelease?.expandedV2?'expandedV2Live':publicRelease?.baselineV2?'baselineV2Live':publicRelease?.version===2?'live':null;
 $('researchStatus').textContent=releaseState==='note'&&source?v2Words[source][lang]:rt(releaseState);
 $('researchStatus').dataset.state=releaseState;
 const currentKey=GENRE_KEYS[selected];
 const share=publicRelease?.genres.find(row=>row.key===currentKey)?.percent;
 const b=document.querySelector('.detail .fact-row b');
 if(b)b.textContent=Number.isFinite(share)?(share===0?'< 5%':'≈ '+share+'%'):publicRelease?.ready?tr('noGenreShare'):rt(releaseState);
 $('researchChart').replaceChildren();
 if(publicRelease?.ready)$('researchChart').append(researchContent({
   release:publicRelease,received:releaseTime,layout:dataLayout,language:langs[lang],index:lang,t:tr,angle:dataAngle,onAngle:value=>{dataAngle=value;},
 }));
}
const baseMode=setMode;
const workspace=$('free-explore'), storyRoot=$('sj'), storySpace=$('sj-space');
const mapHome=map.parentNode;
let freeCamera = null;
const storyHistory = new URL(location.href);
function setStoryCamera(pose){
 if(pose){
   targetCenter=pose.slice(0,3);
   [targetYaw,targetPitch,targetZoom]=pose.slice(3);
 }else{
   targetCenter=center.slice();
   targetYaw=yaw;targetPitch=pitch;targetZoom=zoom;
 }
 updateFrameLoop();
}
function setStoryUrl(enabled){
 const url=new URL(location.href);
 if(enabled)url.searchParams.set('mode','story');
 else url.searchParams.delete('mode');
 if(url.href!==location.href)history.replaceState(history.state,'',url);
}
function openStory({focus=true}={}){
 if(embedded){
   storyHistory.searchParams.delete('embed');
   storyHistory.searchParams.set('mode','story');
   window.open(storyHistory.href,'_blank','noopener');
   return;
 }
 if(mode==='story')return;
 stopAudio();
 stopJourney();
 stopDrift();
 setExpanded(false);
 $('settings').hidden=true;
 $('settingsToggle').setAttribute('aria-expanded','false');
 $('journeyBox').hidden=true;
 $('journeyToggle').setAttribute('aria-expanded','false');
 $('toast').hidden=true;
 $('tip').hidden=true;
 $('dataNotice').hidden=true;
 freeCamera={center:center.slice(),yaw,pitch,zoom};
 mode='story';
 map.dataset.mode='story';
 map.inert=true;
 storySpace.append(map);
 workspace.hidden=true;
 document.documentElement.classList.add('sky-story-active');
 storyRoot.hidden=false;
 setStoryUrl(true);
 resize();
 lastRenderKey='';
 storyJourney.enter({focus});
}
setMode=function(value){
 const leavingStory=mode==='story';
 if(leavingStory){
   storyJourney.leave();
   storyRoot.hidden=true;
   document.documentElement.classList.remove('sky-story-active');
   mapHome.prepend(map);
   map.inert=false;
   workspace.hidden=false;
   setStoryUrl(false);
   ({center,yaw,pitch,zoom}=freeCamera);
   resize();
 }
 baseMode(value);
 updateFrameLoop();
 if(value==='data'){
   renderRelease();
   if(!research.state.release)refreshRelease();
 }
 if(leavingStory){
   map.scrollIntoView({block:'start',behavior:'instant'});
   $(value).focus({preventScroll:true});
 }
};
storyJourney=createJourney({
 get:$,languages:langs,camera:setStoryCamera,free:setMode,
 setReduced(value){
   $('reduceMotion').checked=value;
   $('reduceMotion').dispatchEvent(new Event('change'));
 },
});
$('story-mode').onclick=()=>openStory();
updateMotion();
const baseDetails=details;
details=function(){baseDetails();renderRelease()};
const prevLocal=localize;
localize=function(){prevLocal();renderRelease();updateMetrics();storyJourney.localize(lang);};
function setDataLayout(layout){
 dataLayout=layout;
 $('dataGalaxy').setAttribute('aria-pressed',String(layout==='galaxy'));
 $('dataPrecision').setAttribute('aria-pressed',String(layout==='precision'));
 renderRelease();
}
$('dataGalaxy').onclick=()=>setDataLayout('galaxy');
$('dataPrecision').onclick=()=>setDataLayout('precision');
$('refreshData').onclick=refreshRelease;
if(embedded&&params.has('diagnostics')){
 const seen=new Set();
 const sendDiagnostics=()=>parent.postMessage({type:'mhd:sky-diagnostics',metrics:{
   renderer:gpuOK?rendererVersion+' + Canvas':'Canvas',reason:rendererReason,
   quality:currentQuality().name,zoom:Number(zoom.toFixed(2)),rotation:Number(yaw.toFixed(2)),
   observedInputs:[...seen], decorativeStars:mode==='music'?decorationCount:0,
   twinkle:twinkleFor(currentQuality()), colorSpeed,bloomSpread, performance:$('performanceResult').textContent||null
 }},location.origin);
 for(const type of ['pointerdown','wheel','keydown'])cv.addEventListener(type,event=>{
   if(event.isTrusted)seen.add(event.pointerType||event.type);
   sendDiagnostics();
 });
 document.addEventListener('fullscreenchange',()=>{if(document.fullscreenElement)seen.add('fullscreen');sendDiagnostics();});
 new MutationObserver(sendDiagnostics).observe($('performanceResult'),{childList:true,subtree:true});
 setInterval(sendDiagnostics,1200);
}
if(embedded){
 const reportHeight=()=>{if(!document.fullscreenElement)parent.postMessage({type:'mhd:sky-height',height:document.querySelector('main').scrollHeight},location.origin)};
 new ResizeObserver(reportHeight).observe(document.querySelector('main'));
 window.addEventListener('message',event=>{
   if(event.origin!==location.origin||event.source!==parent)return;
   if(event.data?.type==='mhd:sky-language'&&langs.includes(event.data.language)&&langs[lang]!==event.data.language){
     lang=langs.indexOf(event.data.language);localize();
   }
   if(event.data?.type==='mhd:sky-visible'){
     active=event.data.visible===true;
     updateFrameLoop();
     if(!active){stopAudio();setExpanded(false);}
     else reportHeight();
   }
 });
}
localize();syncLibrary();syncLevel();renderRelease();updateFrameLoop();
if(!embedded&&params.get('mode')==='story')openStory({focus:false});
else if(!embedded)refreshRelease();
