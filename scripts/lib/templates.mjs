// Modelos de página do Y2Q. Tudo é HTML estático: sem scripts inline, sem atributos style (a CSP não permite).
import { escapeHtml as e } from './markdown.mjs';
import { formatDate, fill } from './format.mjs';
import { svgIcon, STATE_ICON, SIGNAL_ICON } from '../../src/assets/js/lib/icons.js';
import { MILESTONES, TIMELINE, remaining, position } from '../../src/assets/js/lib/countdown.js';

export const FONTS = [
  'bricolage-grotesque-latin-wght-normal.woff2',
  'unbounded-latin-wght-normal.woff2',
];

const nf = (lang) => new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : 'en-US');

export function href(root, path) {
  return root + path || './';
}

export function origins(cfg) {
  const set = new Set();
  for (const list of Object.values(cfg.lookups)) {
    for (const p of list) set.add(new URL(p.url.replace('{address}', 'x')).origin);
  }
  return [...set];
}

export function csp(cfg) {
  const gc = cfg.analytics?.provider === 'goatcounter' && cfg.analytics.goatcounterCode;
  const gcCount = gc ? `https://${cfg.analytics.goatcounterCode}.goatcounter.com` : '';
  const connect = ["'self'", ...origins(cfg), gcCount].filter(Boolean).join(' ');
  return [
    "default-src 'none'",
    `script-src 'self'${gc ? ' https://gc.zgo.at' : ''}`,
    "style-src 'self'",
    `img-src 'self' data: blob:${gcCount ? ' ' + gcCount : ''}`,
    "font-src 'self'",
    `connect-src ${connect}`,
    "base-uri 'none'",
    "form-action 'none'",
    "manifest-src 'self'",
  ].join('; ');
}

export function dataBlock(obj) {
  const json = JSON.stringify(obj).replace(/</g, '\\u003c').replace(/[\u2028\u2029]/g, (c) => '\\u' + c.charCodeAt(0).toString(16));
  return `<script type="application/json" id="y2q-data">${json}</script>`;
}

