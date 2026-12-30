// Finds the clothes in a photo with a clothes-parsing model (SegFormer, 18 classes) and cuts each piece out. Runs on the device.
importScripts('model/ort.wasm.min.js');
ort.env.wasm.numThreads = 1; ort.env.wasm.wasmPaths = new URL('model/', self.location.href).href;
// clothing type -> the model's classes; the type can be corrected before saving
const GROUPS = { hat: [1], glasses: [3], tee: [4, 7, 17], trousers: [5, 6, 8], shoes: [9, 10], bag: [16] };
const N = 512, MEAN = [0.485, 0.456, 0.406], STD = [0.229, 0.224, 0.225];
let session;
async function load(step) {
  if (session) return session;
  const r = await fetch('model/clothes.onnx'); if (!r.ok) throw new Error('model ' + r.status);
  const parts = []; let got = 0; const rd = r.body.getReader();
  for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; step(`Getting ready ${Math.round(got / 1048576)} MB`); }
  const buf = new Uint8Array(got); let o = 0; for (const p of parts) { buf.set(p, o); o += p.length; }
  return session = await ort.InferenceSession.create(buf, { executionProviders: ['wasm'] });
}
const canvas = (w, h) => { const c = new OffscreenCanvas(w, h); return [c, c.getContext('2d', { willReadFrequently: true })]; };
// class probabilities for one region of the photo
async function parse(s, bmp, x, y, w, h) {
  const [, g] = canvas(N, N); g.imageSmoothingQuality = 'high'; g.drawImage(bmp, x, y, w, h, 0, 0, N, N); const d = g.getImageData(0, 0, N, N).data, t = new Float32Array(3 * N * N);
  for (let i = 0; i < N * N; i++) for (let c = 0; c < 3; c++) t[c * N * N + i] = (d[i * 4 + c] / 255 - MEAN[c]) / STD[c];
  const out = await s.run({ [s.inputNames[0]]: new ort.Tensor('float32', t, [1, 3, N, N]) }), L = out[s.outputNames[0]], [, C, H, W] = L.dims, p = new Float32Array(L.data), n = H * W;
  for (let i = 0; i < n; i++) { let m = -1e9, sum = 0; for (let c = 0; c < C; c++) m = Math.max(m, p[c * n + i]); for (let c = 0; c < C; c++) sum += p[c * n + i] = Math.exp(p[c * n + i] - m); for (let c = 0; c < C; c++) p[c * n + i] /= sum; }
  return { p, H, W, n };
}
function upscale(a, W, H, w, h) {
  const o = new Float32Array(w * h);
  for (let y = 0; y < h; y++) { const v = Math.max(0, Math.min(H - 1, (y + 0.5) * H / h - 0.5)), y0 = v | 0, y1 = Math.min(H - 1, y0 + 1), fy = v - y0;
    for (let x = 0; x < w; x++) { const u = Math.max(0, Math.min(W - 1, (x + 0.5) * W / w - 0.5)), x0 = u | 0, x1 = Math.min(W - 1, x0 + 1), fx = u - x0;
      o[y * w + x] = (a[y0 * W + x0] * (1 - fx) + a[y0 * W + x1] * fx) * (1 - fy) + (a[y1 * W + x0] * (1 - fx) + a[y1 * W + x1] * fx) * fy; } }
  return o;
}
function blur(a, w, h, r) {
  const t = new Float32Array(a.length), o = new Float32Array(a.length);
  for (let y = 0; y < h; y++) { let s = 0, n = 0; for (let x = 0; x < Math.min(r, w); x++) { s += a[y * w + x]; n++; } for (let x = 0; x < w; x++) { if (x + r < w) { s += a[y * w + x + r]; n++; } if (x - r - 1 >= 0) { s -= a[y * w + x - r - 1]; n--; } t[y * w + x] = s / n; } }
  for (let x = 0; x < w; x++) { let s = 0, n = 0; for (let y = 0; y < Math.min(r, h); y++) { s += t[y * w + x]; n++; } for (let y = 0; y < h; y++) { if (y + r < h) { s += t[(y + r) * w + x]; n++; } if (y - r - 1 >= 0) { s -= t[(y - r - 1) * w + x]; n--; } o[y * w + x] = s / n; } }
  return o;
}
// guided filter: pulls the soft mask onto the garment's real edges
function refine(p, g, w, h, r, eps) {
  const mul = (a, b) => a.map((v, i) => v * b[i]), mg = blur(g, w, h, r), mp = blur(p, w, h, r), gp = blur(mul(g, p), w, h, r), gg = blur(mul(g, g), w, h, r);
  const a = new Float32Array(w * h), b = new Float32Array(w * h); for (let i = 0; i < a.length; i++) { a[i] = (gp[i] - mg[i] * mp[i]) / (gg[i] - mg[i] * mg[i] + eps); b[i] = mp[i] - a[i] * mg[i]; }
  const ma = blur(a, w, h, r), mb = blur(b, w, h, r); return g.map((v, i) => ma[i] * v + mb[i]);
}
// drops specks: keeps blobs at least a tenth of the biggest one
function blobs(m, w, h) {
  const id = new Int32Array(m.length), size = [0], q = new Int32Array(m.length);
  for (let i = 0; i < m.length; i++) if (m[i] && !id[i]) { const k = size.length; let a = 0, b = 0; q[b++] = i; id[i] = k; while (a < b) { const j = q[a++], x = j % w; for (const t of [x ? j - 1 : -1, x < w - 1 ? j + 1 : -1, j - w, j + w]) if (t >= 0 && t < m.length && m[t] && !id[t]) { id[t] = k; q[b++] = t; } } size.push(b); }
  const big = Math.max(...size); return { big, keep: (i) => id[i] > 0 && size[id[i]] > big * 0.1 };
}
async function run(bmp, step) {
  const s = await load(step); step('Finding your clothes');
  let R = await parse(s, bmp, 0, 0, bmp.width, bmp.height), x0 = 1, y0 = 1, x1 = 0, y1 = 0;
  for (let i = 0; i < R.n; i++) if (R.p[i] < 0.5) { const x = (i % R.W) / R.W, y = ((i / R.W) | 0) / R.H; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (x1 <= x0 || y1 <= y0) return [];
  const pad = 0.06; x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(1, x1 + pad); y1 = Math.min(1, y1 + pad);
  const X = Math.round(x0 * bmp.width), Y = Math.round(y0 * bmp.height), cw = Math.round((x1 - x0) * bmp.width), ch = Math.round((y1 - y0) * bmp.height);
  R = await parse(s, bmp, X, Y, cw, ch); // look again, closer
  step('Cutting them out');
  const k = Math.min(1, 1500 / Math.max(cw, ch)), w = Math.round(cw * k), h = Math.round(ch * k), [, g] = canvas(w, h); g.imageSmoothingQuality = 'high'; g.drawImage(bmp, X, Y, cw, ch, 0, 0, w, h);
  const px = g.getImageData(0, 0, w, h), gray = new Float32Array(w * h); for (let i = 0; i < gray.length; i++) gray[i] = (px.data[i * 4] * 0.3 + px.data[i * 4 + 1] * 0.59 + px.data[i * 4 + 2] * 0.11) / 255;
  const out = [], r = Math.max(3, Math.round(Math.max(w, h) / 160));
  for (const [type, cls] of Object.entries(GROUPS)) {
    const low = new Float32Array(R.n); let sure = 0; for (let i = 0; i < R.n; i++) { for (const c of cls) low[i] += R.p[c * R.n + i]; if (low[i] > 0.5) sure++; }
    if (sure < R.n * (type === 'glasses' ? 0.0005 : 0.002)) continue;
    const a = refine(upscale(low, R.W, R.H, w, h), gray, w, h, r, 1e-3).map((v) => { const t = Math.max(0, Math.min(1, (v - 0.42) / 0.26)); return t * t * (3 - 2 * t); });
    const m = new Uint8Array(w * h); for (let i = 0; i < m.length; i++) m[i] = a[i] > 0.3 ? 1 : 0;
    const B = blobs(m, w, h); let l = w, t = h, rr = -1, bb = -1;
    for (let i = 0; i < m.length; i++) if (B.keep(i)) { const x = i % w, y = (i / w) | 0; if (x < l) l = x; if (x > rr) rr = x; if (y < t) t = y; if (y > bb) bb = y; }
    if (rr - l < 12 || bb - t < 12) continue;
    const W = rr - l + 1, H = bb - t + 1, [c, q] = canvas(W, H), im = q.createImageData(W, H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y + t) * w + x + l, j = (y * W + x) * 4; if (!B.keep(i)) continue; im.data[j] = px.data[i * 4]; im.data[j + 1] = px.data[i * 4 + 1]; im.data[j + 2] = px.data[i * 4 + 2]; im.data[j + 3] = a[i] * 255; }
    q.putImageData(im, 0, 0); let c2 = c; const z = 1000 / Math.max(W, H); if (z < 1) { const [n, nq] = canvas(Math.round(W * z), Math.round(H * z)); nq.imageSmoothingQuality = 'high'; nq.drawImage(c, 0, 0, n.width, n.height); c2 = n; }
    out.push({ type, w: c2.width, h: c2.height, blob: await c2.convertToBlob({ type: 'image/webp', quality: 0.9 }) });
  }
  return out;
}
let chain = Promise.resolve();
onmessage = ({ data: { job, bitmap } }) => { chain = chain.then(async () => { try { postMessage({ job, pieces: await run(bitmap, (step) => postMessage({ job, step })) }); } catch (e) { postMessage({ job, error: String(e?.message || e) }); } finally { bitmap.close(); } }); };
