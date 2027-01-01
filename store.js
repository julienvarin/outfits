// Where added clothes, edits and saved fits are kept.
// Signed in on the website: Supabase, one private wardrobe per person. On claude.ai: the page's own database, so they follow the account.
// Anywhere else they stay in this browser (IndexedDB). Each is an object with the same functions: start, put, remove, upload, url.
const KINDS = ['pieces', 'edits', 'fits', 'me'];
// the public address and public key of the Supabase project; its rules decide who sees what. Empty: no accounts.
const CLOUD = window.CLOUD || { url: 'https://yqsyuoxqppfgajsulrhf.supabase.co', key: 'sb_publishable_en1THisTShEFmcx5tPq1kQ_XKQHYl5n' };

const browserStore = {
  async start(onChange) {
    this.db = await new Promise((ok, no) => {
      const r = indexedDB.open('wardrobe', 2);
      r.onupgradeneeded = () => [...KINDS, 'pictures'].filter((k) => !r.result.objectStoreNames.contains(k)).forEach((k) => r.result.createObjectStore(k));
      r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
    });
    this.urls = {}; this.onChange = onChange;
    for (const [id, blob] of await this.all('pictures')) this.urls[id] = URL.createObjectURL(blob);
    for (const k of KINDS) onChange(k, Object.fromEntries(await this.all(k)));
  },
  ask(kind, mode, fn) { return new Promise((ok, no) => { const t = this.db.transaction(kind, mode), r = fn(t.objectStore(kind)); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => no(t.error); }); },
  async all(kind) { const keys = await this.ask(kind, 'readonly', (s) => s.getAllKeys()), vals = await this.ask(kind, 'readonly', (s) => s.getAll()); return keys.map((k, i) => [k, vals[i]]); },
  async put(kind, id, data) { await this.ask(kind, 'readwrite', (s) => s.put(data, id)); this.onChange(kind, Object.fromEntries(await this.all(kind))); },
  async remove(kind, id) { await this.ask(kind, 'readwrite', (s) => s.delete(id)); this.onChange(kind, Object.fromEntries(await this.all(kind))); },
  async upload(blob) { const id = newId(); await this.ask('pictures', 'readwrite', (s) => s.put(blob, id)); this.urls[id] = URL.createObjectURL(blob); return id; },
  url(id) { return this.urls[id] || ''; },
};

const claudeStore = {
  async start(onChange) {
    await Promise.all(KINDS.map((k) => new Promise((ok) => {
      const timer = setTimeout(ok, 10000);
      this.db.collection(k).onSnapshot((snap) => { onChange(k, Object.fromEntries(snap.docs.map((d) => [d.id, d.data()]))); clearTimeout(timer); ok(); }, (e) => { console.error('db', e); clearTimeout(timer); ok(); });
    })));
  },
  put(kind, id, data) { return this.db.doc(`${kind}/${id}`).set(data); },
  remove(kind, id) { return this.db.doc(`${kind}/${id}`).delete(); },
  async upload(blob) { return (await this.assets.upload(blob)).id; },
  url(id) { return /^[\w-]+$/.test(id) ? '/_blob/' + id : ''; },
};

