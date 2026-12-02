// Interface do Y2Q: verificador de endereços, contagem regressiva e botões de copiar.
// Sem cookies, sem localStorage, sem estado fora da página. O endereço digitado nunca vai para a URL.
import { classifyAddress } from './lib/classify.js';
import { assessExposure } from './lib/exposure.js';
import { remaining, position, MILESTONES } from './lib/countdown.js';
import { svgIcon, STATE_ICON } from './lib/icons.js';
import { renderCard, canvasToBlob } from './card.js';

const dataEl = document.getElementById('y2q-data');
const D = dataEl ? JSON.parse(dataEl.textContent) : null;

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}
const fill = (t, vars) => String(t).replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : `{${k}}`));
const pad = (n) => String(n).padStart(2, '0');

/* ---------- Relógio, contagem regressiva e régua ---------- */
const clockEl = document.getElementById('clock-svg');
let clockYear = 2030;
let lastDays = null;
const byId = (id) => document.getElementById(id);

function updateClock(now) {
  if (!clockEl) return;
  const target = MILESTONES.find((m) => m.id === String(clockYear)).target;
  const r = remaining(now, target);
  const fmt = new Intl.NumberFormat(D?.locale || undefined);
  byId('clock-days').textContent = fmt.format(r.days);
  byId('clock-h').textContent = pad(r.hours);
  byId('clock-m').textContent = pad(r.minutes);
  byId('clock-s').textContent = pad(r.seconds);
  byId('clock-sec').setAttribute('stroke-dasharray', `${(((r.seconds + 1) / 60) * 100).toFixed(3)} 100`);
  const p = position(now);
  byId('clock-progress').setAttribute('stroke-dasharray', `${(p * 100).toFixed(3)} 100`);
  const a = p * Math.PI * 2;
  byId('clock-now').setAttribute('cx', (300 + 270 * Math.sin(a)).toFixed(1));
  byId('clock-now').setAttribute('cy', (300 - 270 * Math.cos(a)).toFixed(1));
  if (lastDays !== r.days) {
    lastDays = r.days;
    clockEl.setAttribute('aria-label', fill(clockEl.dataset.aria, { days: fmt.format(r.days), year: clockYear }));
  }
}

const tabs = byId('clock-tabs');
if (tabs && clockEl) {
  tabs.hidden = false;
  const caption = byId('clock-cap');
  const capTemplate = D?.ui?.clock?.caption;
  tabs.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
    clockYear = Number(b.dataset.year);
    tabs.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    if (caption && capTemplate) caption.textContent = fill(capTemplate, { year: clockYear });
    lastDays = null;
    updateClock(new Date());
  }));
}

function tick() {
  const now = new Date();
  updateClock(now);
  const fmt = new Intl.NumberFormat(D?.locale || undefined);
  document.querySelectorAll('.milestone').forEach((box) => {
    const r = remaining(now, box.dataset.target);
    const set = (unit, v) => { const n = box.querySelector(`[data-unit="${unit}"]`); if (n) n.textContent = v; };
    set('days', fmt.format(r.days));
    set('hours', pad(r.hours));
    set('minutes', pad(r.minutes));
    set('seconds', pad(r.seconds));
    const passed = box.querySelector('[data-passed]');
    if (passed) passed.hidden = !r.passed;
  });
  const pct = (position(now) * 100).toFixed(2) + '%';
  const done = document.getElementById('ruler-done');
  const line = document.getElementById('ruler-now');
  const text = document.getElementById('ruler-now-text');
  if (done) done.setAttribute('x2', pct);
  if (line) { line.setAttribute('x1', pct); line.setAttribute('x2', pct); }
  if (text) text.setAttribute('x', pct);
}
if (document.querySelector('.milestone') || clockEl) {
  tick();
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(tick, 1000);
}
void MILESTONES;

/* ---------- Botões de copiar (página de links oficiais) ---------- */
document.querySelectorAll('[data-copy]').forEach((btn) => {
  if (!navigator.clipboard) return;
  btn.hidden = false;
  const label = btn.textContent;
  btn.addEventListener('click', async () => {
    const src = btn.parentElement.querySelector('[data-copy-source]');
    try {
      await navigator.clipboard.writeText(src.textContent);
      btn.textContent = btn.dataset.done;
      setTimeout(() => { btn.textContent = label; }, 2000);
    } catch { /* sem permissão: o texto continua selecionável */ }
  });
});

/* ---------- Verificador ---------- */
if (D) initChecker();

