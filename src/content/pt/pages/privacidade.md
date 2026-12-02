---
slug: privacidade
title: Privacidade
summary: O que o site guarda, o que terceiros veem e como conferir.
updated: 2026-12-02
---

O Y2Q foi desenhado para saber o mínimo possível sobre quem o usa. Esta página diz o que acontece com o que você digita.

## O que o Y2Q guarda

Nada. O site não tem conta, não coloca cookies e não grava o endereço que você digita, nem no navegador (sem localStorage) nem na barra de endereço. O cartão de resultado é desenhado no seu navegador e só sai dele se você baixar ou compartilhar a imagem.

## O que terceiros veem

Cada rede é verificada de um jeito, e isso muda quem vê o quê:

- **Solana e Bitcoin Taproot (bc1p):** nenhuma consulta. A regra é aplicada no próprio navegador.
- **Bitcoin (endereços que começam com 1, 3 ou bc1q):** o seu navegador pergunta o histórico do endereço ao mempool.space e, se ele falhar, ao Blockstream.
- **Ethereum (0x…):** o seu navegador pergunta ao PublicNode e, se ele falhar, ao LlamaNodes e depois ao 1RPC o número de transações enviadas, o código e o saldo do endereço.

Esses serviços recebem o endereço e o seu número de IP, e registram ou não conforme as políticas deles. O Y2Q não controla isso. Um endereço de blockchain é público, mas quem consulta pode ligar o endereço ao seu IP. Se isso for um problema para você, não use o verificador: as regras estão no [explicador 2](../explicadores/chave-publica-exposta/) e você pode conferi-las num explorador de blocos por conta própria.

## Hospedagem e contador

O site é servido pelo GitHub Pages, e o GitHub pode registrar o seu IP ao entregar as páginas, conforme a política dele. As fontes tipográficas são servidas pelo próprio site, sem pedir nada ao Google ou a outros serviços.

[[analytics]]

## Como conferir

O código é aberto. As consultas de rede ficam em `src/assets/js/lib/exposure.js`, e a lista de serviços consultados, em `src/site.config.json`. A página também declara, numa política de segurança de conteúdo, os únicos endereços aos quais o navegador pode se conectar.

## Segurança

O Y2Q nunca pede chave privada nem frase de recuperação. Se algum site que se diga do Y2Q pedir, é falso: veja os [links oficiais](../oficial/).
