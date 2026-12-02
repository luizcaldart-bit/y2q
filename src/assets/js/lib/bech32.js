// Bech32 (BIP-173) e Bech32m (BIP-350) para endereços SegWit do Bitcoin.

const CHARSET = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
const GENERATORS = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3];
const BECH32_CONST = 1;
const BECH32M_CONST = 0x2bc830a3;

function polymod(values) {
  let chk = 1;
  for (const v of values) {
    const top = chk >>> 25;
    chk = ((chk & 0x1ffffff) << 5) ^ v;
    for (let i = 0; i < 5; i++) {
      if ((top >>> i) & 1) chk ^= GENERATORS[i];
    }
  }
  return chk >>> 0;
}

function hrpExpand(hrp) {
  const out = [];
  for (const c of hrp) out.push(c.charCodeAt(0) >> 5);
  out.push(0);
  for (const c of hrp) out.push(c.charCodeAt(0) & 31);
  return out;
}

function convertBits(data, from, to, pad) {
  let acc = 0;
  let bits = 0;
  const out = [];
  const maxv = (1 << to) - 1;
  for (const value of data) {
    if (value < 0 || value >> from !== 0) return null;
    acc = (acc << from) | value;
    bits += from;
    while (bits >= to) {
      bits -= to;
      out.push((acc >> bits) & maxv);
    }
    acc &= (1 << bits) - 1;
  }
  if (pad) {
    if (bits > 0) out.push((acc << (to - bits)) & maxv);
  } else if (bits >= from || ((acc << (to - bits)) & maxv) !== 0) {
    return null;
  }
  return out;
}

/**
 * Decodifica um endereço SegWit. Devolve
 *   { hrp, version, program: number[], spec: 'bech32' | 'bech32m' }
 * ou { error: 'mixed_case' | 'length' | 'chars' | 'checksum' | 'version' | 'program' }.
 * Não decide se a rede é mainnet: quem chama confere o hrp.
 */
export function decodeSegwit(input) {
  if (typeof input !== 'string') return { error: 'chars' };
  if (input !== input.toLowerCase() && input !== input.toUpperCase()) return { error: 'mixed_case' };
  const str = input.toLowerCase();
  if (str.length < 14 || str.length > 90) return { error: 'length' };
  const sep = str.lastIndexOf('1');
  if (sep < 1 || sep + 7 > str.length) return { error: 'length' };
  const hrp = str.slice(0, sep);
  const data = [];
  for (const ch of str.slice(sep + 1)) {
    const v = CHARSET.indexOf(ch);
    if (v === -1) return { error: 'chars' };
    data.push(v);
  }
  const check = polymod([...hrpExpand(hrp), ...data]);
  const spec = check === BECH32_CONST ? 'bech32' : check === BECH32M_CONST ? 'bech32m' : null;
  if (!spec) return { error: 'checksum' };
  const payload = data.slice(0, -6);
  const version = payload[0];
  if (version === undefined || version > 16) return { error: 'version' };
  // BIP-350: versão 0 usa bech32; versões 1 a 16 usam bech32m.
  if ((version === 0) !== (spec === 'bech32')) return { error: 'version' };
  const program = convertBits(payload.slice(1), 5, 8, false);
  if (!program || program.length < 2 || program.length > 40) return { error: 'program' };
  if (version === 0 && program.length !== 20 && program.length !== 32) return { error: 'program' };
  return { hrp, version, program, spec };
}
