// Teste de ponta a ponta: abre o site num navegador de verdade, com a rede de terceiros SIMULADA
// (nada sai para a internet), e confere resultado, acessibilidade (axe), celular e privacidade.
// Uso: npm run build && npm run e2e     (precisa de: npm i -D playwright axe-core)
import { chromium } from 'playwright';
import { createRequire } from 'node:module';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mkdirSync, readFileSync } from 'node:fs';
import { serve } from '../scripts/serve.mjs';

const require = createRequire(import.meta.url);
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SHOTS = join(ROOT, 'e2e/out');
mkdirSync(SHOTS, { recursive: true });
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

const PORT = 4173;
const BASE = `http://127.0.0.1:${PORT}/y2q/`;
const server = await serve(join(ROOT, 'docs'), PORT);

let failures = 0;
const ok = (cond, msg) => { if (cond) console.log('  ok  ' + msg); else { failures++; console.error('  FALHOU  ' + msg); } };

const BTC_ADDR = 'bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4';
const ETH_ADDR = '0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed';
const stats = (spent) => ({ chain_stats: { funded_txo_count: 2, spent_txo_count: spent, funded_txo_sum: 5000, spent_txo_sum: spent ? 1000 : 0 }, mempool_stats: { funded_txo_count: 0, spent_txo_count: 0, funded_txo_sum: 0, spent_txo_sum: 0 } });

/** Simula os serviços de terceiros. mode controla o que eles respondem. */
async function newPage(browser, { mode = {}, viewport = { width: 1280, height: 900 }, scheme = 'light', acceptDownloads = false } = {}) {
  const ctx = await browser.newContext({ viewport, colorScheme: scheme, acceptDownloads, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.thirdParty = [];
  page.problems = [];
  page.on('pageerror', (e) => page.problems.push('erro: ' + e.message));
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) page.problems.push(m.type() + ': ' + m.text()); });
  await page.route('**/*', async (route) => {
    const url = new URL(route.request().url());
    if (url.hostname === '127.0.0.1') return route.fallback();
    page.thirdParty.push(url.hostname);
    const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' };
    if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    if (url.hostname === 'mempool.space') {
      if (mode.btc === 'fail') return route.fulfill({ status: 500, headers: cors, body: 'x' });
      return route.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: JSON.stringify(stats(mode.btc === 'spent' ? 1 : 0)) });
    }
    if (url.hostname === 'blockstream.info') return route.fulfill({ status: 500, headers: cors, body: 'x' });
    if (url.hostname === 'ethereum-rpc.publicnode.com') {
      if (mode.eth === 'fail') return route.fulfill({ status: 500, headers: cors, body: 'x' });
      const nonce = mode.eth === 'sent' ? '0x7' : '0x0';
      const code = mode.eth === 'contract' ? '0x6080' : '0x';
      return route.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: JSON.stringify([{ jsonrpc: '2.0', id: 1, result: nonce }, { jsonrpc: '2.0', id: 2, result: code }, { jsonrpc: '2.0', id: 3, result: '0xde0b6b3a7640000' }]) });
    }
    if (['eth.llamarpc.com', '1rpc.io'].includes(url.hostname)) return route.fulfill({ status: 500, headers: cors, body: 'x' });
    return route.abort();
  });
  return page;
}

async function check(page, address) {
  await page.fill('#addr', address);
  await page.click('#checker-form button[type="submit"]');
}
const stateText = (page) => page.locator('.ficha__state').innerText();

async function axe(page, label) {
  await page.evaluate(axeSource);
  const r = await page.evaluate(() => globalThis.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } }));
  ok(r.violations.length === 0, `axe sem violações: ${label}` + (r.violations.length ? ' -> ' + r.violations.map((v) => `${v.id}[${v.nodes.map((n) => n.target.join(' ')).slice(0, 3)}]`).join('; ') : ''));
}

