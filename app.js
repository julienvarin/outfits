const $ = (id) => document.getElementById(id);
const PATHS = {
  sliders: 'M4 8h9M19 8h1M4 16h1M11 16h9M16 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM8 13.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z',
  person: 'M12 3.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM5.5 21v-2.5a6.5 6.5 0 0 1 13 0V21', plus: 'M12 5v14M5 12h14', x: 'M6 6l12 12M18 6L6 18', tick: 'M5.5 12.5l4 4 9-9.5',
  heart: 'M12 20C5 15 3 11.5 3 8.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 9 1.5C21 11.5 19 15 12 20Z', shuffle: 'M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3',
  pencil: 'M4.5 19.5l1-4.5L16 4.5l3.5 3.5L9 18.5zM13.5 7l3.5 3.5', left: 'M14.5 5l-7 7 7 7', right: 'M9.5 5l7 7-7 7', box: 'M4 9h16v11H4zM3 4h18v5H3zM10 13h4', photo: 'M4 5h16v14H4zM4 16l5-5 4 4 2.5-2.5L20 17M15.5 9h.01', paste: 'M8 5H5.5v15.5h13V5H16M9 3.5h6v3.5H9zM9 12h6M9 16h4', face: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM9 10v.5M15 10v.5M8.8 14.2c1.8 2 4.6 2 6.4 0',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',
};
const icon = (name, full) => `<svg aria-hidden="true" viewBox="0 0 24 24"${full ? ' class="full"' : ''}><path d="${PATHS[name]}"/></svg>`;
const HEX = { white: '#ffffff', beige: '#d8c49c', yellow: '#eccb3a', brown: '#8a5a38', burgundy: '#5e2230', red: '#c2322f', pink: '#de7fa4', purple: '#6a5396', navy: '#28345a', blue: '#3a6db0', sky: '#a4cbe8', green: '#2f8257', olive: '#77744a', grey: '#9a9b9e', black: '#1c1c1e' };
// clothing type -> the slot it takes on the body; one piece per slot
const SLOT = { tee: 'top', shirt: 'shirt', knit: 'top', jacket: 'outer', trousers: 'bottom', jeans: 'bottom', shorts: 'bottom', skirt: 'bottom', dress: 'dress', shoes: 'shoes', socks: 'socks', hat: 'hat', scarf: 'neck', glasses: 'glasses', bag: 'bag' };
const slotOf = (p) => p.form === 'cardigan' ? 'outer' : SLOT[p.type]; // a cardigan is knitwear that goes over the rest
const ORDER = ['hat', 'glasses', 'neck', 'outer', 'shirt', 'top', 'dress', 'bottom', 'socks', 'shoes', 'bag'];
// clothing type -> its forms, the first one is the usual one. Jeans share the trousers' shapes.
const SHAPES = Object.keys(SLOT).reduce((m, t) => ({ ...m, [t]: Object.keys(FORMS).filter((f) => FORMS[f].type === (t === 'jeans' ? 'trousers' : t) && !(t === 'jeans' && ['cargo', 'leggings'].includes(f))) }), {});
const FORM_NAMES = { tee: 'T-shirt', 'tee-boxy': 'Boxy t-shirt', tank: 'Tank top', long: 'Long sleeve', sweat: 'Sweatshirt', 'knit-polo': 'Knit polo', hikers: 'Trail shoes', 'sneakers-classic': 'Classic sneakers', chore: 'Long jacket', rain: 'Rain jacket', trousers: 'Normal', 'trousers-slim': 'Slim', 'trousers-baggy': 'Baggy', shorts: 'Short', 'shorts-long': 'Long', dress: 'Short, no sleeves', 'dress-tee': 'Short, short sleeves', 'dress-sleeves': 'Short, long sleeves', 'dress-long': 'Long, no sleeves', 'dress-long-tee': 'Long, short sleeves', 'dress-long-sleeves': 'Long, long sleeves', coat: 'Long coat', skirt: 'Short', 'skirt-long': 'Long', bag: 'Handbag' };
const formName = (f) => FORM_NAMES[f] || cap(f.replace('-', ' '));
const TYPES = Object.keys(SLOT), STYLES = ['Casual', 'Sport', 'Formal'];
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const hovers = matchMedia('(hover: hover) and (pointer: fine)').matches; // with a mouse the icons say their name
// every text a page part is given is said in the chosen language; what a person typed is passed as raw()
const raw = (t) => document.createTextNode(t);
const el = (tag, props = {}, ...kids) => { if (props.placeholder) props.placeholder = tr(props.placeholder); if (props.label) props.label = tr(props.label); const e = document.createElement(tag); if (tag === 'button') e.type = 'button'; for (const [k, v] of Object.entries(props)) k === 'html' ? e.innerHTML = v : k === 'label' ? (e.setAttribute('aria-label', v), hovers && tag === 'button' && (e.title = v)) : k in e ? e[k] = v : e.setAttribute(k, v); e.append(...kids.filter(Boolean).map(tr)); return e; };
const img = (src) => el('img', { src, alt: '', draggable: false });

/* ---------- state ---------- */
const saved = { pieces: {}, edits: {}, fits: {}, me: {} };
// on the website everyone signs in first; on claude.ai, or without accounts, there is nobody to tell apart
const gated = !!CLOUD.url && !window.claude?.use;
// a page can ship with clothes of its own (SEED and SEED_FITS, in a data.js); the website has none, everyone's are in their account
const SHIPPED = typeof SEED === 'undefined' ? [] : SEED, SHIPPED_FITS = typeof SEED_FITS === 'undefined' ? [] : SEED_FITS;
const seeded = () => !gated || !!Account.session && !!saved.me.me?.seed;
const S = { filter: {}, open: null, editing: false, fit: [] };
let store = null, P = [], byId = new Map(), FITS = [];
try { const s = JSON.parse(localStorage.wardrobe || '{}'); S.filter = s.filter || {}; delete S.filter.mine; S.fit = s.fit || []; } catch {}
const remember = () => { try { localStorage.wardrobe = JSON.stringify({ filter: S.filter, fit: S.fit }); } catch {} };

