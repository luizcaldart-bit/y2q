---
slug: privacy
title: Privacy
summary: What the site stores, what third parties see, and how to check.
updated: 2026-12-02
---

Y2Q is designed to know as little as possible about the people who use it. This page says what happens with what you type.

## What Y2Q stores

Nothing. The site has no accounts, sets no cookies and does not record the address you type, neither in the browser (no localStorage) nor in the address bar. The result card is drawn in your browser and only leaves it if you download or share the image.

## What third parties see

Each network is checked in a different way, and that changes who sees what:

- **Solana and Bitcoin Taproot (bc1p):** no lookup. The rule is applied in the browser itself.
- **Bitcoin (addresses starting with 1, 3 or bc1q):** your browser asks mempool.space for the address history and, if it fails, Blockstream.
- **Ethereum (0x…):** your browser asks PublicNode and, if it fails, LlamaNodes and then 1RPC for the address's number of sent transactions, code and balance.

These services receive the address and your IP address, and log them or not according to their own policies. Y2Q does not control that. A blockchain address is public, but whoever receives the query can link the address to your IP. If that is a problem for you, do not use the checker: the rules are in [explainer 2](../explainers/exposed-public-key/) and you can check them in a block explorer on your own.

## Hosting and counter

The site is served by GitHub Pages, and GitHub may log your IP address when delivering the pages, according to its own policy. The typefaces are served by the site itself, without requesting anything from Google or other services.

[[analytics]]

## How to check

The code is open. The network lookups are in `src/assets/js/lib/exposure.js`, and the list of services queried is in `src/site.config.json`. The page also declares, in a content security policy, the only addresses the browser may connect to.

## Security

Y2Q never asks for a private key or recovery phrase. If any site claiming to be Y2Q asks for one, it is fake: see the [official links](../official/).
