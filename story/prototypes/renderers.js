import {PALETTE, genreColors, flowLayout, resonanceLayout, waveLayout} from './encoding.js';

const NS='http://www.w3.org/2000/svg';
export function svgNode(tag,attrs={},value){
  const n=document.createElementNS(NS,tag);
  for(const [name,v] of Object.entries(attrs))n.setAttribute(name,v);
  if(value!==undefined)n.textContent=value;
  return n;
}
const append=(parent,tag,attrs,value)=>{
  const node=svgNode(tag,attrs,value);parent.append(node);return node;
};
const ink='#9dbbdd';
const point=(r,a,cx=500,cy=360)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];
const arc=(r,a,b,cx,cy)=>'M'+point(r,a,cx,cy)+'A'+r+','+r+' 0 '+(b-a>Math.PI?1:0)+' 1 '+point(r,b,cx,cy);
const label=(svg,x,y,value,anchor='middle')=>append(svg,'text',{x,y,'text-anchor':anchor,class:'guide-label'},value);
function random(seed){
  return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};
}
function scene(title,viewBox='0 0 1000 720'){
  const svg=svgNode('svg',{viewBox,role:'group','aria-label':title});
  append(svg,'title',{},title);
  const defs=append(svg,'defs');
  return {svg,defs};
}
function gradient(defs,id,colors,attrs={},vertical=false){
  const g=append(defs,'linearGradient',{id,x1:'0%',y1:'0%',x2:vertical?'0%':'100%',y2:vertical?'100%':'0%',...attrs});
  colors.forEach((color,index)=>append(g,'stop',{offset:index/(colors.length-1),'stop-color':color}));
  return 'url(#'+id+')';
}
function dust(svg,seed=4,amount=165){
  const rng=random(seed),layer=append(svg,'g',{'aria-hidden':'true',class:'art-dust'});
  for(let i=0;i<amount;i++){
    const x=rng()*1000,y=rng()*720;
    append(layer,'circle',{cx:x,cy:y,r:.3+rng()*.85,fill:'#9dbbdd',opacity:.08+rng()*.22});
  }
}
function guideRings(svg,radii){
  const layer=append(svg,'g',{'aria-hidden':'true'});
  for(const r of radii)append(layer,'circle',{cx:500,cy:360,r,fill:'none',stroke:'#7494b1','stroke-opacity':.24,'stroke-width':.8});
}
function bind(node,key,name,select){
  node.classList.add('interactive');
  node.setAttribute('tabindex','0');node.setAttribute('role','button');
  node.setAttribute('aria-label',name);node.setAttribute('aria-pressed','false');
  node.dataset.toggle=key;
  node.addEventListener('click',()=>select(key));
  node.addEventListener('keydown',event=>{
    if(event.key==='Enter'||event.key===' '){event.preventDefault();select(key);}
  });
}
export function heroArt(){
  const {svg,defs}=scene('','0 0 1000 720');
  dust(svg,53,100);guideRings(svg,[95,132,174,214,267,318]);
  ['#2270ff','#7be2ff','#9a74f7','#e853aa'].forEach((c,i)=>{
    const grad=gradient(defs,'hero-'+i,[PALETTE[i],c,'#081121']);
    append(svg,'path',{d:arc(105+i*62,-2.4+i*.42,2.2+i*.2),stroke:grad,'stroke-width':2+i/2,fill:'none'});
    const [cx,cy]=point(105+i*62,.35+i*1.2);
    append(svg,'circle',{cx,cy,r:4+i/2,fill:c});
  });
  return svg;
}

