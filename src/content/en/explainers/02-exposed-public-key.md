---
n: 2
slug: exposed-public-key
title: "Exposed public key: what it is and how to check your address"
summary: When a wallet's public key becomes visible, and why that matters for quantum risk.
updated: 2026-12-02
facts_until: 2026-12-01
---

A wallet has a private key, which signs operations and is secret, and a public key, which is used to check the signature and can be visible. We say an address is **exposed** when its public key already appears on the blockchain. A large quantum computer could derive the private key from the public one. That does not mean anyone can do it today.

## When the public key becomes visible

| Network | When the public key becomes visible | How Y2Q checks |
| --- | --- | --- |
| Bitcoin, addresses starting with 1, 3 or bc1q | Only after the first spend | The address's spending history, on a public block explorer |
| Bitcoin, Taproot addresses (bc1p) | From creation | No lookup: the rule applies to every address of this type |
| Ethereum | After the first transaction sent by the account | Number of sent transactions (nonce), on a public node: greater than zero means exposed |
| Solana | Always: the address is the public key itself | No lookup |

On networks where the address holds a hash of the key, such as legacy Bitcoin, the key only appears when the owner spends. So an address that has only received coins keeps its key hidden. On Ethereum, every ordinary account that has sent a transaction has revealed its public key, according to [pq.ethereum.org](https://pq.ethereum.org/).

## How much bitcoin is exposed

It depends on the definition. Glassnode counts 1.92 million BTC as structurally exposed (9.6% of supply) and 4.12 million as operationally exposed (20.6%), according to [Cointelegraph](https://cointelegraph.com/news/nearly-10-bitcoin-supply-structurally-unsafe-quantum-breakthrough-glassnode). Other counts reach 6.4 to 6.9 million BTC, according to [FXStreet](https://www.fxstreet.com/cryptocurrencies/news/the-estimates-keep-falling-why-bitcoins-quantum-countdown-is-accelerating-202610221331).

## What the checker result does not say

- **Exposed is not stolen.** Nobody has a quantum computer capable of using the public key today. The result shows a technical condition, not an attack.
- **Hidden is not safe forever.** When the owner spends, the key appears. A fast enough computer could try to attack the transaction while it waits in the network's public queue.
- **We only look at Ethereum mainnet.** If the same address has already sent transactions on another compatible network, such as Polygon or Base, the key is also visible, and the checker does not see that.
- **Smart contracts have no key of their own.** If the address is a contract, the risk depends on whoever controls it.
- **Empty address.** When the address has no balance, there is nothing to protect in it, even if the key is exposed.

## What you can do today

No major network has post-quantum protection ready for ordinary users (see [explainer 6](../how-networks-plan-to-migrate/)). One common practice is not to reuse Bitcoin addresses, because each spend exposes the key of the address used. Beyond that, follow your network's official announcements. There is no urgency that justifies moving money because of a notice on the internet, and anyone who asks for your recovery phrase in the name of a "quantum upgrade" is running a scam.

## Privacy

Y2Q never asks for a private key or recovery phrase, only the public address. The lookup goes through third-party public services, described on the [privacy page](../../privacy/).

## Sources

- [pq.ethereum.org, Ethereum Foundation post-quantum roadmap](https://pq.ethereum.org/)
- [Cointelegraph, Glassnode estimate of exposed bitcoin](https://cointelegraph.com/news/nearly-10-bitcoin-supply-structurally-unsafe-quantum-breakthrough-glassnode)
- [FXStreet, other estimates of exposed bitcoin](https://www.fxstreet.com/cryptocurrencies/news/the-estimates-keep-falling-why-bitcoins-quantum-countdown-is-accelerating-202610221331)
- [BIP-360, new Bitcoin output without a key path (draft)](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki)