const browser = await chromium.launch();
try {
  console.log('Verificador (PT)');
  {
    const page = await newPage(browser, { mode: { btc: 'spent', eth: 'sent' } });
    await page.goto(BASE);
    ok(await page.locator('#checker-form').isVisible(), 'formulário aparece com JavaScript');
    // relógio
    const d0 = await page.locator('#clock-days').textContent();
    const s0 = await page.locator('#clock-s').textContent();
    await page.waitForTimeout(2200);
    ok((await page.locator('#clock-s').textContent()) !== s0, 'relógio anda (segundos mudam)');
    ok(/^1\.4\d\d$|^1\.5\d\d$/.test(d0 ?? ''), `relógio mostra dias até 2030 (${d0})`);
    await page.click('#clock-tabs [data-year="2035"]');
    ok(/^3\.\d{3}$/.test(await page.locator('#clock-days').textContent()), 'aba "Fim de 2035" troca a contagem');
    ok((await page.getAttribute('#clock-svg', 'aria-label')).includes('2035'), 'rótulo acessível do relógio acompanha a aba');
    await page.click('#clock-tabs [data-year="2030"]');
    await page.click('[data-example^="Token"]');
    await page.waitForSelector('.ficha');
    ok((await stateText(page)).includes('Chave pública à vista'), 'exemplo Solana: chave à vista');
    ok(page.thirdParty.length === 0, 'Solana não consulta nenhum serviço de terceiros');
    await page.click('[data-example^="bc1p"]');
    await page.waitForSelector('.ficha');
    ok((await stateText(page)).includes('Chave pública à vista'), 'exemplo Taproot: chave à vista');
    ok(page.thirdParty.length === 0, 'Taproot não consulta nenhum serviço de terceiros');

    await check(page, BTC_ADDR);
    await page.waitForFunction(() => document.querySelector('.ficha__meta')?.textContent.includes('mempool.space'));
    ok((await stateText(page)).includes('Chave pública à vista'), 'Bitcoin que já gastou: à vista');
    ok(page.thirdParty.every((h) => h === 'mempool.space'), 'Bitcoin consulta só o mempool.space');

    await check(page, ETH_ADDR);
    await page.waitForFunction(() => document.querySelector('.ficha__meta')?.textContent.includes('PublicNode'));
    ok((await stateText(page)).includes('Chave pública à vista'), 'Ethereum com envios: à vista');

    // privacidade: nada do endereço na URL, nem em cookies/armazenamento
    ok(!page.url().includes(ETH_ADDR) && !page.url().includes('?') && !page.url().includes('#'), 'endereço não vai para a URL');
    const store = await page.evaluate(() => ({ ls: localStorage.length, ss: sessionStorage.length, ck: document.cookie }));
    ok(store.ls === 0 && store.ss === 0 && store.ck === '', 'sem localStorage, sessionStorage nem cookies');

    // cartão
    await page.waitForSelector('canvas.card__canvas');
    await page.waitForTimeout(400);
    const dark = await page.evaluate(() => {
      const c = document.querySelector('canvas.card__canvas');
      const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
      const seen = new Set();
      for (let i = 0; i < d.length; i += 4 * 997) seen.add(`${d[i]},${d[i + 1]},${d[i + 2]}`);
      return { w: c.width, h: c.height, colors: seen.size };
    });
    ok(dark.w === 1200 && dark.h === 630 && dark.colors > 3, 'cartão desenhado (1200x630, não está em branco)');
    await page.screenshot({ path: join(SHOTS, 'pt-resultado-desktop.png'), fullPage: false });
    await axe(page, 'home com resultado (claro)');
    ok(page.problems.length === 0, 'sem erros no console nem violações de CSP' + (page.problems.length ? ': ' + page.problems.join(' | ') : ''));
    await page.context().close();
  }
  {
    const page = await newPage(browser, { acceptDownloads: true });
    await page.goto(BASE);
    await page.click('[data-example^="Token"]');
    await page.waitForSelector('canvas.card__canvas');
    const [dl] = await Promise.all([page.waitForEvent('download'), page.click('text=Baixar cartão')]);
    ok(dl.suggestedFilename() === 'y2q-solana.png', 'baixar cartão entrega y2q-solana.png');
    await page.check('.card__opt input');
    await page.waitForTimeout(300);
    await page.context().close();
  }
  {
    console.log('Estados e erros');
    const cases = [
      ['Bitcoin sem gasto', { btc: 'unspent' }, BTC_ADDR, 'Chave pública ainda oculta'],
      ['Ethereum sem envios', { eth: 'idle' }, ETH_ADDR, 'Chave pública ainda oculta'],
      ['Ethereum contrato', { eth: 'contract' }, ETH_ADDR, 'Contrato inteligente'],
      ['Bitcoin com serviços fora do ar', { btc: 'fail' }, BTC_ADDR, 'Não deu para decidir'],
      ['Ethereum com serviços fora do ar', { eth: 'fail' }, ETH_ADDR, 'Não deu para decidir'],
    ];
    for (const [name, mode, addr, expected] of cases) {
      const page = await newPage(browser, { mode });
      await page.goto(BASE);
      await check(page, addr);
      await page.waitForSelector('.ficha');
      ok((await stateText(page)).includes(expected), `${name}: "${expected}"`);
      if (name === 'Ethereum sem envios') {
        ok((await page.locator('.ficha').innerText()).includes('Polygon'), 'Ethereum sem envios avisa sobre outras redes compatíveis');
      }
      await page.context().close();
    }
    const bad = [
      ['vazio', '', /Cole um endereço/],
      ['ENS', 'vitalik.eth', /\.eth/],
      ['curto', '0x1234', /0x seguido de 40/],
      ['dígito de verificação errado', 'bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t5', /digitação|erro|código/i],
      ['testnet', 'tb1qw508d6qejxtdg4y5r3zarvary0c5xw7kxpjzsx', /teste/],
      ['lixo', 'olá mundo', /não reconheci/i],
    ];
    for (const [name, value, re] of bad) {
      const page = await newPage(browser);
      await page.goto(BASE);
      await check(page, value);
      const err = page.locator('#addr-error');
      await err.waitFor({ state: 'visible' });
      ok(re.test(await err.innerText()), `erro "${name}": ${(await err.innerText()).slice(0, 60)}`);
      ok((await page.getAttribute('#addr', 'aria-invalid')) === 'true', `aria-invalid em "${name}"`);
      ok(page.thirdParty.length === 0, `erro "${name}" não consulta ninguém`);
      await page.context().close();
    }
  }

  console.log('Inglês');
  {
    const page = await newPage(browser, { mode: { eth: 'sent' } });
    await page.goto(BASE + 'en/');
    await check(page, ETH_ADDR);
    await page.waitForSelector('.ficha');
    ok((await stateText(page)).includes('Public key in view'), 'EN: Ethereum com envios');
    ok((await page.locator('.ficha__more a').getAttribute('href')) === 'explainers/exposed-public-key/', 'EN: link do explicador relativo ao idioma');
    await page.click('a.lang');
    await page.waitForURL(BASE);
    ok(true, 'EN -> PT pelo botão de idioma');
    await page.context().close();
  }

  console.log('Acessibilidade e layout');
  const pagesToCheck = ['', 'en/', 'explicadores/', 'explicadores/o-que-a-anthropic-publicou/', 'explicadores/migracao-das-redes/', 'explicadores/como-as-redes-planejam-migrar/', 'sobre/', 'privacidade/', 'correcoes/', 'oficial/', 'en/explainers/how-networks-plan-to-migrate/'];
  for (const scheme of ['light', 'dark']) {
    for (const path of pagesToCheck) {
      const page = await newPage(browser, { scheme });
      const res = await page.goto(BASE + path);
      if (res.status() === 404) { await page.context().close(); continue; }
      await axe(page, `${path || '/'} (${scheme})`);
      ok(page.problems.length === 0, `console limpo: ${path || '/'} (${scheme})` + (page.problems.length ? ' ' + page.problems.join(' | ') : ''));
      await page.context().close();
    }
  }
  for (const path of pagesToCheck) {
    const page = await newPage(browser, { viewport: { width: 360, height: 780 } });
    const res = await page.goto(BASE + path);
    if (res.status() === 404) { await page.context().close(); continue; }
    const w = await page.evaluate(() => ({ s: document.documentElement.scrollWidth, c: document.documentElement.clientWidth }));
    ok(w.s <= w.c, `sem rolagem horizontal a 360px: ${path || '/'} (${w.s}/${w.c})`);
    if (path === '') await page.screenshot({ path: join(SHOTS, 'pt-home-mobile.png'), fullPage: true });
    await page.context().close();
  }
  {
    const page = await newPage(browser, { scheme: 'dark' });
    await page.goto(BASE);
    await page.screenshot({ path: join(SHOTS, 'pt-home-dark.png'), fullPage: true });
    await page.context().close();
  }
  {
    const page = await newPage(browser);
    const res = await page.goto(BASE + 'nao-existe/');
    ok(res.status() === 404, '404 para página inexistente');
    ok((await page.locator('h1').first().innerText()).includes('Página não encontrada'), 'página 404 em português');
    await page.context().close();
  }
  {
    console.log('Sem JavaScript');
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto(BASE);
    ok(!(await page.locator('#checker-form').isVisible()), 'sem JS o formulário fica escondido');
    ok((await page.locator('.checker__noscript').isVisible()), 'sem JS aparece o aviso');
    ok((await page.locator('.milestone__days').first().innerText()).match(/\d/) !== null, 'sem JS os prazos continuam visíveis');
    await ctx.close();
  }
} finally {
  await browser.close();
  server.close();
}
if (failures) { console.error(`\n${failures} verificação(ões) falharam.`); process.exit(1); }
console.log('\nTudo certo.');
