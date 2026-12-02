// Base58 (alfabeto do Bitcoin). Sem dependências; roda no navegador e no Node.

const ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
const INDEX = new Map([...ALPHABET].map((c, i) => [c, i]));

/** Decodifica uma string Base58. Devolve Uint8Array, ou null se houver caractere inválido. */
export function base58Decode(str) {
  if (typeof str !== 'string' || str.length === 0) return null;
  let zeros = 0;
  while (zeros < str.length && str[zeros] === '1') zeros++;
  let num = 0n;
  for (const ch of str) {
    const v = INDEX.get(ch);
    if (v === undefined) return null;
    num = num * 58n + BigInt(v);
  }
  let hex = num === 0n ? '' : num.toString(16);
  if (hex.length % 2) hex = '0' + hex;
  const bytes = new Uint8Array(zeros + hex.length / 2);
  for (let i = 0; i < hex.length / 2; i++) {
    bytes[zeros + i] = parseInt(hex.slice(2 * i, 2 * i + 2), 16);
  }
  return bytes;
}

/** Codifica bytes em Base58 (usado nos testes). */
export function base58Encode(bytes) {
  let zeros = 0;
  while (zeros < bytes.length && bytes[zeros] === 0) zeros++;
  let num = 0n;
  for (const b of bytes) num = (num << 8n) | BigInt(b);
  let out = '';
  while (num > 0n) {
    out = ALPHABET[Number(num % 58n)] + out;
    num /= 58n;
  }
  return '1'.repeat(zeros) + out;
}

export const BASE58_ALPHABET = ALPHABET;
