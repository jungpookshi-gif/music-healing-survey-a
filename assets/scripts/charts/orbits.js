import {genreColors, orbitColors} from '../design/chart-colors.js';
import {catalogue} from '../i18n/explore.js';

const escape = value => String(value).replace(/[&<>"']/g,char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const circle = (x,y,r,attributes) => `<circle cx="${x}" cy="${y}" r="${r}" ${attributes}/>`;
const ray = (x,y,color) => `<line x1="400" y1="250" x2="${x}" y2="${y}" stroke="${color}" opacity=".24"/>`;
const label = (x,y,value) => `<text x="${x}" y="${y}" text-anchor="middle" class="orbit-label">${escape(value)}</text>`;
const stars = Array.from({length:270},(_,i) =>
  circle((i*137.518)%800,(i*83.17)%510,i%31===0?1.1:.5,`fill="${orbitColors.star}" opacity="${.07+(i%6)*.023}"`)).join('');
const rings = [3,6,8,10].map(n =>
  `<ellipse cx="400" cy="250" rx="${305*n/10}" ry="${193*n/10}" fill="none" class="orbit-grid"/>`).join('');
const plot = content => `<svg viewBox="0 0 800 510" aria-hidden="true">${stars}${rings}${content}</svg>`;
const coordinates = (index,count) => {
  const angle = index * 2 * Math.PI / count - Math.PI / 2;
  return [400 + Math.cos(angle)*268, 250 + Math.sin(angle)*164, angle];
};

export function musicPlot(selected, language) {
  const bodies = catalogue.map(([key,names,shortNames],index) => {
    const color = genreColors[key];
    const [x,y,angle] = coordinates(index,catalogue.length);
    const active = key === selected;
    return `<g class="orbit-planet" data-genre="${key}"><title>${escape(names[language])}</title>` +
      ray(x,y,color) +
      circle(x,y,27,`fill="${color}" opacity="${active?.16:.06}"`) +
      circle(x,y,19,`class="planet-core" fill="${color}" fill-opacity="${active?.34:.16}" stroke="${color}" stroke-width="${active?2:1}"`) +
      circle(x,y,4,`fill="${color}"`) +
      label(400+Math.cos(angle)*320,254+Math.sin(angle)*208,shortNames[language]) + '</g>';
  }).join('');
  return plot(bodies + circle(400,250,44,`fill="${orbitColors.center}" stroke="${orbitColors.gold}"`) + label(400,255,catalogue.length));
}

export function dataPlot(groups, sample) {
  const bodies = groups.map(({key,percent,share,label:genre},i) => {
    const [x,y] = coordinates(i,groups.length);
    const color = (catalogue.some(item => item[0] === key) ? genreColors[key] : null) ?? orbitColors.fallback;
    const radius = 52 * Math.sqrt(percent/100);
    return `<g><title>${escape(genre)} · ${escape(share)}</title>` + ray(x,y,color) +
      circle(x,y,radius,`fill="${color}" fill-opacity=".24" stroke="${color}" stroke-width="1.5"`) +
      label(x,y-7-radius,genre) + label(x,y+5,share) + '</g>';
  }).join('');
  return plot(bodies + circle(400,250,44,`fill="${orbitColors.center}" stroke="${orbitColors.gold}"`) + label(400,255,'n = '+sample));
}
