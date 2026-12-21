// tools/make-og.mjs
//
// Rendert og.png (1200x630) in de groene huisstijl: wordmark, Grogg en een tekstballon met de
// kop, uit de zelfgehoste Plus Jakarta Sans en grogg.webp. Geen projectbeelden erin: die wisselen.
// De kop hieronder staat los van content/site.json; wijzig je hem daar, pas hem dan ook hier aan.
//
//   NODE_PATH=$(npm root -g) node tools/make-og.mjs
//
// Playwright komt uit een globale installatie, zie tools/check.mjs.

import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

let chromium;
try {
  const require = createRequire(import.meta.url);
  const from = process.env.PLAYWRIGHT_MODULE
    ? join(process.env.PLAYWRIGHT_MODULE, 'index.js')
    : 'playwright';
  ({ chromium } = require(from));
} catch {
  console.error(
    'Playwright niet gevonden. Zet NODE_PATH naar een globale node_modules of\n' +
      'PLAYWRIGHT_MODULE naar de map van het playwright-pakket.'
  );
  process.exit(2);
}

// Als data-URI, want een pagina uit setContent mag geen file:// laden. Alleen in het geheugen.
const uri = (file, mime) => `data:${mime};base64,` + readFileSync(join(root, file)).toString('base64');
const font = uri('fonts/plus-jakarta-sans.woff2', 'font/woff2');
const grogg = uri('grogg.webp', 'image/webp');

// Dezelfde vormtaal als de hero van de pagina: Grogg links, een witte tekstballon met de kop
// rechts (rand 1,5px in de lijnkleur, radius 22px, staartje naar Grogg), alles 1,5 keer groter.
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:"Plus Jakarta Sans";font-weight:200 800;src:url("${font}") format("woff2")}
html,body{margin:0;width:1200px;height:630px;background:#EAF4EE;overflow:hidden;font-family:"Plus Jakarta Sans",sans-serif;color:#173F2D}
.merk{position:absolute;left:80px;top:64px;font-size:40px;font-weight:700;line-height:1.2;letter-spacing:-.02em}
.merk span{color:#1F7A4D}
.hero{position:absolute;left:80px;right:80px;top:150px;height:400px;display:flex;align-items:center;gap:36px}
.hero img{width:343px;height:264px;flex:none;display:block;margin-top:70px}
.bubble{position:relative;flex:1;display:flex}
.bubble h1{margin:0;flex:1;padding:44px 52px 50px;border:2px solid #BFDCCB;border-radius:33px;background:#fff;font-size:80px;font-weight:700;line-height:1.1;letter-spacing:-.02em}
.bubble h1 span{color:#1F7A4D}
.bubble svg{position:absolute;left:-23px;bottom:24px;overflow:visible}
</style>
<div class="merk">prulwerk<span>.nl</span></div>
<div class="hero">
  <img src="${grogg}" alt="">
  <div class="bubble">
    <h1>Kleine dingen die <span>af</span> zijn.</h1>
    <svg width="24" height="33" viewBox="0 0 16 22" fill="none"><path d="M14.5 1.5 L1.5 11 L14.5 20.5" fill="#FFFFFF" stroke="#BFDCCB" stroke-width="1.33" stroke-linejoin="round"/><rect x="14.2" y="2.6" width="2.2" height="17.8" fill="#FFFFFF"/></svg>
  </div>
</div>`;

const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM || undefined,
});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html);
await page.evaluate(() => document.fonts.load('700 80px "Plus Jakarta Sans"'));
await page.evaluate(() => document.fonts.ready);
await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode())));
await page.screenshot({ path: join(root, 'og.png'), type: 'png' });
await browser.close();
console.log('og.png geschreven');
