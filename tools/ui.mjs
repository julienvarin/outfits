import { chromium, devices } from '/home/user/w/icons/node_modules/playwright-core/index.mjs';
import fs from 'fs';
const what = process.argv[2] || 'all', out = '/home/user/w/shots'; fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let bad = 0; const ok = (n, v) => { console.log(v ? 'ok  ' : 'FAIL', n); if (!v) bad++; };
const ctx = await b.newContext(what === 'wide' ? { viewport: { width: 1300, height: 850 } } : { ...devices['iPhone 13'], defaultBrowserType: undefined });
const p = await ctx.newPage(); p.on('pageerror', (e) => { console.log('ERR', e.message); bad++; }); p.on('console', (m) => m.type() === 'error' && console.log('console', m.text()));
await p.goto('http://localhost:8770/'); await p.waitForTimeout(1200);
const shot = (n) => p.screenshot({ path: `${out}/${what}-${n}.png` }), fit = () => p.evaluate(() => S.fit.join()), n = (q) => p.locator(q).count();
const until = (q, k) => p.waitForFunction(([q, k]) => document.querySelectorAll(q).length === k, [q, k], { timeout: 8000 }).then(() => true, () => false);
const cdp = await ctx.newCDPSession(p);
const center = async (q) => { const r = await p.locator(q).first().boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; };
async function hold(from, to, wait = 300) { const T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y]) => ({ x, y })) }); await T('touchStart', [from]); await p.waitForTimeout(wait); for (let i = 1; i <= 8; i++) { const k = i / 8; await T('touchMove', [[from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k]]); await p.waitForTimeout(25); if (i === 7) await shot('dragging'); } await T('touchEnd', []); await p.waitForTimeout(500); }
if (what === 'photo') {
  await p.setInputFiles('#file', process.argv.slice(3)); const t = Date.now();
  await p.waitForFunction(() => document.querySelector('#found button') || /No|not/.test(document.querySelector('#msg').textContent), null, { timeout: 100000 }); console.log('seconds', (Date.now() - t) / 1000, 'found', await n('#found button')); await p.waitForTimeout(300); await shot('found');
  await p.locator('#addbar .go').click(); await p.waitForTimeout(800); await p.reload(); await p.waitForTimeout(1000); ok('added pieces come first after reload', await p.evaluate(() => P[0].added === true && !!P[0].form && !!P[0].color)); await shot('added');
} else if (what === 'wide') {
  await shot('grid'); await p.locator('.cell').nth(20).click(); await p.waitForTimeout(900); await shot('open'); ok('open', await n('.open') === 1);
  const [x, y] = await center('.big'); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 30, y + 30, { steps: 4 }); await p.waitForTimeout(500); const [sx, sy] = await center('#stage'); await p.mouse.move(sx, sy, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(600); ok('mouse drag puts it on', (await fit()).length > 0); await shot('fit');
} else {
  ok('150 cells', await n('.cell') === 150); await shot('grid');
  await p.locator('[data-piece=tee_stripe]').tap(); await p.waitForTimeout(250); await shot('mid'); await p.waitForTimeout(900); await shot('open'); ok('opened', await p.evaluate(() => S.open) === 'tee_stripe');
  const r = await p.locator('.big').boundingBox(); ok('in the middle of the screen', r.y > 0 && r.y + r.height < 664);
  await p.locator('.facts [aria-label=Edit]').tap(); await p.waitForTimeout(300); await shot('edit');
  await p.locator('.edit .types button').nth(1).tap(); await p.waitForTimeout(300); ok('type changed', await p.evaluate(() => byId.get('tee_stripe').type) === 'shirt'); await p.locator('.edit .types button').nth(0).tap(); await p.waitForTimeout(200);
  await p.locator('.edit [aria-label=Archive]').tap(); await p.waitForTimeout(300); ok('archived', await n('[data-piece=tee_stripe]') === 0); await p.locator('#toast button').tap(); await p.waitForTimeout(300); ok('undo', await n('.cell[data-piece=tee_stripe]') === 1);
  await p.evaluate(() => scrollTo(0, 0)); await p.locator('#dock button').first().tap(); await p.waitForTimeout(500); await shot('filters');
  await p.locator('#filters .types button').nth(3).tap(); await p.waitForTimeout(500); ok('jackets only', await p.evaluate(() => shown.length && shown.every((q) => q.type === 'jacket'))); await shot('jackets');
  await p.locator('#filters .types button').nth(3).tap(); await p.locator('#filters .words button', { hasText: 'Mine' }).tap(); await p.waitForTimeout(300); ok('mine', await n('.cell') === 35); await p.locator('#dock button').first().tap(); await p.waitForTimeout(300); await shot('mine');
  await hold(await center('[data-piece=tee_stripe]'), [195, 420]); ok('hold and drop puts it on', await fit() === 'tee_stripe'); 
  await p.evaluate(() => { document.querySelector('[data-piece=shorts_navy]').scrollIntoView({ block: 'start' }); scrollBy(0, -20); }); await p.waitForTimeout(200); await hold(await center('[data-piece=shorts_navy]'), [195, 420]); ok('second piece joins', (await fit()).split(',').length === 2); await shot('two');
  const before = await n('#fits button'); await p.locator('#tools [aria-label="Save fit"]').tap(); await p.waitForTimeout(400); ok('saved', await until('#fits button', before + 1)); 
  await hold(await center('#fits button:nth-child(2)'), [195, 420], 0); ok('pulling a saved fit wears it', (await fit()).split(',').length >= 3); await shot('fit');
  await p.locator('#worn button').first().tap(); await p.waitForTimeout(200); ok('take off', !(await fit()).includes('hat_trapper')); 
  ok('figure is there', await p.evaluate(() => !!figure && !!document.querySelector('#figure canvas')) && !(await n('#flat img')));
  await p.waitForTimeout(1500); await shot('figure'); const f0 = await fit(); const [fx, fy] = await center('#figure'); await hold([fx, fy], [fx + 70, fy], 0); ok('turning it does not start a drag', await fit() === f0 && !(await n('#ghost'))); await p.waitForTimeout(600); await shot('turned');
  await p.locator('#tools [aria-label=Shuffle]').tap(); await p.waitForTimeout(2000); await shot('shuffle');
  await p.evaluate(() => putOn(P.filter((q) => !q.mine && ['shirt', 'jeans', 'shoes', 'bag'].includes(q.type)).reduce((m, q) => (m.some((i) => byId.get(i).type === q.type) ? m : [...m, q.id]), []), true)); await p.waitForTimeout(2000); await shot('examples');
  ok('figure has the room', await p.evaluate(() => document.querySelector('#figure').offsetHeight / innerHeight) >= 0.44);
  await p.reload(); await p.waitForTimeout(1000); await p.locator('#dock button').nth(1).tap(); await p.waitForTimeout(500); ok('saved fit survives reload', await until('#fits button', before + 1));
  await p.locator('#fits button').first().tap(); await p.waitForTimeout(300); await p.locator('#tools [aria-label^=Remove]').tap(); await p.waitForTimeout(300); ok('removed', await until('#fits button', before)); await p.locator('#toast button').tap(); await p.waitForTimeout(300); ok('undo remove', await until('#fits button', before + 1));
  ok('no sideways scroll', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); 
}
console.log(bad ? bad + ' FAILED' : 'all good'); await b.close();
