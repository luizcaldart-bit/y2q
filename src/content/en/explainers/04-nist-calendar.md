---
n: 4
slug: the-nist-calendar-2030-and-2035
title: "The NIST calendar: 2030 and 2035"
summary: The two official deadlines to move away from RSA and elliptic curves, and why they are not a Q-Day forecast.
updated: 2026-12-02
facts_until: 2026-12-01
---

NIST, the US standards agency, set two deadlines to move away from RSA and elliptic curves: they become deprecated after 2030 and disallowed in NIST standards after 2035. These are the two milestones of the Y2Q countdown. They are rule deadlines, not a forecast of when a capable quantum computer will exist.

## What happened

- **NIST IR 8547** became final in Oct 2026: RSA and elliptic curves are deprecated after 2030 and disallowed in NIST standards after 2035 ([Help Net Security](https://www.helpnetsecurity.com/2026/10/28/nist-post-quantum-cryptography-migration-roadmap/)).
- Only three post-quantum standards are final: **FIPS 203** (ML-KEM, key exchange), **204** (ML-DSA, signature) and **205** (SLH-DSA, hash-based signature), dated 13 Aug 2024. FIPS 206 (Falcon) is still in development, and HQC has no published standard yet ([NIST CSRC](https://csrc.nist.gov/projects/post-quantum-cryptography/pqc-standardization)).
- The third round of additional signatures has 8 candidates, none lattice-based, after HAWK left ([NIST](https://www.nist.gov/news-events/news/2026/05/nine-candidates-advance-third-round-additional-digital-signatures-pqc)).
- The NSA, in CNSA 2.0, requires ML-KEM-1024, ML-DSA-87, LMS or XMSS, AES-256 and SHA-384 or SHA-512 ([NSA](https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF)).

## What it does not mean

- **It is not the Q-Day date.** Y2Q counts the days to the last instant of 2030 and of 2035 (UTC) because they are published deadlines. Nobody has published a reliable date for the quantum computer.
- **It does not bind Bitcoin, Ethereum or Solana.** The calendar applies to NIST standards. For crypto networks it is a signal of where the industry is heading, and that reading is Y2Q's.
- **It is not a reaction to the 30 Nov result.** As of 1 Dec 2026, NIST, NSA, BSI, ANSSI and IETF had not officially reacted to Anthropic's result.

## What remains solid

NIST already diversifies the math families in its standards, as the CIRG recommends after 30 Nov: hash (SLH-DSA), lattices (ML-KEM, ML-DSA) and, as a backup, error-correcting codes (HQC).

## Why it matters to builders

A bond or contract maturing after 2035, signed today with RSA or ECDSA, uses an algorithm with a ban date already set. The same reasoning applies to new systems: the lesson of the calendar is to design for swapping algorithms.

## Sources

- [Help Net Security, NIST IR 8547 final](https://www.helpnetsecurity.com/2026/10/28/nist-post-quantum-cryptography-migration-roadmap/)
- [NIST CSRC, post-quantum standardization](https://csrc.nist.gov/projects/post-quantum-cryptography/pqc-standardization)
- [NIST, third round of additional signatures](https://www.nist.gov/news-events/news/2026/05/nine-candidates-advance-third-round-additional-digital-signatures-pqc)
- [NSA, CNSA 2.0](https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF)
- [NIST, HQC selection](https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption)
