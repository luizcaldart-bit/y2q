---
n: 3
slug: why-quantum-computers-threaten-wallets
title: Why a large quantum computer threatens wallet signatures
summary: Shor's algorithm, elliptic curves and the resource estimates, with the distance from today.
updated: 2026-12-02
facts_until: 2026-12-01
---

Whoever holds crypto proves ownership with a digital signature made with the private key. Bitcoin and Ethereum sign with ECDSA and Solana with Ed25519, and both families rely on elliptic curves. Shor's algorithm, from 1994, solves the math problem that protects these keys, if a large enough quantum computer exists. The question is how large, and how far we are today.

## What the estimates say

- **256-bit curve** (the one wallets use). A paper by Google researchers and collaborators, dated 30 Mar 2026, estimates fewer than 1,200 logical qubits and fewer than 90 million Toffoli gates, or fewer than 1,450 logical qubits and fewer than 70 million gates. On superconducting chips with a 10^-3 error rate, the circuit would run in minutes with fewer than half a million physical qubits ([arXiv 2603.28846](https://arxiv.org/abs/2603.28846)).
- **RSA-2048.** Craig Gidney estimated, in May 2025, fewer than 1 million noisy qubits and less than a week ([arXiv 2505.15917](https://arxiv.org/abs/2505.15917)). The elliptic curves used by blockchains fall before RSA.
- **What exists today.** On 30 Jul 2026, IBM and the University of Chicago ran 70 logical qubits, the record of the year ([IBM](https://newsroom.ibm.com/2026-07-30-ibm-and-the-university-of-chicago-demonstrate-quantum-advantage,-establishing-trusted-quantum-computation-on-logical-circuits)). On 19 Oct 2026, Quantinuum reported 99.9995% logical fidelity on Helios and projected a fault-tolerant machine by 2029 ([HPCwire](https://hpcwire.com/off-the-wire/quantinuum-reports-99-9995-logical-fidelity-on-helios-quantum-computer)).

Dividing 1,200 by 70 leaves a factor of about 17 in logical qubits (Y2Q's arithmetic from the two sources). On top of that, the circuit would need to run tens of millions of operations without error.

## What it does not mean

- **It does not mean the computer exists.** No machine today comes close to running this attack.
- **It is not a date.** Resource estimates say how much the attack costs, not when someone will have the machine. They fall year after year, which is why the subject is tracked.
- **It does not affect what does not use elliptic curves.** Hash and symmetric cryptography remain solid (see [explainer 5](../what-the-attack-does-not-reach/)).

## Why the transaction queue matters

A very fast machine could attack a transaction while it waits in the network's public queue, because at the moment of sending the public key already appears. That is why the Y2Q checker separates addresses that have already shown their key from those that have not spent yet (see [explainer 2](../exposed-public-key/)).

## When the race starts

The Global Risk Institute estimated, in 2025, a 28% to 49% chance of a computer able to break today's cryptography within 10 years, and 51% to 70% within 15 years ([GRI](https://globalriskinstitute.org/publication/quantum-threat-timeline-report-2025b/)). The Ethereum Foundation projects that machine between the early and mid 2030s ([pq.ethereum.org](https://pq.ethereum.org/)).

Mosca's rule sums up the decision: if the time an asset must stay secure (x) plus the time to migrate (y) exceeds the time until the quantum computer (z), the delay has already begun. A secret that must last 5 to 15 years, with a 28% to 49% chance that z is under 10 years, already falls in that calculation.

## Sources

- [Babbush et al., Securing Elliptic Curve Cryptocurrencies against Quantum Vulnerabilities (arXiv 2603.28846)](https://arxiv.org/abs/2603.28846)
- [Gidney, RSA-2048 with fewer than 1 million qubits (arXiv 2505.15917)](https://arxiv.org/abs/2505.15917)
- [IBM and the University of Chicago, 70 logical qubits](https://newsroom.ibm.com/2026-07-30-ibm-and-the-university-of-chicago-demonstrate-quantum-advantage,-establishing-trusted-quantum-computation-on-logical-circuits)
- [HPCwire, Quantinuum Helios](https://hpcwire.com/off-the-wire/quantinuum-reports-99-9995-logical-fidelity-on-helios-quantum-computer)
- [Global Risk Institute, Quantum Threat Timeline Report 2025](https://globalriskinstitute.org/publication/quantum-threat-timeline-report-2025b/)
- [pq.ethereum.org](https://pq.ethereum.org/)
