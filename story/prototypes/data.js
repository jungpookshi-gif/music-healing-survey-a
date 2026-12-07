import {fetchPublicSummary} from '../../assets/scripts/api/public-summary.js';
import {orbitBands} from './encoding.js';

export async function readPublicStory(signal){
  let transport;
  const summary=await fetchPublicSummary(signal,info=>{transport=info;});
  return {summary,transport,received:new Date(),orbits:orbitBands(summary)};
}

// The v1 public contract has no joint tables. These gaps are explicit per mode.
export const unavailableModes={
  flow:{benefit:'Stress × genre × perceived benefit',time:'Stress × genre × listening time'},
  waves:{age:'Age group × stress distribution',time:'Age group × listening-time distribution',genre:'Genre × stress distribution'},
  resonance:{age:'Age group × genre matrix',culture:'Cultural background × genre matrix',stress:'Stress × genre matrix'},
};
