// Draws a piece: its look (colour, stripes, cloth, print) laid on the fixed shape of its form, then shaded by the shape's folds.
// look = { color: '#rrggbb', stripes: [[from, to, '#hex'], ...], cloth: { img, w }, print: { img, x, y, w } }, all but color optional.
// Places are fractions: stripes of the garment's height from the collar, print and cloth of its whole width (print.y of its height).
const Paint = (() => {
  const shapes = new Map(), pictures = new Map(), done = new Map();
  const load = (src) => { if (!pictures.has(src)) pictures.set(src, new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { pictures.delete(src); no(new Error('picture')); }; i.src = src; })); return pictures.get(src); };
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d', { willReadFrequently: true })]; };
  const LIN = new Float32Array(256), OUT = new Uint8ClampedArray(4096);
  for (let i = 0; i < 256; i++) { const v = i / 255; LIN[i] = v > 0.04045 ? ((v + 0.055) / 1.055) ** 2.4 : v / 12.92; }
  for (let i = 0; i < 4096; i++) { const v = i / 4095; OUT[i] = 255 * (v > 0.0031308 ? 1.055 * v ** (1 / 2.4) - 0.055 : 12.92 * v); }
  const LIGHT = Float32Array.from({ length: 256 }, (_, i) => (i / 150) ** 1.9), DEEP = LIGHT.map((v) => v ** 1.35), SHEEN = LIGHT.map((v) => 0.007 * v ** 2.2);
  async function shape(form, big) {
    const key = form + (big ? '' : '/s');
    if (!shapes.has(key)) shapes.set(key, load(`forms/${big ? '' : 's/'}${form}.webp`));
    return shapes.get(key);
  }
  function bands(g, list, W, H, from = 0) { for (const [a, b, c] of list) { g.fillStyle = c; g.fillRect(-W, a * H - from, W * 3, Math.max(1, (b - a) * H + 0.4)); } }
  function patch(g, im, size, W, H) { const h = size * im.height / im.width; for (let i = -2; i * size < W * 1.6; i++) for (let k = -2; k * h < H * 1.4; k++) { g.save(); g.translate((i + (i & 1)) * size, (k + (k & 1)) * h); g.scale(i & 1 ? -1 : 1, k & 1 ? -1 : 1); g.drawImage(im, 0, 0, size + 0.6, h + 0.6); g.restore(); } }
  async function paint(p, size) {
    const F = FORMS[p.form], big = size > 270, [im, cloth, print] = await Promise.all([shape(p.form, big), p.cloth && load(p.cloth.img).catch(() => null), p.print && load(p.print.img).catch(() => null)]);
    const k = Math.min(1, size / Math.max(im.width, im.height)), W = Math.max(1, Math.round(im.width * k)), H = Math.max(1, Math.round(im.height * k)), [c, g] = sheet(W, H), [, m] = sheet(W, H);
    m.imageSmoothingQuality = 'high'; m.drawImage(im, 0, 0, W, H); const S = m.getImageData(0, 0, W, H), s = S.data;
    g.imageSmoothingQuality = 'high'; g.fillStyle = p.color; g.fillRect(0, 0, W, H);
    const fill = (from) => { if (cloth) patch(g, cloth, p.cloth.w * W, W, H); if (p.stripes) bands(g, p.stripes, W, H, from); };
    if (cloth || p.stripes) {
      fill(0);
      if (F.sleeve) { // the pattern follows each sleeve
        const [ax, ay, sx, sy, deg, ex, ey] = F.sleeve;
        for (const side of [1, -1]) {
          g.save(); if (side < 0) { g.translate(W, 0); g.scale(-1, 1); }
          g.beginPath(); g.moveTo(sx * W, -2); g.lineTo(sx * W, sy * H); g.lineTo(ax * W, ay * H); if (ex) { g.lineTo(ex * W, ey * H); g.lineTo(-2, ey * H); } else if (deg < 20 || p.form === 'fleece') { g.lineTo(ax * W, H + 2); g.lineTo(-2, H + 2); } else g.lineTo(-2, (ay + 0.12) * H); g.lineTo(-2, -2); g.clip();
          g.translate(sx * W, sy * H); g.rotate(deg * Math.PI / 180); g.fillStyle = p.color; g.fillRect(-W, -H, W * 2, H * 3); fill(sy * H); g.restore();
        }
      }
    }
    if (print) { const q = { x: 0.32, y: p.form === 'tank' ? 0.36 : 0.24, w: 0.36, ...p.print }; g.drawImage(print, q.x * W, q.y * H, q.w * W, q.w * W * print.height / print.width); }
    for (const [c, pts] of F.trim || []) { g.fillStyle = c; g.beginPath(); for (const [x, y] of pts) g.lineTo(x * W, y * H); g.fill(); }
    const D = g.getImageData(0, 0, W, H), d = D.data;
    for (let i = 0; i < d.length; i += 4) {
      const a = s[i + 3]; if (!a) { d[i + 3] = 0; continue; }
      const v = s[i], r = LIN[d[i]], e = LIN[d[i + 1]], b = LIN[d[i + 2]], dark = Math.max(0, 1 - (r + e + b) * 4), l = LIGHT[v] * (1 - dark) + DEEP[v] * dark, t = SHEEN[v] * dark;
      d[i] = OUT[Math.min(4095, (r * l + t) * 4095) | 0]; d[i + 1] = OUT[Math.min(4095, (e * l + t) * 4095) | 0]; d[i + 2] = OUT[Math.min(4095, (b * l + t) * 4095) | 0]; d[i + 3] = a;
    }
    g.putImageData(D, 0, 0); return c;
  }
  const keyOf = (p, size) => [p.id, size, p.form, p.color, JSON.stringify(p.stripes) || '', p.print ? p.print.img.length + JSON.stringify([p.print.x, p.print.y, p.print.w]) : '', p.cloth ? p.cloth.img.length + '/' + p.cloth.w : ''].join('|');
  const copy = (from, to) => { to.width = from.width; to.height = from.height; to.getContext('2d').drawImage(from, 0, 0); };
  // a canvas showing the piece; it fills itself in as soon as the shape is there
  function pic(p, size = 200) {
    const F = FORMS[p.form], k = size / Math.max(F.w, F.h), c = document.createElement('canvas'), key = keyOf(p, size), had = done.get(key); c.className = 'pic'; c.setAttribute('aria-hidden', 'true');
    if (had) { copy(had, c); return c; }
    c.width = Math.round(F.w * k); c.height = Math.round(F.h * k);
    const small = size > 270 && done.get(keyOf(p, 200)); if (small) c.getContext('2d').drawImage(small, 0, 0, c.width, c.height);
    paint(p, size).then((r) => { if (size <= 400) { if (done.size > 700) done.clear(); done.set(key, r); } copy(r, c); }).catch((e) => console.error('paint', p.id, e));
    return c;
  }
  return { pic, paint };
})();
