---
slug: about
title: About Y2Q
summary: What Y2Q does, what it does not do, and how it keeps its data.
updated: 2026-12-02
allow: quantum-proof
---

Y2Q is a free, independent site that tracks quantum risk for crypto. The name comes from "years to quantum", a nod to the millennium bug, Y2K. It gathers dated, sourced facts and offers a checker that shows whether a Bitcoin, Ethereum or Solana address has already left its public key in view.

## What Y2Q does

- Shows the two NIST deadlines to move away from RSA and elliptic curves, 2030 and 2035.
- Keeps a panel of five signals, each with a source and a date.
- Checks an address's exposure and generates a card you can share without revealing the address.
- Explains the subject in eight short texts, in Portuguese and English, with primary sources.

## What Y2Q does not do

- **It does not predict the Q-Day date.** Nobody has published a reliable date, and the panel claims none.
- **It does not say anything is "quantum-proof".** No major network is post-quantum end to end.
- **It does not give investment advice**, does not say what to buy, sell or move, and does not hold, swap or send anyone's assets.
- **It never asks for a private key or recovery phrase**, under any circumstances.
- **It has no affiliation with Anthropic, NIST, the CIRG or the other institutions cited.** The names appear only to point to the source, with no endorsement.

## How the data is kept

The panel's signals live in a public file (`src/data/signals.json`), edited by hand, and each item has a source and a date. The text of the explainers is reviewed when a source changes. What is Y2Q's own reading, rather than data from the source, is marked in the text. The full change history is on [GitHub](https://github.com/luizcaldart-bit/y2q/commits/main).

## How to ask for a correction

When a fact published here is wrong, the correction goes into the [corrections log](../corrections/), with the date, the previous text and the source. To report an error, open a [correction on GitHub](https://github.com/luizcaldart-bit/y2q/issues/new?template=correcao.yml) naming the page and the source that shows the error.

## Code and license

The code is open on [GitHub](https://github.com/luizcaldart-bit/y2q) under the MIT license. The texts are under the Creative Commons CC BY 4.0 license: they can be copied and adapted, with credit and a link to the source. The typefaces (Bricolage Grotesque, Source Serif 4 and JetBrains Mono) are licensed under the SIL OFL and served by the site itself.

The site is free and does not depend on any token. The project's official addresses and links are on a single page: [official links](../official/).
