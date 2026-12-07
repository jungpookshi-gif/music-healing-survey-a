export const PALETTE=['#00d9ff','#2979ff','#8b5cf6','#ff2daa','#ff8a00','#ffd54a','#34d399','#ff465f'];
export const PARTICLES_PER_POINT=12;
export const genreColors={pop:PALETTE[0],classical_piano:PALETTE[1],lofi_ambient:PALETTE[2],
  ballad:PALETTE[3],hiphop_rnb:PALETTE[4],traditional:PALETTE[5],acoustic_folk:PALETTE[6],pooled:'#a2aac8'};
const positive=value=>Number.isFinite(value)&&value>0;
const unique=array=>new Set(array).size===array.length;
export const bandKey=({from,to})=>from+'–'+to;
export function orbitBands(summary){
  return summary?.ready ? summary.stress.map((row,i)=>({...row,key:bandKey(row),
    radius:152+178*((row.from+row.to)/2)/10,particles:PARTICLES_PER_POINT*row.percent,
    colors:[['#06d3fc','#39e19f'],['#6848ff','#ff36e5'],['#f33460','#ff920d'],['#ff4c91','#ffdd58']][i]})) : [];
}
export function flowLayout(data){
  const {layers,rows}=data;
  if(layers.length!==3||!layers.every(layer=>layer.length&&unique(layer.map(o=>o.id)))||
     !rows.length||!rows.every(row=>row.path.length===3&&positive(row.weight)&&row.path.every((id,i)=>layers[i].some(n=>n.id===id))))
    throw Error('Invalid joint flow');
  const totals=layers.map(layer=>new Map(layer.map(node=>[node.id,0])));
  const weight=rows.reduce((sum,row)=>{
    row.path.forEach((id,i)=>totals[i].set(id,totals[i].get(id)+row.weight));
    return sum+row.weight;
  },0);
  const gap=Math.min(34,170/Math.max(...layers.map(layer=>layer.length)));
  const scale=(500-gap*(Math.max(...layers.map(layer=>layer.length))-1))/weight;
  const offsets=layers.map((layer,i)=>{
    let y=(620-weight*scale-gap*(layer.length-1))/2;
    return new Map(layer.flatMap(node=>{
      const value=totals[i].get(node.id);
      if(!value)return [];
      const result={...node,x:100+i*374,y,height:value*scale,weight:value,offset:y};
      y+=result.height+gap;
      return [[node.id,result]];
    }));
  });
  const paths=rows.map((row,i)=>{
    const positions=row.path.map((id,layer)=>{
      const node=offsets[layer].get(id),result={...node,y:node.offset};
      node.offset+=row.weight*scale;
      return result;
    });
    return {...row,id:String(i),height:row.weight*scale,positions};
  });
  return {scale,weight,paths,nodes:offsets.flatMap(group=>[...group.values()])};
}
export function resonanceLayout({groups,links}){
  if(!groups.length||!unique(groups.map(g=>g.id))||!links.length||
     !links.every(l=>positive(l.weight)&&l.from!==l.to&&[l.from,l.to].every(id=>groups.some(g=>g.id===id))))
    throw Error('Invalid resonance matrix');
  const totals=new Map(groups.map(g=>[g.id,0]));
  for(const l of links)for(const id of [l.from,l.to])totals.set(id,totals.get(id)+l.weight);
  const nodes=groups.filter(g=>totals.get(g.id)>0),gap=Math.min(.055,Math.PI/nodes.length);
  const total=[...totals.values()].reduce((a,b)=>a+b,0);
  const angularScale=(Math.PI*2-nodes.length*gap)/total;
  let angle=-Math.PI/2;
  const segments=new Map(nodes.map(g=>{
    const weight=totals.get(g.id),start=angle,end=start+weight*angularScale;
    angle=end+gap;
    return [g.id,{...g,start,end,weight,offset:start}];
  }));
  const thickness=24/Math.max(...links.map(l=>l.weight));
  return {segments,links:links.map((l,i)=>{
    const source=segments.get(l.from),target=segments.get(l.to);
    const span=l.weight*angularScale,fromAngle=source.offset+span/2,toAngle=target.offset+span/2;
    source.offset+=span;target.offset+=span;
    const strands=Math.max(1,Math.min(18,Math.ceil(l.weight*thickness)));
    return {...l,id:String(i),source,target,fromAngle,toAngle,span,strands,width:l.weight*thickness/strands};
  })};
}
export function waveLayout({bins,series}){
  if(bins.length<2||!series.length||!unique(series.map(s=>s.id))||
     !series.every(s=>s.values.length===bins.length&&s.values.every(v=>Number.isFinite(v)&&v>=0&&v<=100)))
    throw Error('Invalid comparable distributions');
  const step=410/Math.max(1,series.length);
  return series.map((s,i)=>{
    const base=140+(i+1)*step;
    return {...s,base,points:s.values.map((v,i)=>[160+720*i/(bins.length-1),base-v*Math.min(1.35,step/50)])};
  });
}
