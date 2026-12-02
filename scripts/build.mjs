// Gerador do site Y2Q. Sem dependências: lê src/ e escreve docs/ (o que o GitHub Pages publica).
//   node scripts/build.mjs            gera docs/
//   Y2Q_NOW=2026-12-02T12:00:00Z ...  fixa a data usada nos números estáticos (testes)
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontMatter, renderMarkdown } from './lib/markdown.mjs';
import * as T from './lib/templates.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
export const ROOT = join(HERE, '..');

const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));

export function load(root = ROOT) {
  const src = join(root, 'src');
  const cfg = readJson(join(src, 'site.config.json'));
  const ui = { pt: readJson(join(src, 'content/pt/ui.json')), en: readJson(join(src, 'content/en/ui.json')) };
  const data = {
    signals: readJson(join(src, 'data/signals.json')),
    official: readJson(join(src, 'data/official.json')),
    corrections: readJson(join(src, 'data/corrections.json')),
  };
  const explainers = {};
  const pages = {};
  for (const lang of ['pt', 'en']) {
    const dir = join(src, 'content', lang, 'explainers');
    explainers[lang] = readdirSync(dir).filter((f) => f.endsWith('.md')).sort().map((f) => {
      const { data: fm, body } = parseFrontMatter(readFileSync(join(dir, f), 'utf8'));
      return { ...fm, file: f, html: renderMarkdown(body), body };
    }).sort((a, b) => a.n - b.n);
    const pdir = join(src, 'content', lang, 'pages');
    pages[lang] = readdirSync(pdir).filter((f) => f.endsWith('.md')).sort().map((f) => {
      const { data: fm, body } = parseFrontMatter(readFileSync(join(pdir, f), 'utf8'));
      return { ...fm, file: f, body };
    });
  }
  return { cfg, ui, data, explainers, pages };
}

const depthOf = (path) => (path ? path.split('/').filter(Boolean).length : 0);

/** Lista todas as páginas (caminho a partir de docs/) com título, descrição e alternativa no outro idioma. */
export function plan(site) {
  const { ui, explainers, pages } = site;
  const out = [];
  const home = { pt: '', en: 'en/' };
  for (const lang of ['pt', 'en']) {
    const other = lang === 'pt' ? 'en' : 'pt';
    const u = ui[lang];
    const base = home[lang];
    out.push({ kind: 'home', lang, path: base, alt: { pt: home.pt, en: home.en } });
    const dirOf = (l) => home[l] + ui[l].pages.explainersDir + '/';
    out.push({ kind: 'explainers', lang, path: dirOf(lang), alt: { pt: dirOf('pt'), en: dirOf('en') }, title: u.explainers.title, description: u.explainers.lead });
    for (const x of explainers[lang]) {
      const twin = explainers[other].find((y) => y.n === x.n);
      if (!twin) throw new Error(`Explicador ${x.n} (${lang}) sem par em ${other}`);
      const mk = (l, item) => dirOf(l) + item.slug + '/';
      out.push({ kind: 'explainer', lang, path: mk(lang, x), item: x, alt: { [lang]: mk(lang, x), [other]: mk(other, twin) }, title: x.title, description: x.summary });
    }
    for (const key of ['about', 'privacy']) {
      const pg = pages[lang].find((p) => p.slug === u.pages[key].slug);
      if (!pg) throw new Error(`Página ${key} ausente em ${lang}`);
      const mk = (l) => home[l] + ui[l].pages[key].slug + '/';
      out.push({ kind: 'page', key, lang, path: mk(lang), item: pg, alt: { pt: mk('pt'), en: mk('en') }, title: pg.title, description: pg.summary });
    }
    for (const key of ['corrections', 'official']) {
      const mk = (l) => home[l] + ui[l].pages[key].slug + '/';
      out.push({ kind: key, lang, path: mk(lang), alt: { pt: mk('pt'), en: mk('en') }, title: u.pages[key].navTitle, description: u[key].lead });
    }
  }
  return out;
}