/** Documento completo. `ctx` descreve a página. */
export function document(ctx) {
  const { lang, ui, cfg, root, path, alt, title, description, body, scripts = [], dataJson = '', ogType = 'website', absoluteRoot = false } = ctx;
  const site = cfg.siteUrl;
  const fullTitle = ctx.home ? ui.site.title : `${title} · ${cfg.name}`;
  const gc = cfg.analytics?.provider === 'goatcounter' && cfg.analytics.goatcounterCode;
  const abs = (p) => site + p;
  const assetRoot = absoluteRoot ? site : root;
  const hreflangs = alt
    ? [`<link rel="alternate" hreflang="pt-BR" href="${e(abs(alt.pt))}">`,
       `<link rel="alternate" hreflang="en" href="${e(abs(alt.en))}">`,
       `<link rel="alternate" hreflang="x-default" href="${e(abs(alt.pt))}">`].join('\n')
    : '';
  const canonical = path === null ? '' : `<link rel="canonical" href="${e(abs(path))}">`;
  const ogImage = abs('assets/img/og.png');
  return `<!doctype html>
<html lang="${ui.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${e(csp(cfg))}">
<meta name="referrer" content="no-referrer">
<meta name="color-scheme" content="light dark">
<title>${e(fullTitle)}</title>
<meta name="description" content="${e(description)}">
${canonical}
${hreflangs}
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${e(cfg.name)}">
<meta property="og:title" content="${e(fullTitle)}">
<meta property="og:description" content="${e(description)}">
<meta property="og:locale" content="${ui.ogLocale}">
<meta property="og:image" content="${e(ogImage)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${assetRoot}assets/img/favicon.svg" type="image/svg+xml">
${FONTS.map((f) => `<link rel="preload" href="${assetRoot}assets/fonts/${f}" as="font" type="font/woff2" crossorigin>`).join('\n')}
<link rel="stylesheet" href="${assetRoot}assets/css/style.css">
${ctx.noindex ? '<meta name="robots" content="noindex">' : ''}
</head>
<body${ctx.home ? ' class="is-home"' : ''}>
<a class="skip" href="#main">${e(ui.nav.skip)}</a>
${header(ctx, assetRoot)}
<main id="main">
${body}
</main>
${footer(ctx, assetRoot)}
${dataJson}
${scripts.map((s) => `<script type="module" src="${assetRoot}assets/js/${s}"></script>`).join('\n')}
${gc ? `<script data-goatcounter="https://${e(cfg.analytics.goatcounterCode)}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>` : ''}
</body>
</html>
`;
}

function langHome(ctx) {
  return ctx.lang === 'pt' ? '' : 'en/';
}

function header(ctx, assetRoot) {
  const { lang, ui, root, alt, absoluteRoot } = ctx;
  const r = absoluteRoot ? ctx.cfg.siteUrl : root;
  const home = href(r, langHome(ctx));
  const dir = ui.pages.explainersDir;
  const h = (p) => href(r, langHome(ctx) + p);
  const other = lang === 'pt' ? 'en' : 'pt';
  const altHref = alt ? href(r, alt[other]) : href(r, other === 'pt' ? '' : 'en/');
  return `<header class="site-header">
<div class="wrap site-header__in">
<a class="brand" href="${home}" aria-label="${e(ctx.cfg.name)}"><span class="brand__mark" aria-hidden="true">Y2Q</span></a>
<nav class="nav" aria-label="${e(ui.nav.label)}">
<ul>
<li><a href="${home}#checker">${e(ui.nav.checker)}</a></li>
<li><a href="${home}#deadlines">${e(ui.nav.deadlines)}</a></li>
<li><a href="${home}#signals">${e(ui.nav.signals)}</a></li>
<li><a href="${h(dir + '/')}">${e(ui.nav.explainers)}</a></li>
<li><a href="${h(ui.pages.about.slug + '/')}">${e(ui.nav.about)}</a></li>
</ul>
</nav>
<a class="lang" href="${altHref}" hreflang="${other === 'pt' ? 'pt-BR' : 'en'}" lang="${other}" aria-label="${e(ui.nav.switchLangLabel)}">${e(ui.nav.switchLang)}</a>
</div>
</header>`;
}

function footer(ctx) {
  const { ui, cfg, root, absoluteRoot } = ctx;
  const r = absoluteRoot ? cfg.siteUrl : root;
  const h = (p) => href(r, langHome(ctx) + p);
  const facts = formatDate(cfg.factsUntil, ctx.lang, ui.dates.months);
  return `<footer class="site-footer">
<div class="wrap">
<p class="footer__disclaimer">${e(ui.footer.disclaimer)}</p>
<ul class="footer__links">
<li><a href="${h(ui.pages.official.slug + '/')}">${e(ui.footer.official)}</a></li>
<li><a href="${h(ui.pages.privacy.slug + '/')}">${e(ui.footer.privacy)}</a></li>
<li><a href="${h(ui.pages.corrections.slug + '/')}">${e(ui.footer.corrections)}</a></li>
<li><a href="${h(ui.pages.about.slug + '/')}">${e(ui.footer.about)}</a></li>
<li><a href="${e(cfg.repoUrl)}" rel="noopener noreferrer">${e(ui.footer.code)}</a></li>
</ul>
<p class="footer__small">${e(ui.footer.license)} ${e(fill(ui.footer.factsUntil, { date: facts }))}</p>
</div>
</footer>`;
}

/* ------------------------------ Home ------------------------------ */

const TAU = Math.PI * 2;
const pt = (cx, cy, r, a) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];

/** Relógio: anel externo = linha do tempo 2026 a 2035; anel fino = segundos; centro = contagem. */
function clockSvg(ctx, now) {
  const { ui, lang } = ctx;
  const c = ui.clock;
  const C = 300;
  const p = position(now);
  const r2030 = remaining(now, MILESTONES[0].target);
  const pad = (n) => String(n).padStart(2, '0');
  const days = nf(lang).format(r2030.passed ? 0 : r2030.days);
  const minuteTicks = Array.from({ length: 60 }, (_, i) => {
    const a = (i / 60) * TAU;
    const big = i % 5 === 0;
    const [x1, y1] = pt(C, C, big ? 226 : 230, a);
    const [x2, y2] = pt(C, C, 238, a);
    return `<line class="clock__tick${big ? ' clock__tick--big' : ''}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
  }).join('');
  const yearTicks = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * TAU;
    const [x1, y1] = pt(C, C, 253, a);
    const [x2, y2] = pt(C, C, 287, a);
    return `<line class="clock__year" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
  }).join('');
  const [nx, ny] = pt(C, C, 270, p * TAU);
  const [bx, by] = pt(C, C, 270, 0.5 * TAU); // fim de 2030 = metade da linha
  const dots = [[190, 0.9, 'a'], [168, 3.1, 'b'], [150, 5.2, 'c']].map(([r, a, k]) => {
    const [x, y] = pt(C, C, r, a);
    return `<g class="clock__spin clock__spin--${k}"><circle class="clock__dot clock__dot--${k}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${k === 'a' ? 5 : 3.5}"/></g>`;
  }).join('');
  const label = fill(c.aria, { days, year: 2030 });
  return `<svg class="clock__svg" id="clock-svg" viewBox="0 0 600 600" role="img" aria-label="${e(label)}" data-aria="${e(c.aria)}">
