---
n: 6
slug: how-networks-plan-to-migrate
title: How Bitcoin, Ethereum and Solana plan to migrate
summary: No major network is post-quantum end to end. What is in production and what is only a plan.
updated: 2026-12-02
facts_until: 2026-12-01
allow: quantum-safe
---

No major network is post-quantum end to end. Algorand and Sui are ahead, Ethereum has a team and a roadmap to around 2029, and Bitcoin only has drafts. This page summarizes what is in production and what is only a plan, with the source for each item.

## The situation by network

| Network | In production | Plan | Chosen scheme |
| --- | --- | --- | --- |
| Bitcoin | Nothing post-quantum | [BIP-360](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki), a new output without a key path, and [BIP-361](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki), which switches off old signatures in phases of about 3 and 5 years; both are drafts | No scheme yet |
| Ethereum | Post-quantum consensus testnets | Dedicated team since Jan 2026, US$ 1 million prizes and forks through about 2029; accounts migrate through account abstraction ([pq.ethereum.org](https://pq.ethereum.org/)) | leanXMSS (hash) for consensus; Falcon, ML-DSA or SPHINCS+ under evaluation for accounts |
| Solana | Winternitz vault (hash) | The Anza and Firedancer clients converged on Falcon, with no dates ([Solana](https://solana.com/news/quantum-readiness)) | Falcon |
| Algorand | Native Falcon-1024 accounts since Aug 2026 | Hybrid accounts and broad protection by the end of 2027 ([Algorand](https://algorand.co/blog/algorand-targets-broad-quantum-resilience-by-2027)) | Falcon |
| Sui | Not stated in the source | SLH-DSA vaults in 2026; ML-DSA-65 accounts in Q1 2027; hybrid multisig ([Sui](https://www.sui.io/blog/making-sui-quantum-ready)) | ML-DSA-65 and SLH-DSA |

## What it does not mean

- **It does not mean your wallet is in danger today.** The plans exist because the change takes years, not because the attack is imminent.
- **It does not mean migration is automatic.** On Bitcoin, the cited BIPs are drafts and depend on community approval. On Ethereum, accounts migrate through account abstraction, a step separate from protecting the network.
- **It does not mean "post-quantum" is a trustworthy label.** Several networks bet on Falcon, a family that paper 1 also reaches, without the concrete effect having been quantified. Sui is the only major network that already combines lattices with hash, as the CIRG recommends.

## Smart accounts and layer-2 networks

While networks migrate slowly, smart accounts can offer a post-quantum factor on top of the network today. The caveat: no layer-2 network is post-quantum end to end before Ethereum migrates. Starknet uses STARK proofs, which are hash-based, and has Falcon-512 accounts in Cairo, still unaudited ([StarkWare](https://starkware.co/blog/starknets-quantum-edge-starks-and-native-account-abstraction/)).

## Beware of "migration" scams

Official migration announcements come from the network's own channels. Anyone who asks for your recovery phrase, for your wallet to connect to an unknown site, or for funds to be sent to a "quantum-safe address" is not migrating anything.

## Sources

- [BIP-360](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki) and [BIP-361](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki)
- [pq.ethereum.org](https://pq.ethereum.org/)
- [Solana, quantum readiness](https://solana.com/news/quantum-readiness)
- [Algorand, quantum resilience by 2027](https://algorand.co/blog/algorand-targets-broad-quantum-resilience-by-2027)
- [Sui, making Sui quantum-ready](https://www.sui.io/blog/making-sui-quantum-ready)
- [StarkWare, Starknet and STARK proofs](https://starkware.co/blog/starknets-quantum-edge-starks-and-native-account-abstraction/)
