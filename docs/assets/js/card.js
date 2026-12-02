// Cartão de resultado para compartilhar. Desenhado no navegador (canvas); nada é enviado a lugar nenhum.
const PALETTE = {
  exposed: { c: '#a82a1f', bg: '#fbeae7' },
  hidden: { c: '#11663a', bg: '#e2f2e8' },
  contract: { c: '#1f34c9', bg: '#e6eafb' },
  unknown: { c: '#454d5f', bg: '#e8eaf0' },
};
const INK = '#121722';
const INK2 = '#3f4757';
const MUTED = '#566074';
const PAPER = '#f4f6fa';
const SANS = '"Bricolage Grotesque", system-ui, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, monospace';

function wrap(ctx, text, maxWidth) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = w; } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{status:string, networkLabel:string, stateLabel:string, dateText:string, address?:string|null, lines:string[], url:string}} p
 */
export async function renderCard(canvas, p) {
  const W = 1200, H = 630;
  canvas.width = W;
  canvas.height = H;
  try {
    await Promise.all([
      document.fonts.load('800 80px "Bricolage Grotesque"'),
      document.fonts.load('500 30px "Bricolage Grotesque"'),
      document.fonts.load('400 28px "JetBrains Mono"'),
    ]);
  } catch { /* usa a fonte do sistema */ }
  const ctx = canvas.getContext('2d');
  const pal = PALETTE[p.status] || PALETTE.unknown;

  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);

  // ficha: sombra sólida na cor do estado, corpo branco, furo no topo
  const x = 60, y = 50, w = 1080, h = 530;
  roundRect(ctx, x + 14, y + 14, w, h, 22);
  ctx.fillStyle = pal.c;
  ctx.fill();
  roundRect(ctx, x, y, w, h, 22);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = INK;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(W / 2 - 14, y + 34, 13, 0, Math.PI * 2);
  ctx.fillStyle = PAPER;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.fillStyle = INK2;
  ctx.font = `500 34px ${SANS}`;
  ctx.fillText(`${p.networkLabel} · ${p.dateText}`, 110, 150);

  // estado
  const bx = 110, by = 180, bw = 940;
  let size = 80;
  ctx.font = `800 ${size}px ${SANS}`;
  while (ctx.measureText(p.stateLabel).width > bw - 70 && size > 40) { size -= 4; ctx.font = `800 ${size}px ${SANS}`; }
  const bh = size + 60;
  ctx.fillStyle = pal.bg;
  ctx.fillRect(bx, by, bw, bh);
  ctx.fillStyle = pal.c;
  ctx.fillRect(bx, by, 14, bh);
  ctx.fillText(p.stateLabel, bx + 46, by + bh / 2 + size * 0.34);

  // notas
  ctx.fillStyle = INK2;
  ctx.font = `500 30px ${SANS}`;
  let ly = by + bh + 56;
  for (const line of p.lines) {
    for (const l of wrap(ctx, line, bw)) { ctx.fillText(l, bx, ly); ly += 42; }
  }
  if (p.address) {
    ctx.fillStyle = INK;
    ctx.font = `400 28px ${MONO}`;
    ctx.fillText(p.address, bx, ly + 12);
  }

  // marca e endereço do site
  ctx.fillStyle = '#ffe14d';
  ctx.fillRect(bx - 6, 516, 118, 16);
  ctx.fillStyle = INK;
  ctx.font = `800 52px ${SANS}`;
  ctx.fillText('Y2Q', bx, 540);
  ctx.fillStyle = MUTED;
  ctx.font = `500 28px ${SANS}`;
  ctx.textAlign = 'right';
  ctx.fillText(p.url.replace(/^https?:\/\//, ''), 1050, 538);
  ctx.textAlign = 'left';
}

export function canvasToBlob(canvas) {
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('toBlob'))), 'image/png'));
}
