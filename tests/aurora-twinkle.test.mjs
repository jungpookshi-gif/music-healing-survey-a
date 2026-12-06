import test from 'node:test';
import assert from 'node:assert/strict';
import {createStarlight} from '../explore/sky/starlight.js';

const settings = {
  width: 500, height: 500, density: 1, detail: 1, size: 1, brightness: 1,
  glow: 1, twinkle: .8, quality: 'balanced', colorSpeed: 1, bloomSpread: 1,
};
const stars = Array.from({length: 320}, (_, i) => ({p: [20 + i, 40 + i / 2, 0]}));
const project = ([x, y]) => ({x, y, s: 1});

function setup(dust = stars) {
  let marks = [];
  const context = {
    save() {}, restore() {}, beginPath() {}, translate() {}, rotate() {},
    arc(x, y, radius) { this.point = {x, y, radius}; },
    fill() { marks.push({type: 'core', ...this.point, color: this.fillStyle, alpha: this.globalAlpha}); },
    drawImage(sprite, ...rect) { marks.push({type: sprite.height === 96 ? 'bloom' : 'flare', rect, alpha: this.globalAlpha}); },
  };
  const makeCanvas = () => ({getContext: () => ({
    createRadialGradient: () => ({addColorStop() {}}),
    createLinearGradient: () => ({addColorStop() {}}),
    fillRect() {},
  })});
  const draw = createStarlight(context, dust, makeCanvas);
  return (time, overrides, projection = project) => {
    marks = [];
    const count = draw(time, projection, {...settings, ...overrides});
    return {count, marks};
  };
}

const marksOf = (frame, type) => frame.marks.filter(mark => mark.type === type);
const colors = frame => marksOf(frame, 'core').map(mark => mark.color);
const points = frame => marksOf(frame, 'core').filter(mark => mark.color === '#fff');

test('a stationary star changes color and pulses while color speed zero freezes hues only', () => {
  const draw = setup();
  assert.notDeepEqual(colors(draw(0)), colors(draw(3500)));
  const stillHue = draw(0, {colorSpeed: 0});
  const after = draw(3500, {colorSpeed: 0});
  assert.deepEqual(colors(stillHue), colors(after));
  assert.notDeepEqual(points(stillHue).map(p => p.alpha), points(after).map(p => p.alpha));
  assert.deepEqual(points(draw(0)).map(({x, y}) => [x, y]), points(draw(3500)).map(({x, y}) => [x, y]));
});

test('the same lights are projected after camera pan and when quality budget changes', () => {
  const draw = setup();
  const before = points(draw(1000));
  const after = points(draw(1000, {quality: 'high'}, ([x, y]) => ({x: x + 25, y: y + 10, s: 1.5})));
  assert.ok(after.length > before.length);
  assert.deepEqual(after.slice(0, before.length).map(({x, y}) => [x, y]), before.map(({x, y}) => [x + 25, y + 10]));
});

test('bloom spread changes halo extent and keeps the core and flare anchored', () => {
  const draw = setup();
  const regular = draw(500);
  const wide = draw(500, {bloomSpread: 1.8});
  assert.deepEqual(points(wide), points(regular));
  assert.deepEqual(marksOf(wide, 'flare'), marksOf(regular, 'flare'));
  assert.ok(marksOf(wide, 'bloom').every((mark, i) => mark.rect[2] > marksOf(regular, 'bloom')[i].rect[2]));
});

test('Reduced Motion has static marks and Low Power omits bloom and flares', () => {
  const draw = setup();
  assert.deepEqual(draw(0, {twinkle: 0}), draw(3500, {twinkle: 0}));
  const low = draw(0, {quality: 'low'});
  assert.deepEqual(low, draw(3500, {quality: 'low'}));
  assert.equal(low.count, 48);
  assert.ok(low.marks.every(mark => mark.type === 'core'));
});

test('disabled light and off-screen points do not draw', () => {
  const draw = setup();
  assert.equal(draw(0, {brightness: 0}).count, 0);
  assert.equal(draw(0, {}, () => ({x: 550, y: 500, s: 1})).count, 0);
  assert.equal(setup([])(0).count, 0);
});
