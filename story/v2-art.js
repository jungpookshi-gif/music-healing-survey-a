const palette = ['#55d8ea','#a695ff','#ec73aa','#f4bd68','#7fe4b5','#8baaf7'];

export function paintV2(svg, key, panel, precision, chart) {
  const {add,text,label,share,fmt,groupName,term}=chart;
  const layer=add(svg,'g',{'data-v2-chart':key});
  function item(tag, attrs, description) {
    const node=add(layer,tag,{...attrs,class:'story-mark',tabindex:0,role:'img','aria-label':description});
    add(node,'title',{},description);
    return node;
  }
  const valuesInOrder=(group,columns)=>columns.map(label=>group.values.find(value=>value.label===label));

  function groupLabel(x,y,value,max=21,attrs={}) {
    const content=groupName(value);
    const words=content.split(/\s+/);
    let line='';
    const lines=[];
    for (const word of words) {
      if (line && line.length+word.length+1>max) { lines.push(line);line=''; }
      line+=(line?' ':'')+word;
    }
    lines.push(line);
    const node=text(layer,x,y,'',{'font-size':11,...attrs});
    lines.forEach((part,i)=>add(node,'tspan',{x,dy:i?13:0},part));
  }

  function heatmap(groups) {
    const columns=groups[0].values.map(value => value.label);
    const width=Math.min(143,325/columns.length);
    columns.forEach((value,i)=>groupLabel(174+i*width+(width-5)/2,60,value));
    groups.forEach((group,g)=>{
      const y=104+g*Math.min(81,272/groups.length);
      groupLabel(160,y+24,group.label,21,{'text-anchor':'end'});
      valuesInOrder(group,columns).forEach((value,i)=>{
        const x=174+i*width;
        const description=groupName(group.label)+' · '+groupName(value.label)+' · '+share(value.percent);
        item('rect',{x,y,width:width-5,height:53,rx:5,fill:'#6d8fe2','fill-opacity':0.12+value.percent*.0075},description);
        text(layer,x+(width-5)/2,y+31,share(value.percent),{'pointer-events':'none'});
      });
    });
  }
  function matrixNetwork(groups) {
    const left=groups.map((group,i)=>({label:group.label,x:138,y:158+i*115}));
    const right=groups[0].values.map((value,i)=>({label:value.label,x:382,y:158+i*115}));
    add(layer,'ellipse',{cx:260,cy:222,rx:173,ry:137,fill:'none',stroke:'#496786','stroke-dasharray':'4 7'});
    for(const [i,group] of groups.entries()) for(const [j,value] of valuesInOrder(group,right.map(node=>node.label)).entries()) {
      if(value.percent===0)continue;
      const a=left[i],b=right[j];
      item('path',{d:`M${a.x} ${a.y} Q260 ${222+(i===j?0:(i-j)*48)} ${b.x} ${b.y}`,fill:'none',
        stroke:palette[i],'stroke-opacity':.65,'stroke-width':value.percent*.28},
      groupName(group.label)+' · '+groupName(value.label)+' · '+share(value.percent));
    }
    for(const [i,node] of [...left,...right].entries()) {
      add(layer,'circle',{cx:node.x,cy:node.y,r:7,fill:palette[i]});
      groupLabel(node.x,node.y+26,node.label);
    }
  }
  function resonanceChord(groups) {
    const center = [260,222], radius=148;
    const point = (degrees,length=radius)=>{
      const angle=degrees*Math.PI/180;
      return [center[0]+Math.cos(angle)*length,center[1]+Math.sin(angle)*length];
    };
    const groupAngles = [210,150], purposeAngles = [330,30];
    const purposeColumns=groups[0].values.map(value=>value.label);
    add(layer,'circle',{cx:center[0],cy:center[1],r:radius,fill:'none',stroke:'#466282','stroke-dasharray':'4 7'});
    groups.forEach((group,i)=>{
      const a=point(groupAngles[i]);
      valuesInOrder(group,purposeColumns).forEach((entry,j)=>{
        if(entry.percent===0)return;
        const b=point(purposeAngles[j]);
        item('path',{
          d:`M${a.join(' ')} Q${center.join(' ')} ${b.join(' ')}`, fill:'none',
          stroke:palette[i], 'stroke-opacity':.68, 'stroke-width':entry.percent*.24
        },groupName(group.label)+' · '+groupName(entry.label)+' · '+share(entry.percent)
          +' · '+term('groupSample')+' '+fmt(group.sample));
      });
    });
    const nodes = [
      ...groups.map((row,i)=>({label:row.label,angle:groupAngles[i],color:palette[i]})),
      ...groups[0].values.map((row,i)=>({label:row.label,angle:purposeAngles[i],color:palette[i+3]}))
    ];
    nodes.forEach(node=>{
      const [x,y]=point(node.angle);
      const [,labelY]=point(node.angle,radius+35);
      add(layer,'circle',{cx:x,cy:y,r:7,fill:node.color});
      groupLabel(x,labelY,node.label,20,{fill:node.color});
    });
    text(layer,131,43,term('stageGenre'),{'font-size':13});
    text(layer,389,43,term('stagePurpose'),{'font-size':13});
  }
  function ridges(groups) {
    const x0=159, width=306/groups[0].values.length;
    const columns=groups[0].values.map(value=>value.label);
    groups[0].values.forEach((value,i)=>label(layer,x0+i*width+width/2,400,groupName(value.label)));
    groups.forEach((group,i)=>{
      const baseline=145+i*106;
      const values=valuesInOrder(group,columns);
      const outline=values.map((value,j)=>`L${x0+j*width},${baseline-value.percent*.80} h${width}`).join(' ');
      add(layer,'path',{d:`M${x0},${baseline} ${outline} V${baseline} Z`,fill:palette[i],'fill-opacity':.36,
        stroke:palette[i],'stroke-width':2});
      text(layer,135,baseline-10,groupName(group.label),{'text-anchor':'end','font-size':11});
      values.forEach((value,j)=>{
        const x=x0+j*width+width/2,y=baseline-value.percent*.8;
        text(layer,x,y-10,share(value.percent),{'font-size':11});
        item('circle',{cx:x,cy:y,r:4,fill:palette[i]},groupName(group.label)+' · '+groupName(value.label)+' · '+share(value.percent));
      });
    });
  }
  function flow() {
    const scale=2.25;
    const total=panel.rows.reduce((sum,row)=>sum+row.percent,0);
    const columns=[
      {key:'stress',x:70,title:term('stageStress')},
      {key:'genre',x:260,title:term('stageGenre')},
      {key:'purpose',x:450,title:term('stagePurpose')}
    ].map(col=>{
      const groups=[...new Set(panel.rows.map(row=>row[col.key]))];
      let y=68+Math.max(0,(310-total*scale-(groups.length-1)*14)/2);
      const positions=new Map(groups.map(group=>{
        const width=panel.rows.filter(row=>row[col.key]===group).reduce((sum,row)=>sum+row.percent*scale,0);
        const box={top:y,next:y,width};
        y+=width+14;
        return [group,box];
      }));
      return {...col,positions};
    });
    const defs=add(layer,'defs',{});
    panel.rows.filter(row=>row.percent>0).forEach((row,i)=>{
      const width=row.percent*scale;
      const coords=columns.map(col=>{
        const pos=col.positions.get(row[col.key]);
        const y=pos.next+width/2;
        pos.next+=width;
        return [col.x,y];
      });
      const shade=palette[[...columns[0].positions.keys()].indexOf(row.stress)];
      const end=palette[3+[...columns[2].positions.keys()].indexOf(row.purpose)];
      const gradient=add(defs,'linearGradient',{id:'v2-ribbon-'+i});
      add(gradient,'stop',{offset:'0%', 'stop-color':shade});
      add(gradient,'stop',{offset:'100%', 'stop-color':end});
      const [a,b,c]=coords;
      item('path',{d:`M${a.join(',')} C165,${a[1]} 165,${b[1]} ${b.join(',')} S355,${c[1]} ${c.join(',')}`,
        fill:'none',stroke:'url(#v2-ribbon-'+i+')','stroke-width':width,'stroke-opacity':.62},
      [row.stress,row.genre,row.purpose].map(groupName).join(' · ')+' · '+share(row.percent));
    });
    columns.forEach(col=>{
      text(layer,col.x,40,col.title,{'font-size':14});
      for(const [value,pos] of col.positions) {
        add(layer,'rect',{x:col.x-3,y:pos.top,width:6,height:pos.width,rx:2,fill:'#e3ecfa'});
        groupLabel(col.x,pos.top+pos.width+11,value,19,{'font-size':10});
      }
    });
  }
  function ranked(rows,isMean=false) {
    const height=Math.min(52,370/rows.length);
    rows.forEach((row,i)=>{
      const y=38+i*height;
      const max=isMean?10:100;
      const value=isMean?row.mean:row.percent;
      const metric=isMean?fmt(value,1)+' / 10':share(value);
      text(layer,25,y,groupName(row.label),{'text-anchor':'start','font-size':12});
      add(layer,'rect',{x:25,y:y+8,width:386,height:9,rx:4,fill:'#263956'});
      if(value>0)item('rect',{x:25,y:y+8,width:386*value/max,height:9,rx:4,fill:palette[i%palette.length]},
        groupName(row.label)+' · '+metric);
      text(layer,495,y+15,metric,{'text-anchor':'end','font-size':12});
    });
  }
  function purposeRings() {
    const cx=260, cy=215;
    const spacing=Math.min(29,145/Math.max(1,panel.rows.length-1));
    panel.rows.forEach((row,i)=>{
      const r=52+i*spacing, color=palette[i%palette.length];
      add(layer,'circle',{cx,cy,r,fill:'none',stroke:color,'stroke-opacity':.19,'stroke-width':9});
      const description=groupName(row.label)+' · '+share(row.percent);
      if(row.percent===100) {
        item('circle',{cx,cy,r,fill:'none',stroke:color,'stroke-width':9},description);
      } else if(row.percent>0) {
        const a=row.percent/100*2*Math.PI-Math.PI/2;
        const end=[cx+r*Math.cos(a),cy+r*Math.sin(a)];
        const path=['M',cx,cy-r,'A',r,r,0,row.percent>50?1:0,1,...end].join(' ');
        item('path',{d:path,fill:'none',stroke:color,'stroke-width':9,'stroke-linecap':'round'},description);
      }
      text(layer,cx+10,cy-r+3,String(i+1),{'text-anchor':'start','font-size':10,fill:'#e6efff'});
      const y=427+i%2*14, x=88+Math.floor(i/2)*112;
      text(layer,x,y,String(i+1)+' · '+share(row.percent),{'font-size':11,fill:color});
    });
  }
  function emotionRadar() {
    const center=[260,222],radius=142;
    const point=(i,r)=>[center[0]+r*Math.sin(i*Math.PI/3),center[1]-r*Math.cos(i*Math.PI/3)];
    const outline=r=>panel.rows.map((_,i)=>point(i,r).join(',')).join(' ');
    for(const share of [.25,.5,.75,1])add(layer,'polygon',{points:outline(radius*share),fill:'none',stroke:'#426085'});
    const polygons=panel.rows.map((row,i)=>point(i,radius*row.mean/10).join(',')).join(' ');
    add(layer,'polygon',{points:polygons,fill:'#8088f9','fill-opacity':.35,stroke:'#a8b0ff','stroke-width':3});
    panel.rows.forEach((row,i)=>{
      const [cx,cy]=point(i,radius*row.mean/10);
      const [lx,ly]=point(i,radius+27);
      item('circle',{cx,cy,r:5,fill:palette[i]},groupName(row.label)+' · '+fmt(row.mean,1));
      text(layer,lx,ly,groupName(row.label),{'font-size':10});
    });
  }
  if(key==='flow') {
    if(!precision)flow();
    else ranked(panel.rows.map(row=>({...row,label:[row.stress,row.genre,row.purpose].map(groupName).join(' · ')})));
  } else if(key==='purpose'&&!precision) {
    purposeRings();
  } else if(key==='emotion') {
    if(precision)ranked(panel.rows,true);
    else emotionRadar();
  } else if(panel.rows[0]?.values) {
    if(key==='generation'&&!precision)ridges(panel.rows);
    else if(key==='culture'&&!precision)matrixNetwork(panel.rows);
    else if(key==='resonance'&&!precision)resonanceChord(panel.rows);
    else heatmap(panel.rows);
  } else {
    ranked(panel.rows);
  }
  return svg;
}