<defs>
<linearGradient id="clock-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7c93ff"/><stop offset="1" stop-color="#b48cff"/></linearGradient>
</defs>
<circle class="clock__glow" cx="${C}" cy="${C}" r="248"/>
<g class="clock__orbits" aria-hidden="true">
<circle class="clock__orbit" cx="${C}" cy="${C}" r="190"/>
<circle class="clock__orbit clock__orbit--b" cx="${C}" cy="${C}" r="168"/>
<circle class="clock__orbit clock__orbit--c" cx="${C}" cy="${C}" r="150"/>
${dots}
</g>
<g aria-hidden="true">${yearTicks}</g>
<circle class="clock__track" cx="${C}" cy="${C}" r="270" pathLength="100"/>
<circle class="clock__progress" id="clock-progress" cx="${C}" cy="${C}" r="270" pathLength="100" stroke-dasharray="${(p * 100).toFixed(3)} 100" transform="rotate(-90 ${C} ${C})" stroke="url(#clock-grad)"/>
<g aria-hidden="true">${minuteTicks}</g>
<circle class="clock__sec" id="clock-sec" cx="${C}" cy="${C}" r="214" pathLength="100" stroke-dasharray="${((r2030.seconds + 1) / 60 * 100).toFixed(3)} 100" transform="rotate(-90 ${C} ${C})"/>
<g aria-hidden="true">
<line class="clock__flag" x1="${C}" y1="${C + 258}" x2="${C}" y2="${C + 296}"/>
<circle class="clock__mark" cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="9"/>
<text class="clock__flagtext" x="${C}" y="${C + 322}" text-anchor="middle">2030</text>
<text class="clock__flagtext clock__flagtext--end" x="${C}" y="${C - 300}" text-anchor="middle">2035</text>
<circle class="clock__now" id="clock-now" cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="8"/>
</g>
<text class="clock__days" id="clock-days" x="${C}" y="${C + 20}" text-anchor="middle">${e(days)}</text>
<text class="clock__unit" x="${C}" y="${C + 62}" text-anchor="middle">${e(c.days)}</text>
<text class="clock__hms" x="${C}" y="${C + 112}" text-anchor="middle"><tspan id="clock-h">${pad(r2030.hours)}</tspan>:<tspan id="clock-m">${pad(r2030.minutes)}</tspan>:<tspan id="clock-s">${pad(r2030.seconds)}</tspan></text>
<text class="clock__cap" id="clock-cap" x="${C}" y="${C + 146}" text-anchor="middle">${e(fill(c.caption, { year: 2030 }))}</text>
</svg>`;
}

function heroSection(ctx, now) {
  const { ui } = ctx;
  const c = ui.clock;
  const pct = Math.round(position(now) * 100);
  return `<section class="hero" id="clock" aria-labelledby="hero-title">
