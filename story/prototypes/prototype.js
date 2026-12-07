import {chapters,copy,languages} from './copy.js';
import {readPublicStory,unavailableModes} from './data.js';
import {heroArt,renderFlow,renderOrbit,renderResonance,renderWaves,svgNode} from './renderers.js';

const $=id=>document.getElementById(id);
const model=new URLSearchParams(location.search).get('model');
const chapter=Object.hasOwn(chapters,model)?chapters[model]:null;
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const picker=$('language');
try{picker.value=localStorage.getItem('mhd.language')||'ko';}catch{}
if(!languages.includes(picker.value))picker.value='ko';
let state=null, pending=false, failed=false, selection=null, mode=chapter?.modes?Object.keys(chapter.modes)[0]:null;
let precise=false, paused=false;
const localize=values=>values[languages.indexOf(picker.value)];
const t=key=>localize(copy[key]);
const url=key=>'?model='+key;
const node=(tag,text)=>{
  const el=document.createElement(tag);
  if(text!==undefined)el.textContent=text;
  return el;
};
const format=value=>new Intl.NumberFormat(picker.value).format(value);
const share=value=>'≈ '+format(value)+'%';
const displayRows=()=>state?.orbits.map(row=>({...row,label:format(row.from)+'–'+format(row.to)}))??[];

