---
n: 7
slug: ia-e-criptografia-em-2026
title: "IA e criptografia em 2026: o que foi provado e o que é boato"
summary: A linha do tempo do ano, com o status de cada notícia: confirmado, anunciado, boato.
updated: 2026-12-02
facts_until: 2026-12-01
---

Em 2026 a IA passou a mexer em criptografia de verdade, e as manchetes misturam o que foi provado com o que é boato. O padrão do ano é erosão de margens, não colapso: ganhos assintóticos, ataques a candidatos fora dos padrões e a versões reduzidas. Até 01/12/2026, nada publicado quebra RSA-2048, curvas elípticas, ML-KEM ou ML-DSA nos tamanhos em uso.

## A linha do tempo

| Data | O que aconteceu | Status |
| --- | --- | --- |
| 01/12/2026 | A [Cloudflare](https://blog.cloudflare.com/pq-is-still-safe/) diz que a pesquisa é teórica, que quebrar o menor ML-DSA custaria mais de 2^1000 operações e que 73% do tráfego humano em sua rede já é pós-quântico | Confirmado |
| 30/11/2026 | A Anthropic publica os quatro artigos; o [CIRG](https://cirg.org/statements/1/) e [Scott Aaronson](https://scottaaronson.blog/?p=10405) avaliam | Confirmado |
| Fim de nov/2026 | Circula que a IA teria quebrado o RSA-2048, com eco de Elon Musk; a agência alemã BSI checa e nenhum laboratório apresenta prova ([ANTI/HYPE](https://antihype.com.br/historias/ia-contra-a-criptografia-rsa/)) | Boato |
| 26/11/2026 | O Relatório de Estabilidade Financeira do Banco da Inglaterra cita IA de fronteira explorando falhas criptográficas; Andrew Bailey não confirma os boatos ([FinanceInTime](https://financeintime.com/news/2026/11/27/bank-of-england-puts-ai-next-to-quantum-computing-as-a-threat-to-bank-encryption)) | Relatado |
| 06/11/2026 | Agentes do Google DeepMind acham atalhos contra o RSA-1024 legado; o ganho medido foi de 3,5 vezes, numa chave já quebrada ([Interesting Engineering](https://interestingengineering.com/ai-robotics/google-deepmind-agents-expose-older-encryption-flaws)) | Confirmado, alcance limitado |
| 26/10/2026 | A OpenAI anuncia ter refutado a Exponential Time Hypothesis; uma análise independente indica ganho só em tamanhos astronômicos ([ForkLog](https://forklog.com/en/openai-says-its-ai-refuted-the-exponential-time-hypothesis/); [arXiv 2611.00517](https://arxiv.org/abs/2611.00517)) | Anunciado, em revisão |
| Out/2026 | Gao, Han e Hu publicam algoritmos clássicos subexponenciais para famílias crescentes de parâmetros de Kyber, Dilithium, FrodoKEM, SABER e NTRU; os autores dizem que os parâmetros atuais não perdem segurança ([arXiv 2610.11254](https://arxiv.org/abs/2610.11254)) | Preprint |
| 19/09/2026 | Recorde de fatoração clássica com ajuda de IA: RSA-896, com o Claude; o RSA-2048 continua intacto ([Crypto Briefing](https://cryptobriefing.com/rsa-896-factored-ai-assistance-public-record/)) | Confirmado |
| 28 e 29/07/2026 | O Claude Mythos Preview derruba o custo de ataque ao HAWK-256 de cerca de 2^64 para cerca de 2^38, e a assinatura HAWK sai do processo do NIST ([The Hacker News](https://thehackernews.com/2026/07/claude-ai-just-cracked-post-quantum.html)) | Confirmado |

## Como ler uma manchete sobre IA e criptografia

- **Qual algoritmo, em que tamanho?** "Quebrou" costuma querer dizer "reduziu o custo" ou "quebrou uma versão reduzida". O RSA-896 foi fatorado, e o RSA-2048 continua intacto.
- **Algoritmo candidato ou padrão?** O HAWK nunca foi um padrão final do NIST. O ML-KEM e o ML-DSA são.
- **Há fonte primária?** Procure o artigo, o repositório ou a nota oficial. Um boato sem prova, como o do RSA-2048, fica como boato até que alguém publique o resultado.
- **Há data e status?** Preprint e anúncio ainda não passaram por revisão de terceiros.

## O que isso não significa

Não significa que a IA "quebrou a criptografia". Significa que as margens de segurança agora encolhem em meses, não em décadas. Daí a agilidade criptográfica, a capacidade de trocar de algoritmo depressa, ser requisito de qualquer produto sério.

## Fontes

- [Cloudflare, "PQ is still safe"](https://blog.cloudflare.com/pq-is-still-safe/)
- [CIRG](https://cirg.org/statements/1/)
- [ANTI/HYPE, IA contra a criptografia RSA](https://antihype.com.br/historias/ia-contra-a-criptografia-rsa/)
- [FinanceInTime, Banco da Inglaterra](https://financeintime.com/news/2026/11/27/bank-of-england-puts-ai-next-to-quantum-computing-as-a-threat-to-bank-encryption)
- [Interesting Engineering, Google DeepMind e o RSA-1024](https://interestingengineering.com/ai-robotics/google-deepmind-agents-expose-older-encryption-flaws)
- [ForkLog, OpenAI e a Exponential Time Hypothesis](https://forklog.com/en/openai-says-its-ai-refuted-the-exponential-time-hypothesis/)
- [arXiv 2611.00517](https://arxiv.org/abs/2611.00517)
- [arXiv 2610.11254, Gao, Han e Hu](https://arxiv.org/abs/2610.11254)
- [Crypto Briefing, RSA-896](https://cryptobriefing.com/rsa-896-factored-ai-assistance-public-record/)
- [The Hacker News, HAWK-256](https://thehackernews.com/2026/07/claude-ai-just-cracked-post-quantum.html)
