import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyAddress } from '../src/assets/js/lib/classify.js';
import { assessExposure } from '../src/assets/js/lib/exposure.js';

const LOOKUPS = {
  bitcoin: [
    { name: 'A', url: 'https://a.example/api/address/{address}' },
    { name: 'B', url: 'https://b.example/api/address/{address}' },
  ],
  ethereum: [
    { name: 'R1', url: 'https://rpc1.example' },
    { name: 'R2', url: 'https://rpc2.example' },
  ],
};

const stats = (c = {}, m = {}) => ({
  chain_stats: { funded_txo_count: 0, spent_txo_count: 0, funded_txo_sum: 0, spent_txo_sum: 0, tx_count: 0, ...c },
  mempool_stats: { funded_txo_count: 0, spent_txo_count: 0, funded_txo_sum: 0, spent_txo_sum: 0, tx_count: 0, ...m },
});

const reply = (body, ok = true, status = 200) => ({ ok, status, json: async () => body });
const NOW = new Date('2026-12-02T12:00:00Z');

async function run(address, fetchImpl) {
  const info = await classifyAddress(address);
  assert.equal(info.ok, true);
  return assessExposure(info, { fetchImpl, lookups: LOOKUPS, now: NOW, timeoutMs: 500 });
}

const P2PKH = '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa';
const ETH = '0x52908400098527886E0F7030069857D2E4169EE7';

function rpc(nonce, code = '0x', balance = '0x0') {
  return async (url, init) => {
    const req = JSON.parse(init.body);
    const results = { eth_getTransactionCount: nonce, eth_getCode: code, eth_getBalance: balance };
    return reply(req.map((r) => ({ jsonrpc: '2.0', id: r.id, result: results[r.method] })));
  };
}

test('Solana: sempre exposta, sem consulta', async () => {
  const r = await run('11111111111111111111111111111111', async () => assert.fail('não deve consultar'));
  assert.deepEqual([r.status, r.reason], ['exposed', 'always']);
});

test('Taproot: exposta desde a criação, sem consulta', async () => {
  const r = await run('bc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vqzk5jj0', async () => assert.fail('não deve consultar'));
  assert.deepEqual([r.status, r.reason], ['exposed', 'taproot']);
});

test('Bitcoin: endereço com gasto confirmado está exposto', async () => {
  const r = await run(P2PKH, async () => reply(stats({ funded_txo_count: 2, spent_txo_count: 1, funded_txo_sum: 5000, spent_txo_sum: 3000, tx_count: 3 })));
  assert.deepEqual([r.status, r.reason, r.empty, r.provider], ['exposed', 'spent', false, 'A']);
});

test('Bitcoin: gasto só no mempool já conta como exposto', async () => {
  const r = await run(P2PKH, async () => reply(stats({ funded_txo_count: 1, funded_txo_sum: 1000 }, { spent_txo_count: 1, spent_txo_sum: 1000 })));
  assert.equal(r.status, 'exposed');
  assert.equal(r.empty, true);
});

test('Bitcoin: só recebeu, nunca gastou: oculta', async () => {
  const r = await run(P2PKH, async () => reply(stats({ funded_txo_count: 1, funded_txo_sum: 1000, tx_count: 1 })));
  assert.deepEqual([r.status, r.reason, r.empty], ['hidden', 'unspent', false]);
});

test('Bitcoin: endereço sem histórico', async () => {
  const r = await run(P2PKH, async () => reply(stats()));
  assert.deepEqual([r.status, r.reason, r.empty], ['hidden', 'unused', true]);
});

test('Bitcoin: cai para o segundo serviço quando o primeiro falha', async () => {
  const seen = [];
  const r = await run(P2PKH, async (url) => {
    seen.push(new URL(url).host);
    if (url.startsWith('https://a.example')) return reply({}, false, 503);
    return reply(stats({ spent_txo_count: 1, funded_txo_count: 1, funded_txo_sum: 10, spent_txo_sum: 10 }));
  });
  assert.deepEqual(seen, ['a.example', 'b.example']);
  assert.deepEqual([r.status, r.provider], ['exposed', 'B']);
});

test('Bitcoin: resposta com formato estranho é tratada como falha', async () => {
  const r = await run(P2PKH, async () => reply({ chain_stats: { spent_txo_count: 'muitos' } }));
  assert.deepEqual([r.status, r.reason], ['unknown', 'lookup_failed']);
});

test('Bitcoin: todos os serviços fora do ar', async () => {
  const r = await run(P2PKH, async () => {
    throw new Error('network');
  });
  assert.deepEqual([r.status, r.reason], ['unknown', 'lookup_failed']);
});

test('Bitcoin: tempo esgotado vira falha e tenta o próximo', async () => {
  let calls = 0;
  const r = await run(P2PKH, (url, init) => {
    calls++;
    return new Promise((resolve, reject) => {
      init.signal.addEventListener('abort', () => reject(new Error('aborted')));
    });
  });
  assert.equal(calls, 2);
  assert.equal(r.status, 'unknown');
});

test('Ethereum: nonce maior que zero significa exposta', async () => {
  const r = await run(ETH, rpc('0x5', '0x', '0x1bc16d674ec80000'));
  assert.deepEqual([r.status, r.reason, r.empty, r.provider], ['exposed', 'nonce', false, 'R1']);
});

test('Ethereum: nonce zero significa oculta', async () => {
  const r = await run(ETH, rpc('0x0'));
  assert.deepEqual([r.status, r.reason, r.empty], ['hidden', 'no_sends', true]);
});

test('Ethereum: contrato não tem chave própria', async () => {
  const r = await run(ETH, rpc('0x1', '0x6080604052'));
  assert.deepEqual([r.status, r.reason], ['contract', 'contract']);
});

test('Ethereum: erro de RPC passa para o próximo nó', async () => {
  let n = 0;
  const r = await run(ETH, async (url, init) => {
    n++;
    if (url.includes('rpc1')) {
      const req = JSON.parse(init.body);
      return reply(req.map((q) => ({ jsonrpc: '2.0', id: q.id, error: { code: -32005, message: 'rate limited' } })));
    }
    return rpc('0x2')(url, init);
  });
  assert.equal(n, 2);
  assert.deepEqual([r.status, r.provider], ['exposed', 'R2']);
});

test('Ethereum: provedor que recusa lote (não devolve lista) é descartado', async () => {
  const r = await run(ETH, async () => reply({ jsonrpc: '2.0', id: 1, result: '0x1' }));
  assert.equal(r.status, 'unknown');
});

test('sem provedores configurados: desconhecido, sem quebrar', async () => {
  const info = await classifyAddress(P2PKH);
  const r = await assessExposure(info, { fetchImpl: async () => reply({}), lookups: {}, now: NOW });
  assert.equal(r.status, 'unknown');
});
