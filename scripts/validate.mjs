// Valida o conteúdo antes do build: datas, fontes https, paridade PT/EN e frases proibidas.
import { load, plan } from './build.mjs';
import { formatDate } from './lib/format.mjs';

const BANNED = [
  'quantum-proof', 'quantum proof', 'quantum-safe', 'à prova de quântico', 'à prova de computador quântico', 'à prova de computadores quânticos',
  'inquebrável', 'unbreakable', 'retorno garantido', 'guaranteed return', 'pré-venda', 'presale', 'pre-sale', 'to the moon', 'vá para a lua',
  '100% seguro', '100% safe', 'compre agora', 'buy now',
];

export function validate(root) {
  const site = load(root);
  const errors = [];
  const err = (m) => errors.push(m);
  const { ui, explainers, pages, data, cfg } = site;

  const keys = (o, p = '') => (o && typeof o === 'object')
    ? Object.entries(o).flatMap(([k, v]) => keys(v, `${p}.${k}`))
    : [p];
  const kp = new Set(keys(ui.pt)), ke = new Set(keys(ui.en));
  for (const k of kp) if (!ke.has(k)) err(`ui.json: chave só em PT: ${k}`);
  for (const k of ke) if (!kp.has(k)) err(`ui.json: chave só em EN: ${k}`);

  const dateOk = (d, where) => {
    try { formatDate(d, 'pt', ui.pt.dates.months); } catch { err(`${where}: data inválida "${d}"`); }
  };
  const httpsOk = (u, where) => { if (!/^https:\/\/[^\s]+$/.test(u)) err(`${where}: URL deve ser https: "${u}"`); };
  const scan = (text, where, allow = []) => {
    const low = text.toLowerCase();
    for (const b of BANNED) if (low.includes(b) && !allow.map((a) => a.trim().toLowerCase()).includes(b)) err(`${where}: frase proibida "${b}"`);
  };

  for (const lang of ['pt', 'en']) {
    const list = explainers[lang];
    const ns = list.map((x) => x.n);
    if (ns.join() !== '1,2,3,4,5,6,7,8') err(`${lang}: explicadores devem ser 1 a 8, achei ${ns}`);
    const slugs = new Set();
    for (const x of list) {
      const w = `${lang}/${x.file}`;
      for (const f of ['n', 'slug', 'title', 'summary', 'updated', 'facts_until']) if (x[f] === undefined || x[f] === '') err(`${w}: falta "${f}"`);
      if (slugs.has(x.slug)) err(`${w}: slug repetido`);
      slugs.add(x.slug);
      if (!/^[a-z0-9-]+$/.test(x.slug || '')) err(`${w}: slug inválido`);
      dateOk(x.updated, w); dateOk(x.facts_until, w);
      const hasSources = /^## (Fontes|Sources)\s*$/m.test(x.body);
      if (!hasSources) err(`${w}: falta a seção final de fontes`);
      else {
        const tail = x.body.slice(x.body.search(/^## (Fontes|Sources)\s*$/m));
        if (!/\]\(https:\/\//.test(tail)) err(`${w}: seção de fontes sem link https`);
      }
      for (const m of x.body.matchAll(/\]\((http:\/\/[^)]*)\)/g)) err(`${w}: link http sem TLS: ${m[1]}`);
      scan(x.title + ' ' + x.summary + ' ' + x.body, w, String(x.allow || '').split(',').filter(Boolean));
    }
  }
  for (const lang of ['pt', 'en']) for (const p of pages[lang]) {
    dateOk(p.updated, `${lang}/${p.file}`);
    scan(p.body, `${lang}/${p.file}`, String(p.allow || '').split(',').filter(Boolean));
  }
  scan(JSON.stringify(ui), 'ui.json', ['à prova de computador quântico']); // negação explícita do princípio

  // Sinais
  const types = new Set(['bar', 'facts', 'status', 'ladder', 'range']);
  dateOk(data.signals.updated, 'signals.updated');
  for (const s of data.signals.signals) {
    const w = `signals/${s.id}`;
    if (!types.has(s.type)) err(`${w}: tipo desconhecido`);
    dateOk(s.asOf, w);
    httpsOk(s.source?.url || '', w);
    if (s.extraSource) httpsOk(s.extraSource.url, w);
    for (const l of ['pt', 'en']) for (const f of ['title', 'headline', 'label', 'note', 'limit']) if (!s[l]?.[f]) err(`${w}.${l}: falta ${f}`);
    for (const r of s.rows || []) {
      if (r.date) dateOk(r.date, w);
      if (!r.pt || !r.en || r.pt.length !== r.en.length) err(`${w}: linha sem par PT/EN`);
    }
    if (s.type === 'bar' && !(s.value > 0 && s.reference > s.value)) err(`${w}: valor/referência incoerentes`);
    scan(JSON.stringify(s), w);
  }

  // Oficial e correções
  const t = data.official.token;
  if (t.status !== 'none') for (const f of ['contract', 'launchedAt', 'feeWallet']) if (!t[f]) err(`official.token: falta ${f} com status "${t.status}"`);
  for (const c of data.official.channels) if (c.url) httpsOk(c.url, `official/${c.id}`);
  for (const c of data.corrections.entries) {
    for (const f of ['date', 'page', 'was', 'now', 'source']) if (!c[f]) err(`corrections: falta ${f}`);
    if (c.date) dateOk(c.date, 'corrections');
    if (c.source) httpsOk(c.source, 'corrections');
  }

  // Config
  if (!/^https:\/\/.+\/$/.test(cfg.siteUrl)) err('site.config.json: siteUrl deve ser https e terminar com "/"');
  dateOk(cfg.factsUntil, 'site.config.json factsUntil');
  for (const [net, list] of Object.entries(cfg.lookups)) for (const p of list) httpsOk(p.url.replace('{address}', 'x'), `lookups.${net}`);

  try { plan(site); } catch (e) { err(e.message); }
  return errors;
}

import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const root = join(dirname(fileURLToPath(import.meta.url)), '..');
  const errors = validate(root);
  if (errors.length) { console.error(errors.map((e) => '✗ ' + e).join('\n')); process.exit(1); }
  console.log('Y2Q: conteúdo válido.');
}
