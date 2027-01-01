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
  // light as a studio gives it: folds show on black, and white keeps its shading
  const LIGHT = Float32Array.from({ length: 256 }, (_, i) => (i / 150) ** 1.9), DEEP = LIGHT.map((v) => v ** 1.2), SHEEN = LIGHT.map((v) => 0.012 * v ** 1.7), ROLL = Float32Array.from({ length: 2048 }, (_, i) => { const x = i / 1024; return x < 0.8 ? x : 0.8 + 0.2 * (1 - Math.exp((0.8 - x) / 0.2)); });
  const out = (x) => OUT[Math.min(4095, ROLL[Math.min(2047, (x * 1024) | 0)] * 4095) | 0];
  async function shape(form, big) {
    const key = form + (big ? '' : '/s');
    if (!shapes.has(key)) shapes.set(key, load(`forms/${big ? '' : 's/'}${form}.webp?5`));
    return shapes.get(key);
  }
  function bands(g, list, W, H, from = 0) { for (const [a, b, c] of list) { g.fillStyle = c; g.fillRect(-W, a * H - from, W * 3, Math.max(1, (b - a) * H + 0.4)); } }
  function patch(g, im, size, W, H) { const h = size * im.height / im.width; for (let i = -2; i * size < W * 1.6; i++) for (let k = -2; k * h < H * 1.4; k++) { g.save(); g.translate((i + (i & 1)) * size, (k + (k & 1)) * h); g.scale(i & 1 ? -1 : 1, k & 1 ? -1 : 1); g.drawImage(im, 0, 0, size + 0.6, h + 0.6); g.restore(); } }
  // a top's two sleeves: [armpit x, y, shoulder x, y, end x, y, width], the right one measured from the right
  const sides = (F) => (F.sides || []).map((now, i) => ({ now, flip: i === 1 }));
  function sleeve(g, [ax, ay, sx, sy, tx, ty, w], W, H) { const x = Math.min(ax, tx + w * 0.62); g.beginPath(); g.moveTo(sx * W, -2); g.lineTo(sx * W, sy * H); g.lineTo(ax * W, ay * H); g.lineTo(x * W, (ty + 0.02) * H); g.lineTo(-2, (ty + 0.02) * H); g.lineTo(-2, -2); g.closePath(); }
  async function paint(p, size) {
    if (p.print?.own) { // a cut-out picture of this very piece, shown as it is, standing where the shape would
      const F = FORMS[p.form], im = await load(p.print.img), k = Math.min(1, size / Math.max(F.w, F.h)), W = Math.round(F.w * k), H = Math.round(F.h * k), z = Math.min(W / im.width, H / im.height), [c, g] = sheet(W, H);
      g.imageSmoothingQuality = 'high'; g.drawImage(im, (W - im.width * z) / 2, (H - im.height * z) / 2, im.width * z, im.height * z); return c;
    }
    const F = FORMS[p.form], big = size > 270, [im, parts, cloth, print] = await Promise.all([shape(p.form, big), F.parts && load(`forms/${p.form}-parts.webp?5`), p.cloth && load(p.cloth.img).catch(() => null), p.print && load(p.print.img).catch(() => null)]);
    const k = Math.min(1, size / Math.max(im.width, im.height)), W = Math.max(1, Math.round(im.width * k)), H = Math.max(1, Math.round(im.height * k)), [c, g] = sheet(W, H), [, m] = sheet(W, H);
    m.imageSmoothingQuality = 'high'; m.drawImage(im, 0, 0, W, H); const S = m.getImageData(0, 0, W, H), s = S.data;
    g.imageSmoothingQuality = 'high'; g.fillStyle = p.color; g.fillRect(0, 0, W, H);
    const fill = (from) => { if (cloth) patch(g, cloth, p.cloth.w * W, W, H); if (p.stripes) bands(g, p.stripes, W, H, from); };
    if (cloth || p.stripes) {
      fill(0);
      for (const side of sides(F)) { // the pattern follows each sleeve
        const [, , sx, sy, tx, ty] = side.now; g.save(); if (side.flip) { g.translate(W, 0); g.scale(-1, 1); }
        sleeve(g, side.now, W, H); g.clip(); g.translate(sx * W, sy * H); g.rotate(Math.atan2((sx - tx) * W, (ty - sy) * H)); g.fillStyle = p.color; g.fillRect(-W, -H, W * 2, H * 3); fill(sy * H); g.restore();
      }
    }
    if (print && !(parts && p.print.w >= 0.95)) {
      const q = { x: 0.32, y: p.form === 'tank' ? 0.36 : 0.24, w: 0.36, ...p.print };
      if (!F.was) g.drawImage(print, q.x * W, q.y * H, q.w * W, q.w >= 0.95 ? H : q.w * W * print.height / print.width);
      else { // places are kept as on the first shapes (was): fit the body to the body and each sleeve to its sleeve
        const o = F.was, L = F.sides[0], R = F.sides[1], mid = (L[0] + 1 - R[0]) / 2, kx = (1 - R[0] - L[0]) / (1 - 2 * o.side[0]), X = (x) => (mid + (x - 0.5) * kx) * W, ay = (L[1] + R[1]) / 2;
        // heights go by the shoulder, the armpit and the hem
        const was = [0, o.side[3], o.side[1], o.hem], now = [0, (L[3] + R[3]) / 2, ay, F.hem], at = (y, i) => now[i] + (y - was[i]) * (now[i + 1] - now[i]) / (was[i + 1] - was[i]), Yy = (y) => at(y, y < was[1] ? 0 : y < was[2] ? 1 : 2) * H;
        if (q.w < 0.95) { const w = q.w * kx * W; g.drawImage(print, X(q.x), Yy(q.y), w, w * print.height / print.width); }
        else {
          const pw = print.width, ph = print.height, cuts = [...was.slice(0, 3), Math.min(1, o.hem + 0.01)];
          for (let i = 0; i < 3; i++) g.drawImage(print, 0, cuts[i] * ph, pw, (cuts[i + 1] - cuts[i]) * ph, X(0), Yy(cuts[i]), kx * W, (at(cuts[i + 1], i) - at(cuts[i], i)) * H + (i < 2 ? 0.6 : 2));
          for (const side of sides(F)) {
            const n = side.now, f = o.side, ang = (q, w, h) => Math.atan2((q[2] - q[4]) * w, (q[5] - q[3]) * h), len = (q, w, h) => Math.hypot((q[2] - q[4]) * w, (q[5] - q[3]) * h), oH = W * o.h / o.w;
            g.save(); if (side.flip) { g.translate(W, 0); g.scale(-1, 1); } sleeve(g, n, W, H); g.clip();
            g.translate(n[2] * W, n[3] * H); g.rotate(ang(n, W, H)); g.scale(n[6] / f[6], len(n, W, H) / len(f, W, oH)); g.rotate(-ang(f, W, oH)); g.translate(-f[2] * W, -f[3] * oH);
            if (side.flip) { g.translate(W, 0); g.scale(-1, 1); } g.drawImage(print, 0, 0, W, oH); g.restore();
          }
        }
      }
    }
    if (parts) g.drawImage(parts, 0, 0, W, H); // soles, laces and lenses keep a colour of their own
    const D = g.getImageData(0, 0, W, H), d = D.data;
    for (let i = 0; i < d.length; i += 4) {
      const a = s[i + 3]; if (!a) { d[i + 3] = 0; continue; }
      const v = s[i], r = LIN[d[i]], e = LIN[d[i + 1]], b = LIN[d[i + 2]], Y = 0.2126 * r + 0.7152 * e + 0.0722 * b, dark = Math.max(0, 1 - Y * 11), k = 1 - 0.13 * Math.max(0, (Y - 0.6) / 0.4), l = LIGHT[v] * (1 - dark) + DEEP[v] * dark, t = (0.009 * l + SHEEN[v]) * dark;
      d[i] = out(r * k * l + t); d[i + 1] = out(e * k * l + t); d[i + 2] = out(b * k * l + t); d[i + 3] = a;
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
