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
@font-face{font-family:B;src:url(${font('bricolage-grotesque-latin-wght-normal.woff2')});font-weight:200 800}
@font-face{font-family:S;src:url(${font('source-serif-4-latin-wght-normal.woff2')});font-weight:200 900}
*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#f4f6fa;color:#121722;font-family:B;position:relative;overflow:hidden}
.mark{position:absolute;left:80px;top:70px;font-size:120px;font-weight:800;letter-spacing:-.04em;line-height:1;padding:0 18px;background:linear-gradient(transparent 62%,#ffe14d 62%,#ffe14d 92%,transparent 92%)}
h1{position:absolute;left:80px;top:210px;margin:0;width:900px;font-size:76px;line-height:1.03;letter-spacing:-.035em;font-weight:800}
p{position:absolute;left:80px;top:395px;margin:0;width:860px;font-family:S;font-size:28px;line-height:1.4;color:#3f4757}
.rule{position:absolute;left:80px;right:80px;bottom:62px;height:6px;background:#c3cad7}.done{position:absolute;left:80px;width:110px;bottom:62px;height:6px;background:#1f34c9}
.f{position:absolute;bottom:92px;font-size:22px;font-weight:700}.a{left:596px}.b{right:80px}
.t{position:absolute;bottom:56px;width:3px;height:18px;background:#121722}.ta{left:640px}.tb{right:80px}
</style><div class="mark">Y2Q</div><h1>Sua carteira já mostrou a chave pública?</h1>
<p>Fatos com data e fonte sobre o risco quântico para cripto, e um verificador de endereços. Sem conta, sem cookies.</p>
<div class="rule"></div><div class="done"></div><div class="f a">2030</div><div class="f b">2035</div><div class="t ta"></div><div class="t tb"></div>`;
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
