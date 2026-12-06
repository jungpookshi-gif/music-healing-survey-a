export function createMusicPlayer({audio,resolve,controls,allowed,render,onError}) {
  let tracks=[],index=0,autonext=false,hover=false,generation=0;
  const list=()=>tracks;
  const current=()=>list()[index];
  function stop(){
    generation++;
    audio.pause();
  }
  function play(next){
    const available=list();
    if(!available.length||!allowed())return;
    index=(next+available.length)%available.length;
    const url=resolve(available[index]).audio;
    if(!url){clear();render();return;}
    if(audio.src!==url){stop();audio.src=url;audio.load();}
    const request=++generation;
    audio.play().catch(error=>{
      if(request===generation&&error.name!=='AbortError')onError();
    });
    render();
  }
  function toggle(next){if(next===index&&!audio.paused)stop();else play(next);}
  function clear(){
    stop();
    if(audio.hasAttribute('src')){audio.removeAttribute('src');audio.load();}
  }
  function setTracks(next){
    const activeId=current()?.id;
    const preserved=next.findIndex(track=>track.id===activeId);
    if(preserved<0)clear();
    tracks=next;index=Math.max(0,preserved);
  }
  function setPressed(button,value){button.setAttribute('aria-pressed',String(value));}
  audio.volume=.20;
  for(const event of ['play','pause'])audio.addEventListener(event,render);
  audio.addEventListener('ended',()=>{
    if(autonext&&!audio.loop&&list().length>1){
      const following=list().slice(index+1).concat(list().slice(0,index));
      const next=following.find(track=>resolve(track).audio);
      if(next)play(list().indexOf(next));else render();
    }
    else render();
  });
  controls.previous.onclick=()=>play(index-1);
  controls.next.onclick=()=>play(index+1);
  controls.repeat.onclick=()=>{
    audio.loop=!audio.loop;
    if(audio.loop)autonext=false;
    setPressed(controls.repeat,audio.loop);
    setPressed(controls.autonext,autonext);
  };
  controls.autonext.onclick=()=>{
    autonext=!autonext;
    if(autonext)audio.loop=false;
    setPressed(controls.repeat,audio.loop);
    setPressed(controls.autonext,autonext);
  };
  controls.mute.onclick=()=>{audio.muted=!audio.muted;};
  controls.hover.onclick=()=>{hover=!hover;setPressed(controls.hover,hover);if(!hover)stop();};
  controls.volume.oninput=()=>{audio.volume=Number(controls.volume.value);};
  audio.addEventListener('volumechange',()=>{
    controls.volume.value=String(audio.volume);
    setPressed(controls.mute,audio.muted);
  });
  window.addEventListener('pagehide',stop);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  return {list,current,play,toggle,stop,setTracks,get index(){return index;},get hover(){return hover;}};
}
