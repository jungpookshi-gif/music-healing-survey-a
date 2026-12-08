import {genreColors} from '../../assets/scripts/design/chart-colors.js';
import {paintV2} from '../../story/v2-art.js';

const namespace = 'http://www.w3.org/2000/svg';
const releaseColors = {...genreColors,hiphop_rnb:'#eaa16e',lofi_ambient:'#71cee5',pooled:'#d6bd8a'};
const palette = ['#f0d5a6','#88ede4','#bcadff','#f49cc9','#84b8fa','#a5e2ba'];
const ink = '#f1edf9';
const muted = '#b5bdd9';
const guide = '#475976';
const emotionKeys = ['relax','focus','energy','release','mood','comfort'];

function svg(parent, tag, attributes = {}, content) {
  const node = document.createElementNS(namespace,tag);
  for (const [name,value] of Object.entries(attributes)) node.setAttribute(name,String(value));
  if (content !== undefined) node.textContent = content;
  parent?.append(node);
  return node;
}

function html(parent, tag, content) {
  const node = document.createElement(tag);
  if (content !== undefined) node.textContent = content;
  parent?.append(node);
  return node;
}

function text(parent, x, y, content, attributes = {}) {
  return svg(parent,'text',{x,y,fill:ink,'font-size':16,'text-anchor':'middle',...attributes},content);
}

function line(parent, x1, y1, x2, y2, attributes = {}) {
  return svg(parent,'line',{x1,y1,x2,y2,stroke:guide,...attributes});
}

function makeChart(key, title, height = 360, width = 520) {
  const chart = svg(null,'svg',{
    viewBox:'0 0 '+width+' '+height,
    width:'100%',
    height:'100%',
    preserveAspectRatio:'xMidYMid meet',
    role:'img',
    'aria-label':title,
    'data-chart':key,
    class:'sj-chart',
    'font-family':'system-ui, sans-serif'
  });
  svg(chart,'title',{},title);
  return chart;
}

function mark(parent, tag, attributes, description) {
  const element = svg(parent,tag,attributes);
  svg(element,'title',{},description);
  return element;
}

function caption(parent, content, y = 348) {
  return text(parent,260,y,content,{fill:muted,'font-size':14});
}

function wrap(parent, x, y, label, maxCharacters, attributes = {}) {
  const words = label.split(/\s+/);
  const lines = [''];
  for (const word of words) {
    const index = lines.length - 1;
    if (!lines[index] || lines[index].length + word.length + 1 <= maxCharacters) {
      lines[index] += (lines[index] ? ' ' : '') + word;
    } else {
      lines.push(word);
    }
  }
  const limited = lines.slice(0,2).map((value,index) => {
    if (value.length <= maxCharacters && (index === 0 || lines.length <= 2)) return value;
    return value.slice(0,maxCharacters - 1).trimEnd()+'…';
  });
  const node = text(parent,x,y,'',attributes);
  limited.forEach((value,index) => svg(node,'tspan',{x,dy:index ? 15 : 0},value));
  return node;
}

function shade(row, index) {
  return releaseColors[row.key] || palette[index % palette.length];
}

function sampleChart(chart, panel, options) {
  const {number,t} = options;
  svg(chart,'ellipse',{cx:140,cy:99,rx:132,ry:81,fill:'none',stroke:'#756e94','stroke-dasharray':'4 8'});
  svg(chart,'ellipse',{cx:140,cy:99,rx:112,ry:67,fill:'#141d37','fill-opacity':.88,stroke:'#8074ac'});
  text(chart,140,108,number(panel.value),{fill:palette[0],'font-size':61,'font-weight':700});
  text(chart,140,140,t('sampleLabel'),{fill:ink,'font-size':18});
}

function stressOrbit(chart, rows, {label,share,t}) {
  const cx = 170;
  const cy = 161;
  line(chart,cx,cy-125,cx,cy,{stroke:'#7583a5','stroke-dasharray':'3 7'});
  rows.forEach((row,index) => {
    const r = 49 + index * 21;
    const color = shade(row,index);
    const y = 111 + index * 52;
    const name = label(row.label);
    const value = share(row.value);
    const orbit = {
      cx,cy,r,fill:'none','stroke-width':10,pathLength:100,
      transform:'rotate(-90 '+cx+' '+cy+')'
    };
    svg(chart,'circle',{...orbit,stroke:color,'stroke-opacity':.16});
    if (row.value > 0) mark(chart,'circle',{
      ...orbit,stroke:color,'stroke-dasharray':row.value+' 100'
    },name+' · '+value);
    svg(chart,'circle',{cx:321,cy:y-5,r:4,fill:color});
    text(chart,337,y,name,{'text-anchor':'start',fill:muted});
    text(chart,488,y,value,{'text-anchor':'end',fill:color,'font-weight':700});
  });
  caption(chart,t('axisShare'));
}

