---
n: 5
slug: what-the-attack-does-not-reach
title: What the 30 Nov attack does not reach
summary: Hash, STARK proofs and symmetric cryptography hold up. The map of what breaks, what wobbles and what resists.
updated: 2026-12-02
facts_until: 2026-12-01
allow: quantum-proof
---

The pattern of 2026 is erosion of margins, not collapse. Elliptic curves and RSA break in front of a large quantum computer. Structured lattices resist today, but with a new long-term doubt. Hash, symmetric cryptography, unstructured lattices and error-correcting codes hold up. As of 1 Dec 2026, nothing published breaks RSA-2048, elliptic curves, ML-KEM or ML-DSA at the sizes in use.

## The map

| Family | Examples | Verdict | Why |
| --- | --- | --- | --- |
| Factoring and discrete log | RSA; ECDSA (Bitcoin, Ethereum); Ed25519 (Solana); P-256 (passkeys) | Breaks | Shor's algorithm solves it, given a large quantum computer |
| Pairings | BLS (Ethereum validators), KZG, SNARK proofs Groth16 and PLONK-KZG | Breaks | They depend on elliptic curves |
| Structured module lattice | ML-KEM, ML-DSA | Wobbles, but resists today | Galactic quantum attack, with gain only as the degree n grows |
| NTRU lattice | Falcon (FN-DSA) | Wobbles more (reading to be confirmed with a cryptographer) | Uses degree 512 or 1,024, where the attack's gain grows |
| Lattice isomorphism | HAWK | Discarded | Classical attack by an AI model; left the NIST process on 29 Jul 2026 |
| Unstructured lattice | FrodoKEM | Resists | No quantum improvement, and papers 2 to 4 reinforce the basis |
| Hash, signatures | SLH-DSA, XMSS, LMS, WOTS+ | Resists | Only affected by Grover's algorithm, offset with 256-bit hashes |
| Hash, proofs | STARK | Resists | They use only hash functions |
| Error-correcting codes | HQC, Classic McEliece | Resists | Different math; HQC is NIST's backup |
| Symmetric | AES-256, SHA-256, SHA-3 | Resists | Grover's algorithm only halves the bits |

Table sources: [CIRG](https://cirg.org/statements/1/), [Google, arXiv 2603.28846](https://arxiv.org/abs/2603.28846), [StarkWare](https://starkware.co/blog/starknets-quantum-edge-starks-and-native-account-abstraction/), [NSA CNSA 2.0](https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF), [NIST](https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption), [The Hacker News](https://thehackernews.com/2026/07/claude-ai-just-cracked-post-quantum.html).

## What it does not mean

- **"Resists" is not "guaranteed".** It means no working attack is known, today. See [explainer 8](../what-quantum-proof-does-not-mean/).
- **A hybrid does not protect against the quantum computer on its own.** A post-quantum plus elliptic-curve hybrid, such as X25519MLKEM768, which Chrome has used since version 131, protects against a classical flaw in the new scheme. Against a quantum computer, the elliptic curve falls just the same.

## What cryptographers recommend

The CIRG made six recommendations:

1. Continue the post-quantum migration, because delaying prolongs dependence on RSA and elliptic curves.
2. Choose the highest security level each application can bear.
3. Combine schemes with different mathematical bases (hybrids).
4. Design agile systems, where a scheme can be swapped quickly.
5. Standardize more public-key systems of diverse designs, even at a loss of efficiency.
6. AI labs should share what they tried, what resisted and how much effort they spent.

## Sources

- [CIRG, statement on the results](https://cirg.org/statements/1/)
- [NSA, CNSA 2.0](https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF)
- [StarkWare, Starknet and STARK proofs](https://starkware.co/blog/starknets-quantum-edge-starks-and-native-account-abstraction/)
- [NIST, HQC selection](https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption)
- [The Hacker News, HAWK-256](https://thehackernews.com/2026/07/claude-ai-just-cracked-post-quantum.html)
