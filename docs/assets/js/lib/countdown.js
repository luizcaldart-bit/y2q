// Prazos do NIST (NIST IR 8547, versão final de out/2026): RSA e curvas elípticas desaconselhados
// após 2030 e proibidos nos padrões do NIST após 2035. São datas de política, não previsão de Q-Day.
// Contamos até o último instante de cada ano em UTC.

export const MILESTONES = [
  { id: '2030', target: '2030-12-31T23:59:59Z' },
  { id: '2035', target: '2035-12-31T23:59:59Z' },
];

export const TIMELINE = { start: '2026-01-01T00:00:00Z', end: '2035-12-31T23:59:59Z' };

const DAY = 86_400_000;

/** Tempo que falta entre `now` e `target`. Nunca devolve valores negativos. */
export function remaining(now, target) {
  const ms = new Date(target).getTime() - new Date(now).getTime();
  const passed = ms <= 0;
  const safe = Math.max(ms, 0);
  const days = Math.floor(safe / DAY);
  const hours = Math.floor((safe % DAY) / 3_600_000);
  const minutes = Math.floor((safe % 3_600_000) / 60_000);
  const seconds = Math.floor((safe % 60_000) / 1000);
  return { ms: safe, days, hours, minutes, seconds, passed };
}

/** Posição (0 a 1) de uma data na régua do tempo. */
export function position(date, { start, end } = TIMELINE) {
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  const t = new Date(date).getTime();
  return Math.min(1, Math.max(0, (t - s) / (e - s)));
}
