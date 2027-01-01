// What an account adds: Claude reads the photos, the figure looks like the person, and the sign-in itself.

/* ---------- photos ---------- */
async function toJpeg(bmp, most) {
  const k = Math.min(1, most / Math.max(bmp.width, bmp.height)), c = el('canvas', { width: Math.round(bmp.width * k), height: Math.round(bmp.height * k) }), g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.imageSmoothingQuality = 'high'; g.drawImage(bmp, 0, 0, c.width, c.height);
  return [c.toDataURL('image/jpeg', 0.88).split(',')[1], k];
}
const hexLab = (h) => lab(...[1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))), apart = (a, b) => Math.hypot((a[0] - b[0]) * 0.6, a[1] - b[1], a[2] - b[2]);
// one garment on a plain background: everything the background reaches from the edges goes. box: where Claude saw the garment.
async function cutPlain(bmp, box) {
  const k = Math.min(1, 900 / Math.max(bmp.width, bmp.height)), W = Math.round(bmp.width * k), H = Math.round(bmp.height * k), c = el('canvas', { width: W, height: H }), g = c.getContext('2d', { willReadFrequently: true });
  g.imageSmoothingQuality = 'high'; g.drawImage(bmp, 0, 0, W, H); const im = g.getImageData(0, 0, W, H), d = im.data, n = W * H, L = new Array(n); for (let i = 0; i < n; i++) L[i] = lab(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]);
  const [x0, y0, x1, y1] = [box.x0 - bmp.width * 0.02, box.y0 - bmp.height * 0.02, box.x1 + bmp.width * 0.02, box.y1 + bmp.height * 0.02].map((v) => v * k), inside = (x, y) => x >= x0 && x <= x1 && y >= y0 && y <= y1;
  const far = Math.max(W, H) * 0.06, edge = []; // a band around the garment; what lies further away doesn't matter
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!inside(x, y) && x > x0 - far && x < x1 + far && y > y0 - far && y < y1 + far) edge.push(y * W + x);
  const mid = [0, 1, 2].map((j) => { const v = edge.filter((_, i) => i % 7 === 0).map((i) => L[i][j]).sort((a, b) => a - b); return v[v.length >> 1]; });
  const same = edge.filter((i) => apart(L[i], mid) < 14).length / edge.length;
  if (edge.length < 200 || same < 0.6) return null; // the background isn't plain
  const out = new Uint8Array(n); for (let i = 0; i < n; i++) if (!inside(i % W, (i / W) | 0)) out[i] = 1;
  const todo = edge.filter((i) => apart(L[i], mid) < 14); todo.forEach((i) => { out[i] = 1; });
  const near = (i, from) => !out[i] && (apart(L[i], mid) < 11 || (apart(L[i], mid) < 24 && apart(L[i], L[from]) < 2.2)); // soft shadows are followed step by step
  while (todo.length) { const i = todo.pop(), x = i % W; for (const j of [x ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) if (j >= 0 && j < n && near(j, i)) { out[j] = 1; todo.push(j); } }
  const part = new Int32Array(n), size = [0]; // something else lying next to the garment is a small separate part
  for (let i = 0; i < n; i++) if (!out[i] && !part[i]) { const q = [i]; part[i] = size.length; let s = 0; while (q.length) { const j = q.pop(), x = j % W; s++; for (const z of [x ? j - 1 : -1, x < W - 1 ? j + 1 : -1, j - W, j + W]) if (z >= 0 && z < n && !out[z] && !part[z]) { part[z] = size.length; q.push(z); } } size.push(s); }
  const big = size.reduce((a, b) => Math.max(a, b), 0); for (let i = 0; i < n; i++) if (part[i] && size[part[i]] < big * 0.12) out[i] = 1;
  let area = 0, l = W, t = H, r = -1, b = -1; for (let i = 0; i < n; i++) { const x = i % W, y = (i / W) | 0; if (out[i] || !inside(x, y)) { d[i * 4 + 3] = 0; continue; } area++; if (x < l) l = x; if (x > r) r = x; if (y < t) t = y; if (y > b) b = y; }
  const share = area / ((x1 - x0) * (y1 - y0)); if (share < 0.3 || r - l < 20 || b - t < 20) return null; // a white tee on a white sheet, for example
  const m = new Float32Array(n); for (let i = 0; i < n; i++) m[i] = d[i * 4 + 3]; // a slightly tighter, soft outline without a rim of background
  for (let i = 0; i < n; i++) if (m[i]) { const x = i % W; let s = 0; for (const q of [i, i - 1, i + 1, i - W, i + W, i - 2, i + 2, i - 2 * W, i + 2 * W]) s += m[q] || 0; d[i * 4 + 3] = Math.max(0, (s / 9 - 100) * 255 / 155); }
  if (mid[0] > 66 && Math.hypot(mid[1], mid[2]) < 14) { // a white sheet or wall that came out dim or tinted shows how far off the light is
    const at = edge.filter((i) => apart(L[i], mid) < 5), gain = [0, 1, 2].map((c) => Math.max(1, Math.min(1.6, (236 / (at.reduce((s, i) => s + d[i * 4 + c], 0) / at.length)) ** 2.2)));
    for (let i = 0; i < n; i++) if (d[i * 4 + 3]) for (let c = 0; c < 3; c++) d[i * 4 + c] = 255 * Math.min(1, (d[i * 4 + c] / 255) ** 2.2 * gain[c]) ** (1 / 2.2);
  }
  g.putImageData(im, 0, 0); const o = el('canvas', { width: r - l + 1, height: b - t + 1 }); o.getContext('2d').drawImage(c, -l, -t); return new Promise((ok) => o.toBlob(ok, 'image/webp', 0.92));
}
const GROUP = { tee: 'top', shirt: 'top', knit: 'top', jacket: 'top', trousers: 'legs', jeans: 'legs', shorts: 'legs', dress: 'top', skirt: 'legs' }, groupOf = (t) => GROUP[t] || t;
// Claude says what each garment is, the picture itself gives the exact colour, stripes and print
async function smartRead(bmp, step) {
  step('Reading the photo'); const [image, k] = await toJpeg(bmp, 1024), { pieces } = await store.read('clothes', image);
  const seen = pieces.filter((p) => SHAPES[p.type]).map((p) => ({ ...p, form: SHAPES[p.type].includes(p.form) ? p.form : SHAPES[p.type][0], box: Object.fromEntries(Object.entries(p.box).map(([a, v]) => [a, v / k])) }));
  if (!seen.length) return [];
  for (const p of seen) { const others = seen.some((q) => q !== p && q.box.x0 < p.box.x1 && p.box.x0 < q.box.x1 && q.box.y0 < p.box.y1 && p.box.y0 < q.box.y1); if (!others) p.blob = await cutPlain(bmp, p.box); }
  if (seen.some((p) => !p.blob)) { // worn, or on a busy background: the model on this device cuts it out
    const found = await cutOut(await createImageBitmap(bmp), step).catch((e) => { console.error('cut', e); return []; });
    for (const f of found) { const l = seen.filter((p) => !p.blob && groupOf(p.type) === groupOf(f.type)); if (l.length === 1) l[0].blob = f.blob; } // two layers in one cut-out can't be told apart
  }
  const items = [];
  for (const p of seen) {
    const hex = /^#[0-9a-f]{6}$/i.test(p.color) ? p.color : HEX[p.colour]; let look = p.blob ? await readLook(p.blob, p.form) : {};
    if (look.color && apart(hexLab(look.color), hexLab(hex)) > 30) look = {}; // something else than the garment was measured
    const has = { plain: [], stripes: ['stripes'], print: ['print'], allover: ['cloth', 'stripes'] }[p.pattern] || [];
    items.push({ type: p.type, form: p.form, colour: HEX[p.colour] ? p.colour : 'grey', color: look.color || hex, ...Object.fromEntries(has.filter((h) => look[h]).map((h) => [h, look[h]])), brand: String(p.brand || '').slice(0, 40), style: STYLES.includes(p.style) ? p.style : 'Casual', blob: p.blob });
  }
  return items;
}