const Account = {
  session: (() => { try { return CLOUD.url ? JSON.parse(localStorage.account || 'null') : null; } catch { return null; } })(),
  keep(d) { this.session = d && { access: d.access_token, refresh: d.refresh_token, until: Date.now() + (d.expires_in || 3600) * 1000 }; d ? localStorage.account = JSON.stringify(this.session) : localStorage.removeItem('account'); },
  async ask(path, { method = 'POST', body, headers = {}, raw } = {}) {
    const res = await fetch(CLOUD.url + path, { method, headers: { apikey: CLOUD.key, 'Content-Type': 'application/json', ...headers }, body: body && JSON.stringify(body) });
    if (res.ok && raw) return res; const text = await res.text(); let d = null; try { d = text ? JSON.parse(text) : null; } catch {}
    if (!res.ok) throw Object.assign(new Error(d?.error_description || d?.msg || d?.error || d?.message || 'HTTP ' + res.status), { status: res.status, told: typeof d?.error === 'string' && path.startsWith('/functions') }); return d;
  },
  async signIn(email, password) { this.keep(await this.ask('/auth/v1/token?grant_type=password', { body: { email, password } })); try { localStorage.mail = email; } catch {} },
  join(code, email, password) { return this.ask('/functions/v1/wardrobe', { body: { do: 'join', code, email, password } }); },
  signOut() { const a = this.session?.access; this.keep(null); localStorage.removeItem('mail'); if (a) return this.ask('/auth/v1/logout?scope=local', { headers: { Authorization: 'Bearer ' + a } }).catch(() => {}); },
  // one refresh at a time, also between tabs: a used refresh token does not work twice
  refresh() { return this.busy ||= (navigator.locks ? navigator.locks.request('account', () => this.renew()) : this.renew()).finally(() => { this.busy = null; }); },
  async renew(again) {
    const now = JSON.parse(localStorage.account || 'null'); if (now && now.access !== this.session.access) { this.session = now; return; }
    try { this.keep(await this.ask('/auth/v1/token?grant_type=refresh_token', { body: { refresh_token: this.session.refresh } })); } catch (e) {
      if (e.status !== 400 && e.status !== 401) throw e; // no connection or a busy server never signs anyone out
      if (!again) { await new Promise((ok) => setTimeout(ok, 1500)); return this.renew(true); } // one refusal can be a hiccup, two are an answer
      this.keep(null); location.reload(); throw e;
    }
  },
  async mine(path, o = {}, again) {
    if (this.session.until < Date.now() + 60000) await this.refresh();
    try { return await this.ask(path, { ...o, headers: { ...o.headers, Authorization: 'Bearer ' + this.session.access } }); } catch (e) { if (e.status !== 401 || again) throw e; await this.refresh(); return this.mine(path, o, true); }
  },
};
const cloudStore = {
  rows: {},
  async start(onChange) {
    this.onChange = onChange; await this.pull(); let at = Date.now();
    document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - at > 30000) { at = Date.now(); this.pull().catch((e) => console.error('pull', e)); } }); // changes made on another device
  },
  async pull() {
    const all = []; for (;;) { const page = await Account.mine(`/rest/v1/items?select=kind,id,data&order=kind,id&limit=500&offset=${all.length}`, { method: 'GET' }); all.push(...page); if (page.length < 500) break; }
    for (const k of KINDS) { this.rows[k] = Object.fromEntries(all.filter((r) => r.kind === k).map((r) => [r.id, r.data])); this.onChange(k, this.rows[k]); }
  },
  async put(kind, id, data) { await Account.mine('/rest/v1/items?on_conflict=user_id,kind,id', { body: { kind, id, data, updated_at: new Date().toISOString() }, headers: { Prefer: 'return=minimal,resolution=merge-duplicates' } }); this.rows[kind] = { ...this.rows[kind], [id]: data }; this.onChange(kind, this.rows[kind]); },
  async remove(kind, id) { await Account.mine(`/rest/v1/items?kind=eq.${kind}&id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' }); const { [id]: _, ...rest } = this.rows[kind]; this.rows[kind] = rest; this.onChange(kind, rest); },
  upload: (blob) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => no(r.error); r.readAsDataURL(blob); }), // prints are small, so they stay inside the piece
  url: (u) => /^data:image\//.test(u) ? u : '',
  // Claude reads a photo on the server; what: 'clothes' or 'face'
  read: (what, image) => Account.mine('/functions/v1/wardrobe', { body: { do: what, image } }),
  fetchPicture: async (link) => (await Account.mine('/functions/v1/wardrobe', { body: { do: 'picture', link }, raw: true })).blob(),
};

const newId = () => [...crypto.getRandomValues(new Uint8Array(10))].map((b) => b.toString(16).padStart(2, '0')).join('');

// what was saved in this browser before signing in moves into the account, once
const openHere = async () => { const here = {}, old = Object.create(browserStore); await old.start((k, d) => { here[k] = d; }); return { here, old }; };
const addedHere = async () => Object.keys((await openHere()).here.pieces || {}).length;
async function bringAlong(addedOnly) {
  const { here, old } = await openHere();
  if (addedOnly) { // no changes or fits that belong to clothes the page shipped with
    const has = (id) => id in here.pieces; here.edits = Object.fromEntries(Object.entries(here.edits).filter(([id]) => has(id))); here.fits = Object.fromEntries(Object.entries(here.fits).filter(([, f]) => f.ids?.every(has)));
  }
  const inline = async (part) => { const b = part && await old.ask('pictures', 'readonly', (s) => s.get(part.img)); return b ? { ...part, img: await cloudStore.upload(b) } : undefined; };
  await cloudStore.pull();
  for (const k of ['pieces', 'edits', 'fits']) for (const [id, d] of Object.entries(here[k] || {})) {
    if (cloudStore.rows[k][id]) continue; const row = { ...d };
    for (const part of ['print', 'cloth']) if (d[part]?.img) { row[part] = await inline(d[part]); if (!row[part]) delete row[part]; }
    await cloudStore.put(k, id, row);
  }
}

async function openStore(onChange) {
  let store = Account.session ? cloudStore : browserStore;
  if (window.claude?.use) {
    const [db, assets] = await Promise.all([claude.use('db'), claude.use('assets')]);
    if (db && assets) store = Object.assign(claudeStore, { db, assets });
  }
  await store.start(onChange);
  return store;
}
