---
n: 1
slug: what-anthropic-published
title: What Anthropic published on 30 Nov 2026, and what it does not mean
summary: Four papers on a quantum algorithm against lattices. It does not break the cryptography in use today.
updated: 2026-12-02
facts_until: 2026-12-01
---

On 30 Nov 2026 Anthropic published four papers on a quantum algorithm against a family of math problems called lattices. The result does not break the cryptography in use today. This page separates what is proven from what is still an open question.

## What happened

- There are four papers and a formal verification in Lean 4, a language in which a program checks every step of the proofs. Everything is in [Anthropic's formal-math repository](https://github.com/anthropics/formal-math/tree/main/lattices).
- According to the [README](https://github.com/anthropics/formal-math/blob/main/lattices/README.md), the results were discovered by an internal Claude research model, and the formalization was written by AI models. The 132 main statements were machine-checked.
- Paper 1 describes a quasi-polynomial-time quantum algorithm for certain module lattice problems, including versions of Ring-LWE and Module-LWE. Structured lattices are the basis of ML-KEM and ML-DSA, NIST standards.
- According to the [CIRG](https://cirg.org/statements/1/), a group of cryptographers that reviewed the material before publication, papers 2 to 4 strengthen the theoretical basis of unstructured lattices, such as FrodoKEM.

## What it does not mean

- **It does not mean ML-KEM or ML-DSA were broken.** The CIRG says the result "falls far short" of compromising the NIST standards. According to the CIRG, even 2^1000 quantum operations would be far below the cost against the lowest security levels, ML-KEM-512 and ML-DSA-44.
- **It does not mean Bitcoin, Ethereum or Solana were hit.** These networks sign with elliptic curves, not lattices. The threat to elliptic curves is a different one and comes from a different algorithm: see [explainer 3](../why-quantum-computers-threaten-wallets/).
- **It is not a practical attack.** It requires a large quantum computer, which does not exist at that scale. The gain shows up as the lattice degree n grows, and the standards fix n = 256 and raise the level by increasing the rank k, exactly where the attack stays exponential.
- **It has not been reproduced by third parties yet.** According to [ANTI/HYPE](https://antihype.com.br/c/seguranca/anthropic-artigo-algoritmo-quantico-reticulados-criptografia-pos-quantica/), no independent team has reproduced the proof of the quantum algorithm. The README itself says it is up to the reader to judge whether the formal statements say the same as the papers.

## Why it matters anyway

The CIRG considers it reasonable to expect the attack to improve soon, and the open question is whether the improvement will lower the cost at real parameters. [Scott Aaronson](https://scottaaronson.blog/?p=10405), of the University of Texas at Austin, called the result a major advance in cryptanalysis, with no imminent danger. Cryptographer Noah Stephens-Davidowitz wrote that confidence in the standards should drop noticeably, and reports a consensus for hybrid schemes and larger parameters.

The bigger message is about speed: an AI model found a new quantum algorithm and delivered a machine-verified proof. New systems need to be born ready to swap algorithms.

## What remains solid

Hash-based signatures and symmetric cryptography do not depend on lattices. [Explainer 5](../what-the-attack-does-not-reach/) details what holds up.

## What is still open

- It is not known whether the dependence on the rank k can be reduced. For Aaronson, that is what will decide the practical impact.
- The paper does not give a qubit count for the main algorithms.
- Paper 1 also reaches NTRU lattices, the basis of Falcon (FN-DSA), used by Algorand. The concrete effect on Falcon has not been quantified.

## Sources

- [Anthropic, formal-math: the four papers and the README](https://github.com/anthropics/formal-math/tree/main/lattices)
- [CIRG, statement on the results](https://cirg.org/statements/1/)
- [Scott Aaronson, comment on the result](https://scottaaronson.blog/?p=10405)
- [ANTI/HYPE, coverage in Portuguese](https://antihype.com.br/c/seguranca/anthropic-artigo-algoritmo-quantico-reticulados-criptografia-pos-quantica/)
- [Cloudflare, "PQ is still safe", 1 Dec 2026](https://blog.cloudflare.com/pq-is-still-safe/)