/* ---------- me: how the figure looks ---------- */
const SKIN = ['#f3d3bd', '#e6b896', '#d9a47e', '#c08860', '#9a6642', '#6f452c', '#4a2d1e'], HAIR = ['#1b1715', '#3a271d', '#5a3a24', '#8a5a34', '#b98a4e', '#dcc080', '#a4492a', '#8f8d8b', '#dedbd6'];
const me = () => saved.me?.me || {};
const who = () => me().person || (seeded() ? null : {});
const saveMe = (d) => save(() => store.put('me', 'me', { ...me(), ...d }));
const darker = (hex) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * 0.55).toString(16).padStart(2, '0')).join('');
const lighter = (hex) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * 0.78 + 50).toString(16).padStart(2, '0')).join('');
const HAIRS = { short: ['Short hair', 'Cheveux courts'], wavy: ['Wavy', 'Ondulés'], receding: ['Receding', 'Dégarnis'], lob: ['Lob', 'Carré long'], curls: ['Curls', 'Boucles'], messy: ['Messy', 'En bataille'], curly: ['Curly', 'Bouclés'], afro: ['Afro', 'Afro'], bun: ['Bun', 'Chignon'], ponytail: ['Ponytail', 'Queue de cheval'], slick: ['Slick', 'Plaqués'], bob: ['Bob', 'Carré'], 'bob-fringe': ['Bob fringe', 'Carré à frange'], long: ['Long hair', 'Cheveux longs'], 'long-fringe': ['Long fringe', 'Longs à frange'] };
function drawLook() {
  const box = $('look'); if (box.hidden || !window.Figure?.LOOKS) return;
  const p = Figure.personOf(who()), set = (k) => (v) => saveMe({ person: { ...p, [k]: v } });
  const words = (k) => el('div', { className: 'row words' }, ...Figure.LOOKS[k].map((v) => el('button', { 'aria-pressed': String(p[k] === v), onclick: () => set(k)(v) }, v === 'none' ? { hair: 'No hair', beard: 'No beard', glasses: 'No glasses', tattoos: 'No tattoos', lines: 'No lines' }[k] : { short: k === 'beard' && 'Short beard', beard: 'Full beard', shadow: 'Just shaved', arms: 'Arm tattoos', soft: { lines: 'Soft lines', face: 'Soft face', body: 'Soft shape' }[k], classic: 'Classic face', smile: 'Smile lines', straight: 'Straight shape', full: 'Full brows', thin: 'Thin brows', bushy: 'Bushy brows' }[v] || (k === 'hair' ? HAIRS[v] : null)?.[speaks() === 'fr' ? 1 : 0] || cap(v.replace('-', ' ')))));
  const dots = (k, list, label) => el('div', { className: 'row dots' }, ...[...new Set([p[k], ...list])].map((c) => el('button', { label: `${tr(label)} ${c}`, 'aria-pressed': String(p[k] === c), onclick: () => set(k)(c), html: `<i class="dot" style="--c:${c}"></i>` })));
  // one colour, or a second one for the sides, the ends or the roots
  const two = (t, on, d) => el('button', { 'aria-pressed': String(on), onclick: () => saveMe({ person: { ...p, sidesColor: null, tipsColor: null, rootsColor: null, ...d } }) }, t);
  const sides = el('div', { className: 'row words' }, two('Even hair', !p.sidesColor && !p.tipsColor && !p.rootsColor, {}), two('Grey sides', !!p.sidesColor, { sidesColor: p.sidesColor || '#aaa6a0' }), two('Lighter ends', !!p.tipsColor, { tipsColor: p.tipsColor || lighter(p.hairColor) }), two('Darker roots', !!p.rootsColor, { rootsColor: p.rootsColor || darker(p.hairColor) }));
  keepRows(box, () => box.replaceChildren(el('div', { className: 'row words' }, el('button', { className: 'go', onclick: () => $('face').click(), html: icon('photo') + tr('Photo of my face') }), el('button', { onclick: async () => { await Account.signOut(); location.reload(); } }, 'Sign out')), el('div', { className: 'row words' }, ...langRow()),
    words('body'), words('face'), words('hair'), dots('hairColor', HAIR, 'Hair'), sides, dots('skin', SKIN, 'Skin'), words('beard'), words('brows'), words('lines'), words('glasses'), words('tattoos')));
}
$('face').onchange = async (e) => {
  const f = e.target.files[0]; e.target.value = ''; if (!f || !store?.read) return; say('Reading your photo');
  try { const [image] = await toJpeg(await createImageBitmap(f, { imageOrientation: 'from-image' }), 900), r = await store.read('face', image); if (!r.face) return say('No clear face. Try another photo.'); await loadFigure(); figure?.turnTo?.(0); if (await saveMe({ person: Figure.personOf({ ...r.person, tattoos: me().person?.tattoos, body: me().person?.body, face: me().person?.face }) })) say('Done. Change anything below.'); } catch (x) { console.error('face', x); say(x.told ? x.message : 'This photo did not work'); }
};

