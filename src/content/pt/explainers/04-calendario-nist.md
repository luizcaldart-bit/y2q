---
n: 4
slug: o-calendario-do-nist-2030-e-2035
title: "O calendário do NIST: 2030 e 2035"
summary: Os dois prazos oficiais para abandonar RSA e curvas elípticas, e por que não são uma previsão do Q-Day.
updated: 2026-12-02
facts_until: 2026-12-01
---

O NIST, a agência de padrões dos EUA, marcou dois prazos para abandonar o RSA e as curvas elípticas: eles ficam desaconselhados após 2030 e proibidos nos padrões do NIST após 2035. Esses são os dois marcos da contagem regressiva do Y2Q. São prazos de regra, não uma previsão de quando existirá um computador quântico capaz.

## O que aconteceu

- O **NIST IR 8547** virou versão final em out/2026: RSA e curvas elípticas ficam desaconselhados após 2030 e proibidos nos padrões do NIST após 2035 ([Help Net Security](https://www.helpnetsecurity.com/2026/10/28/nist-post-quantum-cryptography-migration-roadmap/)).
- Só três padrões pós-quânticos são finais: **FIPS 203** (ML-KEM, troca de chaves), **204** (ML-DSA, assinatura) e **205** (SLH-DSA, assinatura baseada em hash), de 13/08/2024. O FIPS 206 (Falcon) segue em desenvolvimento, e o HQC ainda não tem norma publicada ([NIST CSRC](https://csrc.nist.gov/projects/post-quantum-cryptography/pqc-standardization)).
- A terceira rodada de assinaturas adicionais tem 8 candidatos, nenhum de reticulado, depois da saída do HAWK ([NIST](https://www.nist.gov/news-events/news/2026/05/nine-candidates-advance-third-round-additional-digital-signatures-pqc)).
- A NSA, no CNSA 2.0, exige ML-KEM-1024, ML-DSA-87, LMS ou XMSS, AES-256 e SHA-384 ou SHA-512 ([NSA](https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF)).

## O que isso não significa

- **Não é a data do Q-Day.** O Y2Q conta os dias até o último instante de 2030 e de 2035 (UTC) porque são prazos publicados. Ninguém publicou uma data confiável para o computador quântico.
- **Não obriga o Bitcoin, a Ethereum nem a Solana.** O calendário vale para os padrões do NIST. Para as redes cripto, é um sinal do rumo da indústria, e a leitura é do Y2Q.
- **Não é reação ao resultado de 30/11.** Até 01/12/2026, NIST, NSA, BSI, ANSSI e IETF não tinham reagido oficialmente ao resultado da Anthropic.

## O que continua firme

O NIST já diversifica as famílias matemáticas dos padrões, como o CIRG recomenda depois de 30/11: hash (SLH-DSA), reticulados (ML-KEM, ML-DSA) e, como reserva, códigos corretores de erro (HQC).

## Por que importa para quem constrói

Um título ou um contrato com vencimento após 2035, assinado hoje com RSA ou ECDSA, usa um algoritmo com data de proibição já marcada. O mesmo raciocínio vale para sistemas novos: a lição do calendário é projetar para trocar de algoritmo.

## Fontes

- [Help Net Security, NIST IR 8547 final](https://www.helpnetsecurity.com/2026/10/28/nist-post-quantum-cryptography-migration-roadmap/)
- [NIST CSRC, padronização pós-quântica](https://csrc.nist.gov/projects/post-quantum-cryptography/pqc-standardization)
- [NIST, terceira rodada de assinaturas adicionais](https://www.nist.gov/news-events/news/2026/05/nine-candidates-advance-third-round-additional-digital-signatures-pqc)
- [NSA, CNSA 2.0](https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF)
- [NIST, seleção do HQC](https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption)
