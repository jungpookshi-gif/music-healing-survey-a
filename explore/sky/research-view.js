import {genres, translations} from '../../assets/scripts/i18n/results.js';
import {v2Words,v2Labels} from '../../story/v2-words.js';
import {genreColors} from '../../assets/scripts/design/chart-colors.js';

const dataColors={...genreColors,hiphop_rnb:'#eaa16e',lofi_ambient:'#71cee5',pooled:'#d6bd8a',other:'#a3abc2'};
const svgNS='http://www.w3.org/2000/svg';
function html(tag,text) {
  const node=document.createElement(tag);
  if(text!==undefined)node.textContent=text;
  return node;
}
function svg(tag,attributes,text) {
  const node=document.createElementNS(svgNS,tag);
  for(const [key,value] of Object.entries(attributes))node.setAttribute(key,value);
  if(text!==undefined)node.textContent=text;
  return node;
}

export function genreGalaxy(rows,label,share,title,angleLabel,onAngle,initialAngle) {
  const root=html('div'), control=html('label',angleLabel), range=html('input'), tooltip=html('p');
  root.className='data-galaxy-controls';
  control.className='data-angle';
  range.type='range';range.min='-35';range.max='55';range.step='1';range.value=initialAngle;
  control.append(range);
  tooltip.className='data-chart-tip';tooltip.setAttribute('aria-live','polite');
  const chart=svg('svg',{viewBox:'0 0 580 310',role:'group','aria-label':title,class:'quantitative-galaxy'});
  chart.append(svg('title',{},title));
  const guide=svg('path',{class:'data-orbit-guide'});
  chart.append(guide);
  const point=(theta,tilt)=>{
    const x=190*Math.cos(theta), y=185*Math.sin(theta);
    const z=y*Math.sin(tilt),perspective=700/(700+z);
    return {x:290+x*perspective,y:145+y*Math.cos(tilt)*perspective,z};
  };
  const groups=rows.map((row,index)=>{
    const r=48*Math.sqrt(row.percent/100);
    const description=label(row)+' · '+share(row.percent);
    const group=svg('g',{'data-key':row.key,'data-percent':row.percent,tabindex:0,'aria-label':description});
    group.append(svg('title',{},description));
    // Project the position. Radius stays in non-perspective SVG screen units.
    if(r>0)group.append(svg('circle',{cx:0,cy:0,r,fill:dataColors[row.key]||'#dec79f',class:'data-disk'}));
    group.append(svg('text',{x:0,y:r+16,class:'data-percent'},share(row.percent)));
    for(const event of ['focus','pointerenter','click'])group.addEventListener(event,()=>{tooltip.textContent=description;});
    chart.append(group);
    return {group,theta:-Math.PI/2+Math.PI*2*index/rows.length};
  });
  function render() {
    const tilt=(55+Number(range.value))*Math.PI/180;
    const vertices=Array.from({length:73},(_,i)=>point(i*Math.PI/36,tilt));
    guide.setAttribute('d',vertices.map(({x,y},i)=>(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)).join(' ')+' Z');
    for(const {group,theta} of groups){
      const p=point(theta,tilt);
      group.setAttribute('transform','translate('+p.x.toFixed(2)+' '+p.y.toFixed(2)+')');
    }
  }
  range.oninput=()=>{onAngle(Number(range.value));render();};
  render();
  root.append(control,chart,tooltip);
  return root;
}

function bars(rows,label,share,withLegend=false) {
  const list=html('ul');list.className=withLegend?'research-bars data-legend':'research-bars';
  for(const row of rows){
    const li=html('li'),name=html('span',label(row)),value=html('strong',share(row.percent));
    li.dataset.percent=String(row.percent);
    if(withLegend){
      const swatch=html('i');
      swatch.style.backgroundColor=dataColors[row.key]||'#dec79f';
      swatch.setAttribute('aria-hidden','true');
      name.prepend(swatch);
      li.append(name,value);
    }
    else{
      const meter=html('meter');meter.max=100;meter.value=row.percent;
      meter.setAttribute('aria-label',name.textContent);meter.setAttribute('aria-valuetext',value.textContent);
      li.append(name,meter,value);
    }
    list.append(li);
  }
  return list;
}

export function researchContent({release,received,layout,language,index,t,onAngle=()=>{},angle=10}) {
  const content=document.createDocumentFragment();
  const text=key=>translations[key][index];
  const fmt=new Intl.NumberFormat(language,{maximumFractionDigits:release.version===2?2:1});
  const v2=key=>v2Words[key][index];
  const sampleTitle=v2(release.review?'reviewSampleShort':'groupSample');
  const denominator=key=>release.denominators?.[key] !== undefined ? html('p',sampleTitle+' · '+fmt.format(release.denominators[key])) : document.createDocumentFragment();
  const share=value=>value===0?'< 5%':'≈ '+fmt.format(value)+'%';
  const sample=html('p',text('sample')+' · '+fmt.format(release.sample));sample.className='sample';
  const note=html('p',release.version===2?v2('v2Note'):text('note'));note.className='legendline';
  content.append(sample,html('p',t('denominatorNote')),note);
  if(release.genres.length){
    const label=row=>(genres[row.key] ?? v2Labels[row.key])[index];
    if(layout==='galaxy'){
      content.append(genreGalaxy(release.genres,label,share,t('areaNote'),t('orbitAngle'),onAngle,angle));
      content.append(html('p',t('areaNote')),bars(release.genres,label,share,true));
    }else{
      content.append(bars(release.genres,label,share));
    }
    content.append(html('p',text('percentNote')),denominator('genres'));
  }else content.append(html('p',text('insufficient')));
  const other=html('details');
  other.append(html('summary',t('otherMeasures')));
  for(const key of ['stress','minutes']){
    const rows=release[key];
    const label=row=>(row.from===row.to ? String(row.from) : row.from+'–'+row.to)+' '+text(key==='stress'?'point':'min');
    other.append(html('h3',text(key)),rows.length?bars(rows,label,share):html('p',text('insufficient')),denominator(key));
  }
  other.append(html('h3',text('correlation')));
  if(release.correlation===null)other.append(html('p',text('insufficient')));
  else other.append(html('p','ρ ≈ '+fmt.format(release.correlation)),html('p',release.version===2?v2('correlationLimits'):text('assocNote')),denominator('correlation'));
  content.append(other);
  const formatDate = new Intl.DateTimeFormat(language,{dateStyle:'short',timeStyle:'short'});
  for (const [label,value] of [[v2('purposeSourceTime'),release.sourceModifiedAt],[v2('generatedAt'),release.generatedAt],[v2('checked'),received]]) {
    if (!value) continue;
    const date=new Date(value);
    const time=html('time',label+' · '+formatDate.format(date));
    time.dateTime=date.toISOString();
    content.append(time);
  }
  return content;
}
