// Lighting and camera values affect decorative scenery only.
export const visualDesign = {
  nebulaColors: ['#965aff','#37aade','#36bc9f','#d6a256','#d8679c'],
  dustCount: {compact:1500,desktop:3200},
  nebulaCount: 94,
  gpuParticles: 12200,
  camera: {yaw:-.12,pitch:.12,zoom:1,zoomMin:.65,zoomMax:3.4,inertiaMs:105,journeyMs:4600},
  star: {size:1, glow:1, density:1, nebula:1, brightness:1, twinkle:.65, colorSpeed:1, bloomSpread:1},
};

const presets = {
  high: {name:'high', detail:1, dpr:2, fpsCap:0},
  balanced: {name:'balanced',detail:.68,dpr:1.5,fpsCap:0},
  low: {name:'low',detail:.4,dpr:1.1,fpsCap:30},
};

export function resolveQuality(choice, compact, device, autoDetail) {
  if (Object.hasOwn(presets,choice)) return presets[choice];
  const modest = compact || (device.deviceMemory > 0 && device.deviceMemory <= 4) ||
    (device.hardwareConcurrency > 0 && device.hardwareConcurrency <= 4);
  return { name:'auto', detail:Math.min(autoDetail,modest?.68:1), dpr:modest?1.4:1.8, fpsCap:modest?45:0 };
}