<div class="wrap hero__grid">
<div class="hero__copy">
<h1 id="hero-title" class="hero__title">${e(ui.hero.title)}</h1>
<p class="hero__lead">${e(ui.hero.lead)}</p>
<div class="clock__tabs" role="group" aria-label="${e(c.tabsLabel)}" hidden id="clock-tabs">
<button type="button" class="chip" data-year="2030" aria-pressed="true">${e(c.tab2030)}</button>
<button type="button" class="chip" data-year="2035" aria-pressed="false">${e(c.tab2035)}</button>
</div>
<p class="hero__note">${e(c.note)} <span id="clock-pct">${e(fill(c.progress, { pct }))}</span></p>
<p class="hero__go"><a class="btn btn--primary" href="#checker">${e(ui.nav.checker)}</a></p>
</div>
<div class="clock">
${clockSvg(ctx, now)}
</div>
</div>
</section>`;
}

function checkerSection(ctx) {
  const { ui, root } = ctx;
  const c = ui.checker;
  const priv = href(root, langHome(ctx) + ui.pages.privacy.slug + '/');
  return `<section class="section section--checker" id="checker" aria-labelledby="checker-title">
<div class="wrap">
<h2 id="checker-title" class="section__title">${e(ui.checkerHead.title)}</h2>
<p class="section__lead">${e(ui.checkerHead.lead)}</p>
<form id="checker-form" class="checker panel" novalidate hidden>
<label class="checker__label" for="addr">${e(c.label)}</label>
<div class="checker__field">
<input id="addr" name="addr" type="text" class="checker__input" inputmode="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${e(c.placeholder)}" aria-describedby="addr-error addr-hint" aria-invalid="false">
<button type="submit" class="btn btn--primary">${e(c.submit)}</button>
</div>
<p id="addr-error" class="checker__error" hidden></p>
<p class="checker__examples" id="addr-hint">${e(c.examplesLead)}
<button type="button" class="linklike" data-example="TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA">${e(c.exampleSolana)}</button>
<button type="button" class="linklike" data-example="bc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vqzk5jj0">${e(c.exampleTaproot)}</button>
</p>
<p class="checker__safety"><strong>${e(c.safety)}</strong></p>
<p class="checker__privacy">${e(c.privacy)} <a href="${priv}">${e(c.privacyLink)}</a></p>
</form>
<noscript><p class="checker__noscript">${e(c.noscript)}</p></noscript>
<div id="result" class="result" aria-live="polite" tabindex="-1"></div>
</div>
</section>`;
}

function rulerSvg(ctx, now) {
  const { ui } = ctx;
  const d = ui.deadlines;
  const pToday = position(now) * 100;
  const years = Array.from({ length: 10 }, (_, i) => 2026 + i);
  const ticks = years.map((_, i) => `<line class="ruler__tick" x1="${i * 10}%" x2="${i * 10}%" y1="58" y2="68"/>`).join('')
    + `<line class="ruler__tick" x1="100%" x2="100%" y1="58" y2="68"/>`;
  const labels = years.map((y, i) => `<text class="ruler__year" x="${i * 10 + 5}%" y="86" text-anchor="middle">${y}</text>`).join('');
  const p2030 = position(MILESTONES[0].target) * 100;
  return `<svg class="ruler" width="100%" height="104" role="img" aria-label="${e(d.rulerLabel)}">
