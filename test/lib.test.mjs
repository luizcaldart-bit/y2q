import test from 'node:test';
import assert from 'node:assert/strict';
import { base58Decode, base58Encode } from '../src/assets/js/lib/base58.js';
import { decodeSegwit } from '../src/assets/js/lib/bech32.js';
import { keccak256, toHex, toChecksumAddress } from '../src/assets/js/lib/keccak.js';
import { classifyAddress, cleanInput } from '../src/assets/js/lib/classify.js';
import { remaining, position, MILESTONES } from '../src/assets/js/lib/countdown.js';

const enc = (s) => new TextEncoder().encode(s);

test('base58: ida e volta, zeros à esquerda e caractere inválido', () => {
  const bytes = new Uint8Array([0, 0, 1, 2, 3, 250]);
  assert.deepEqual(base58Decode(base58Encode(bytes)), bytes);
  assert.equal(base58Decode('1'.repeat(32)).length, 32);
  assert.equal(base58Decode('0OIl'), null);
  assert.equal(base58Decode(''), null);
});

test('keccak256: vetores conhecidos', () => {
  assert.equal(toHex(keccak256(enc(''))), 'c5d2460186f7233c927e7db2dcc703c0e500b653ca82273b7bfad8045d85a470');
  assert.equal(toHex(keccak256(enc('abc'))), '4e03657aea45a94fc7d47ba826c8d667c0d1e6e33a64a036ec44f58fa12d6c45');
  // mais de um bloco de absorção (>136 bytes)
  const long = keccak256(enc('a'.repeat(200)));
  assert.equal(long.length, 32);
});

test('EIP-55: vetores oficiais', () => {
  for (const a of [
    '0x52908400098527886E0F7030069857D2E4169EE7',
    '0x8617E340B3D01FA5F11F306F4090FD50E238070D',
    '0xde709f2102306220921060314715629080e2fb77',
    '0x27b1fdb04752bbc536007a920d24acb045561c26',
    '0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed',
    '0xfB6916095ca1df60bB79Ce92cE3Ea74c37c5d359',
    '0xdbF03B407c01E7cD3CBea99509d93f8DDDC8C6FB',
    '0xD1220A0cf47c7B9Be7A2E6BA89F429762e7b9aDb',
  ]) {
    assert.equal(toChecksumAddress(a.toLowerCase()), a);
  }
});

test('bech32 e bech32m: vetores do BIP-173 e BIP-350', () => {
  const v0 = decodeSegwit('BC1QW508D6QEJXTDG4Y5R3ZARVARY0C5XW7KV8F3T4');
  assert.equal(v0.version, 0);
  assert.equal(v0.program.length, 20);
  const wsh = decodeSegwit('bc1qrp33g0q5c5txsp9arysrx4k6zdkfs4nce4xj0gdcccefvpysxf3qccfmv3');
  assert.equal(wsh.program.length, 32);
  const tr = decodeSegwit('bc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vqzk5jj0');
  assert.equal(tr.version, 1);
  assert.equal(tr.spec, 'bech32m');
  // BIP-350: checksum de bech32 num endereço de versão 1 (deveria ser bech32m) é inválido
  assert.ok(decodeSegwit('bc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vqh2y7hd').error);
  assert.equal(decodeSegwit('bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t5').error, 'checksum');
  assert.equal(decodeSegwit('Bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4').error, 'mixed_case');
});

test('classifyAddress: Bitcoin em todos os formatos', async () => {
  const cases = [
    ['1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa', 'p2pkh'],
    ['1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2', 'p2pkh'],
    ['3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy', 'p2sh'],
    ['bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4', 'p2wpkh'],
    ['BC1QW508D6QEJXTDG4Y5R3ZARVARY0C5XW7KV8F3T4', 'p2wpkh'],
    ['bc1qrp33g0q5c5txsp9arysrx4k6zdkfs4nce4xj0gdcccefvpysxf3qccfmv3', 'p2wsh'],
    ['bc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vqzk5jj0', 'p2tr'],
  ];
  for (const [addr, kind] of cases) {
    const r = await classifyAddress(addr);
    assert.equal(r.ok, true, addr);
    assert.equal(r.network, 'bitcoin');
    assert.equal(r.kind, kind, addr);
  }
});

test('classifyAddress: Ethereum', async () => {
  const ok = await classifyAddress('0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed');
  assert.deepEqual([ok.ok, ok.network, ok.kind], [true, 'ethereum', 'evm']);
  assert.equal(ok.address, '0x5aaeb6053f3e94c9b9a09f33669435e7ef1beaed');
  assert.deepEqual(ok.notes, []);
  const lower = await classifyAddress('0x5aaeb6053f3e94c9b9a09f33669435e7ef1beaed');
  assert.deepEqual(lower.notes, ['no_checksum']);
  // um caractere de caixa errado quebra o checksum EIP-55
  const bad = await classifyAddress('0x5aaeb6053F3E94C9b9A09f33669435E7Ef1BeAed');
  assert.deepEqual([bad.ok, bad.error], [false, 'bad_checksum']);
  assert.equal((await classifyAddress('0x1234')).error, 'eth_length');
});

test('classifyAddress: Solana', async () => {
  for (const a of ['11111111111111111111111111111111', 'So11111111111111111111111111111111111111112']) {
    const r = await classifyAddress(a);
    assert.deepEqual([r.ok, r.network, r.kind], [true, 'solana', 'ed25519'], a);
  }
});

test('classifyAddress: erros claros', async () => {
  assert.equal((await classifyAddress('')).error, 'empty');
  assert.equal((await classifyAddress('   ')).error, 'empty');
  assert.equal((await classifyAddress('vitalik.eth')).error, 'name');
  assert.equal((await classifyAddress('1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNb')).error, 'bad_checksum');
  assert.equal((await classifyAddress('bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t5')).error, 'bad_checksum');
  assert.equal((await classifyAddress('tb1qw508d6qejxtdg4y5r3zarvary0c5xw7kxpjzsx')).error, 'testnet');
  assert.equal((await classifyAddress('mipcBbFg9gMiCh81Kj8tqqdgoZub1ZJRfn')).error, 'testnet');
  assert.equal((await classifyAddress('isto não é um endereço')).error, 'unknown');
  assert.equal((await classifyAddress('abc')).error, 'unknown');
});

test('cleanInput: espaços, aspas e links de pagamento', () => {
  assert.equal(cleanInput('  "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa" '), '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa');
  assert.equal(cleanInput('bitcoin:bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4?amount=1'), 'bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4');
  assert.equal(cleanInput('ethereum:0x52908400098527886E0F7030069857D2E4169EE7@1'), '0x52908400098527886E0F7030069857D2E4169EE7');
  assert.equal(cleanInput('​0xabc​'), '0xabc');
});

test('contagem regressiva e régua do tempo', () => {
  const now = new Date('2026-12-02T12:00:00Z');
  const r = remaining(now, MILESTONES[0].target);
  assert.equal(r.passed, false);
  assert.equal(r.days, 1490);
  assert.equal(remaining('2036-01-01T00:00:00Z', MILESTONES[1].target).passed, true);
  assert.equal(remaining('2036-01-01T00:00:00Z', MILESTONES[1].target).days, 0);
  assert.equal(position('2026-01-01T00:00:00Z'), 0);
  assert.equal(position('2040-01-01T00:00:00Z'), 1);
  const p = position(now);
  assert.ok(p > 0.09 && p < 0.11, String(p));
});
