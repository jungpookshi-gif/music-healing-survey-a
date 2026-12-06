// Aurora twinkle — original decorative layer, independent of catalogue and research counts.
const palette = ["#8abfff","#b6a0ff","#f7b9f0","#ffd48c","#8df4d7","#e8f3ff"];

export function createStarlight(ctx,dust,createCanvas=()=>document.createElement('canvas')){
 const sprites=palette.map(color=>{
  const sprite=createCanvas();sprite.width=sprite.height=96;
  const p=sprite.getContext('2d'),g=p.createRadialGradient(48,48,0,48,48,48);
  g.addColorStop(0,'#ffffff');g.addColorStop(.055,color+'ee');g.addColorStop(.19,color+'76');g.addColorStop(.46,color+'20');g.addColorStop(1,color+'00');
  p.fillStyle=g;p.fillRect(0,0,96,96);return sprite;
 });
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const fract=x=>x-Math.floor(x);
 const smooth=x=>x*x*(3-2*x);
 return function draw(time,project,settings){
  const {width,height,density,detail,size,brightness,glow,twinkle,quality}=settings;
  if(brightness<=0||!dust.length)return 0;
  const motion=quality==='low'?0:clamp(twinkle,0,1.5);
  const budget=quality==='low'?48:quality==='high'?300:220;
  const count=Math.min(dust.length,Math.floor(budget*density*detail));
  let drawn=0;
  ctx.save();ctx.globalCompositeOperation='screen';
  for(let i=0;i<count;i++){
   const star=dust[Math.floor(i*dust.length/count)],p=project(star.p);
   if(p.x<4||p.x>width-4||p.y<4||p.y>height-4||!Number.isFinite(p.s))continue;
   const seed=fract(Math.sin((i+1)*127.1)*43758.5453);
   const phase=fract(seed+time*.001/(3.6+seed*5.8));
   const pulse=Math.pow(Math.max(0,Math.sin(Math.PI*phase)),10);
   const shimmer=.5+.5*Math.sin(time*.001*(.8+seed*1.05)+i*2.399963);
   const amp=clamp(.36+motion*(.25*shimmer+.60*pulse),.1,1);
   const hue=(i%palette.length)+motion*.90*Math.sin(time*.001*(.28+seed*.19)+i*1.618);
   const a=((Math.floor(hue)%palette.length)+palette.length)%palette.length;
   const b=(a+1)%palette.length,mix=smooth(fract(hue));
   const hero=i%11===0;
   const radius=clamp((hero?1.65:.55+seed*.65)*(1+.65*motion*pulse)*p.s*size,.55,4);
   const strength=clamp(amp*brightness*(hero?1:.74),0,.94);
   if(glow>0&&quality!=='low'){
    const r=radius*(hero?12:8),alpha=clamp(strength*glow*.78,0,.88);
    ctx.globalAlpha=alpha*(1-mix);ctx.drawImage(sprites[a],p.x-r,p.y-r,r*2,r*2);
    if(mix>.01){ctx.globalAlpha=alpha*mix;ctx.drawImage(sprites[b],p.x-r,p.y-r,r*2,r*2);}
   }
   ctx.globalAlpha=strength*(1-mix);ctx.fillStyle=palette[a];ctx.beginPath();ctx.arc(p.x,p.y,radius,0,Math.PI*2);ctx.fill();
   if(mix>.01){ctx.globalAlpha=strength*mix;ctx.fillStyle=palette[b];ctx.beginPath();ctx.arc(p.x,p.y,radius,0,Math.PI*2);ctx.fill();}
   ctx.globalAlpha=strength*.85;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(p.x,p.y,Math.max(.35,radius*.31),0,Math.PI*2);ctx.fill();
   if(hero&&quality!=='low'&&glow>0){
    const ray=radius*(3.2+motion*pulse*5);
    const g=ctx.createLinearGradient(p.x-ray,p.y,p.x+ray,p.y);
    g.addColorStop(0,palette[a]+'00');g.addColorStop(.5,palette[a]);g.addColorStop(1,palette[a]+'00');
    ctx.globalAlpha=clamp(strength*.48*glow,0,.8);ctx.strokeStyle=g;ctx.lineWidth=.65;
    ctx.beginPath();ctx.moveTo(p.x-ray,p.y);ctx.lineTo(p.x+ray,p.y);ctx.stroke();
    const v=ctx.createLinearGradient(p.x,p.y-ray,p.x,p.y+ray);
    v.addColorStop(0,palette[b]+'00');v.addColorStop(.5,palette[b]);v.addColorStop(1,palette[b]+'00');
    ctx.strokeStyle=v;ctx.beginPath();ctx.moveTo(p.x,p.y-ray);ctx.lineTo(p.x,p.y+ray);ctx.stroke();
   }
   drawn++;
  }
  ctx.restore();return drawn;
 };
}