<line class="ruler__base" x1="0" x2="100%" y1="63" y2="63"/>
<line class="ruler__done" id="ruler-done" x1="0" x2="${pToday.toFixed(2)}%" y1="63" y2="63"/>
${ticks}
<line class="ruler__flag" x1="${p2030.toFixed(2)}%" x2="${p2030.toFixed(2)}%" y1="22" y2="63"/>
<text class="ruler__flagtext" x="${p2030.toFixed(2)}%" y="14" text-anchor="middle">${e(d.d2030Title)}</text>
<line class="ruler__flag" x1="100%" x2="100%" y1="22" y2="63"/>
<text class="ruler__flagtext" x="100%" y="14" text-anchor="end">${e(d.d2035Title)}</text>
<g id="ruler-today">
<line class="ruler__now" id="ruler-now" x1="${pToday.toFixed(2)}%" x2="${pToday.toFixed(2)}%" y1="40" y2="63"/>
<text class="ruler__nowtext" id="ruler-now-text" x="${pToday.toFixed(2)}%" dx="6" y="36">${e(d.today)}</text>
</g>
${labels}
</svg>`;
}

function milestone(ctx, m, now) {
  const { ui, lang } = ctx;
  const d = ui.deadlines;
  const r = remaining(now, m.target);
  const title = m.id === '2030' ? d.d2030Title : d.d2035Title;
  const text = m.id === '2030' ? d.d2030Text : d.d2035Text;
  const pad = (n) => String(n).padStart(2, '0');
  return `<div class="milestone" data-target="${m.target}">
<h3 class="milestone__title">${e(title)}</h3>
<p class="milestone__num"><span class="milestone__days" data-unit="days">${r.passed ? 0 : nf(lang).format(r.days)}</span> <span class="milestone__unit">${e(d.daysLeft)}</span></p>
<p class="milestone__clock" aria-hidden="true"><span data-unit="hours">${pad(r.hours)}</span>h <span data-unit="minutes">${pad(r.minutes)}</span>min <span data-unit="seconds">${pad(r.seconds)}</span>s <span class="milestone__until">${e(d.until)}</span></p>
<p class="milestone__passed" data-passed hidden>${e(d.passed)}</p>
<p class="milestone__text">${e(text)}</p>
</div>`;
}

function deadlinesSection(ctx, now) {
  const { ui, root, explainers } = ctx;
  const d = ui.deadlines;
  const cal = explainers.find((x) => x.n === 4);
  const link = cal ? href(root, langHome(ctx) + ui.pages.explainersDir + '/' + cal.slug + '/') : '';
  return `<section class="section" id="deadlines" aria-labelledby="deadlines-title">
<div class="wrap">
<h2 id="deadlines-title" class="section__title">${e(d.title)}</h2>
<p class="section__lead">${e(d.lead)}</p>
${rulerSvg(ctx, now)}
<div class="milestones">
${MILESTONES.map((m) => milestone(ctx, m, now)).join('\n')}
</div>
<p class="caveat">${e(d.caveat)}</p>
${link ? `<p><a class="more" href="${link}">${e(d.readMore)}</a></p>` : ''}
</div>
</section>`;
}

function sourceLine(ctx, s) {
  const { ui, lang } = ctx;
  const links = [s.source, s.extraSource].filter(Boolean)
    .map((x) => `<a href="${e(x.url)}" rel="noopener noreferrer">${e(x.title)}</a>`).join(', ');
  return `<p class="sig__src">${e(ui.signals.source)}: ${links} <span class="sig__date">${e(ui.signals.asOf)} <time datetime="${e(s.asOf)}">${e(formatDate(s.asOf, lang, ui.dates.months))}</time></span></p>`;
}

function signalVisual(ctx, s) {
  const { lang, ui } = ctx;
  const t = s[lang];
  const n = nf(lang);
  switch (s.type) {
    case 'bar': {
      const max = s.reference * 1.08;
      const val = (s.value / max) * 100;
      const ref = (s.reference / max) * 100;
      return `<svg class="bar" width="100%" height="40" aria-hidden="true" focusable="false">
