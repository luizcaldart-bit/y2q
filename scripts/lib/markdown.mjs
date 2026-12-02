// Mini-parser de Markdown, só com o que os textos do Y2Q usam:
// títulos (##, ###), parágrafos, listas (- e 1.), tabelas, **negrito**, *itálico*, `código` e [links](url).
// Tudo que vem do texto é escapado; links só aceitam http(s), âncoras e caminhos relativos.

export function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

export function slugify(s) {
  return String(s)
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

/** Separa o front matter (chave: valor) do corpo. */
export function parseFrontMatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(text);
  if (!m) return { data: {}, body: text };
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    if (!line.trim()) continue;
    const i = line.indexOf(':');
    if (i < 0) throw new Error('Front matter inválido: ' + line);
    const key = line.slice(0, i).trim();
    let val = line.slice(i + 1).trim();
    if (/^\d+$/.test(val)) val = Number(val);
    data[key] = val;
  }
  return { data, body: m[2] };
}

function safeHref(href) {
  const h = href.trim();
  if (/^(https?:\/\/|#|\.{0,2}\/|[a-z0-9_-]+\/)/i.test(h)) return h;
  return null;
}

export function inline(src) {
  const codes = [];
  let s = String(src).replace(/`([^`]+)`/g, (_, c) => {
    codes.push(c);
    return '\u0000' + (codes.length - 1) + '\u0000';
  });
  s = escapeHtml(s);
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, href) => {
    const raw = href.replace(/&amp;/g, '&');
    const safe = safeHref(raw);
    if (!safe) return text;
    const external = /^https?:\/\//i.test(safe);
    return `<a href="${escapeHtml(safe)}"${external ? ' rel="noopener noreferrer"' : ''}>${text}</a>`;
  });
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(?<![*\w])\*(?!\s)(.+?)(?<!\s)\*(?![*\w])/g, '<em>$1</em>');
  s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${escapeHtml(codes[Number(i)])}</code>`);
  return s;
}

function splitRow(line) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
}

export function renderMarkdown(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    const h = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (h) {
      const level = h[1].length;
      out.push(`<h${level} id="${slugify(h[2])}">${inline(h[2])}</h${level}>`);
      i++; continue;
    }

    if (/^\|/.test(line) && i + 1 < lines.length && /^\|?\s*:?-{3,}/.test(lines[i + 1])) {
      const head = splitRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) { rows.push(splitRow(lines[i])); i++; }
      const ths = head.map((c) => `<th scope="col">${inline(c)}</th>`).join('');
      const trs = rows.map((r) => {
        const cells = r.map((c, k) => {
          const label = escapeHtml(head[k] ?? '');
          return k === 0
            ? `<th scope="row" data-label="${label}">${inline(c)}</th>`
            : `<td data-label="${label}">${inline(c)}</td>`;
        }).join('');
        return `<tr>${cells}</tr>`;
      }).join('');
      out.push(`<div class="table"><table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`);
      continue;
    }

    const ul = /^[-*]\s+/.test(line);
    const ol = /^\d+\.\s+/.test(line);
    if (ul || ol) {
      const re = ul ? /^[-*]\s+(.*)$/ : /^\d+\.\s+(.*)$/;
      const items = [];
      while (i < lines.length && re.test(lines[i])) {
        let text = re.exec(lines[i])[1];
        i++;
        while (i < lines.length && /^\s{2,}\S/.test(lines[i])) { text += ' ' + lines[i].trim(); i++; }
        items.push(`<li>${inline(text)}</li>`);
      }
      out.push(`<${ul ? 'ul' : 'ol'}>${items.join('')}</${ul ? 'ul' : 'ol'}>`);
      continue;
    }

    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#{2,3}\s|[-*]\s|\d+\.\s|\|)/.test(lines[i])) { para.push(lines[i].trim()); i++; }
    out.push(`<p>${inline(para.join(' '))}</p>`);
  }
  return out.join('\n');
}
