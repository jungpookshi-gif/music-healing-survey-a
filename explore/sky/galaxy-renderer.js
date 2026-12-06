import {visualDesign} from './design.js';

const vertex = `
attribute vec3 position, color;
attribute float size, alpha, softness;
uniform vec3 center;
uniform vec2 angle, viewport;
uniform float scale, dpi, flatMode, glow;
varying mediump vec3 tint;
varying mediump float opacity, haze;
void main() {
  vec3 p = position - center;
  float cy=cos(angle.x), sy=sin(angle.x), cp=cos(angle.y), sp=sin(angle.y);
  float x=p.x*cy-p.z*sy, z=p.x*sy+p.z*cy;
  float y=p.y*cp-z*sp, depth=p.y*sp+z*cp;
  float perspective=mix(5.0/max(.7,5.0+depth),1.0,flatMode);
  gl_Position=vec4(x*scale*perspective*2.0/viewport.x,y*scale*perspective*2.0/viewport.y-.02,0.,1.);
  gl_PointSize=clamp(size*dpi*perspective,1.,100.);
  tint=color;
  opacity=alpha*mix(1.,glow,softness);
  haze=softness;
}`;
const fragment = `
precision mediump float;
varying mediump vec3 tint;
varying mediump float opacity, haze;
void main() {
  float d=length(gl_PointCoord-vec2(.5))*2.;
  float a=exp(-mix(6.,3.5,haze)*d*d)*(1.-smoothstep(.63,1.,d));
  gl_FragColor=vec4(tint,a*opacity);
}`;

function particles(genres) {
  let seed=57203;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const values=[];
  const add=(point,color,size,alpha,softness)=>values.push(...point,...color,size,alpha,softness);
  const colors=[[.74,.58,.99],[.34,.70,.94],[.46,.82,.73],[.99,.68,.51],[.94,.50,.77]];
  // Interleave layers so automatic detail changes preserve the nebula and the core.
  for(let i=0;i<visualDesign.gpuParticles;i++){
    const arm=i%4, radius=.07+Math.sqrt(rand())*3.45;
    const cloud=i%19===0, background=i%13===0&&!cloud;
    const width=(rand()+rand()+rand()-1.5)*(cloud?.68:.36);
    const a=arm*Math.PI/2+radius*1.48+width;
    let point=[Math.cos(a)*radius,Math.sin(a)*radius*.64,(rand()-.5)*(.48+radius*.10)];
    if(background)point=[(rand()-.5)*11,(rand()-.5)*7,(rand()-.5)*3.4];
    const size=cloud?34+rand()*47:(i%113===0?5.5:1.25+rand()*2.35);
    const alpha=cloud?.014+rand()*.065:(background?.16:.36)+rand()*.29;
    add(point,colors[Math.floor(radius+arm)%colors.length],size,alpha,cloud?1:0);
    if(i%13===0){
      const g=genres[Math.floor(i/13)%genres.length];
      const color=g.c.slice(1).match(/../g).map(n=>Number.parseInt(n,16)/255);
      point=g.p.map(v=>v+(rand()-.5)*.40);
      add(point,color,1.4+rand()*3.4,.16+rand()*.42,0);
    }
  }
  return new Float32Array(values);
}