<rect class="bar__track" x="0" y="15" width="100%" height="10" rx="5"/>
<rect class="bar__fill" x="0" y="15" width="${val.toFixed(2)}%" height="10" rx="5"/>
<line class="bar__ref" x1="${ref.toFixed(2)}%" x2="${ref.toFixed(2)}%" y1="5" y2="35"/>
</svg>
<p class="sig__ref">${e(t.referenceLabel)} <span class="tag">${e(ui.signals.gapNote)}</span></p>`;
    }
    case 'facts':
      return `<dl class="facts">${s.rows.map((r) => `<div><dt>${e(r[lang][0])}</dt><dd>${e(r[lang][1])}</dd></div>`).join('')}</dl>`;
    case 'status':
      return `<ul class="status">${s.rows.map((r) => `<li class="status__row status__row--${r.state}">
<span class="status__icon">${svgIcon(SIGNAL_ICON[r.state])}</span>
<span class="status__main"><span class="status__name">${e(r[lang][0])}</span><span class="status__text">${e(r[lang][1])}</span></span>
<span class="status__state">${e(ui.signals.states[r.state])}<time class="status__date" datetime="${e(r.date)}">${e(formatDate(r.date, lang, ui.dates.months))}</time></span>
</li>`).join('')}</ul>`;
    case 'ladder': {
      const stages = s.stages[lang];
      return `<ul class="ladder">${s.rows.map((r) => `<li class="ladder__row">
<span class="ladder__name">${e(r[lang][0])}</span>
<span class="ladder__pips" aria-hidden="true">${[0, 1, 2, 3].map((i) => `<i class="pip${i <= r.stage ? ' pip--on' : ''}"></i>`).join('')}</span>
<span class="ladder__stage">${e(stages[r.stage])}</span>
<span class="ladder__text">${e(r[lang][1])}</span>
</li>`).join('')}</ul>`;
    }
    case 'range':
      return `<ul class="ranges">${s.rows.map((r) => `<li class="ranges__row">
<span class="ranges__label">${e(r[lang][0])}</span>
<svg class="ranges__bar" width="100%" height="18" aria-hidden="true" focusable="false"><rect class="bar__track" x="0" y="4" width="100%" height="10" rx="5"/><rect class="bar__fill" x="${r.low}%" y="4" width="${r.high - r.low}%" height="10" rx="5"/></svg>
<span class="ranges__value">${n.format(r.low)}–${n.format(r.high)}%</span>
</li>`).join('')}</ul>`;
    default:
      throw new Error('Tipo de sinal desconhecido: ' + s.type);
  }
}

function signalsSection(ctx, signals) {
  const { ui, lang, root } = ctx;
  const s = ui.signals;
  const corr = href(root, langHome(ctx) + ui.pages.corrections.slug + '/');
  const items = signals.signals.map((sig) => {
    const t = sig[lang];
    return `<article class="sig sig--${sig.type}" id="sig-${e(sig.id)}" aria-labelledby="sig-${e(sig.id)}-t">
<div class="sig__head">
<h3 id="sig-${e(sig.id)}-t" class="sig__title">${e(t.title)}</h3>
<p class="sig__figure"><span class="sig__headline">${e(t.headline)}</span>${t.unit ? ` <span class="sig__unit">${e(t.unit)}</span>` : ''}</p>
<p class="sig__label">${e(t.label)}</p>
</div>
<div class="sig__body">
${signalVisual(ctx, sig)}
<p class="sig__note">${e(t.note)}</p>
<p class="sig__limit"><strong>${e(s.limit)}.</strong> ${e(t.limit)}</p>
${sourceLine(ctx, sig)}
</div>
</article>`;
  }).join('\n');
  return `<section class="section" id="signals" aria-labelledby="signals-title">
<div class="wrap">
<h2 id="signals-title" class="section__title">${e(s.title)}</h2>
<p class="section__lead">${e(s.lead)}</p>
<div class="signals">
${items}
</div>
<p class="signals__foot">${e(s.updated)} <time datetime="${e(signals.updated)}">${e(formatDate(signals.updated, lang, ui.dates.months))}</time>. <a href="${corr}">${e(s.corrections)}</a></p>
</div>
</section>`;
}

export function explainerList(ctx, { compact = false } = {}) {
  const { ui, root, explainers } = ctx;
  const base = langHome(ctx) + ui.pages.explainersDir + '/';
  return `<ol class="elist">
${explainers.map((x) => `<li class="elist__item"><a class="elist__link" href="${href(root, base + x.slug + '/')}"><span class="elist__n" aria-hidden="true">${x.n}</span><span class="elist__text"><span class="elist__title">${e(x.title)}</span>${compact ? '' : `<span class="elist__sum">${e(x.summary)}</span>`}</span></a></li>`).join('\n')}
</ol>`;
}

function explainersSection(ctx) {
  const { ui, root } = ctx;
  return `<section class="section" id="explainers" aria-labelledby="explainers-title">