function changeMotion(){
 const effective=paused||motionPreference.matches;
 $('motion').disabled=motionPreference.matches;
 $('motion').textContent=t(effective?'resume':'pause');
 $('motion').setAttribute('aria-pressed',String(effective));
 $('exhibit').dataset.motion=effective?'off':'on';
}
function renderMenu(){
 const items=Object.entries(chapters).map(([key,value],index)=>{
   const a=node('a');a.href=url(key);
   a.dataset.chapter=key;
   if(chapter){
     a.textContent=value.title;
     if(key===model)a.setAttribute('aria-current','page');
   }else{
     a.className='chapter-link';
     a.append(node('span',String(index+1).padStart(2,'0')),node('strong',value.title),node('p',localize(value.question)));
   }
   return a;
 });
 (chapter?$('chapter-nav'):$('chapter-list')).replaceChildren(...items);
}
function setSelection(key){
 selection=selection===key?null:key;
 for(const layer of $('diagram').querySelectorAll('.layer')){
   const related=(layer.dataset.related||'').split(' ');
   const selected=layer.dataset.key===selection||related.includes(selection);
   layer.classList.toggle('focused',Boolean(selection&&selected));
   layer.classList.toggle('dim',Boolean(selection&&!selected));
 }
 for(const button of $('exhibit').querySelectorAll('[data-toggle]')){
   button.setAttribute('aria-pressed',String(button.dataset.toggle===selection));
 }
 const band=displayRows().find(row=>row.key===selection);
 $('selection').textContent=band?band.label+' · '+share(band.percent):'';
}
function legend(rows){
 $('legend').replaceChildren(...rows.map(row=>{
   const button=node('button',row.label+' · '+share(row.percent));
   button.type='button';button.dataset.toggle=row.key;
   const marker=node('span');marker.className='dot';marker.style.backgroundColor=row.colors[0];
   marker.setAttribute('aria-hidden','true');button.prepend(marker);
   button.addEventListener('click',()=>setSelection(row.key));
   return button;
 }));
}
function precisionContent(rows){
 const body=$('precision-content');
 if(!rows.length){body.replaceChildren(node('p',t('unavailable')+' · '+(mode?localize(chapter.modes[mode]):t(pending?'loading':failed?'failed':'unavailable'))));return;}
 const bars=node('div');bars.className='bars';bars.setAttribute('aria-hidden','true');
 const table=node('table');table.className='precision-table';
 const head=table.createTHead().insertRow();
 for(const text of [t('group'),t('value')]){
   const th=node('th',text);th.scope='col';head.append(th);
 }
 const tbody=table.createTBody();
 for(const row of rows){
   const bar=node('div'),text=node('div'),track=node('div');
   text.className='bar-label';text.append(node('span',row.label),node('span',share(row.percent)));
   track.className='bar';
   const svg=svgNode('svg',{viewBox:'0 0 100 1',preserveAspectRatio:'none'});
   svg.append(svgNode('rect',{width:row.percent,height:1,fill:row.colors[0]}));
   track.append(svg);bar.append(text,track);bars.append(bar);
   const tr=tbody.insertRow();tr.append(node('td',row.label),node('td',share(row.percent)));
 }
 body.replaceChildren(bars,table);
}
function renderVisual(){
 const rows=model==='orbit'?displayRows():[];
 const start=performance.now();
 const renderers={
   orbit:()=>renderOrbit(rows,chapter.title,setSelection),
   flow:()=>renderFlow(null,chapter.title,[t('stress'),t('genre'),t('benefit')],setSelection),
   waves:()=>renderWaves(null,chapter.title,setSelection),
   resonance:()=>renderResonance(null,chapter.title,setSelection),
 };
 $('diagram').replaceChildren(renderers[model]());
 $('exhibit').dataset.renderMs=(performance.now()-start).toFixed(2);
 $('missing').hidden=rows.length>0||(model==='orbit'&&pending&&!state);
 $('missing-reason').textContent=model==='orbit'?(failed?t('failed'):t('unavailable')):
   t('noJoint')+' '+localize(chapter.modes[mode])+'.';
 $('art-panel').hidden=precise;$('precise-panel').hidden=!precise;
 $('art').setAttribute('aria-pressed',String(!precise));
 $('precise').setAttribute('aria-pressed',String(precise));
 $('reading').textContent=t({orbit:'orbitRule',flow:'flowRule',waves:'waveRule',resonance:'threadRule'}[model])+' '+t('declutter');
 const maximum=Math.max(...rows.map(row=>row.percent));
 $('finding').textContent=rows.length?t('top')+' · '+rows.filter(row=>row.percent===maximum)
   .map(row=>row.label).join(' / ')+' · '+share(maximum):model==='orbit'?(pending?t('loading'):t(failed?'failed':'unavailable')):t('noJoint');
 $('limitation').textContent=t(model==='orbit'?'orbitLimit':'jointLimit');
 legend(rows);precisionContent(rows);
 const selected=selection;selection=null;setSelection(selected);
 changeMotion();
}
function renderSource(){
 const received=state?.received;
 const result=state?.summary;
 const pieces=[];
 if(result?.ready)pieces.push(t('sample')+' · '+format(result.sample));
 if(received)pieces.push(t('lastRead')+' · '+new Intl.DateTimeFormat(picker.value,{dateStyle:'short',timeStyle:'short',timeZone:'Asia/Seoul'}).format(received)+' KST');
 if(failed)pieces.push(t(state?'stale':'failed'));
 else if(pending)pieces.push(t('loading'));
 $('source-status').textContent=pieces.join(' · ');
 $('source-status').dataset.state=failed?(state?'stale':'error'):pending?'loading':result?.ready?'ready':'insufficient';
 $('source-status').dataset.http=state?.transport.status??'';
 $('refresh').disabled=pending;
}
async function refresh(){
 if(pending||document.hidden)return;
 pending=true;renderSource();
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),12000);
 try {state=await readPublicStory(controller.signal);failed=false;}
 catch {failed=true;}
 finally {clearTimeout(timer);pending=false;renderSource();renderVisual();}
}
function renderPage(){
 document.documentElement.lang=picker.value;
 for(const element of document.querySelectorAll('[data-copy]'))element.textContent=t(element.dataset.copy);
 renderMenu();
 if(!chapter)return;
 $('chapter-title').textContent=chapter.title;
 $('chapter-number').textContent='Chapter '+String(Object.keys(chapters).indexOf(model)+1).padStart(2,'0');
 $('chapter-question').textContent=localize(chapter.question);
 $('chapter-lead').textContent=localize(chapter.lead);
 $('filters').hidden=!chapter.modes;
 if(chapter.modes){
   $('mode').replaceChildren(...Object.entries(chapter.modes).map(([id,label])=>new Option(localize(label),id)));
   $('mode').value=mode;
 }
 renderSource();renderVisual();
}
picker.addEventListener('change',()=>{
 try{localStorage.setItem('mhd.language',picker.value);}catch{}
 renderPage();
});
$('home').hidden=Boolean(chapter);$('chapter').hidden=!chapter;
if(chapter){
 $('chapter').dataset.model=model;
 $('glow-label').hidden=model!=='orbit';$('exhibit').dataset.glow=$('glow').value;
 $('glow').addEventListener('input',()=>{$('exhibit').dataset.glow=$('glow').value;});
 $('mode').addEventListener('change',()=>{
   mode=$('mode').value;
   if(!Object.hasOwn(unavailableModes[model],mode))return;
   selection=null;renderVisual();
 });
 $('art').addEventListener('click',()=>{precise=false;renderVisual();});
 $('precise').addEventListener('click',()=>{precise=true;renderVisual();});
 $('motion').addEventListener('click',()=>{paused=!paused;changeMotion();});
 $('refresh').addEventListener('click',refresh);
 motionPreference.addEventListener('change',changeMotion);
 document.addEventListener('visibilitychange',()=>{
   if(!document.hidden&&(!state||Date.now()-state.received>300000))refresh();
 });
 setInterval(refresh,300000);
 refresh();
}else $('hero-art').append(heroArt());
renderPage();
