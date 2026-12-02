// Reconhece o formato de um endereço (Bitcoin, Ethereum ou Solana) e confere o checksum.
// Nada aqui faz chamada de rede.

import { base58Decode } from './base58.js';
import { decodeSegwit } from './bech32.js';
import { toChecksumAddress } from './keccak.js';

async function sha256(bytes) {
  return new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256', bytes));
}

/** Tira espaços, aspas, caracteres invisíveis e prefixos de link de pagamento (bitcoin:, ethereum:, solana:). */
export function cleanInput(raw) {
  let s = String(raw ?? '')
    .replace(/[​-‍⁠﻿]/g, '')
    .trim()
    .replace(/^["'“”‘’]+|["'“”‘’]+$/g, '')
    .trim();
  s = s.replace(/^(bitcoin|ethereum|solana):(\/\/)?/i, '');
  s = s.replace(/[?@#].*$/, '');
  return s.trim();
}

/**
 * Classifica um endereço.
 * Sucesso: { ok: true, network, kind, address, notes: string[] }
 *   network: 'bitcoin' | 'ethereum' | 'solana'
 *   kind: 'p2pkh' | 'p2sh' | 'p2wpkh' | 'p2wsh' | 'p2tr' | 'evm' | 'ed25519'
 * Erro: { ok: false, error }
 *   error: 'empty' | 'name' | 'eth_length' | 'bad_checksum' | 'testnet' | 'unsupported_witness' | 'unknown'
 */
export async function classifyAddress(raw) {
  const input = cleanInput(raw);
  if (!input) return { ok: false, error: 'empty' };
  if (/\.[a-z]{2,}$/i.test(input)) return { ok: false, error: 'name' };

  // Ethereum e redes compatíveis
  if (/^0x/i.test(input)) {
    if (!/^0x[0-9a-fA-F]{40}$/.test(input)) return { ok: false, error: 'eth_length' };
    const body = input.slice(2);
    const mixed = body !== body.toLowerCase() && body !== body.toUpperCase();
    if (mixed && toChecksumAddress(input) !== '0x' + body) return { ok: false, error: 'bad_checksum' };
    const notes = mixed ? [] : ['no_checksum'];
    return { ok: true, network: 'ethereum', kind: 'evm', address: '0x' + body.toLowerCase(), notes };
  }

  // Bitcoin SegWit
  if (/^(bc|tb|bcrt)1/i.test(input)) {
    const dec = decodeSegwit(input);
    if (dec.error === 'checksum') return { ok: false, error: 'bad_checksum' };
    if (dec.error) return { ok: false, error: 'unknown' };
    if (dec.hrp !== 'bc') return { ok: false, error: 'testnet' };
    const address = input.toLowerCase();
    if (dec.version === 0 && dec.program.length === 20) return { ok: true, network: 'bitcoin', kind: 'p2wpkh', address, notes: [] };
    if (dec.version === 0 && dec.program.length === 32) return { ok: true, network: 'bitcoin', kind: 'p2wsh', address, notes: [] };
    if (dec.version === 1 && dec.program.length === 32) return { ok: true, network: 'bitcoin', kind: 'p2tr', address, notes: [] };
    return { ok: false, error: 'unsupported_witness' };
  }

  // Base58: Bitcoin legado (25 bytes) ou Solana (32 bytes)
  const bytes = base58Decode(input);
  if (!bytes) return { ok: false, error: 'unknown' };
  if (bytes.length === 25) {
    const payload = bytes.slice(0, 21);
    const checksum = bytes.slice(21);
    const hash = await sha256(await sha256(payload));
    for (let i = 0; i < 4; i++) {
      if (hash[i] !== checksum[i]) return { ok: false, error: 'bad_checksum' };
    }
    const version = bytes[0];
    if (version === 0x00) return { ok: true, network: 'bitcoin', kind: 'p2pkh', address: input, notes: [] };
    if (version === 0x05) return { ok: true, network: 'bitcoin', kind: 'p2sh', address: input, notes: [] };
    if (version === 0x6f || version === 0xc4) return { ok: false, error: 'testnet' };
    return { ok: false, error: 'unknown' };
  }
  if (bytes.length === 32 && input.length >= 32 && input.length <= 44) {
    return { ok: true, network: 'solana', kind: 'ed25519', address: input, notes: [] };
  }
  return { ok: false, error: 'unknown' };
}
