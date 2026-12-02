---
n: 5
slug: o-que-o-ataque-nao-alcanca
title: O que o ataque de 30/11 não alcança
summary: Hash, provas STARK e criptografia simétrica seguem firmes. O mapa do que quebra, do que balança e do que resiste.
updated: 2026-12-02
facts_until: 2026-12-01
---

O padrão de 2026 é erosão de margens, não colapso. Curvas elípticas e RSA quebram diante de um computador quântico grande. Reticulados estruturados resistem hoje, mas com uma nova dúvida de longo prazo. Hash, criptografia simétrica, reticulados sem estrutura e códigos corretores de erro seguem firmes. Até 01/12/2026, nada publicado quebra RSA-2048, curvas elípticas, ML-KEM ou ML-DSA nos tamanhos em uso.

## O mapa

| Família | Exemplos | Veredito | Por quê |
| --- | --- | --- | --- |
| Fatoração e logaritmo discreto | RSA; ECDSA (Bitcoin, Ethereum); Ed25519 (Solana); P-256 (passkeys) | Quebra | O algoritmo de Shor resolve, com um computador quântico grande |
| Pareamentos | BLS (validadores da Ethereum), KZG, provas SNARK Groth16 e PLONK-KZG | Quebra | Dependem de curvas elípticas |
| Reticulado estruturado de módulo | ML-KEM, ML-DSA | Balança, mas resiste hoje | Ataque quântico galáctico, com ganho só quando o grau n cresce |
| Reticulado NTRU | Falcon (FN-DSA) | Balança mais (leitura a confirmar com criptógrafo) | Usa grau 512 ou 1.024, onde o ganho do ataque cresce |
| Isomorfismo de reticulados | HAWK | Descartado | Ataque clássico de um modelo de IA; saiu do processo do NIST em 29/07/2026 |
| Reticulado sem estrutura | FrodoKEM | Resiste | Nenhuma melhora quântica, e os artigos 2 a 4 reforçam a base |
| Hash, assinaturas | SLH-DSA, XMSS, LMS, WOTS+ | Resiste | Só sofre com o algoritmo de Grover, compensado com hash de 256 bits |
| Hash, provas | STARK | Resiste | Usam só funções hash |
| Códigos corretores de erro | HQC, Classic McEliece | Resiste | Matemática distinta; o HQC é o reserva do NIST |
| Simétrica | AES-256, SHA-256, SHA-3 | Resiste | O algoritmo de Grover só corta os bits pela metade |

Fontes da tabela: [CIRG](https://cirg.org/statements/1/), [Google, arXiv 2603.28846](https://arxiv.org/abs/2603.28846), [StarkWare](https://starkware.co/blog/starknets-quantum-edge-starks-and-native-account-abstraction/), [NSA CNSA 2.0](https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF), [NIST](https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption), [The Hacker News](https://thehackernews.com/2026/07/claude-ai-just-cracked-post-quantum.html).

## O que isso não significa

- **"Resiste" não é "garantido".** Significa que não se conhece ataque que funcione, hoje. Veja o [explicador 8](../o-que-a-prova-de-quantico-nao-quer-dizer/).
- **Híbrido não protege contra o computador quântico por si só.** O híbrido pós-quântico mais curva elíptica, como o X25519MLKEM768 que o Chrome usa desde a versão 131, protege contra uma falha clássica do esquema novo. Contra um computador quântico, a curva elíptica cai do mesmo jeito.

## O que os criptógrafos recomendam

O CIRG fez seis recomendações:

1. Continuar a migração pós-quântica, porque adiar prolonga a dependência de RSA e curvas elípticas.
2. Escolher o nível de segurança mais alto que cada aplicação aguenta.
3. Combinar esquemas de bases matemáticas diferentes (híbridos).
4. Projetar sistemas ágeis, em que um esquema se troca depressa.
5. Padronizar mais sistemas de chave pública de desenhos diversos, mesmo com perda de eficiência.
6. Laboratórios de IA devem compartilhar o que tentaram, o que resistiu e quanto esforço gastaram.

## Fontes

- [CIRG, declaração sobre os resultados](https://cirg.org/statements/1/)
- [NSA, CNSA 2.0](https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF)
- [StarkWare, Starknet e provas STARK](https://starkware.co/blog/starknets-quantum-edge-starks-and-native-account-abstraction/)
- [NIST, seleção do HQC](https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption)
- [The Hacker News, HAWK-256](https://thehackernews.com/2026/07/claude-ai-just-cracked-post-quantum.html)