export function renderOrbit(rows,title,select){
  const {svg,defs}=scene(title);
  dust(svg);guideRings(svg,rows.length?rows.map(r=>r.radius):[172,238,311]);
  for(const [i,row] of rows.entries()){
    const rng=random(811+i*37),group=append(svg,'g',{class:'layer orbit-layer','data-key':row.key});
    const glows=row.colors.map((color,j)=>{
      const id='orbit-glow-'+i+'-'+j;
      const gradient=append(defs,'radialGradient',{id});
      append(gradient,'stop',{offset:0,'stop-color':color,'stop-opacity':'.94'});
      append(gradient,'stop',{offset:'.38','stop-color':color,'stop-opacity':'.48'});
      append(gradient,'stop',{offset:1,'stop-color':color,'stop-opacity':0});
      return 'url(#'+id+')';
    });
    const particles=append(group,'g',{class:'orbit-particles','aria-hidden':'true','data-particle-layer':row.key});
    particles.style.setProperty('--period',(94+i*29)+'s');
    // A fixed angle span, particle count and color pair per band. Angle is decorative.
    for(let j=0;j<row.particles;j++){
      const theta=i*2.16-2.4+rng()*5.05;
      const spread=(rng()+rng()-1)*(12+7*Math.cos(theta*1.6+i)**2);
      const [cx,cy]=point(row.radius+spread,theta);
      const tone=rng()>.43?0:1;
      const r=(.82+rng()*1.38).toFixed(2);
      if(j%5===0)append(particles,'circle',{cx,cy,r:5.2,fill:glows[tone],class:'halo'});
      append(particles,'circle',{cx,cy,r,fill:row.colors[tone],opacity:.48+rng()*.51,'data-particle':''});
    }
    const hit=append(group,'circle',{cx:500,cy:360,r:row.radius,fill:'none',stroke:'transparent','stroke-width':23,'pointer-events':'stroke'});
    bind(hit,row.key,row.label+' · '+row.percent+'%',select);
    append(hit,'title',{},row.label+' · '+row.percent+'%');
  }
  return svg;
}

function ribbon(x,y,xx,yy,height){
  const mid=(xx+x)/2;
  return `M${x} ${y}C${mid} ${y} ${mid} ${yy} ${xx} ${yy}L${xx} ${yy+height}C${mid} ${yy+height} ${mid} ${y+height} ${x} ${y+height}Z`;
}
export function renderFlow(data,title,stages,select){
  const {svg,defs}=scene(title,'0 0 1000 620');
  if(!data){
    ['#21c3ef','#a979ff','#ffad69'].forEach((color,i)=>{
      const x=165+i*335;
      label(svg,x,114,stages[i]);
      append(svg,'line',{x1:x,y1:153,x2:x,y2:527,stroke:color,'stroke-opacity':.3,'stroke-dasharray':'5 12'});
      append(svg,'rect',{x:x-44,y:240,width:88,height:124,rx:2,fill:color,'fill-opacity':.11,stroke:color,'stroke-opacity':.8});
    });
    return svg;
  }
  const layout=flowLayout(data);
  const shade=append(defs,'filter',{id:'flow-depth',x:'-10%',y:'-15%',width:'125%',height:'145%'});
  append(shade,'feDropShadow',{dx:1,dy:5,stdDeviation:5,'flood-color':'#08041d','flood-opacity':.65});
  stages.forEach((name,i)=>label(svg,128+i*374,31,name));
  for(const row of layout.paths){
    const g=append(svg,'g',{class:'layer','data-key':row.id});
    for(let i=0;i<2;i++){
      const [a,b]=row.positions.slice(i,i+2),x=a.x+56,xx=b.x,mid=(x+xx)/2;
      const ga=genreColors[a.id]||a.color||PALETTE[(Number(row.id)+i)%PALETTE.length];
      const gb=genreColors[b.id]||b.color||PALETTE[(Number(row.id)+i+3)%PALETTE.length];
      const fill=gradient(defs,'flow-'+row.id+'-'+i,[ga,PALETTE[(Number(row.id)+i+2)%PALETTE.length],gb]);
      append(g,'path',{d:ribbon(x,a.y,xx,b.y,row.height),fill,filter:'url(#flow-depth)'});
      const y=a.y+row.height/2,yy=b.y+row.height/2;
      append(g,'path',{d:`M${x} ${y} C${mid} ${y} ${mid} ${yy} ${xx} ${yy}`,stroke:'#f2f8ff','stroke-width':1,fill:'none','stroke-dasharray':'8 88',class:'flow-trail','pointer-events':'none'});
    }
    bind(g,row.id,row.positions.map(n=>n.label).join(' → ')+' · '+row.weight,select);
  }
  for(const [i,node] of layout.nodes.entries()){
    append(svg,'rect',{x:node.x,y:node.y,width:56,height:node.height,fill:genreColors[node.id]||node.color||PALETTE[i%PALETTE.length]});
  }
  return svg;
}