export function build({ root = ROOT, out = join(ROOT, 'docs'), now = process.env.Y2Q_NOW || new Date().toISOString() } = {}) {
  const site = load(root);
  const { cfg, ui, data, explainers } = site;
  const nowDate = new Date(now);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });

  // Ativos estáticos
  cpSync(join(root, 'src/assets'), join(out, 'assets'), { recursive: true });
  writeFileSync(join(out, '.nojekyll'), '');

  const pageList = plan(site);
  const written = [];

  for (const pg of pageList) {
    const lang = pg.lang;
    const u = ui[lang];
    const ctx = {
      lang, ui: u, cfg, path: pg.path, alt: pg.alt, root: '../'.repeat(depthOf(pg.path)),
      title: pg.title, description: pg.description, explainers: explainers[lang],
    };
    let body;
    switch (pg.kind) {
      case 'home': {
        ctx.home = true;
        ctx.title = u.site.title;
        ctx.description = u.site.description;
        ctx.scripts = ['main.js'];
        const n2 = explainers[lang].find((x) => x.n === 2);
        ctx.dataJson = T.dataBlock({
          lang,
          locale: u.locale,
          siteUrl: cfg.siteUrl + pg.path,
          explainerPath: n2 ? u.pages.explainersDir + '/' + n2.slug + '/' : '',
          ui: { checker: u.checker, result: u.result, card: u.card, clock: u.clock },
          lookups: cfg.lookups,
        });
        body = T.homeBody(ctx, data.signals, nowDate);
        break;
      }
      case 'explainers':
        body = T.explainersIndexBody(ctx);
        break;
      case 'explainer': {
        const x = pg.item;
        const idx = explainers[lang].indexOf(x);
        ctx.ogType = 'article';
        body = T.articleBody(ctx, { title: x.title, summary: x.summary, updated: x.updated, factsUntil: x.facts_until, html: x.html, n: x.n }) + '\n' + T.explainerNav(ctx, idx);
        break;
      }
      case 'page': {
        const analytics = cfg.analytics?.provider === 'goatcounter' && cfg.analytics.goatcounterCode ? u.privacyAnalytics.on : u.privacyAnalytics.off;
        const md = pg.item.body.replace('[[analytics]]', analytics);
        body = T.articleBody(ctx, { title: pg.item.title, summary: pg.item.summary, updated: pg.item.updated, html: renderMarkdown(md) });
        break;
      }
      case 'corrections':
        body = T.correctionsBody(ctx, data.corrections);
        break;
      case 'official':
        ctx.scripts = ['main.js'];
        body = T.officialBody(ctx, data.official);
        break;
      default:
        throw new Error('Tipo de página desconhecido: ' + pg.kind);
    }
    ctx.body = body;
    const file = join(out, pg.path, 'index.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, T.document(ctx));
    written.push(pg.path);
  }

  // 404: caminhos absolutos, porque o GitHub Pages serve este arquivo em qualquer profundidade.
  const nf = {
    lang: 'pt', ui: ui.pt, cfg, path: null, alt: null, root: cfg.siteUrl, absoluteRoot: true,
    title: ui.pt.notFound.title, description: ui.pt.notFound.text, noindex: true,
    body: T.notFoundBody(ui.pt, ui.en, cfg.siteUrl),
  };
  writeFileSync(join(out, '404.html'), T.document(nf));

  // sitemap.xml e robots.txt
  const lastmod = nowDate.toISOString().slice(0, 10);
  const urls = pageList.map((pg) => {
    const alts = Object.entries(pg.alt).map(([l, p]) => `<xhtml:link rel="alternate" hreflang="${l === 'pt' ? 'pt-BR' : 'en'}" href="${cfg.siteUrl}${p}"/>`).join('');
    return `<url><loc>${cfg.siteUrl}${pg.path}</loc><lastmod>${lastmod}</lastmod>${alts}</url>`;
  }).join('\n');
  writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`);
  writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${cfg.siteUrl}sitemap.xml\n`);

  return { pages: written, out };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const r = build();
  console.log(`Y2Q: ${r.pages.length} páginas geradas em ${r.out}`);
}
