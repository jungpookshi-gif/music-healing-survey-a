import {visualDesign} from './design.js';
export const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
export const viewportScale=(width,height,zoom)=>Math.min(width/4.9,height/3.9)*zoom;

export function projectPoint(point, {center,yaw,pitch,flat,width,height,zoom}) {
  const [x,y,z]=point.map((value,index)=>value-center[index]);
  const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
  const xx=x*cy-z*sy, zz=x*sy+z*cy, yy=y*cp-zz*sp,depth=y*sp+zz*cp;
  const perspective=flat?1:5/Math.max(.7,5+depth);
  const scale=viewportScale(width,height,zoom)*perspective;
  return {x:width*.5+xx*scale,y:height*.51-yy*scale,z:depth,s:perspective};
}

export function cameraEase(elapsed,reduced) {
  return reduced?1:1-Math.exp(-elapsed/visualDesign.camera.inertiaMs);
}

export function panInView(center, dx, dy, scale, yaw, pitch) {
  const x=-dx/scale,y=dy/scale;
  return [
    center[0]+x*Math.cos(yaw)+y*Math.sin(pitch)*Math.sin(yaw),
    center[1]+y*Math.cos(pitch),
    center[2]-x*Math.sin(yaw)+y*Math.sin(pitch)*Math.cos(yaw),
  ];
}