function shareGalaxy(chart, rows, {label,share,t,key}) {
  const columns = rows.length > 9 ? 5 : rows.length > 4 ? 3 : 2;
  const groupWidth = 492 / columns;
  const groupHeight = Math.min(133,290 / Math.ceil(rows.length / columns));
  svg(chart,'ellipse',{cx:260,cy:166,rx:234,ry:128,fill:'none',stroke:'#545b83',
    'stroke-opacity':.44,'stroke-dasharray':'4 12',transform:'rotate(-8 260 166)'});
  svg(chart,'ellipse',{cx:260,cy:166,rx:208,ry:91,fill:'none',stroke:'#545b83',
    'stroke-opacity':.30,transform:'rotate(15 260 166)'});
  rows.forEach((row,index) => {
    const x = 14 + (index % columns + .5) * groupWidth;
    const y = 39 + Math.floor(index / columns) * groupHeight;
    const name = label(row.label);
    const value = share(row.value);
    const radius = 25 * Math.sqrt(row.value / 100);
    const color = shade(row,index);
    const group = svg(chart,'g',{'data-value':row.value});
    if (radius > 0) mark(group,'circle',{cx:x,cy:y,r:radius,fill:color,'fill-opacity':.85,stroke:color},name+' · '+value);
    text(group,x,y+34,value,{fill:color,'font-weight':700,'font-size':16});
    wrap(group,x,y+50,name,columns===5?13:22,{fill:ink,'font-size':13});
  });
  if (key === 'purpose') caption(chart,t('areaLegend'));
}

function proportionalRows(chart, rows, {label,number,share,t}, score) {
  const max = score ? 10 : 100;
  const split = rows.length > 7;
  const columnSize = Math.ceil(rows.length / (split ? 2 : 1));
  const gap = Math.min(66,286 / columnSize);
  const width = split ? 225 : 452;
  rows.forEach((row,index) => {
    const x = (split && index >= columnSize) ? 279 : 30;
    const lineY = 37 + (index % columnSize) * gap;
    const value = score ? number(row.value)+' / 10' : share(row.value);
    const name = label(row.label);
    const color = shade(row,index);
    wrap(chart,x,lineY,name,split?26:50,{'text-anchor':'start','font-size':split?12:16});
    text(chart,x+width,lineY,value,{'text-anchor':'end',fill:color,'font-size':split?12:16,'font-weight':700});
    svg(chart,'rect',{x,y:lineY+21,width,height:5,rx:2,fill:'#364463'});
    if (row.value > 0) mark(chart,'rect',{x,y:lineY+21,width:width*row.value/max,height:5,rx:2,fill:color},name+' · '+value);
  });
  caption(chart,t(score?'axisScore':'axisShare'));
}

function rhoChart(chart, panel, {number}) {
  const x = 57;
  const width = 406;
  const y = 207;
  const markX = x + (panel.value + 1) * width / 2;
  text(chart,260,131,'ρ ≈ '+number(panel.value),{fill:palette[0],'font-size':46,'font-weight':700});
  line(chart,x,y,x+width,y,{stroke:'#8190b3','stroke-width':2});
  for (const ratio of [-1,-.5,0,.5,1]) {
    const tickX = x + (ratio + 1) * width / 2;
    line(chart,tickX,y-8,tickX,y+8,{stroke:'#a8b4d0'});
    text(chart,tickX,y+36,number(ratio),{fill:muted,'font-size':15});
  }
  mark(chart,'circle',{cx:markX,cy:y,r:10,fill:palette[1],stroke:'#293851','stroke-width':2},'ρ ≈ '+number(panel.value));
}

function matrixRows(panel) {
  const columns = panel.rows[0].values.map(row => row.label);
  return panel.rows.map(row => ({
    ...row,values:columns.map(key => row.values.find(value => value.label === key))
  }));
}

