// Gera src/assets/img/og.png (1200x630) a partir de um modelo HTML. Só para quem mantém o site:
//   npm i -D playwright && node scripts/make-og.mjs
import { chromium } from 'playwright';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const font = (f) => pathToFileURL(join(root, 'src/assets/fonts', f)).href;
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:U;src:url(${font('unbounded-latin-wght-normal.woff2')});font-weight:200 900}
@font-face{font-family:B;src:url(${font('bricolage-grotesque-latin-wght-normal.woff2')});font-weight:200 800}
*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:radial-gradient(700px 500px at 82% 20%,rgba(124,147,255,.28),transparent 70%),#060912;color:#eaf0ff;font-family:B;position:relative;overflow:hidden}
h1{position:absolute;left:70px;top:150px;margin:0;width:640px;font-family:U;font-size:66px;line-height:1.06;letter-spacing:-.04em;font-weight:800}
p{position:absolute;left:70px;top:470px;margin:0;width:600px;font-size:28px;line-height:1.4;color:#bac5e3}
.m{position:absolute;left:70px;top:60px;font-family:U;font-weight:800;font-size:40px;letter-spacing:-.02em}.m i{display:inline-block;width:16px;height:16px;border-radius:50%;background:#ffe14d;margin-left:8px;box-shadow:0 0 20px #ffe14d}
svg{position:absolute;right:50px;top:50px}
</style><div class="m">Y2Q<i></i></div><h1>O relógio do risco quântico para cripto</h1>
<p>Prazos do NIST, painel de sinais e verificador de endereços. Sem conta, sem cookies.</p>
<svg width="500" height="500" viewBox="0 0 600 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7c93ff"/><stop offset="1" stop-color="#b48cff"/></linearGradient></defs>
<circle cx="300" cy="300" r="270" fill="none" stroke="#243050" stroke-width="12"/>
<circle cx="300" cy="300" r="270" fill="none" stroke="url(#g)" stroke-width="12" pathLength="100" stroke-dasharray="9 100" transform="rotate(-90 300 300)"/>
<circle cx="300" cy="300" r="214" fill="none" stroke="#ffe14d" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="62 100" transform="rotate(-90 300 300)"/>
<circle cx="300" cy="300" r="190" fill="none" stroke="#243050" stroke-width="1.5" stroke-dasharray="2 7"/>
<text x="300" y="338" text-anchor="middle" fill="#eaf0ff" font-family="U" font-weight="800" font-size="110" letter-spacing="-4">Y2Q</text>
<circle cx="300" cy="570" r="9" fill="#060912" stroke="#ffe14d" stroke-width="4"/>
<text x="300" y="596" text-anchor="middle" fill="#ffe14d" font-family="U" font-weight="700" font-size="22">2030</text></svg>`;
const dir = mkdtempSync(join(tmpdir(), 'og-'));
const file = join(dir, 'og.html');
writeFileSync(file, html);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(pathToFileURL(file).href);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: join(root, 'src/assets/img/og.png') });
await browser.close();
console.log('og.png gerado');