const turn=Math.PI*2;
const shortest=(a,b)=>((b-a+3*Math.PI)%turn)-Math.PI;
export function renderResonance(data,title,select){
  const {svg,defs}=scene(title);
  dust(svg,38,245);guideRings(svg,[79,236,278,305]);
  const flecks=append(svg,'g',{class:'art-dust','aria-hidden':'true'});
  const rng=random(720);
  for(let i=0;i<210;i++){
    const angle=rng()*turn,radius=268+rng()*51;
    const [cx,cy]=point(radius,angle);
    append(flecks,'circle',{cx,cy,r:.4+rng()*1.6,fill:PALETTE[Math.floor(rng()*PALETTE.length)],opacity:.14+rng()*.47});
  }
  if(!data){
    for(let i=0;i<6;i++){
      const a=-Math.PI/2+i*turn/6,b=a+turn/6-.075;
      append(svg,'path',{d:arc(278,a,b),stroke:PALETTE[i],'stroke-width':2,fill:'none',opacity:.35,'aria-hidden':'true'});
    }
    return svg;
  }
  const layout=resonanceLayout(data);
  for(const edge of layout.links){
    const colorA=genreColors[edge.source.id]||edge.source.color||'#2979ff';
    const colorB=genreColors[edge.target.id]||edge.target.color||'#ff2daa';
    const g=append(svg,'g',{class:'layer','data-key':edge.id,'data-related':[edge.from,edge.to].join(' ')});
    const grad=gradient(defs,'thread-'+edge.id,[colorA,colorB]);
    for(let i=0;i<edge.strands;i++){
      const shift=((i+.5)/edge.strands-.5)*edge.span;
      const a=edge.fromAngle+shift,b=edge.toAngle+shift,mid=a+shortest(a,b)/2;
      const d='M'+point(235,a)+'Q'+point(121,a)+' '+point(109,mid)+'Q'+point(121,b)+' '+point(235,b);
      append(g,'path',{d,stroke:grad,'stroke-width':edge.width,fill:'none',opacity:.56});
    }
    bind(g,edge.id,edge.source.label+' ↔ '+edge.target.label+' · '+edge.weight,select);
  }
  for(const [i,segment] of [...layout.segments.values()].entries()){
    const color=genreColors[segment.id]||segment.color||PALETTE[i%PALETTE.length];
    const g=append(svg,'g',{class:'layer','data-key':segment.id});
    append(g,'path',{d:arc(251,segment.start,segment.end),stroke:color,'stroke-width':6,fill:'none'});
    const [cx,cy]=point(278,(segment.start+segment.end)/2);
    append(g,'circle',{cx,cy,r:5,fill:color});
    bind(g,segment.id,segment.label+' · '+segment.weight,select);
  }
  return svg;
}

export function renderWaves(data,title,select){
  const {svg,defs}=scene(title,'0 0 1000 620');
  const grid=append(svg,'g',{'aria-hidden':'true'});
  for(let i=0;i<9;i++){
    const x=160+i*90;
    append(grid,'line',{x1:x,x2:x,y1:74,y2:556,stroke:'#6c91b9','stroke-opacity':i%2?.1:.2});
  }
  for(let i=0;i<6;i++){
    const y=112+i*82;
    append(grid,'line',{x1:120,x2:912,y1:y,y2:y,stroke:'#537ca4','stroke-opacity':.28,'stroke-dasharray':'4 5'});
  }
  if(!data)return svg;
  for(const [i,layer] of waveLayout(data).entries()){
    const {points,base}=layer,[x0,y0]=points[0];
    const color=layer.selected?'#ff8a49':['#44ddff','#5bb8f9','#528cf7'][i%3];
    const fill=gradient(defs,'wave-'+i,[color,'#0b1426'],{},true);
    let line=`M${x0} ${y0}`;
    for(let j=1;j<points.length;j++){
      const [x1,y1]=points[j-1],[x2,y2]=points[j],mid=(x1+x2)/2;
      line+=` C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}`;
    }
    const g=append(svg,'g',{class:'layer','data-key':layer.id});
    append(g,'path',{d:line+`L${points.at(-1)[0]} ${base}H${x0}Z`,fill,opacity:.67});
    append(g,'path',{d:line,fill:'none',stroke:color,'stroke-width':1.6});
    label(g,150,base-4,layer.label,'end');
    bind(g,layer.id,layer.label,select);
  }
  data.bins.forEach((bin,i)=>label(svg,160+720*i/(data.bins.length-1),584,bin.label));
  return svg;
}