function v2Panel(panel) {
  if (panel.kind === 'score') {
    return {rows:emotionKeys.map(key => panel.rows.find(row => row.label === key))
      .filter(Boolean).map(row => ({label:row.label,mean:row.value}))};
  }
  if (panel.kind === 'flow') {
    return {rows:panel.rows.map(row => ({...row,percent:row.value}))};
  }
  return {rows:matrixRows(panel).map(row => ({
    ...row,values:row.values.map(value => ({label:value.label,percent:value.value}))
  }))};
}

function v2Chart(panel, options) {
  const {key,title,label,t,artistic,share,number} = options;
  const total = panel.kind === 'flow' ? panel.rows.reduce((sum,row) => sum + row.value,0) : 0;
  const height = artistic ? Math.max(465,155 + total * 2.7) : 430;
  const chart = makeChart(key,title,height);
  const terms = {stageStress:'stressLabel',stageGenre:'genreLabel',stagePurpose:'purposeLabel'};
  paintV2(chart,key,v2Panel(panel),!artistic,{
    add:svg,
    text:(parent,x,y,value,attrs) => x === 160
      ? wrap(parent,x,y,value,20,attrs) : text(parent,x,y,value,attrs),
    label:(parent,x,y,value) => wrap(parent,x,y,value,19,{'font-size':13}),
    groupName:label,share,fmt:number,term:term => t(terms[term])
  });
  for (const node of chart.querySelectorAll('[tabindex]')) node.removeAttribute('tabindex');
  if (panel.kind === 'score') caption(chart,t('axisScore'),height-12);
  return chart;
}

export function journeyChart(panel, options) {
  const {artistic,label,key} = options;
  const title = options.title || label(key);
  const {rows,kind} = panel;
  if (kind === 'matrix' || (artistic && ['flow','score'].includes(kind))) {
    return v2Chart(panel,{...options,title});
  }
  const chart = kind === 'sample' ? makeChart(key,title,198,280) : makeChart(key,title);
  if (kind === 'sample') sampleChart(chart,panel,options);
  else if (kind === 'rho') rhoChart(chart,panel,options);
  else if (artistic && key === 'stress' && rows.length <= 4) stressOrbit(chart,rows,options);
  else if (artistic && ['genres','purpose'].includes(key)) shareGalaxy(chart,rows,options);
  else {
    const ranked = kind === 'flow' ? rows.map(row => ({
      label:[row.stress,row.genre,row.purpose].map(label).join(' · '),value:row.value
    })) : rows;
    proportionalRows(chart,ranked,options,kind==='score');
  }
  return chart;
}

function tableContent(headers, records, rowHeader = true) {
  const table = html(null,'table');
  table.className = 'sj-values';
  const head = html(html(table,'thead'),'tr');
  for (const heading of headers) html(head,'th',heading).scope = 'col';
  const body = html(table,'tbody');
  for (const values of records) {
    const row = html(body,'tr');
    values.forEach((value,index) => {
      if (rowHeader && index === 0) html(row,'th',value).scope = 'row';
      else html(row,'td',value);
    });
  }
  return table;
}

export function journeyValues(panel, {label,number,share,t,key}) {
  const {kind,rows,value} = panel;
  if (kind === 'sample') return tableContent([t('sampleLabel')],[[number(value)]],false);
  if (kind === 'rho') return tableContent([label(key)],[['ρ ≈ '+number(value)]],false);
  if (kind === 'flow') {
    return tableContent([t('stressLabel'),t('genreLabel'),t('purposeLabel'),t('shareLabel')],
      rows.map(row => [label(row.stress),label(row.genre),label(row.purpose),share(row.value)]),false);
  }
  if (kind === 'matrix') {
    const groups = matrixRows(panel);
    const columns = groups[0].values.map(row => label(row.label));
    return tableContent([t('groupLabel'),t('sampleLabel'),...columns],
      groups.map(row => [label(row.label),number(row.sample),...row.values.map(entry => share(entry.value))]));
  }
  const isScore = kind === 'score';
  return tableContent([t('labels'),t(isScore?'scoreLabel':'shareLabel')],
    rows.map(row => [label(row.label),isScore?number(row.value)+' / 10':share(row.value)]));
}