function rebuild() {
  const seed = (seeded() ? SHIPPED : []).filter(([id]) => !saved.pieces[id]).map(([id, type, form, colour, brand, style, color, look]) => ({ id, type, form, colour, brand, style, color, ...look }));
  const added = (store && (!gated || Account.session) ? Object.entries(saved.pieces) : []).sort((a, b) => b[1].at - a[1].at).map(([id, d]) => ({ ...unpackLook(d), id, added: true }));
  P = [...added, ...seed].map((p) => ({ ...p, ...saved.edits[p.id] })).filter((p) => SLOT[p.type] && !p.gone).map((p) => {
    const form = SHAPES[p.type].includes(p.form) ? p.form : SHAPES[p.type][0], colour = HEX[p.colour] ? p.colour : 'grey';
    return { ...p, form, colour, color: p.color || HEX[colour], cat: slotOf({ ...p, form }), w: FORMS[form].w, h: FORMS[form].h, name: speaks() === 'fr' ? [tr(cap(p.type)), tr(cap(p.colour)).toLowerCase(), p.brand].filter(Boolean).join(' ') : [p.brand, p.colour, p.type].filter(Boolean).join(' ') };
  });
  byId = new Map(P.map((p) => [p.id, p]));
  const own = Object.entries(saved.fits).filter(([, f]) => Array.isArray(f.ids)).sort((a, b) => b[1].at - a[1].at).map(([id, f]) => ({ id, ids: f.ids }));
  FITS = [...own, ...(seeded() ? SHIPPED_FITS : []).map((ids, i) => ({ id: 'photo' + i, ids })).filter((f) => !saved.fits[f.id])].map((f) => ({ ...f, ids: f.ids.filter((i) => byId.has(i)) })).filter((f) => f.ids.length);
}
const fitting = () => S.fit.map((i) => byId.get(i)).filter(Boolean);
const worn = () => fitting().map((p) => p.id);
const sameFit = (ids) => ids.length === worn().length && ids.every((i) => S.fit.includes(i));
async function save(fn) { if (!store) return say('Still loading'), false; try { await fn(); return true; } catch (e) { console.error('save', e); say('Not saved. Try again.'); return false; } }
let toastTimer; function say(t, undo) { $('toast').replaceChildren(tr(t), ...(undo ? [el('button', { onclick: () => { $('toast').hidden = true; save(undo); } }, 'Undo')] : [])); $('toast').hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { $('toast').hidden = true; }, undo ? 6000 : 3000); }

