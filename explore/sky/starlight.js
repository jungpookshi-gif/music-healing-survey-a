const palette = ['#a4c8ff', '#c2a5ff', '#ffd484', '#84f3d4', '#ffa6d9', '#f2f6ff'];

function bloomSprite(color) {
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 48;
  const ctx = sprite.getContext('2d');
  const gradient = ctx.createRadialGradient(24, 24, 0, 24, 24, 24);
  gradient.addColorStop(0, color + 'ac');
  gradient.addColorStop(.28, color + '42');
  gradient.addColorStop(1, color + '00');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 48, 48);
  return sprite;
}

export function createStarlight(ctx, dust) {
  const sprites = palette.map(bloomSprite);
  return function draw(time, project, settings) {
    const {width, height, density, detail, size, brightness, glow, twinkle, quality} = settings;
    if (brightness <= 0) return 0;
    const budget = quality === 'low' ? 32 : 104;
    const count = Math.min(dust.length, Math.floor(budget * density * detail));
    let drawn = 0;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < count; i++) {
      const star = dust[(i * 23) % dust.length];
      const p = project(star.p);
      if (p.x < 6 || p.x > width - 6 || p.y < 6 || p.y > height - 6) continue;
      const colorIndex = i % palette.length;
      const twinkleWave = Math.sin(time * .001 * (.5 + (i % 7) * .10) + i * 2.39996);
      const wave = .62 + .36 * twinkle * twinkleWave;
      const strength = Math.min(.92, (.20 + .60 * wave) * brightness);
      const radius = Math.max(.8, Math.min(4.6, (1.05 + wave * 1.48) * p.s * size));
      if (glow > 0 && quality !== 'low') {
        const spread = 6 * radius;
        ctx.globalAlpha = Math.min(.8, strength * .62 * glow);
        ctx.drawImage(sprites[colorIndex], p.x - spread, p.y - spread, spread * 2, spread * 2);
      }
      ctx.globalAlpha = strength;
      ctx.fillStyle = palette[colorIndex];
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = strength * .88;
      ctx.fillStyle = '#fff';
      ctx.fillRect(p.x - .45, p.y - .45, .9, .9);
      if (quality !== 'low' && i % 6 === 0 && glow > 0) {
        const ray = radius * (2.6 + wave);
        ctx.globalAlpha = strength * .42 * Math.min(1, glow);
        ctx.strokeStyle = palette[colorIndex];
        ctx.lineWidth = .65;
        ctx.beginPath();
        ctx.moveTo(p.x - ray, p.y);
        ctx.lineTo(p.x + ray, p.y);
        ctx.moveTo(p.x, p.y - ray * .8);
        ctx.lineTo(p.x, p.y + ray * .8);
        ctx.stroke();
      }
      drawn++;
    }
    ctx.restore();
    return drawn;
  };
}
