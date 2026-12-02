// Formatação de datas "YYYY", "YYYY-MM" e "YYYY-MM-DD" para PT e EN.
export function formatDate(value, lang, months) {
  const m = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/.exec(String(value));
  if (!m) throw new Error('Data inválida: ' + value);
  const [, y, mo, d] = m;
  if (!mo) return y;
  const name = months[Number(mo) - 1];
  if (!name) throw new Error('Mês inválido: ' + value);
  if (lang === 'pt') return d ? `${d}/${mo}/${y}` : `${name}/${y}`;
  const cap = name;
  return d ? `${Number(d)} ${cap} ${y}` : `${cap} ${y}`;
}

export function fill(template, vars) {
  return String(template).replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : `{${k}}`));
}
