import {genres, translations} from '../../assets/scripts/i18n/results.js';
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

export function genreGalaxy(rows, label, share, title) {
  const chart=svg('svg',{viewBox:'0 0 580 272',role:'img','aria-label':title,class:'quantitative-galaxy'});
  chart.append(svg('title',{},title));
  chart.append(svg('ellipse',{cx:290,cy:125,rx:208,ry:90,class:'data-orbit-guide'}));
  for(const [i,row] of rows.entries()){
    const angle=-Math.PI/2+Math.PI*2*i/rows.length;
    const x=290+Math.cos(angle)*201,y=119+Math.sin(angle)*65;
    // Screen-space disk area is proportional to the released percentage.
    const r=48*Math.sqrt(row.percent/100);
    const group=svg('g',{'data-key':row.key,'data-percent':row.percent});
    group.append(svg('title',{},label(row)+' · '+share(row.percent)));
    if(r>0)group.append(svg('circle',{cx:x,cy:y,r,fill:dataColors[row.key]||'#dec79f',class:'data-disk'}));
    group.append(svg('text',{x,y:y+r+16,class:'data-percent'},share(row.percent)));
    chart.append(group);
  }
  return chart;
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

export function researchContent({release,received,layout,language,index,t}) {
  const content=document.createDocumentFragment();
  const text=key=>translations[key][index];
  const fmt=new Intl.NumberFormat(language,{maximumFractionDigits:1});
  const share=value=>value===0?'< 5%':'≈ '+fmt.format(value)+'%';
  const sample=html('p',text('sample')+' · '+fmt.format(release.sample));sample.className='sample';
  const note=html('p',text('note'));note.className='legendline';
  content.append(sample,note);
  if(release.genres.length){
    const label=row=>genres[row.key][index];
    if(layout==='galaxy'){
      content.append(genreGalaxy(release.genres,label,share,t('areaNote')));
      content.append(html('p',t('areaNote')),bars(release.genres,label,share,true));
    }else{
      content.append(bars(release.genres,label,share));
    }
    content.append(html('p',text('percentNote')));
  }else content.append(html('p',text('insufficient')));
  const other=html('details');
  other.append(html('summary',t('otherMeasures')));
  for(const key of ['stress','minutes']){
    const rows=release[key];
    const label=row=>row.from+'–'+row.to+' '+text(key==='stress'?'point':'min');
    other.append(html('h3',text(key)),rows.length?bars(rows,label,share):html('p',text('insufficient')));
  }
  other.append(html('h3',text('correlation')));
  if(release.correlation===null)other.append(html('p',text('insufficient')));
  else other.append(html('p','ρ ≈ '+fmt.format(release.correlation)),html('p',text('assocNote')));
  content.append(other);
  if(received){
    const time=html('time',new Intl.DateTimeFormat(language,{dateStyle:'short',timeStyle:'short'}).format(received));
    time.dateTime=received.toISOString();
    content.append(time);
  }
  return content;
}
