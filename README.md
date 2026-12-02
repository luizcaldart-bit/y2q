# Y2Q

**O relógio do risco quântico para cripto.** Site gratuito e aberto, em português e inglês, que reúne
fatos com data e fonte sobre o risco quântico para Bitcoin, Ethereum e Solana e oferece um verificador:
cole um endereço e veja, em segundos, se a chave pública dele já está à vista.

Site: https://luizcaldart-bit.github.io/y2q/ · English: https://luizcaldart-bit.github.io/y2q/en/

## O que tem

- **Verificador de exposição.** Bitcoin (1…, 3…, bc1q…, bc1p…), Ethereum (0x…) e Solana. Gera um cartão de resultado para compartilhar, sem o endereço.
- **Prazos do NIST** (fim de 2030 e fim de 2035) em contagem regressiva. São prazos de regra, não previsão de Q-Day.
- **Painel de cinco sinais**, cada um com fonte e data, num arquivo público (`src/data/signals.json`).
- **Oito explicadores** (PT e EN) com fontes primárias.
- **Histórico público de correções** e página de links oficiais.

## O que o Y2Q não faz

Não prevê a data do Q-Day, não diz que nada é "à prova de quântico", não dá recomendação de investimento,
não guarda ativos e nunca pede frase de recuperação ou chave privada.

## Privacidade

Sem conta, sem cookies, sem localStorage. O endereço não vai para a URL. Para Bitcoin (exceto Taproot) e
Ethereum, o navegador consulta serviços públicos de terceiros (mempool.space e Blockstream; PublicNode,
LlamaNodes e 1RPC), e eles veem o endereço. Solana e Taproot são decididos no próprio navegador.
A política de segurança de conteúdo da página só libera esses endereços. Detalhes em `/privacidade/`.

## Como é feito

Site estático, sem dependências em produção: um gerador em Node (`scripts/build.mjs`) lê `src/` e escreve
`docs/`, que o GitHub Pages publica. Textos em Markdown, dados em JSON, o verificador em JavaScript puro
(`src/assets/js/lib/`: base58, bech32/bech32m, keccak-256 e EIP-55 próprios, testados com os vetores oficiais).

```
src/content/{pt,en}/   textos (explicadores, páginas) e textos da interface (ui.json)
src/data/              sinais, links oficiais, correções
src/site.config.json   endereço do site, serviços de consulta, contador (desligado)
scripts/               build, validação, servidor local
test/  e2e/            testes unitários e teste no navegador (rede simulada, axe)
docs/                  site gerado (não edite à mão)
```

Veja `CONTRIBUTING.md` para atualizar sinais, corrigir fatos e rodar os testes.

## Licenças

Código: MIT (`LICENSE`). Textos: CC BY 4.0 (`LICENSE-CONTENT.md`). Fontes tipográficas: SIL OFL 1.1.

Nada neste repositório é recomendação de investimento. Anthropic, NIST, CIRG e as demais instituições
citadas aparecem apenas como fontes, sem vínculo nem endosso.
