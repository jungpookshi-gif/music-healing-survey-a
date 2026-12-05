export function createMusicPlayer({audio,tracks,controls,allowed,render,onError}) {
  let system=null,index=0,autonext=false,hover=false,generation=0;
  const list=()=>system?tracks.filter(track=>track.genre===system):[];
  const current=()=>list()[index];
  function stop(){
    generation++;
    audio.pause();
  }
  function play(next){
    const available=list();
    if(!available.length||!allowed())return;
    index=(next+available.length)%available.length;
    const url=new URL(available[index].file,import.meta.url).href;
    if(audio.src!==url){stop();audio.src=url;audio.load();}
    const request=++generation;
    audio.play().catch(error=>{
      if(request===generation&&error.name!=='AbortError')onError();
    });
    render();
  }
  function toggle(next){if(next===index&&!audio.paused)stop();else play(next);}
  function setSystem(key){
    if(key===system)return;
    stop();
    if(audio.hasAttribute('src')){audio.removeAttribute('src');audio.load();}
    system=key;index=0;
  }
  function setPressed(button,value){button.setAttribute('aria-pressed',String(value));}
  audio.volume=.20;
  for(const event of ['play','pause'])audio.addEventListener(event,render);
  audio.addEventListener('ended',()=>{
    if(autonext&&!audio.loop&&list().length>1)play(index+1);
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
  return {list,current,play,toggle,stop,setSystem,get index(){return index;},get hover(){return hover;}};
}