// what was saved here while signed out goes into Julien's own account by itself; anyone else is asked first, and gets only pieces that were added here
async function moveIn(ask) {
  if (localStorage.moved) return;
  try { cloudStore.onChange = () => {}; await cloudStore.pull(); const own = !!cloudStore.rows.me.me?.seed; if (!own) { const n = await addedHere(); if (!n || !await ask(n)) return; } await bringAlong(!own); localStorage.moved = '1'; } catch (e) { console.error('move', e); }
}

/* ---------- sign in, or join with an invite link (…#invite=code) ---------- */
const invite = new URLSearchParams(location.hash.slice(1)).get('invite');
function askSignIn() {
  const joining = invite && !Account.session, field = (o) => el('input', { required: true, ...o }), msg = el('p', { role: 'status' });
  const mail = field({ type: 'email', name: 'email', autocomplete: 'username', placeholder: 'Email', label: 'Email', value: joining ? '' : localStorage.mail || '' }), pass = field({ type: 'password', name: 'password', minLength: 8, autocomplete: joining ? 'new-password' : 'current-password', placeholder: joining ? 'Choose a password' : 'Password', label: 'Password' });
  const go = el('button', { className: 'go', type: 'submit' }, joining ? 'Open my wardrobe' : 'Sign in');
  const form = el('form', { onsubmit: async (e) => {
    e.preventDefault(); go.disabled = true; msg.textContent = '';
    try { if (joining) await Account.join(invite, mail.value.trim(), pass.value); await Account.signIn(mail.value.trim(), pass.value); await moveIn((n) => new Promise((ok) => form.replaceChildren(img('icons/tee.webp'), el('p', {}, 'Add the clothes saved on this device to your wardrobe?'), el('button', { className: 'go', type: 'button', onclick: () => ok(true) }, 'Yes, they are mine'), el('button', { type: 'button', onclick: () => ok(false) }, 'No')))); history.replaceState(null, '', location.pathname); location.reload(); }
    catch (x) { console.error('sign in', x); msg.textContent = tr(x.told ? x.message : x.status === 400 ? 'Wrong email or password. Forgot it? Ask for a new invite link.' : 'Did not work. Try again.'); go.disabled = false; }
  } }, img('icons/tee.webp'), mail, pass, go, msg, el('div', { className: 'row words' }, ...langRow()));
  $('sign').replaceChildren(form); $('sign').hidden = false;
}
function showMe() { $('more').hidden = true; $('look').hidden = false; showFit(true); drawFit(); }
if (gated) {
  if (!Account.session) askSignIn();
}
