---
n: 6
slug: como-as-redes-planejam-migrar
title: Como Bitcoin, Ethereum e Solana planejam migrar
summary: Nenhuma grande rede é pós-quântica de ponta a ponta. O que existe em produção e o que é só plano.
updated: 2026-12-02
facts_until: 2026-12-01
---

Nenhuma grande rede é pós-quântica de ponta a ponta. A Algorand e a Sui estão à frente, a Ethereum tem equipe e roteiro até cerca de 2029, e o Bitcoin só tem rascunhos. Esta página resume o que está em produção e o que é apenas plano, com a fonte de cada item.

## A situação por rede

| Rede | Em produção | Plano | Esquema escolhido |
| --- | --- | --- | --- |
| Bitcoin | Nada pós-quântico | [BIP-360](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki), nova saída sem caminho de chave, e [BIP-361](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki), que desliga as assinaturas antigas em fases de cerca de 3 e 5 anos; ambos rascunhos | Ainda sem esquema |
| Ethereum | Redes de teste de consenso pós-quântico | Equipe dedicada desde jan/2026, prêmios de US$ 1 milhão e forks até cerca de 2029; contas migram por abstração de contas ([pq.ethereum.org](https://pq.ethereum.org/)) | leanXMSS (hash) no consenso; Falcon, ML-DSA ou SPHINCS+ em avaliação para contas |
| Solana | Cofre Winternitz (hash) | Os clientes Anza e Firedancer convergiram no Falcon, sem datas ([Solana](https://solana.com/news/quantum-readiness)) | Falcon |
| Algorand | Contas Falcon-1024 nativas desde ago/2026 | Contas híbridas e proteção ampla até o fim de 2027 ([Algorand](https://algorand.co/blog/algorand-targets-broad-quantum-resilience-by-2027)) | Falcon |
| Sui | Não informado na fonte | Cofres SLH-DSA em 2026; contas ML-DSA-65 no 1º trimestre de 2027; multisig híbrido ([Sui](https://www.sui.io/blog/making-sui-quantum-ready)) | ML-DSA-65 e SLH-DSA |

## O que isso não significa

- **Não significa que a sua carteira está em perigo hoje.** Os planos existem porque a mudança leva anos, não porque o ataque seja iminente.
- **Não significa que a migração seja automática.** No Bitcoin, os BIPs citados são rascunhos e dependem de aprovação da comunidade. Na Ethereum, as contas migram por abstração de contas, uma etapa à parte da proteção da rede.
- **Não significa que "pós-quântico" seja uma etiqueta confiável.** Várias redes apostaram no Falcon, uma família que o artigo 1 também alcança, sem que o efeito concreto tenha sido quantificado. A Sui é a única grande rede que já combina reticulado com hash, como o CIRG recomenda.

## Contas inteligentes e redes de segunda camada

Enquanto as redes migram devagar, contas inteligentes podem oferecer hoje um fator pós-quântico por cima da rede. A ressalva: nenhuma rede de segunda camada é pós-quântica de ponta a ponta antes de a Ethereum migrar. O Starknet usa provas STARK, baseadas em hash, e tem contas Falcon-512 em Cairo, ainda sem auditoria ([StarkWare](https://starkware.co/blog/starknets-quantum-edge-starks-and-native-account-abstraction/)).

## Cuidado com golpes de "migração"

Anúncios de migração oficial vêm dos canais da própria rede. Quem pede a sua frase de recuperação, a conexão da carteira a um site desconhecido ou o envio de fundos para um "endereço quântico seguro" não está migrando nada.

## Fontes

- [BIP-360](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki) e [BIP-361](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki)
- [pq.ethereum.org](https://pq.ethereum.org/)
- [Solana, quantum readiness](https://solana.com/news/quantum-readiness)
- [Algorand, resiliência quântica até 2027](https://algorand.co/blog/algorand-targets-broad-quantum-resilience-by-2027)
- [Sui, making Sui quantum-ready](https://www.sui.io/blog/making-sui-quantum-ready)
- [StarkWare, Starknet e provas STARK](https://starkware.co/blog/starknets-quantum-edge-starks-and-native-account-abstraction/)
