import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const all = process.argv.slice(2);
const p = await b.newPage({ viewport: { width: 1024, height: 1024 } });
p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => m.type() === 'error' && console.log(m.text()));
await p.goto('http://localhost:8766/models.html'); await p.waitForFunction(() => window.ready, null, { timeout: 30000 });
for (const n of all.length ? all : await p.evaluate(() => window.MODELS)) { await p.evaluate((n) => window.renderModel(n), n); await p.locator('canvas').screenshot({ path: `out/${n}.png`, omitBackground: true }); }
await b.close();
