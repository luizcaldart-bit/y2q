import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { build, ROOT } from '../scripts/build.mjs';
import { validate } from '../scripts/validate.mjs';
import { renderMarkdown, parseFrontMatter, inline } from '../scripts/lib/markdown.mjs';
import { formatDate } from '../scripts/lib/format.mjs';

const out = mkdtempSync(join(tmpdir(), 'y2q-'));
const NOW = '2026-12-02T12:00:00Z';
const { pages } = build({ out, now: NOW });

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const htmlFiles = walk(out).filter((f) => f.endsWith('.html'));

test('o conteúdo passa na validação', () => {
  assert.deepEqual(validate(ROOT), []);
});

test('gera 28 páginas, 14 por idioma, mais 404/sitemap/robots', () => {
  assert.equal(pages.length, 28);
  assert.equal(pages.filter((p) => p.startsWith('en/')).length, 14);
  for (const f of ['404.html', 'sitemap.xml', 'robots.txt', '.nojekyll', 'assets/css/style.css', 'assets/js/main.js']) assert.ok(existsSync(join(out, f)), f);
});

test('nenhuma página tem script inline, style inline ou manipulador on*', () => {
  for (const f of htmlFiles) {
    const h = readFileSync(f, 'utf8');
    assert.ok(!/<script(?![^>]*\bsrc=)(?![^>]*type="application\/json")[^>]*>/.test(h), 'script inline em ' + f);
    assert.ok(!/\sstyle="/.test(h), 'style inline em ' + f);
    assert.ok(!/\son[a-z]+="/.test(h), 'manipulador inline em ' + f);
    assert.ok(/Content-Security-Policy/.test(h), 'sem CSP em ' + f);
    assert.ok(!/<script[^>]*src="https?:\/\//.test(h), 'script externo em ' + f);
  }
});

test('a CSP só libera os serviços de consulta configurados', () => {
  const h = readFileSync(join(out, 'index.html'), 'utf8');
  const m = /http-equiv="Content-Security-Policy" content="([^"]+)"/.exec(h)[1].replace(/&#39;/g, "'");
  assert.match(m, /default-src 'none'/);
  assert.match(m, /script-src 'self'(?!.*unsafe)/);
  for (const o of ['https://mempool.space', 'https://blockstream.info', 'https://ethereum-rpc.publicnode.com', 'https://eth.llamarpc.com', 'https://1rpc.io']) assert.ok(m.includes(o), o);
  assert.ok(!/unsafe-inline|unsafe-eval|\*/.test(m));
});

test('todos os links e ativos internos existem', () => {
  const bad = [];
  for (const f of htmlFiles) {
    const h = readFileSync(f, 'utf8');
    for (const m of h.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      const u = m[1];
      if (/^(https?:|mailto:|data:|blob:)/.test(u) || u.startsWith('#')) continue;
      if (f.endsWith('404.html')) continue; // caminhos absolutos
      const [path, hash] = u.split('#');
      let target = resolve(dirname(f), path || '.');
      if (existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html');
      if (!existsSync(target)) { bad.push(`${f.replace(out, '')} -> ${u}`); continue; }
      if (hash && target.endsWith('.html')) {
        const th = readFileSync(target, 'utf8');
        if (!th.includes(`id="${hash}"`)) bad.push(`${f.replace(out, '')} -> ${u} (âncora)`);
      }
    }
  }
  assert.deepEqual(bad, []);
});

test('cada página tem hreflang para os dois idiomas e canonical', () => {
  for (const f of htmlFiles.filter((x) => !x.endsWith('404.html'))) {
    const h = readFileSync(f, 'utf8');
    assert.match(h, /hreflang="pt-BR"/, f);
    assert.match(h, /hreflang="en"/, f);
    assert.match(h, /rel="canonical" href="https:\/\/luizcaldart-bit\.github\.io\/y2q\//, f);
  }
});

test('a página inicial tem um único h1, o verificador e os cinco sinais', () => {
  const h = readFileSync(join(out, 'index.html'), 'utf8');
  assert.equal((h.match(/<h1[ >]/g) || []).length, 1);
  assert.ok(h.includes('id="checker-form"'));
  assert.equal((h.match(/<article class="sig /g) || []).length, 5);
  assert.equal((h.match(/class="elist__item"/g) || []).length, 8);
});

test('a contagem estática usa a data fixada (dias até 31/12/2030 e 2035)', () => {
  const h = readFileSync(join(out, 'index.html'), 'utf8');
  assert.match(h, /milestone__days" data-unit="days">1\.490</);
  assert.match(h, /milestone__days" data-unit="days">3\.316</);
});

test('a página de privacidade lista os serviços consultados e declara que não há contador', () => {
  const h = readFileSync(join(out, 'privacidade/index.html'), 'utf8');
  for (const s of ['mempool.space', 'Blockstream', 'PublicNode', 'LlamaNodes', '1RPC']) assert.ok(h.includes(s), s);
  assert.ok(h.includes('não usa contador de visitas'));
  assert.ok(!h.includes('[[analytics]]'));
});

test('links oficiais sem token: informa que não há token oficial', () => {
  const h = readFileSync(join(out, 'oficial/index.html'), 'utf8');
  assert.ok(h.includes('Não existe token oficial do Y2Q'));
});

test('markdown: escapa HTML, bloqueia javascript: e converte tabelas e listas', () => {
  assert.equal(inline('<b>x</b>'), '&lt;b&gt;x&lt;/b&gt;');
  assert.ok(!inline('[x](javascript:alert(1))').includes('<a'));
  assert.match(inline('[x](https://a.b/c)'), /rel="noopener noreferrer"/);
  assert.match(renderMarkdown('| A | B |\n| --- | --- |\n| 1 | 2 |'), /<td data-label="B">2<\/td>/);
  assert.match(renderMarkdown('1. a\n2. b'), /<ol><li>a<\/li><li>b<\/li><\/ol>/);
  const fm = parseFrontMatter('---\nn: 3\nslug: x\n---\ncorpo');
  assert.deepEqual(fm.data, { n: 3, slug: 'x' });
});

test('formatação de datas PT e EN, inclusive só ano e ano-mês', () => {
  const pt = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const en = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  assert.equal(formatDate('2026-07-30', 'pt', pt), '30/07/2026');
  assert.equal(formatDate('2026-07-30', 'en', en), '30 Jul 2026');
  assert.equal(formatDate('2026-11', 'pt', pt), 'nov/2026');
  assert.equal(formatDate('2025', 'en', en), '2025');
  assert.throws(() => formatDate('2026-13-01', 'pt', pt));
});
