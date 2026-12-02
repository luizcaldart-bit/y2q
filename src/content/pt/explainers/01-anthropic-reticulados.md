---
n: 1
slug: o-que-a-anthropic-publicou
title: O que a Anthropic publicou em 30/11/2026, e o que isso não significa
summary: Quatro artigos sobre um algoritmo quântico contra reticulados. Não quebra a criptografia em uso hoje.
updated: 2026-12-02
facts_until: 2026-12-01
---

Em 30/11/2026 a Anthropic publicou quatro artigos sobre um algoritmo quântico contra uma família de problemas matemáticos chamada reticulados. O resultado não quebra a criptografia em uso hoje. Esta página separa o que está provado do que ainda é pergunta em aberto.

## O que aconteceu

- São quatro artigos e uma verificação formal em Lean 4, uma linguagem em que um programa confere cada passo das provas. Tudo está no [repositório formal-math da Anthropic](https://github.com/anthropics/formal-math/tree/main/lattices).
- Segundo o [README](https://github.com/anthropics/formal-math/blob/main/lattices/README.md), os resultados foram descobertos por um modelo Claude interno de pesquisa, e a formalização foi escrita por modelos de IA. Os 132 enunciados principais foram checados por máquina.
- O artigo 1 descreve um algoritmo quântico de tempo quase polinomial para certos problemas de reticulados de módulo, incluindo versões do Ring-LWE e do Module-LWE. Reticulados estruturados são a base do ML-KEM e do ML-DSA, padrões do NIST.
- Segundo o [CIRG](https://cirg.org/statements/1/), grupo de criptógrafos que avaliou o material antes da publicação, os artigos 2 a 4 reforçam a base teórica dos reticulados sem estrutura, como o FrodoKEM.

## O que isso não significa

- **Não significa que o ML-KEM ou o ML-DSA foram quebrados.** O CIRG diz que o resultado "falls far short" de comprometer os padrões do NIST. Segundo o CIRG, mesmo 2^1000 operações quânticas ficariam muito abaixo do custo contra os níveis mais baixos, o ML-KEM-512 e o ML-DSA-44.
- **Não significa que Bitcoin, Ethereum ou Solana foram atingidos.** Essas redes assinam com curvas elípticas, não com reticulados. A ameaça às curvas elípticas é outra, e vem de outro algoritmo: veja o [explicador 3](../por-que-um-computador-quantico-ameaca-carteiras/).
- **Não é um ataque prático.** Ele exige um computador quântico grande, que não existe nessa escala. O ganho aparece quando o grau n do reticulado cresce, e os padrões fixam n = 256 e sobem de nível aumentando o posto k, justamente onde o ataque continua exponencial.
- **Ainda não foi reproduzido por terceiros.** Segundo o [ANTI/HYPE](https://antihype.com.br/c/seguranca/anthropic-artigo-algoritmo-quantico-reticulados-criptografia-pos-quantica/), nenhuma equipe independente reproduziu a prova do algoritmo quântico. O próprio README diz que cabe ao leitor julgar se os enunciados formais dizem o mesmo que os artigos.

## Por que importa mesmo assim

O CIRG considera razoável esperar que o ataque melhore em breve, e a pergunta em aberto é se a melhora baixará o custo nos parâmetros reais. [Scott Aaronson](https://scottaaronson.blog/?p=10405), da Universidade do Texas em Austin, chamou o resultado de grande avanço em criptoanálise, sem perigo iminente. O criptógrafo Noah Stephens-Davidowitz escreveu que a confiança nos padrões deve cair de forma notável e relata consenso por esquemas híbridos e parâmetros maiores.

O recado maior é de velocidade: um modelo de IA achou um algoritmo quântico novo e entregou a prova verificada por máquina. Sistemas novos precisam nascer prontos para trocar de algoritmo.

## O que continua firme

Assinaturas baseadas em hash e criptografia simétrica não dependem de reticulados. O [explicador 5](../o-que-o-ataque-nao-alcanca/) detalha o que resiste.

## O que ainda está em aberto

- Não se sabe se a dependência do posto k pode cair. Para Aaronson, é isso que decidirá o impacto prático.
- O artigo não dá contagem de qubits para os algoritmos principais.
- O artigo 1 também alcança reticulados NTRU, a base do Falcon (FN-DSA), usado pela Algorand. O efeito concreto sobre o Falcon não foi quantificado.

## Fontes

- [Anthropic, formal-math: os quatro artigos e o README](https://github.com/anthropics/formal-math/tree/main/lattices)
- [CIRG, declaração sobre os resultados](https://cirg.org/statements/1/)
- [Scott Aaronson, comentário sobre o resultado](https://scottaaronson.blog/?p=10405)
- [ANTI/HYPE, cobertura em português](https://antihype.com.br/c/seguranca/anthropic-artigo-algoritmo-quantico-reticulados-criptografia-pos-quantica/)
- [Cloudflare, "PQ is still safe", 01/12/2026](https://blog.cloudflare.com/pq-is-still-safe/)
