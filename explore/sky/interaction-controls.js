export function bindSkyInteraction(canvas, actions) {
  const pointers=new Map();
  let start,pinch=0,moved=false;
  const distance=()=>{
    const [a,b]=[...pointers.values()];
    return a&&b?Math.hypot(a.x-b.x,a.y-b.y):0;
  };
  const local=event=>{
    const rect=canvas.getBoundingClientRect();
    return [event.clientX-rect.left,event.clientY-rect.top];
  };
  canvas.addEventListener('wheel',event=>{
    if(!actions.enabled())return;
    event.preventDefault();
    actions.zoom(Math.exp(-event.deltaY*.0015));
  },{passive:false});
  canvas.addEventListener('pointerdown',event=>{
    if(!actions.enabled())return;
    canvas.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
    if(pointers.size===1){start=pointers.get(event.pointerId);moved=false;}
    else{pinch=distance();moved=true;}
    actions.begin();
    canvas.classList.add('drag');
  });
  canvas.addEventListener('pointermove',event=>{
    const old=pointers.get(event.pointerId);
    if(!old){
      if(actions.enabled()&&event.pointerType==='mouse')actions.hover(...local(event));
      return;
    }
    pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
    if(pointers.size>1){
      const current=distance();
      if(pinch>0)actions.zoom(current/pinch);
      pinch=current;moved=true;return;
    }
    if(Math.hypot(event.clientX-start.x,event.clientY-start.y)>5)moved=true;
    if(moved)actions.drag(event.clientX-old.x,event.clientY-old.y,event.shiftKey);
  });
  function release(event){
    if(!pointers.has(event.pointerId))return;
    pointers.delete(event.pointerId);
    if(pointers.size){moved=true;pinch=distance();return;}
    canvas.classList.remove('drag');
    if(!moved&&event.type==='pointerup')actions.select(...local(event));
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,release);
  canvas.addEventListener('pointerleave',actions.leave);
  canvas.addEventListener('keydown',event=>{
    if(!actions.enabled())return;
    const commands={
      ArrowLeft:()=>actions.keyRotate(-.15,0),ArrowRight:()=>actions.keyRotate(.15,0),
      ArrowUp:()=>actions.keyRotate(0,-.12),ArrowDown:()=>actions.keyRotate(0,.12),
      '+':()=>actions.zoom(1.2),'=':()=>actions.zoom(1.2),'-':()=>actions.zoom(1/1.2),
      Enter:actions.focus,Home:actions.reset,Escape:actions.reset,
      ' ':actions.togglePlayer,f:actions.fullscreen,m:actions.mute
    };
    const command=commands[event.key]??commands[event.key.toLowerCase()];
    if(command){event.preventDefault();command();}
  });
  return {get moving(){return pointers.size>0;}};
}
