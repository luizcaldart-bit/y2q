// Decide se a chave pública de um endereço já está à vista.
// Regras (Parte III do plano):
//   Bitcoin 1..., 3..., bc1q...: a chave aparece no primeiro gasto. Taproot (bc1p...): já está no endereço.
//   Ethereum: a chave aparece na primeira transação enviada (nonce > 0).
//   Solana: o endereço é a própria chave pública.
// A rede é consultada por serviços públicos de terceiros; a função recebe o fetch por parâmetro para poder ser testada.

const DEFAULT_TIMEOUT_MS = 8000;

async function fetchJson(fetchImpl, url, init, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetchImpl(url, { ...init, signal: controller.signal });
    if (!res.ok) throw new Error('http_' + res.status);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

const isCount = (n) => Number.isSafeInteger(n) && n >= 0;

function parseBitcoin(json) {
  const chain = json?.chain_stats;
  const pool = json?.mempool_stats;
  const fields = ['funded_txo_count', 'spent_txo_count', 'funded_txo_sum', 'spent_txo_sum'];
  for (const part of [chain, pool]) {
    if (!part || !fields.every((f) => isCount(part[f]))) throw new Error('bad_shape');
  }
  const spent = chain.spent_txo_count + pool.spent_txo_count;
  const funded = chain.funded_txo_count + pool.funded_txo_count;
  const balance = chain.funded_txo_sum - chain.spent_txo_sum + (pool.funded_txo_sum - pool.spent_txo_sum);
  return { spent, funded, balanceSats: balance };
}

async function bitcoinLookup(info, ctx) {
  let lastError = null;
  for (const provider of ctx.providers) {
    try {
      const url = provider.url.replace('{address}', encodeURIComponent(info.address));
      const parsed = parseBitcoin(await fetchJson(ctx.fetchImpl, url, { headers: { accept: 'application/json' } }, ctx.timeoutMs));
      const reason = parsed.spent > 0 ? 'spent' : parsed.funded > 0 ? 'unspent' : 'unused';
      return {
        status: parsed.spent > 0 ? 'exposed' : 'hidden',
        reason,
        empty: parsed.balanceSats <= 0,
        provider: provider.name,
      };
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError ?? new Error('no_provider');
}

const hexToBigInt = (hex) => {
  if (typeof hex !== 'string' || !/^0x[0-9a-fA-F]*$/.test(hex)) throw new Error('bad_shape');
  return hex === '0x' ? 0n : BigInt(hex);
};

async function ethereumLookup(info, ctx) {
  let lastError = null;
  const body = JSON.stringify([
    { jsonrpc: '2.0', id: 1, method: 'eth_getTransactionCount', params: [info.address, 'latest'] },
    { jsonrpc: '2.0', id: 2, method: 'eth_getCode', params: [info.address, 'latest'] },
    { jsonrpc: '2.0', id: 3, method: 'eth_getBalance', params: [info.address, 'latest'] },
  ]);
  for (const provider of ctx.providers) {
    try {
      const json = await fetchJson(
        ctx.fetchImpl,
        provider.url,
        { method: 'POST', headers: { 'content-type': 'application/json' }, body },
        ctx.timeoutMs,
      );
      if (!Array.isArray(json)) throw new Error('bad_shape');
      const byId = new Map(json.map((r) => [r?.id, r]));
      for (const id of [1, 2, 3]) {
        if (!byId.has(id) || byId.get(id).error) throw new Error('rpc_error');
      }
      const nonce = hexToBigInt(byId.get(1).result);
      const code = byId.get(2).result;
      if (typeof code !== 'string' || !/^0x[0-9a-fA-F]*$/.test(code)) throw new Error('bad_shape');
      const balance = hexToBigInt(byId.get(3).result);
      if (code !== '0x') {
        return { status: 'contract', reason: 'contract', empty: balance === 0n, provider: provider.name };
      }
      return {
        status: nonce > 0n ? 'exposed' : 'hidden',
        reason: nonce > 0n ? 'nonce' : 'no_sends',
        empty: balance === 0n,
        provider: provider.name,
      };
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError ?? new Error('no_provider');
}

/**
 * @param info resultado de classifyAddress (ok: true)
 * @param options { fetchImpl, lookups, timeoutMs, now }
 * @returns { status: 'exposed'|'hidden'|'contract'|'unknown', reason, empty, provider, checkedAt }
 */
export async function assessExposure(info, options = {}) {
  const now = options.now ?? new Date();
  const base = { checkedAt: now.toISOString(), provider: null, empty: null };

  if (info.network === 'solana') return { ...base, status: 'exposed', reason: 'always' };
  if (info.network === 'bitcoin' && info.kind === 'p2tr') return { ...base, status: 'exposed', reason: 'taproot' };

  const ctx = {
    fetchImpl: options.fetchImpl ?? globalThis.fetch?.bind(globalThis),
    timeoutMs: options.timeoutMs ?? DEFAULT_TIMEOUT_MS,
    providers: options.lookups?.[info.network] ?? [],
  };
  if (!ctx.fetchImpl || ctx.providers.length === 0) return { ...base, status: 'unknown', reason: 'lookup_failed' };

  try {
    const result = info.network === 'bitcoin' ? await bitcoinLookup(info, ctx) : await ethereumLookup(info, ctx);
    return { ...base, ...result };
  } catch {
    return { ...base, status: 'unknown', reason: 'lookup_failed' };
  }
}
