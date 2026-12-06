// Decorative lights use the same world projection as the map.
const palette = ['#8abfff', '#b6a0ff', '#f7b9f0', '#ffd48c', '#8df4d7', '#e8f3ff'];
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const fract = value => value - Math.floor(value);

function createSprites(color, createCanvas) {
  const bloom = createCanvas();
  bloom.width = bloom.height = 96;
  const paint = bloom.getContext('2d');
  const halo = paint.createRadialGradient(48, 48, 0, 48, 48, 48);
  halo.addColorStop(0, '#ffffff');
  halo.addColorStop(.055, color + 'ee');
  halo.addColorStop(.19, color + '76');
  halo.addColorStop(.46, color + '20');
  halo.addColorStop(1, color + '00');
  paint.fillStyle = halo;
  paint.fillRect(0, 0, 96, 96);

  const flare = createCanvas();
  flare.width = 96;
  flare.height = 3;
  const beam = flare.getContext('2d');
  const feather = beam.createLinearGradient(0, 0, 96, 0);
  feather.addColorStop(0, color + '00');
  feather.addColorStop(.5, color);
  feather.addColorStop(1, color + '00');
  beam.fillStyle = feather;
  beam.fillRect(0, 0, 96, 3);
  return {bloom, flare};
}

function drawCircle(ctx, x, y, radius, color, alpha) {
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

export function createStarlight(ctx, dust, createCanvas = () => document.createElement('canvas')) {
  const sprites = palette.map(color => createSprites(color, createCanvas));
  // Use a stable prefix of the seeded dust so changing detail never relocates the lights.
  const stars = dust.slice(0, 300).map(({p}, index) => ({
    p,
    phase: fract(Math.sin((index + 1) * 127.1) * 43758.5453),
    hero: index % 11 === 0,
  }));

  return function draw(time, project, settings) {
    const {width, height, density, detail, size, brightness, glow, twinkle, quality,
      colorSpeed = 1, bloomSpread = 1} = settings;
    if (brightness <= 0 || !stars.length) return 0;

    const lowPower = quality === 'low';
    const motion = lowPower ? 0 : clamp(twinkle, 0, 1);
    const budget = lowPower ? 48 : quality === 'high' ? 300 : 220;
    const count = Math.min(stars.length, Math.floor(budget * density * detail));
    const seconds = time * .001;
    let drawn = 0;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    for (let index = 0; index < count; index++) {
      const {p, phase, hero} = stars[index];
      const {x, y, s} = project(p);
      if (x < 4 || x > width - 4 || y < 4 || y > height - 4 || !Number.isFinite(s)) continue;

      const cycle = fract(phase + seconds / (3.6 + phase * 5.8));
      const pulse = Math.sin(Math.PI * cycle) ** 10;
      const shimmer = .5 + .5 * Math.sin(seconds * (.8 + phase * 1.05) + index * 2.399963);
      const amp = clamp(.36 + motion * (.25 * shimmer + .60 * pulse), .1, 1);
      const hue = index % palette.length +
        motion * .90 * Math.sin(seconds * colorSpeed * (.28 + phase * .19) + index * 1.618);
      const first = (Math.floor(hue) + palette.length) % palette.length;
      const second = (first + 1) % palette.length;
      const fraction = fract(hue);
      const mix = fraction * fraction * (3 - 2 * fraction);
      const radius = clamp((hero ? 1.65 : .55 + phase * .65) * (1 + .65 * motion * pulse) * s * size, .55, 4);
      const strength = clamp(amp * brightness * (hero ? 1 : .74), 0, .94);

      if (glow > 0 && !lowPower) {
        const spread = radius * (hero ? 12 : 8) * bloomSpread;
        const alpha = clamp(strength * glow * .78, 0, .88);
        ctx.globalAlpha = alpha * (1 - mix);
        ctx.drawImage(sprites[first].bloom, x - spread, y - spread, spread * 2, spread * 2);
        if (mix > .01) {
          ctx.globalAlpha = alpha * mix;
          ctx.drawImage(sprites[second].bloom, x - spread, y - spread, spread * 2, spread * 2);
        }
        if (hero) {
          const ray = radius * (3.2 + motion * pulse * 5);
          const flareAlpha = clamp(strength * .48 * glow, 0, .8);
          ctx.save();
          ctx.translate(x, y);
          ctx.globalAlpha = flareAlpha * (1 - mix);
          ctx.drawImage(sprites[first].flare, -ray, -.4, ray * 2, .8);
          ctx.rotate(Math.PI / 2);
          ctx.drawImage(sprites[first].flare, -.83 * ray, -.4, 1.66 * ray, .8);
          if (mix > .01) {
            ctx.globalAlpha = flareAlpha * mix;
            ctx.drawImage(sprites[second].flare, -.83 * ray, -.4, 1.66 * ray, .8);
            ctx.rotate(-Math.PI / 2);
            ctx.drawImage(sprites[second].flare, -ray, -.4, ray * 2, .8);
          }
          ctx.restore();
        }
      }

      drawCircle(ctx, x, y, radius, palette[first], strength * (1 - mix));
      if (mix > .01) drawCircle(ctx, x, y, radius, palette[second], strength * mix);
      drawCircle(ctx, x, y, Math.max(.35, radius * .31), '#fff', strength * .85);
      drawn++;
    }
    ctx.restore();
    return drawn;
  };
}