export function galaxyRenderer(canvas, genres, update, forceCanvas=false) {
  let gl, program, buffer, uniforms, points=0, submitted=0, extension, pendingRestore, version;
  const data=particles(genres);
  const attributes={alpha:true,premultipliedAlpha:false,antialias:false};
  function getContext() {
    if (gl) return gl;
    const modern=canvas.getContext('webgl2',attributes);
    version=modern?'WebGL 2':'WebGL 1';
    return modern||canvas.getContext('webgl',attributes);
  }
  const sourceFor=(source,fragmentShader)=>{
    if(version!=='WebGL 2')return source;
    const translated=source.replace(/\battribute\b/g,'in').replace(/\bvarying\b/g,fragmentShader?'in':'out');
    return '#version 300 es\n'+(fragmentShader
      ? translated.replace('precision mediump float;', 'precision mediump float;\nout vec4 fragColor;').replace('gl_FragColor','fragColor')
      : translated);
  };
  const ready=()=>{
    points=submitted=0;
    if(forceCanvas)return update(false,null,false,'FORCED_CANVAS');
    try {
      gl=getContext();
      if(!gl || gl.isContextLost())return update(false,null,false,'WEBGL_UNAVAILABLE');
      const compile=(type,source)=>{
        const shader=gl.createShader(type);
        if(!shader)throw Error('Could not allocate shader');
        gl.shaderSource(shader,sourceFor(source,type===gl.FRAGMENT_SHADER));
        gl.compileShader(shader);
        if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){const message=gl.getShaderInfoLog(shader);gl.deleteShader(shader);throw Error(message||'Shader compilation failed');}
        return shader;
      };
      program=gl.createProgram();
      const vs=compile(gl.VERTEX_SHADER,vertex),fs=compile(gl.FRAGMENT_SHADER,fragment);
      gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
      gl.deleteShader(vs);gl.deleteShader(fs);
      if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
      gl.useProgram(program);
      buffer=gl.createBuffer();
      if(!buffer)throw Error('Could not allocate particle buffer');
      gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
      gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
      for(const [name,size,offset] of [['position',3,0],['color',3,12],['size',1,24],['alpha',1,28],['softness',1,32]]){
        const index=gl.getAttribLocation(program,name);
        gl.enableVertexAttribArray(index);
        gl.vertexAttribPointer(index,size,gl.FLOAT,false,36,offset);
      }
      uniforms=Object.fromEntries(['center','angle','viewport','scale','dpi','flatMode','glow'].map(name=>[name,gl.getUniformLocation(program,name)]));
      gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
      extension=gl.getExtension('WEBGL_lose_context');
      points=data.length/9;
      const diagnostic=gl.getExtension('WEBGL_debug_renderer_info');
      update(true, diagnostic ? gl.getParameter(diagnostic.UNMASKED_RENDERER_WEBGL) : null, Boolean(extension),'SHADERS_LINKED',version);
    } catch(error) {
      if(gl&&buffer)gl.deleteBuffer(buffer);
      if(gl&&program)gl.deleteProgram(program);
      points=submitted=0;
      update(false,null,false,'WEBGL_INITIALIZATION_FAILED',version,error.message);
      console.warn('Galaxy WebGL initialization:',error.message);
    }
  };
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();
    points=submitted=0;
    update(false,null,false,'CONTEXT_LOST',version);
    if(pendingRestore)window.setTimeout(()=>extension?.restoreContext(),650);
  });
  canvas.addEventListener('webglcontextrestored',()=>{pendingRestore=false;ready()});
  ready();
  return {
    objectCount(){return submitted;},
    bufferBytes(){return data.byteLength+(points?data.byteLength+canvas.width*canvas.height*4:0);},
    draw(view) {
      if(!points || gl.isContextLost())return;
      const {width,height,dpi,center,angle,scale,flat,glow,density,detail}=view;
      const w=Math.round(width*dpi),h=Math.round(height*dpi);
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
      gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(program);
      gl.uniform3f(uniforms.center,...center);gl.uniform2f(uniforms.angle,...angle);
      gl.uniform2f(uniforms.viewport,width,height);gl.uniform1f(uniforms.scale,scale);
      gl.uniform1f(uniforms.dpi,dpi);gl.uniform1f(uniforms.flatMode,Number(flat));gl.uniform1f(uniforms.glow,glow);
      submitted=Math.floor(points*density*detail);
      gl.drawArrays(gl.POINTS,0,submitted);
    },
    testRestore() {
      if(!points||!extension)return false;
      pendingRestore=true;
      extension.loseContext();
      return true;
    },
  };
}
