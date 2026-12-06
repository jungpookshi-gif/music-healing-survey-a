const SAMPLE_MS=4000;
const percentile=(samples,q)=>[...samples].sort((a,b)=>a-b)[Math.ceil(samples.length*q)-1];

export function performanceProbe({start,output,readResources,drawState,t}) {
  let run;
  function finish(message) {
    run=null;
    start.disabled=false;
    if(message)output.textContent=t(message);
  }
  start.addEventListener('click',()=>{
    if(document.hidden||!drawState()){finish('probeUnavailable');return;}
    run={started:performance.now(),last:null,frames:[],draws:[]};
    start.disabled=true;
    output.textContent=t('probeRunning');
  });
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden&&run)finish('probeInterrupted');
  });
  return {
    get active(){return Boolean(run);},
    record(now,drawMs,rendered){
      if(!run)return;
      if(document.hidden||!drawState()){finish('probeInterrupted');return;}
      if(rendered){
        if(run.last!==null)run.frames.push(now-run.last);
        run.last=now;
        run.draws.push(drawMs);
      }
      if(now-run.started<SAMPLE_MS)return;
      if(run.frames.length<8){finish('probeUnavailable');return;}
      const total=run.frames.reduce((sum,value)=>sum+value,0);
      const result={
        frames:run.draws.length,fps:Math.round(1000*run.frames.length/total),
        medianFrameMs:percentile(run.frames,.5),p95FrameMs:percentile(run.frames,.95),
        p95CpuMs:percentile(run.draws,.95), ...readResources()
      };
      const format=value=>Number.isFinite(value)?value.toFixed(1):'—';
      const line=key=>t(key);
      output.textContent=[
        result.renderer+' · '+result.quality,
        'Genres '+result.objects.genres+' · Tracks '+result.objects.tracks+
          ' · Decorative stars '+result.objects.decorativeStars+' · GPU points '+result.objects.gpuPoints+' · Canvas background budget '+result.objects.canvasBackgroundBudget,
        result.frames+' '+line('probeFrames')+' · '+result.fps+' FPS',
        line('probeFrameTime')+' '+format(result.medianFrameMs)+' / '+format(result.p95FrameMs)+' ms',
        line('probeCpuTime')+' '+format(result.p95CpuMs)+' ms',
        line('probeBuffers')+' '+format(result.bufferMiB)+' MiB',
        line('probeHeap')+' '+(Number.isFinite(result.heapMiB)?format(result.heapMiB)+' MiB':line('probeUnsupported'))
      ].join('\n');
      finish();
    }
  };
}