<div class="wrap">
<h2 id="explainers-title" class="section__title">${e(ui.explainers.title)}</h2>
<p class="section__lead">${e(ui.explainers.lead)}</p>
${explainerList(ctx)}
</div>
</section>`;
}

function principlesSection(ctx) {
  const { ui, root } = ctx;
  const p = ui.principles;
  const about = href(root, langHome(ctx) + ui.pages.about.slug + '/');
  return `<section class="section section--last" id="principles" aria-labelledby="principles-title">
<div class="wrap">
<h2 id="principles-title" class="section__title">${e(p.title)}</h2>
<ul class="principles">
${p.items.map((i) => `<li><strong>${e(i.t)}.</strong> ${e(i.x)}</li>`).join('\n')}
</ul>
<p><a class="more" href="${about}">${e(p.link)}</a></p>
</div>
</section>`;
}

export function homeBody(ctx, signals, now) {
  return [heroSection(ctx, now), checkerSection(ctx), deadlinesSection(ctx, now), signalsSection(ctx, signals), explainersSection(ctx), principlesSection(ctx)].join('\n');
}

/* ---------------------------- Outras páginas ---------------------------- */

export function articleBody(ctx, { title, summary, updated, factsUntil, html, n = null }) {
  const { ui, lang } = ctx;
  const months = ui.dates.months;
  const meta = [`${e(ui.explainers.updated)} <time datetime="${e(updated)}">${e(formatDate(updated, lang, months))}</time>`];
  if (factsUntil) meta.push(`${e(ui.explainers.factsUntil)} <time datetime="${e(factsUntil)}">${e(formatDate(factsUntil, lang, months))}</time>`);
  return `<article class="article">
<div class="wrap wrap--text">
<header class="article__head">
${n ? `<p class="article__kicker">${e(fill(ui.explainers.number, { n }))}</p>` : ''}
<h1 class="article__title">${e(title)}</h1>
${summary ? `<p class="article__summary">${e(summary)}</p>` : ''}
<p class="article__meta">${meta.join(' · ')}</p>
</header>
<div class="prose">
${html}
</div>
</div>
</article>`;
}

export function explainerNav(ctx, idx) {
  const { ui, root, explainers } = ctx;
  const base = langHome(ctx) + ui.pages.explainersDir + '/';
  const prev = explainers[idx - 1];
  const next = explainers[idx + 1];
  const home = href(root, langHome(ctx) + '#checker');
  return `<nav class="pager wrap wrap--text" aria-label="${e(ui.explainers.title)}">
<ul>
${prev ? `<li class="pager__prev"><a href="${href(root, base + prev.slug + '/')}" rel="prev"><span>${e(ui.explainers.prev)}</span>${e(prev.title)}</a></li>` : '<li></li>'}
${next ? `<li class="pager__next"><a href="${href(root, base + next.slug + '/')}" rel="next"><span>${e(ui.explainers.next)}</span>${e(next.title)}</a></li>` : '<li></li>'}
</ul>
<p class="pager__cta"><a class="btn btn--primary" href="${home}">${e(ui.explainers.cta)}</a> <a class="more" href="${href(root, base)}">${e(ui.explainers.all)}</a></p>
</nav>`;
}

export function explainersIndexBody(ctx) {
  const { ui } = ctx;
  return `<section class="section"><div class="wrap wrap--text">