/* ---------- grid ---------- */
let shown = [], cols = 10;
const matches = (p) => { const f = S.filter; return !!p.archived === !!f.archived && ['colour', 'type', 'style', 'brand'].every((k) => !f[k] || p[k] === f[k]); };
function drawGrid() {
  shown = P.filter(matches);
  const wide = innerWidth >= 900, n = shown.length;
  cols = wide ? (n <= 12 ? 6 : n <= 40 ? 10 : 15) : n <= 9 ? 3 : n <= 40 ? 5 : n <= 70 ? 7 : 10;
  const g = $('grid'); g.style.setProperty('--cols', cols);
  if (S.open && !shown.some((p) => p.id === S.open)) S.open = shown.some((p) => p.id === S.next) ? S.next : null; S.next = null;
  g.replaceChildren(...shown.map((p) => { const b = el('button', { className: 'cell', label: p.name }, Paint.pic(p, cols <= 5 ? 400 : 200)); b.dataset.piece = p.id; return b; }));
  if (!n) g.append(!store ? el('div', { className: 'none', html: icon('box') }) : P.length ? el('div', { className: 'none' }, el('p', {}, 'Nothing here'), el('button', { onclick: showAll }, 'Show everything'))
    : el('div', { className: 'none first' }, el('button', { onclick: () => $('file').click() }, img('icons/tee.webp'), 'Add your first photo'), gated && !me().person && el('button', { className: 'small', onclick: showMe }, 'Make the figure look like me')));
  if (S.open) unfold(S.open, true);
}
const cellOf = (id) => $('grid').querySelector(`.cell[data-piece="${CSS.escape(id)}"]`);
function fold() {
  const o = document.querySelector('.open'); if (o) o.remove();
  $('grid').classList.remove('has'); document.querySelector('.cell.on')?.classList.remove('on'); S.open = null; S.editing = false;
}
// opens a band under the tapped row and flies the picture from its cell into the middle
function unfold(id, still) {
  const cell = cellOf(id), from = cell.getBoundingClientRect(), old = document.querySelector('.open');
  const oldTop = old?.getBoundingClientRect().top, oldH = old?.offsetHeight || 0; const editing = S.editing; fold();
  if (old && oldTop < from.top && !still) scrollBy(0, -oldH); // keep the row under the finger where it was
  S.open = id; S.editing = editing;
  const p = byId.get(id), i = shown.indexOf(p), last = Math.min(shown.length - 1, (Math.floor(i / cols) + 1) * cols - 1);
  const big = el('div', { className: 'big' }, Paint.pic(p, 900)); big.dataset.piece = id;
  const band = el('div', { className: 'open' }, el('div', {}, el('div', { className: 'card' }, big, wear(p), bin(p), ...(hovers ? [[-1, 'left', 'Previous'], [1, 'right', 'Next']].map(([d, i, label]) => shown[shown.indexOf(p) + d] && el('button', { className: 'step ' + i, label, html: icon(i), onclick: () => turn(d) })) : [])), facts(p), S.editing && editor(p)));
  $('grid').children[last].after(band); $('grid').classList.add('has'); cell.classList.add('on');
  if (still) return band.classList.add('in');
  const start = cell.getBoundingClientRect();
  band.getBoundingClientRect(); band.classList.add('in');
  const room = innerHeight - (document.body.classList.contains('fitting') && innerWidth < 900 ? innerHeight * 0.62 : 90), full = band.firstChild.scrollHeight;
  const y = scrollY + band.getBoundingClientRect().top - Math.max(8, (room - full) / 2), slow = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (slow) {
    const pic = big.firstChild, r = pic.getBoundingClientRect(), k = Math.min(start.width * 0.86 * Math.max(1, p.h * r.width / (p.w * r.height)) / r.width, 1);
    pic.animate([{ transform: `translate(${start.left + start.width / 2 - r.left - r.width / 2}px, ${start.top + start.height / 2 - r.top - r.height / 2}px) scale(${k})` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.22,.8,.2,1)' });
    band.firstChild.style.overflow = 'visible'; setTimeout(() => { band.firstChild.style.overflow = ''; }, 520);
  }
  setTimeout(() => scrollTo({ top: y, behavior: slow ? 'smooth' : 'auto' }), slow ? 60 : 0);
}
function facts(p) {
  const f = el('div', { className: 'facts' }), set = (k) => () => { S.filter = { [k]: p[k] }; fold(); filtered(); scrollTo(0, 0); };
  f.append(el('button', { label: tr('All') + ' ' + tr(cap(p.type)).toLowerCase(), onclick: set('type') }, img(`icons/${p.type}.webp`)), el('button', { label: tr('All') + ' ' + tr(cap(p.colour)).toLowerCase(), onclick: set('colour'), html: `<i class="dot" style="--c:${HEX[p.colour]}"></i>` }));
  if (p.brand) f.append(el('button', { className: 'word', onclick: set('brand') }, raw(p.brand)));
  f.append(el('button', { className: 'word', onclick: set('style') }, p.style));
  f.append(el('button', { className: 'change' + (S.editing ? ' on' : ''), label: S.editing ? 'Done' : 'Edit', html: icon(S.editing ? 'tick' : 'pencil'), onclick: () => { S.editing = !S.editing; unfold(p.id, true); const e = document.querySelector('.edit'); if (e) scrollBy({ top: Math.max(0, e.getBoundingClientRect().bottom - (innerHeight - 90)), behavior: 'smooth' }); } }));
  return f;
}
// in the corners of the open piece: into the fit, and delete
function wear(p) { const on = S.fit.includes(p.id), b = el('button', { className: 'corner wear' + (on ? ' on' : ''), label: on ? 'Take out of fit' : 'Add to fit', html: icon(on ? 'tick' : 'plus'), onclick: () => { on ? takeOff(p.id) : putOn([p.id]); showFit(true); } }); return b; }
const bin = (p) => el('button', { className: 'corner bin', label: 'Delete', html: icon('trash'), onclick: () => remove(p) });
// one tap deletes; for a few seconds everything just deleted can come back together
let bye = [], byeAt = 0;
async function remove(p) {
  if (Date.now() - byeAt < 450) return; // the second half of a double tap must not take the next piece too
  if (Date.now() - byeAt > 6000) bye = []; byeAt = Date.now();
  const old = saved.pieces[p.id], edit = saved.edits[p.id]; passOn(p);
  const ok = await save(() => old ? store.remove('pieces', p.id) : store.put('edits', p.id, { ...edit, gone: true })); if (!ok) { S.open = p.id; return drawGrid(); }
  bye.push(() => old ? store.put('pieces', p.id, old) : edit ? store.put('edits', p.id, edit) : store.remove('edits', p.id)); const all = bye;
  say(all.length > 1 ? `${tr('Deleted')} (${all.length})` : 'Deleted', async () => { bye = []; for (const f of all) await f(); });
}
// a piece that leaves the grid hands the open place to its neighbour
function passOn(p) { const i = shown.findIndex((q) => q.id === p.id), n = shown[i + 1] || shown[i - 1]; if (S.open === p.id) S.next = n?.id; }
// the piece before or after, in the same place on the screen; editing stays open
function turn(d) {
  const n = shown[shown.findIndex((p) => p.id === S.open) + d]; if (!n) return false;
  const was = document.querySelector('.open'), top = was.getBoundingClientRect().top, at = [...was.querySelectorAll('.edit .row')].map((r) => r.scrollLeft); unfold(n.id, true);
  const now = document.querySelector('.open'); now.style.transition = 'none'; scrollBy(0, now.getBoundingClientRect().top - top); now.querySelectorAll('.edit .row').forEach((r, i) => { r.scrollLeft = at[i] || 0; });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) now.querySelector('.big .pic').animate([{ transform: `translateX(${d * 60}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 280, easing: 'cubic-bezier(.22,.8,.2,1)' });
  return true;
}
const typeRow = (now, pick, list = TYPES) => el('div', { className: 'row types' }, ...list.map((t) => el('button', { label: cap(t), 'aria-pressed': String(now === t), onclick: () => pick(t) }, img(`icons/${t}.webp`))));
// the fits of one type, drawn in the piece's own look
const shapeRow = (p, pick) => SHAPES[p.type].length > 1 && el('div', { className: 'row shapes' }, ...SHAPES[p.type].map((f) => el('button', { label: formName(f), 'aria-pressed': String(p.form === f), onclick: () => pick(f) }, Paint.pic({ ...p, id: 'shape', form: f, print: null }))));
const dotRow = (now, pick, list = Object.keys(HEX)) => el('div', { className: 'row dots' }, ...list.map((c) => el('button', { label: cap(c), 'aria-pressed': String(now === c), onclick: () => pick(c), html: `<i class="dot" style="--c:${HEX[c]}"></i>` })));
function keepRows(box, draw) { const at = [...box.querySelectorAll('.row')].map((r) => r.scrollLeft); draw(); box.querySelectorAll('.row').forEach((r, i) => { r.scrollLeft = at[i] || 0; }); }
function editor(p) {
  const change = (d) => save(() => store.put('edits', p.id, { ...saved.edits[p.id], ...d }));
  // a piece shown as its own picture turns into a drawn one when its type, shape or colour is changed; its first shape brings the picture back
  const first = saved.pieces[p.id], plain = p.print?.own ? { print: null, parts: null } : {};
  const reshape = (form) => { if (!first?.print?.own || form !== first.form) return change({ form, ...plain }); const { type, form: f, colour, color, print, parts, cloth, ...rest } = saved.edits[p.id] || {}; return save(() => store.put('edits', p.id, rest)); };
  const brand = el('input', { id: 'brand', value: p.brand || '', placeholder: 'Brand', label: 'Brand', maxLength: 40, onchange: (e) => change({ brand: e.target.value.trim() }) });
  const boxed = el('button', { label: p.archived ? 'Back to wardrobe' : 'Put in the archive', html: icon('box', p.archived), onclick: () => { passOn(p); change({ archived: !p.archived }).then((ok) => ok && say(p.archived ? 'Back' : 'Archived', () => store.put('edits', p.id, { ...saved.edits[p.id], archived: !!p.archived }))); } });
  return el('div', { className: 'edit' }, typeRow(p.type, (type) => change({ type, form: SHAPES[type][0], ...plain })), shapeRow(p, reshape), dotRow(p.colour, (colour) => change({ colour, color: HEX[colour], cloth: null, ...plain })),
    el('div', { className: 'row words' }, ...STYLES.map((s) => el('button', { 'aria-pressed': String(p.style === s), onclick: () => change({ style: s }) }, s))), el('div', { className: 'row last' }, brand, boxed));
}

/* ---------- filters ---------- */
function drawFilters() {
  const f = S.filter, pick = (k) => (v) => { f[k] === v ? delete f[k] : f[k] = v; fold(); filtered(); scrollTo(0, 0); };
  const live = P.filter((p) => !p.archived), count = (k) => live.reduce((m, p) => p[k] ? { ...m, [p[k]]: (m[p[k]] || 0) + 1 } : m, {});
  const brands = count('brand'), types = count('type'), colours = count('colour'), word = (label, k, v) => el('button', { 'aria-pressed': String(f[k] === v), onclick: () => pick(k)(v) }, label);
  keepRows($('filters'), () => $('filters').replaceChildren(typeRow(f.type, pick('type'), TYPES.filter((t) => types[t] || f.type === t)), dotRow(f.colour, pick('colour'), Object.keys(HEX).filter((c) => colours[c] || f.colour === c)),
    el('div', { className: 'row words' }, P.some((p) => p.archived) && word('Archive', 'archived', true), Object.keys(f).length && el('button', { className: 'all', label: 'Show everything', html: icon('x'), onclick: showAll }), ...STYLES.map((s) => word(s, 'style', s)), ...Object.keys(brands).sort((a, b) => brands[b] - brands[a]).map((b) => word(raw(b), 'brand', b)))));
}
const showAll = () => { S.filter = {}; fold(); filtered(); scrollTo(0, 0); };
function filtered() { remember(); drawGrid(); if (!$('filters').hidden) drawFilters(); drawDock(); }

/* ---------- fit ---------- */
const BOX = { top: [498, 610], shirt: [498, 610], neck: [230, 380], outer: [500, 640], bottom: [330, 704], shoes: [235, 170], bag: [230, 330], hat: [190, 150], socks: [130, 110], glasses: [150, 60], dress: [430, 700], backpack: [250, 300] };
// clothes with a length in cm keep their true sizes next to each other, the rest fits a box
const sized = (p) => { const cm = FORMS[p.form]?.cm, [bw, bh] = BOX[p.form] || BOX[p.cat]; return cm ? cm * 6.9 / p.h : Math.min(bw / p.w, bh / p.h); };
const LAYER = ['outer', 'bag', 'bottom', 'dress', 'shirt', 'top', 'neck', 'socks', 'shoes', 'hat', 'glasses'];
// a fit laid flat: where each picture goes in a box of W by H
function layFlat(ps, W, H, most = 0.8) {
  const o = {}; ps.forEach((p) => { const s = sized(p); o[p.cat] = { p, w: p.w * s, h: p.h * s }; });
  const { bottom, shoes, bag, hat, socks, glasses, neck } = o, out = [], tops = [o.outer, o.shirt, o.top, o.dress].filter(Boolean), many = tops.length - 1;
  const put = (e, x, y) => e && out.push({ ...e, x: x - e.w / 2, y });
  put(hat, 0, 0); let y = hat ? hat.h + 14 : 0; put(glasses, 0, y); if (glasses) y += glasses.h + 14;
  tops.forEach((e, i) => put(e, (i - many / 2) * 270, y + i * 40));
  const body = tops[many], waist = body ? y + many * 40 + body.h * (bottom ? 0.88 : 1) : y; put(bottom, 0, waist);
  const foot = waist + (bottom ? bottom.h + 10 : body ? 20 : 0); put(shoes, 0, foot); put(socks, shoes ? -230 : 0, foot + 20); put(bag, body || bottom ? 330 : 0, waist + (body || bottom ? 40 : 0)); put(neck, body || bottom ? -330 : 0, waist + (body || bottom ? 40 : 0));
  if (!out.length) return [];
  const l = Math.min(...out.map((e) => e.x)), r = Math.max(...out.map((e) => e.x + e.w)), b = Math.max(...out.map((e) => e.y + e.h)), u = Math.min(W / (r - l), H / b, most);
  return out.sort((a, c) => LAYER.indexOf(a.p.cat) - LAYER.indexOf(c.p.cat)).map((e) => ({ p: e.p, x: e.x * u + (W - (r + l) * u) / 2, y: e.y * u + (H - b * u) / 2, w: e.w * u }));
}
function flatPics(ps, W, H, thumb, most) { return layFlat(ps, W, H, most).map((e) => { const i = Paint.pic(e.p, thumb ? 200 : 400); i.dataset.id = e.p.id; i.style.cssText = `left:${e.x}px;top:${e.y}px;width:${e.w}px`; return i; }); }

// on the figure a scarf's stripes are counted along its hanging end only
const hang = (y) => Math.max(0, (y - 0.4) / 0.6);
let dressed = '', figure = null, figureScript = null;
// figure.js is large, so it loads the first time the fit opens; until then, or without it, the fit is laid flat
function loadFigure() {
  return figureScript ||= new Promise((ok) => document.head.append(el('script', { src: 'figure.js', onload: () => { drawFit(); ok(); }, onerror: ok })));
}
function showFigure() {
  loadFigure();
  if (!figure && window.Figure) { try { figure = Figure.create($('figure'), { person: who() }); dressed = JSON.stringify(who()); } catch (e) { console.error('figure', e); window.Figure = null; } }
  if (figure && dressed !== JSON.stringify(who())) { dressed = JSON.stringify(who()); figure.setPerson(who()); }
  // the figure has the same forms and takes the same look
  if (figure) Promise.resolve(figure.wear(fitting().map((p) => ({ id: p.id, form: p.form, color: p.color, stripes: p.form === 'scarf' ? p.stripes?.map(([a, b, c]) => [hang(a), hang(b), c]) : p.stripes, print: p.print?.own ? null : p.print, cloth: p.cloth, weave: p.weave, parts: p.parts })))).catch((e) => console.error('figure', e));
  return !!figure;
}
function drawFit() {
  if ($('fit').hidden) return;
  const ps = fitting(), flat = $('flat');
  if (showFigure()) flat.replaceChildren();
  else {
    const was = new Map([...flat.querySelectorAll('[data-id]')].map((i) => [i.dataset.id, i]));
    const next = flatPics(ps, flat.clientWidth, flat.clientHeight).map((n) => { const o = was.get(n.dataset.id); if (o) o.style.cssText = n.style.cssText; return o || n; });
    const keep = new Set(next); [...flat.children].forEach((c) => keep.has(c) || c.remove()); next.forEach((n, i) => { if (flat.children[i] !== n) flat.insertBefore(n, flat.children[i] || null); });
    if (!ps.length) flat.append(el('div', { className: 'hint' }, img('icons/tee.webp')));
  }
  $('worn').replaceChildren(...ps.map((p) => el('button', { label: tr('Take off') + ' ' + p.name, onclick: () => takeOff(p.id) }, Paint.pic(p))));
  const mine = FITS.find((f) => sameFit(f.ids));
  $('tools').replaceChildren(el('button', { label: 'Close fit', html: icon('x'), onclick: () => { if ($('look').hidden) return showFit(false); $('look').hidden = true; drawFit(); } }), el('button', { className: mine ? 'on' : '', label: mine ? 'Remove from saved fits' : 'Save fit', html: icon('heart', mine), disabled: !ps.length, onclick: () => like(mine) }), el('button', { label: 'Shuffle', html: icon('shuffle'), onclick: shuffle }), ...gated && $('look').hidden ? [el('button', { label: 'How I look', html: icon('face'), onclick: showMe })] : []);
  const at = $('fits').scrollLeft;
  $('fits').replaceChildren(...FITS.map((f, i) => { const b = el('button', { label: tr('Saved fit') + ' ' + (i + 1), 'aria-pressed': String(f === mine) }); b.dataset.fit = f.id; b.append(...flatPics(f.ids.map((id) => byId.get(id)), 56, 70, true).map((im) => { im.style.left = parseFloat(im.style.left) + 4 + 'px'; im.style.top = parseFloat(im.style.top) + 4 + 'px'; return im; })); return b; }));
  $('fits').scrollLeft = at; $('fits').hidden = !$('look').hidden; drawLook();
}
// one piece per place; a shirt hangs open over a tee and shows its collar under a sweater, but doesn't go with a hoodie, a fleece or another collar; a dress takes the place of top and bottom, only leggings go under it
const clash = (a, b) => a.cat === b.cat || [a, b].some((p) => p.cat === 'dress') && [a, b].some((p) => p.cat === 'top' || p.cat === 'bottom' && p.form !== 'leggings') || [a, b].some((p) => p.cat === 'shirt') && [a, b].some((p) => p.type === 'knit' && p.cat === 'top' && p.form !== 'sweat' || p.form === 'polo');
function putOn(ids, whole) {
  figure?.turnTo?.(0); // face the front to show what is new
  if (whole) S.fit = [...ids];
  else for (const id of ids) S.fit = [...worn().filter((i) => !clash(byId.get(i), byId.get(id))), id];
  S.fit.sort((a, b) => ORDER.indexOf(byId.get(a).cat) - ORDER.indexOf(byId.get(b).cat));
  changedFit();
}
function takeOff(id) { S.fit = S.fit.filter((i) => i !== id); changedFit(); }
function changedFit() { remember(); drawFit(); drawDock(); const f = document.querySelector('.facts'); if (f && S.open) document.querySelector('.card .wear').replaceWith(wear(byId.get(S.open))); }
function showFit(on) { if ($('fit').hidden !== on) return; $('fit').hidden = !on; document.body.classList.toggle('fitting', on); if (on) $('filters').hidden = true; else $('look').hidden = true; drawDock(); drawFit(); }
async function like(mine) {
  if (!mine) return save(() => store.put('fits', newId(), { ids: worn(), at: Date.now() }));
  const old = saved.fits[mine.id], photo = mine.id.startsWith('photo');
  return save(async () => { await (photo ? store.put('fits', mine.id, { gone: true }) : store.remove('fits', mine.id)); say('Removed', () => photo ? store.remove('fits', mine.id) : store.put('fits', mine.id, old)); });
}
function shuffle() {
  const own = P.filter((p) => !p.archived), any = (c) => { const l = own.filter((p) => p.cat === c); return l[Math.floor(Math.random() * l.length)]?.id; };
  const n = (c) => own.filter((p) => p.cat === c).length, dress = Math.random() * (n('dress') + n('top')) < n('dress');
  putOn([...dress ? ['dress'] : [Math.random() < 0.8 ? 'top' : 'shirt', 'bottom'], 'shoes', ...['outer', 'neck', 'hat', 'glasses', 'socks', 'bag'].filter(() => Math.random() < 0.4)].map(any).filter(Boolean), true);
}

/* ---------- drag: hold a piece, or pull a saved fit, and drop it on the figure ---------- */
let press = null, drag = null, quiet = 0, swipe = null;
const inStage = (x, y) => { const r = $('stage').getBoundingClientRect(); return !$('fit').hidden && x > r.left - 50 && x < r.right + 50 && y > r.top - 20 && y < r.bottom + 10; };
document.addEventListener('pointerdown', (e) => {
  const t = e.target.closest('[data-piece], [data-fit]'); if (!t || e.button || drag) return;
  press = { t, x: e.clientX, y: e.clientY, id: e.pointerId, touch: e.pointerType !== 'mouse' };
  if (press.touch) press.timer = setTimeout(() => lift(press.x, press.y), 230);
});
document.addEventListener('pointermove', (e) => {
  if (drag && e.pointerId === drag.id) return moveGhost(e.clientX, e.clientY);
  if (swipe && e.pointerId === swipe.id) { const d = e.clientX - swipe.x, end = !shown[shown.findIndex((p) => p.id === S.open) - Math.sign(d)]; swipe.d = d; swipe.pic.style.transform = `translateX(${end ? d / 4 : d}px)`; return; }
  if (!press || e.pointerId !== press.id) return;
  const dx = Math.abs(e.clientX - press.x), dy = Math.abs(e.clientY - press.y);
  if (!press.touch ? dx + dy > 6 : press.t.dataset.fit && dy > 8 && dy > dx) lift(e.clientX, e.clientY);
  else if (press.touch && dx + dy > 10) { // sideways on the open piece: to the next one
    if (press.t.classList.contains('big') && dx > dy) swipe = { id: e.pointerId, x: press.x, d: 0, at: e.timeStamp, pic: press.t.firstChild }; letGo();
  }
});
const letGo = () => { clearTimeout(press?.timer); press = null; };
function endSwipe(go, t) {
  const { d, at, pic } = swipe; swipe = null; quiet = Date.now(); if (go && Math.abs(d) > (t - at < 250 ? 24 : 70) && turn(d < 0 ? 1 : -1)) return;
  pic.animate([{ transform: pic.style.transform || 'none' }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.34,1.56,.64,1)' }); pic.style.transform = '';
}
document.addEventListener('pointerup', (e) => { if (swipe && e.pointerId === swipe.id) return endSwipe(true, e.timeStamp); letGo(); if (drag && e.pointerId === drag.id) drop(e.clientX, e.clientY); });
document.addEventListener('pointercancel', (e) => { if (swipe && e.pointerId === swipe.id) return endSwipe(false); letGo(); if (drag && e.pointerId === drag.id) endDrag(); });
document.addEventListener('touchmove', (e) => { if (drag) e.preventDefault(); }, { passive: false });
document.addEventListener('contextmenu', (e) => { if (e.target.closest('[data-piece], [data-fit]')) e.preventDefault(); });
document.addEventListener('dragstart', (e) => e.preventDefault());
function lift(x, y) {
  const { t, id, touch } = press; letGo(); const ghost = el('div', { id: 'ghost' });
  const f = t.dataset.fit && FITS.find((f) => f.id === t.dataset.fit), ids = f ? f.ids : [t.dataset.piece], w = f ? 130 : 110, h = f ? 170 : 130;
  ghost.style.width = w + 'px'; ghost.style.height = h + 'px'; if (f) ghost.className = 'fit';
  ghost.append(...(f ? flatPics(ids.map((i) => byId.get(i)), w, h, true) : [Paint.pic(byId.get(ids[0]), 400)])); document.body.append(ghost);
  drag = { id, ids, whole: !!f, t, ghost, w, h, up: touch ? 36 : 0 }; t.classList.add('lifted'); document.body.classList.add('dragging'); $('filters').hidden = true; showFit(true); moveGhost(x, y);
  ghost.animate([{ scale: .5, opacity: .4 }, { scale: 1, opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.34,1.56,.64,1)' }); navigator.vibrate?.(8);
}
function moveGhost(x, y) { drag.ghost.style.transform = `translate(${x - drag.w / 2}px, ${y - drag.h / 2 - drag.up}px)`; $('stage').classList.toggle('over', inStage(x, y)); }
function drop(x, y) { const d = drag, hit = inStage(x, y); endDrag(); if (hit) putOn(d.ids, d.whole); }
function endDrag() { drag.ghost.remove(); drag.t.classList.remove('lifted'); document.body.classList.remove('dragging'); $('stage').classList.remove('over'); drag = null; quiet = Date.now(); }
// taps
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-piece], [data-fit]');
  if (Date.now() - quiet < 350) { if (t) { e.preventDefault(); e.stopPropagation(); } return; }
  if (!t) { if (!($('filters').hidden && $('more').hidden) && !e.target.closest('#filters, #more, #dock') && e.target.isConnected) { $('filters').hidden = $('more').hidden = true; drawDock(); } return; }
  if (t.dataset.fit) return putOn(FITS.find((f) => f.id === t.dataset.fit).ids, true);
  $('filters').hidden = $('more').hidden = true; drawDock();
  if (t.classList.contains('big') || t.dataset.piece === S.open) return fold();
  S.editing = false; unfold(t.dataset.piece);
}, true);
addEventListener('keydown', (e) => {
  if (e.target.matches('input')) return;
  if (e.key === 'Escape') { if (drag) endDrag(); else if (!$('add').hidden) $('addbar').firstChild?.click(); else if (S.open) { const c = cellOf(S.open); fold(); c?.focus({ preventScroll: true }); } else if (!($('filters').hidden && $('more').hidden)) { $('filters').hidden = $('more').hidden = true; drawDock(); } else showFit(false); }
  const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (step && S.open && $('add').hidden) { const n = shown[shown.findIndex((p) => p.id === S.open) + step]; if (n) { e.preventDefault(); turn(step); } }
});

/* ---------- dock ---------- */
function drawDock() {
  const some = Object.keys(S.filter).length > 0, d = $('dock');
  if (!$('filters').hidden) $('more').hidden = true;
  if (!d.children.length) d.append(
    el('button', { label: 'Filter', html: icon('sliders'), onclick: () => { const h = $('filters').hidden; $('filters').hidden = !h; if (h) { if (innerWidth < 900) showFit(false); drawFilters(); } drawDock(); } }),
    el('button', { label: 'Fit', html: icon('person'), onclick: () => showFit($('fit').hidden) }),
    el('button', { label: 'Add photos', html: icon('plus'), onclick: () => { const h = $('more').hidden; $('filters').hidden = true; $('more').hidden = !h; drawDock(); } }));
  d.children[0].setAttribute('aria-expanded', String(!$('filters').hidden)); d.children[0].classList.toggle('mark', some);
  d.children[1].setAttribute('aria-expanded', String(!$('fit').hidden)); d.children[1].classList.toggle('mark', S.fit.length > 0);
  d.children[2].setAttribute('aria-expanded', String(!$('more').hidden));
}

/* ---------- new photos: cut.js finds the clothes on this device, nothing is sent anywhere until saved ---------- */
let worker = null, job = 0; const jobs = new Map(), queue = [];
function cutOut(bitmap, step) {
  if (!worker) {
    worker = new Worker('cut.js');
    worker.onmessage = ({ data }) => { const j = jobs.get(data.job); if (!j) return; if (data.step) return j.step(data.step); jobs.delete(data.job); data.error ? j.no(new Error(data.error)) : j.ok(data.pieces); };
    worker.onerror = (e) => { jobs.forEach((j) => j.no(new Error(e.message || 'worker'))); jobs.clear(); worker.terminate(); worker = null; };
  }
  return new Promise((ok, no) => { jobs.set(++job, { ok, no, step }); worker.postMessage({ job, bitmap }, [bitmap]); });
}
const lab = (r, g, b) => { [r, g, b] = [r, g, b].map((v) => (v /= 255) > 0.04045 ? ((v + 0.055) / 1.055) ** 2.4 : v / 12.92); const f = (t) => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116, x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047), y = f(0.2126 * r + 0.7152 * g + 0.0722 * b), z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
const LABS = Object.entries(HEX).map(([n, h]) => [n, lab(...[1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)))]);
// what the cut-out looks like: its colour group and exact colour here, stripes, print and cloth from the figure's reader
async function readLook(blob, form) {
  const b = await createImageBitmap(blob), k = Math.min(1, 220 / Math.max(b.width, b.height)), c = el('canvas', { width: Math.max(1, Math.round(b.width * k)), height: Math.max(1, Math.round(b.height * k)) }), x = c.getContext('2d', { willReadFrequently: true });
  x.imageSmoothingQuality = 'high'; x.drawImage(b, 0, 0, c.width, c.height); const d = x.getImageData(0, 0, c.width, c.height).data, votes = {};
  for (let i = 0; i < d.length; i += 28) if (d[i + 3] > 200) { const q = lab(d[i], d[i + 1], d[i + 2]); let best = 1e9, n; for (const [name, l] of LABS) { const e = (q[0] - l[0]) ** 2 * 0.6 + (q[1] - l[1]) ** 2 + (q[2] - l[2]) ** 2; if (e < best) { best = e; n = name; } } votes[n] = (votes[n] || 0) + 1; }
  const colour = Object.keys(votes).sort((a, z) => votes[z] - votes[a])[0] || 'grey';
  await loadFigure(); let look = {};
  if (window.Figure?.look) { const u = URL.createObjectURL(blob); try { look = await Figure.look(u, form); } catch (e) { console.error('look', e); } URL.revokeObjectURL(u); }
  const { color, stripes, print, cloth } = look; return JSON.parse(JSON.stringify({ colour, color: color || HEX[colour], stripes, print, cloth }));
}
// how a look is kept: print and cloth pictures as uploads, stripes as text
const toBlob = (u) => { const [head, b] = u.split(','); return new Blob([Uint8Array.from(atob(b), (c) => c.charCodeAt(0))], { type: head.slice(5, head.indexOf(';')) }); };
async function packLook({ type, form, colour, color, stripes, print, cloth }) {
  const d = { type, form, colour, color }; if (stripes) d.stripes = JSON.stringify(stripes);
  if (print) d.print = { ...print, img: await store.upload(toBlob(print.img)) };
  if (cloth) d.cloth = { ...cloth, img: await store.upload(toBlob(cloth.img)) };
  return d;
}
const unpackLook = (d) => ({ ...d, stripes: d.stripes && JSON.parse(d.stripes), print: d.print && { ...d.print, img: store.url(d.print.img) }, cloth: d.cloth && { ...d.cloth, img: store.url(d.cloth.img) } });
// photos chosen, dropped or pasted, and web links to a picture, all go through the same steps
function take(list) {
  if (gated && !Account.session) return; if (!list.length) return; const idle = $('add').hidden; queue.push(...list.map((src) => ({ src }))); $('more').hidden = true; drawDock(); if (idle) { batch.at = 0; batch.of = 0; } batch.of += list.length; if (idle) nextPhoto(); else readAhead(); }
$('file').onchange = (e) => { const l = [...e.target.files]; e.target.value = ''; take(l); };
const LINK = /^(https?:\/\/\S+|data:image\/\S+)$/i;
// what a drop or a paste holds: the picture itself if there is one, else the address of the picture that was dragged or copied
function pictures(files, html, text) {
  const pics = [...files].filter((f) => f.type.startsWith('image/')); if (pics.length) return pics;
  const src = html && new DOMParser().parseFromString(html, 'text/html').querySelector('img[src]')?.getAttribute('src');
  return [src, ...(text || '').split(/\s+/)].filter((u) => u && LINK.test(u)).slice(0, 1);
}
const held = (d) => pictures(d.files, d.getData('text/html'), d.getData('text/uri-list') || d.getData('text/plain'));
async function pasteNow() {
  try {
    const files = []; let html = '', text = '';
    for (const it of await navigator.clipboard.read()) for (const t of it.types) { if (t.startsWith('image/')) files.push(await it.getType(t)); else if (t === 'text/html') html = await (await it.getType(t)).text(); else if (t === 'text/plain' || t === 'text/uri-list') text = await (await it.getType(t)).text(); }
    const l = pictures(files.slice(0, 1), html, text); l.length ? take(l) : say('Copy a picture first');
  } catch (e) { console.warn('paste', e); say(matchMedia('(hover: hover)').matches ? 'Press Ctrl or ⌘ and V' : 'Paste is not allowed here'); }
}
addEventListener('paste', (e) => { if (e.target.matches?.('input')) return; const l = held(e.clipboardData); if (l.length) { e.preventDefault(); take(l); } });
let dropping; const outside = (e) => !drag && [...e.dataTransfer.types].some((t) => ['Files', 'text/uri-list', 'text/html'].includes(t));
addEventListener('dragover', (e) => { if (!outside(e)) return; e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; document.body.classList.add('dropping'); clearTimeout(dropping); dropping = setTimeout(() => document.body.classList.remove('dropping'), 250); });
addEventListener('drop', (e) => { if (!outside(e)) return; e.preventDefault(); document.body.classList.remove('dropping'); const l = held(e.dataTransfer); l.length ? take(l) : say('Drop a picture'); });
class Say extends Error {}
// most sites do not let another page read their pictures, so a store with a server fetches them instead
async function fromLink(u) {
  let b = null; try { const r = await fetch(u, { referrerPolicy: 'no-referrer' }); if (r.ok) b = await r.blob(); } catch {}
  if (!b?.type.startsWith('image/') && store?.fetchPicture) b = await store.fetchPicture(u).catch((e) => { console.error('link', e); return null; });
  if (!b?.type.startsWith('image/')) throw new Say('This site keeps its pictures to itself. Copy the picture, not the link.');
  return b;
}
function drawMore() {
  const b = (i, t, onclick) => el('button', { onclick, html: icon(i) + tr(t) });
  $('more').replaceChildren(b('photo', 'Photos', () => $('file').click()), b('paste', 'Paste', pasteNow), gated ? b('face', 'Me', () => showMe()) : el('button', { onclick: () => speak(speaks() === 'fr' ? 'en' : 'fr') }, raw(speaks() === 'fr' ? 'English' : 'Français')));
}
// one photo: the picture, then the clothes in it. The next one is read while this one is being looked at.
const batch = { at: 0, of: 0 };
async function readPhoto(j) {
  const step = (t) => { j.text = t; j.tell?.(); }; let file = j.src, why = '', list = null;
  if (typeof file === 'string') { step('Getting the picture'); file = await fromLink(file); step(''); }
  j.url = URL.createObjectURL(file); if (j.gone) URL.revokeObjectURL(j.url); j.tell?.();
  const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
  if (store?.read) list = await smartRead(bmp, step).catch((e) => { console.error('read', e); why = e.told ? e.message : ''; return null; });
  if (!list) { // without an account, or when Claude can't be reached: the model on this device alone
    list = []; if (j.gone) return { list, why }; for (const p of await cutOut(bmp, step)) { const form = SHAPES[p.type][0]; list.push({ type: p.type, form, blob: p.blob, ...await readLook(p.blob, form) }); }
  }
  return { list, why };
}
const begin = (j) => { if (!j.ready) { j.ready = readPhoto(j); j.ready.catch(() => {}); } return j.ready; };
const readAhead = () => { if (queue[0] && !$('add').hidden) begin(queue[0]); };
async function nextPhoto() {
  const j = queue.shift(); if (!j) { $('add').hidden = true; return; } batch.at++;
  const box = $('found'), msg = $('msg'), count = batch.of > 1 ? `${batch.at} ${tr('of')} ${batch.of}` : ''; let gone = false, items = [], now = null;
  const tell = (t) => { msg.textContent = [count, tr(t)?.replace('Getting ready', tr('Getting ready'))].filter(Boolean).join(' · '); };
  const done = () => { gone = j.gone = true; j.tell = null; URL.revokeObjectURL(j.url); nextPhoto(); };
  const go = el('button', { className: 'go', label: 'Add to wardrobe', html: icon('tick'), disabled: true });
  $('addbar').replaceChildren(el('button', { label: 'Skip photo', html: icon('x'), onclick: done }), go);
  $('add').hidden = false; $('fix').replaceChildren(); box.replaceChildren(); $('addbar').firstChild.focus({ preventScroll: true });
  const draw = () => {
    box.classList.toggle('one', items.length === 1);
    box.replaceChildren(...items.map((p) => el('button', { className: (p.on ? 'kept' : '') + (p === now ? ' now' : ''), label: cap(p.type), 'aria-pressed': String(p.on), onclick: () => { if (now === p || !p.on) p.on = !p.on; now = p; draw(); } }, Paint.pic(p, 400), el('span', { className: 'tick', html: icon('tick') }), el('img', { className: 'type', src: `icons/${p.type}.webp`, alt: '' }))));
    keepRows($('fix'), () => $('fix').replaceChildren(...(now?.on ? [typeRow(now.type, async (t) => { const p = now; p.type = t; p.form = SHAPES[t][0]; draw(); if (!p.blob) return; const l = await readLook(p.blob, p.form); if (!gone && p.type === t) { Object.assign(p, { stripes: null, print: null, cloth: null }, l, p.brand !== undefined && { colour: p.colour }); draw(); } }), shapeRow(now, (f) => { now.form = f; draw(); }) || '', dotRow(now.colour, (c) => { Object.assign(now, { colour: c, color: HEX[c], stripes: null, print: null, cloth: null }); draw(); /* a colour picked by hand means plain */ })] : []))); go.disabled = !items.some((p) => p.on);
  };
  j.tell = () => { if (gone || items.length) return; tell(j.text); if (j.url && !box.firstChild) box.replaceChildren(el('img', { className: 'photo', src: j.url, alt: '' })); };
  try {
    const ready = begin(j); j.tell(); const { list, why } = await ready; if (gone) return;
    items = list.map((p) => ({ ...p, id: newId(), on: true })); tell(items.length ? why : 'No clothes found'); now = items[0] || null; draw(); readAhead();
    go.onclick = async () => {
      if (!store) return; go.disabled = true; tell('Saving'); const keep = items.filter((p) => p.on);
      try {
        for (const p of keep) if (!p.done) { await store.put('pieces', p.id, { ...await packLook(p), brand: p.brand || '', style: p.style || 'Casual', at: Date.now() }); p.done = true; }
        const one = Object.values(Object.fromEntries(keep.map((p) => [slotOf(p), p.id]))); if (one.length > 1) await store.put('fits', newId(), { ids: one, at: Date.now() }); // the photo was a fit, so keep it as one
        if (!gone) done();
      } catch (e) { console.error('save', e); tell('Not saved. Try again.'); go.disabled = false; }
    };
  } catch (e) { console.error('photo', e); if (!gone) { tell(e instanceof Say ? e.message : 'This photo did not work'); box.replaceChildren(); readAhead(); } }
}

/* ---------- language ---------- */
const langRow = () => ['Français', 'English'].map((t, i) => { const l = ['fr', 'en'][i]; return el('button', { type: 'button', lang: l, 'aria-pressed': String(speaks() === l), onclick: () => speak(l, true) }, raw(t)); });
function speak(l, keep) {
  lang = l; try { localStorage.lang = l; } catch {} inWords(); redraw(); if (!$('sign').hidden) askSignIn();
  if (keep && gated && Account.session && store) store.put('me', 'me', { ...me(), lang: l }).catch((e) => console.error('lang', e)); // so the next phone or computer knows
}
// what is on the page from the start
function inWords() { document.documentElement.lang = speaks(); document.title = tr('Wardrobe'); document.querySelectorAll('body > [aria-label], #fit > [aria-label]').forEach((e) => { e.dataset.says ||= e.getAttribute('aria-label'); e.setAttribute('aria-label', tr(e.dataset.says)); }); $('dock').replaceChildren(); drawMore(); }

/* ---------- start ---------- */
let resized, width = innerWidth; addEventListener('resize', () => { clearTimeout(resized); resized = setTimeout(() => { if (innerWidth !== width) { width = innerWidth; drawGrid(); } drawFit(); }, 120); });
function redraw() { rebuild(); const had = document.activeElement?.id === 'brand'; if (!had) drawGrid(); if (!$('filters').hidden) drawFilters(); drawFit(); drawDock(); }
inWords(); rebuild(); drawGrid(); drawDock();
openStore((kind, data) => { saved[kind] = data; if (kind === 'me' && !lang && ['fr', 'en'].includes(data.me?.lang)) { lang = data.me.lang; inWords(); } if (store) redraw(); }).then((s) => { store = s; redraw(); }).catch((e) => { console.error('store', e); say(Account.session ? 'No connection. Reload to try again.' : 'Changes will not be saved here'); });
