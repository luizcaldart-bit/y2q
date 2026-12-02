---
slug: sobre
title: Sobre o Y2Q
summary: O que o Y2Q faz, o que não faz e como mantém os dados.
updated: 2026-12-02
allow: à prova de quântico
---

O Y2Q é um site gratuito e independente que acompanha o risco quântico para cripto. O nome vem de "years to quantum", em referência ao bug do milênio, o Y2K. Ele reúne fatos datados e com fonte e oferece um verificador que mostra se um endereço de Bitcoin, Ethereum ou Solana já deixou a chave pública à vista.

## O que o Y2Q faz

- Mostra os dois prazos do NIST para abandonar RSA e curvas elípticas, 2030 e 2035.
- Mantém um painel de cinco sinais, cada um com fonte e data.
- Checa a exposição de um endereço e gera um cartão que dá para compartilhar sem revelar o endereço.
- Explica o tema em oito textos curtos, em português e inglês, com fonte primária.

## O que o Y2Q não faz

- **Não prevê a data do Q-Day.** Ninguém publicou uma data confiável, e o painel não afirma nenhuma.
- **Não diz que nada é "à prova de quântico".** Nenhuma grande rede é pós-quântica de ponta a ponta.
- **Não recomenda investimento**, não diz o que comprar, vender ou mover e não guarda, troca nem envia ativos de ninguém.
- **Não pede chave privada nem frase de recuperação**, em nenhuma circunstância.
- **Não tem vínculo com a Anthropic, o NIST, o CIRG nem com as demais instituições citadas.** Os nomes aparecem só para indicar a fonte, sem endosso.

## Como os dados são mantidos

Os sinais do painel ficam num arquivo público (`src/data/signals.json`), editado à mão, e cada item tem fonte e data. O texto dos explicadores é revisado quando uma fonte muda. O que é leitura do Y2Q, e não dado da fonte, vem marcado no texto. O histórico completo das mudanças está no [GitHub](https://github.com/luizcaldart-bit/y2q/commits/main).

## Como pedir uma correção

Quando um fato publicado aqui estiver errado, a correção entra no [histórico de correções](../correcoes/), com a data, o texto anterior e a fonte. Para apontar um erro, abra uma [correção no GitHub](https://github.com/luizcaldart-bit/y2q/issues/new?template=correcao.yml) indicando a página e a fonte que mostra o erro.

## Código e licença

O código está aberto no [GitHub](https://github.com/luizcaldart-bit/y2q) sob a licença MIT. Os textos estão sob a licença Creative Commons CC BY 4.0: podem ser copiados e adaptados, com crédito e link para a fonte. As fontes tipográficas (Bricolage Grotesque, Source Serif 4 e JetBrains Mono) têm licença SIL OFL e são servidas pelo próprio site.

O site é gratuito e não depende de nenhum token. Os endereços e links oficiais do projeto ficam numa só página: [links oficiais](../oficial/).
