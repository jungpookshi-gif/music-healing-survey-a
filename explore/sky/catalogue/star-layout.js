const goldenAngle = Math.PI * (3 - Math.sqrt(5));

export function starBudget(width, height, detail) {
  return Math.max(4, Math.min(24, Math.floor(width / 55) * Math.floor(height / 95), Math.round(24 * detail)));
}

// View-space collision indexing keeps marks readable under camera rotation.
export function starLayout(count, {width, height, x, y, compact = false}) {
  const spacing = compact ? 24 : 31;
  const edgeX = Math.max(18, width * .07);
  const edgeY = Math.min(150, height * .27);
  const radiusX = Math.max(spacing, Math.min(212, width / 2 - edgeX - 6));
  const radiusY = Math.max(spacing, Math.min(152, (height - 2 * edgeY) / 2));
  const centerX = Math.min(width - edgeX - radiusX, Math.max(edgeX + radiusX, x));
  const centerY = Math.min(height - edgeY - radiusY, Math.max(edgeY + radiusY, y));
  const occupied = new Map(), points = [];
  function available(px, py) {
    const cellX = Math.floor(px / spacing), cellY = Math.floor(py / spacing);
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
      const prev = occupied.get([cellX + dx, cellY + dy].join(':')) || [];
      if (prev.some(p => Math.hypot(p.x - px, p.y - py) < spacing)) return false;
    }
    const key = [cellX, cellY].join(':');
    if (!occupied.has(key)) occupied.set(key, []);
    const point = {x: px, y: py};
    occupied.get(key).push(point);
    points.push(point);
    return true;
  }
  const candidateCount = Math.max(32, count * 5);
  for (let i = 0; i < candidateCount && points.length < count; i++) {
    const t = Math.sqrt((i + 3) / (candidateCount + 3));
    const angle = goldenAngle * i + .25;
    const px = centerX + Math.cos(angle) * t * radiusX;
    const py = centerY + Math.sin(angle) * t * radiusY;
    if (Math.hypot(px - centerX, py - centerY) >= spacing) available(px, py);
  }
  return points;
}
