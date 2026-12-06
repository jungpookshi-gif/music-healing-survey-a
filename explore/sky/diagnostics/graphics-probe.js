const attributes={alpha:false,antialias:false,preserveDrawingBuffer:true};

function drawPixel(gl, type) {
  const modern=type==='webgl2';
  const prefix=modern?'#version 300 es\n':'';
  const sources=[
    [gl.VERTEX_SHADER, prefix+'void main(){gl_Position=vec4(0.,0.,0.,1.);gl_PointSize=3.;}'],
    [gl.FRAGMENT_SHADER, prefix+'precision mediump float;'+(modern?'out vec4 result;':'')+
      'void main(){'+(modern?'result':'gl_FragColor')+'=vec4(0.,1.,0.,1.);}']
  ];
  const program=gl.createProgram(), shaders=[];
  try {
    for(const [type,source] of sources){
      const shader=gl.createShader(type);
      shaders.push(shader);
      gl.shaderSource(shader,source);gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader)||'compile failed');
      gl.attachShader(program,shader);
    }
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program)||'link failed');
    gl.viewport(0,0,8,8);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program);gl.drawArrays(gl.POINTS,0,1);
    const pixel=new Uint8Array(4);
    gl.readPixels(4,4,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
    return {shader:'PASS',draw:pixel[1]===255&&gl.getError()===gl.NO_ERROR?'PASS':'FAIL',pixel:[...pixel]};
  } finally {
    for(const shader of shaders)gl.deleteShader(shader);
    gl.deleteProgram(program);
  }
}

function lifecycle(canvas,extension) {
  if(!extension)return Promise.resolve('BLOCKED (WEBGL_lose_context unavailable)');
  return new Promise(resolve=>{
    const controller=new AbortController();
    let lost=false;
    const finish=state=>{clearTimeout(timeout);controller.abort();resolve(state);};
    const timeout=setTimeout(()=>finish('FAIL (loss or restoration timed out)'),3500);
    const options={signal:controller.signal};
    canvas.addEventListener('webglcontextlost',event=>{
      event.preventDefault();lost=true;setTimeout(()=>extension.restoreContext(),160);
    },options);
    canvas.addEventListener('webglcontextrestored',()=>finish(lost?'PASS':'FAIL'),options);
    extension.loseContext();
  });
}

export async function probeContext(type,{loss=false}={}) {
  const strictCanvas=document.createElement('canvas'), canvas=document.createElement('canvas');
  canvas.width=canvas.height=8;
  let creationError='';
  canvas.addEventListener('webglcontextcreationerror',event=>{creationError=event.statusMessage||'Creation error';});
  try{
    const gl=canvas.getContext(type,attributes);
    if(!gl)return {type,context:'BLOCKED',creationError:creationError||'Context returned null'};
    const strict=strictCanvas.getContext(type,{...attributes,failIfMajorPerformanceCaveat:true});
    strict?.getExtension('WEBGL_lose_context')?.loseContext();
    const renderer=gl.getExtension('WEBGL_debug_renderer_info');
    const result={
      type,context:'PASS',performanceCaveatCheck:strict?'strict context available':'strict context unavailable',
      renderer:renderer?gl.getParameter(renderer.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER),
      ...drawPixel(gl,type)
    };
    const extension=gl.getExtension('WEBGL_lose_context');
    if(loss){
      result.contextRecovery=await lifecycle(canvas,extension);
      if(result.contextRecovery==='PASS')result.restoredDraw=drawPixel(gl,type).draw;
    }
    extension?.loseContext();
    return result;
  }catch(error){return {type,context:'FAIL',message:error.message,creationError};}
}

export function deviceContext() {
  return {browser:navigator.userAgent,platform:navigator.userAgentData?.platform||navigator.platform,
    viewport:[innerWidth,innerHeight],devicePixelRatio,touchPoints:navigator.maxTouchPoints,
    reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches};
}