function initChecker() {
  const form = document.getElementById('checker-form');
  const input = document.getElementById('addr');
  const errorEl = document.getElementById('addr-error');
  const result = document.getElementById('result');
  if (!form || !input) return;
  const ui = D.ui;
  form.hidden = false;
  let runId = 0;

  // Sem cache:'no-store': ele acrescenta cabeçalhos que forçam uma consulta prévia (preflight) de CORS.
  const safeFetch = (url, init = {}) =>
    fetch(url, { ...init, credentials: 'omit', referrerPolicy: 'no-referrer' });

  function showError(msg) {
    errorEl.textContent = msg;
    errorEl.hidden = false;
    input.setAttribute('aria-invalid', 'true');
    result.replaceChildren();
  }
  function clearError() {
    errorEl.hidden = true;
    errorEl.textContent = '';
    input.setAttribute('aria-invalid', 'false');
  }

  async function run(raw) {
    const id = ++runId;
    clearError();
    result.replaceChildren();
    const info = await classifyAddress(raw);
    if (id !== runId) return;
    if (!info.ok) { showError(ui.checker.errors[info.error] || ui.checker.errors.unknown); return; }
    const needsLookup = info.network === 'ethereum' || (info.network === 'bitcoin' && info.kind !== 'p2tr');
    if (needsLookup) result.append(el('p', 'checker__status', ui.checker.checking));
    const r = await assessExposure(info, { fetchImpl: safeFetch, lookups: D.lookups });
    if (id !== runId) return;
    renderResult(info, r);
  }

  form.addEventListener('submit', (ev) => { ev.preventDefault(); run(input.value); });
  form.querySelectorAll('[data-example]').forEach((b) => b.addEventListener('click', () => {
    input.value = b.dataset.example;
    run(input.value);
  }));
  input.addEventListener('input', () => { if (!errorEl.hidden) clearError(); });

  function renderResult(info, r) {
    const R = ui.result;
    const status = r.status;
    const fic = el('article', `ficha ficha--${status}`);
    fic.append(el('span', 'ficha__hole'));
    fic.lastChild.setAttribute('aria-hidden', 'true');
    fic.append(el('p', 'ficha__net', `${R.networks[info.network]} · ${R.kinds[info.kind]}`));
    const h = el('h2', 'ficha__state');
    h.insertAdjacentHTML('afterbegin', svgIcon(STATE_ICON[status] || 'help'));
    h.append(document.createTextNode(R.states[status]));
    fic.append(h);

    const reasonText = r.reason === 'lookup_failed' ? R.reasons.lookup_failed : R.reasons[info.network]?.[r.reason];
    const dl = el('dl', 'ficha__list');
    const row = (dt, dd) => { const w = el('div'); w.append(el('dt', '', dt), el('dd', '', dd)); dl.append(w); };
    if (reasonText) row(R.why, reasonText);
    row(R.means, R.meanings[status]);
    fic.append(dl);

    const notes = [];
    if (r.empty) notes.push(R.extra.empty);
    if (info.network === 'ethereum' && status === 'hidden') notes.push(R.extra.evmOtherChains);
    for (const n of info.notes || []) if (R.extra[n]) notes.push(R.extra[n]);
    if (notes.length) {
      const ul = el('ul', 'ficha__notes');
      notes.forEach((n) => ul.append(el('li', '', n)));
      fic.append(ul);
    }

    const when = new Date(r.checkedAt || Date.now());
    const dateText = when.toLocaleDateString(D.locale, { day: 'numeric', month: 'short', year: 'numeric' });
    const meta = [`${R.checkedAt} ${dateText}`];
    if (r.provider) meta.push(`${R.via} ${r.provider}`);
    fic.append(el('p', 'ficha__meta', meta.join(' · ')));
    if (D.explainerPath) {
      const p = el('p', 'ficha__more');
      const a = el('a', '', R.extra.learnMore);
      a.href = D.explainerPath;
      p.append(a);
      fic.append(p);
    }

    result.replaceChildren(fic);
    if (status !== 'unknown') result.append(buildCard(info, r, status, dateText));
    result.scrollIntoView({ block: 'nearest', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  function buildCard(info, r, status, dateText) {
    const C = ui.card;
    const R = ui.result;
    const box = el('section', 'card');
    box.setAttribute('aria-labelledby', 'card-title');
    const t = el('h3', 'card__title', C.title);
    t.id = 'card-title';
    box.append(t, el('p', 'card__intro', C.intro));
    const canvas = el('canvas', 'card__canvas');
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', `${C.alt}: ${R.networks[info.network]}, ${R.states[status]}`);
    box.append(canvas);

    const opt = el('label', 'card__opt');
    const cb = el('input');
    cb.type = 'checkbox';
    opt.append(cb, document.createTextNode(C.includeAddress));
    box.append(opt);

    const actions = el('div', 'card__actions');
    const dl = el('button', 'btn btn--primary', C.download);
    dl.type = 'button';
    const copy = el('button', 'btn', C.copy);
    copy.type = 'button';
    actions.append(dl, copy);
    let share = null;
    if (navigator.share) { share = el('button', 'btn', C.share); share.type = 'button'; actions.append(share); }
    box.append(actions);
    const statusEl = el('p', 'card__status');
    statusEl.setAttribute('role', 'status');
    box.append(statusEl);

    const short = info.address.length > 16 ? `${info.address.slice(0, 7)}…${info.address.slice(-6)}` : info.address;
    const draw = () => renderCard(canvas, {
      status,
      networkLabel: R.networks[info.network],
      stateLabel: R.states[status],
      dateText,
      address: cb.checked ? short : null,
      lines: C.footnoteLines,
      url: D.siteUrl,
    });
    draw();
    cb.addEventListener('change', draw);

    const text = fill(C.shareText, { network: R.networks[info.network], state: R.states[status].toLowerCase(), url: D.siteUrl });
    const say = (m) => { statusEl.textContent = m; };

    dl.addEventListener('click', async () => {
      await draw();
      const blob = await canvasToBlob(canvas);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `y2q-${info.network}.png`;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      say(C.downloaded);
    });
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(text); say(C.copied); } catch { say(C.shareFailed); }
    });
    share?.addEventListener('click', async () => {
      try {
        await draw();
        const blob = await canvasToBlob(canvas);
        const file = new File([blob], `y2q-${info.network}.png`, { type: 'image/png' });
        if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], text });
        else await navigator.share({ text });
      } catch (err) {
        if (err?.name !== 'AbortError') say(C.shareFailed);
      }
    });
    return box;
  }
}