<h1 class="article__title">${e(ui.explainers.title)}</h1>
<p class="article__summary">${e(ui.explainers.lead)}</p>
${explainerList(ctx)}
</div></section>`;
}

export function correctionsBody(ctx, corrections) {
  const { ui, lang } = ctx;
  const c = ui.corrections;
  const months = ui.dates.months;
  const issue = `${ctx.cfg.repoUrl}/issues/new?template=correcao.yml`;
  const table = corrections.entries.length === 0
    ? `<p class="empty">${e(c.empty)}</p>`
    : `<div class="table"><table><thead><tr><th scope="col">${e(c.date)}</th><th scope="col">${e(c.page)}</th><th scope="col">${e(c.was)}</th><th scope="col">${e(c.now)}</th><th scope="col">${e(c.source)}</th></tr></thead><tbody>${corrections.entries.map((x) => `<tr>
<th scope="row" data-label="${e(c.date)}"><time datetime="${e(x.date)}">${e(formatDate(x.date, lang, months))}</time></th>
<td data-label="${e(c.page)}">${e(x.page)}</td>
<td data-label="${e(c.was)}">${e(x.was[lang] ?? x.was)}</td>
<td data-label="${e(c.now)}">${e(x.now[lang] ?? x.now)}</td>
<td data-label="${e(c.source)}"><a href="${e(x.source)}" rel="noopener noreferrer">${e(x.source)}</a></td>
</tr>`).join('')}</tbody></table></div>`;
  return `<section class="section"><div class="wrap wrap--text">
<h1 class="article__title">${e(c.title)}</h1>
<p class="article__summary">${e(c.lead)}</p>
<div class="prose">
${table}
<h2 id="report">${e(c.report)}</h2>
<p>${e(c.reportText)}</p>
<p><a class="btn btn--primary" href="${e(issue)}" rel="noopener noreferrer">${e(c.report)}</a></p>
</div>
</div></section>`;
}

export function officialBody(ctx, official) {
  const { ui, lang } = ctx;
  const o = ui.official;
  const channels = official.channels.filter((c) => c.url);
  const t = official.token;
  const has = t.status !== 'none';
  const row = (label, value, copy = false) => value
    ? `<div><dt>${e(label)}</dt><dd>${copy ? `<code class="mono" data-copy-source>${e(value)}</code> <button type="button" class="linklike" data-copy hidden data-done="${e(o.copied)}">${e(o.copy)}</button>` : e(value)}</dd></div>`
    : '';
  const tokenHtml = has
    ? `<p>${e(o.tokenStatement)}</p>
<dl class="facts facts--wide">
${row(o.fields.name, t.name)}${row(o.fields.ticker, t.ticker)}${row(o.fields.chain, t.chain)}${row(o.fields.platform, t.platform)}
${row(o.fields.contract, t.contract, true)}${row(o.fields.launchedAt, t.launchedAt ? formatDate(t.launchedAt, lang, ui.dates.months) : '')}
${row(o.fields.creatorBuy, t.creatorBuy?.amountSol != null ? `${t.creatorBuy.amountSol} SOL` : '')}${row(o.fields.creatorWallet, t.creatorBuy?.wallet, true)}
${row(o.fields.feeWallet, t.feeWallet, true)}
</dl>
<p>${e(o.checkContract)}</p>`
    : `<p>${e(o.noToken)}</p>`;
  return `<section class="section"><div class="wrap wrap--text">
<h1 class="article__title">${e(o.title)}</h1>
<p class="article__summary">${e(o.lead)}</p>
<div class="prose">
<h2 id="canais">${e(o.channels)}</h2>
<ul>${channels.map((c) => `<li><a href="${e(c.url)}" rel="noopener noreferrer">${e(c.label[lang])}</a> <span class="mono small">${e(c.url)}</span></li>`).join('')}</ul>
<h2 id="token">${e(o.tokenTitle)}</h2>
${tokenHtml}
<h2 id="avisos">${e(o.warnTitle)}</h2>
<ul>${o.warn.map((w) => `<li>${e(w)}</li>`).join('')}</ul>
</div>
</div></section>`;
}

export function notFoundBody(uiPt, uiEn, site) {
  const block = (ui, home, lang) => `<div lang="${lang}"><h1 class="article__title">${e(ui.notFound.title)}</h1><p class="article__summary">${e(ui.notFound.text)}</p><p><a class="btn btn--primary" href="${e(home)}">${e(ui.notFound.home)}</a></p></div>`;
  return `<section class="section"><div class="wrap wrap--text">
${block(uiPt, site, 'pt-BR')}
<hr class="rule">
${block(uiEn, site + 'en/', 'en')}
</div></section>`;
}
