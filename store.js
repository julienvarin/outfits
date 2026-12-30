// Where added clothes, edits and saved fits are kept.
// On claude.ai the page's own database is used, so they follow the account. Anywhere else they stay in this browser (IndexedDB).
// To move to a server later, write another object with the same four functions: start, put, remove, upload.
const KINDS = ['pieces', 'edits', 'fits'];

const browserStore = {
  async start(onChange) {
    this.db = await new Promise((ok, no) => {
      const r = indexedDB.open('wardrobe', 1);
      r.onupgradeneeded = () => [...KINDS, 'pictures'].forEach((k) => r.result.createObjectStore(k));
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

const newId = () => [...crypto.getRandomValues(new Uint8Array(10))].map((b) => b.toString(16).padStart(2, '0')).join('');

async function openStore(onChange) {
  let store = browserStore;
  if (window.claude?.use) {
    const [db, assets] = await Promise.all([claude.use('db'), claude.use('assets')]);
    if (db && assets) store = Object.assign(claudeStore, { db, assets });
  }
  await store.start(onChange);
  return store;
}
