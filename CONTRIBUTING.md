# Como contribuir

## Corrigir um fato

1. Abra uma issue com o modelo **Correção de fato**, dizendo a página, o que está escrito e a fonte que mostra o erro.
2. Quando a correção entrar, ela é registrada em `src/data/corrections.json` (aparece na página de correções).

## Atualizar o painel de sinais

Os cinco sinais ficam em `src/data/signals.json`. Cada um tem **fonte (https) e data**. Regras:

- Troque o número ou o texto, a `asOf` (data do dado) e a `source`. Os textos existem em `pt` e `en`.
- Nada de previsão de data para o Q-Day e nada de "à prova de quântico".
- Atualize também `updated` no topo do arquivo.

## Rodar tudo localmente

Precisa do Node 20 ou mais novo.

```
npm run validate   # confere datas, fontes https, paridade PT/EN e frases proibidas
npm run build      # gera a pasta docs/
npm test           # testes unitários e de geração
npm run serve      # abre http://127.0.0.1:8080/y2q/
npm i -D playwright axe-core && npx playwright install chromium && npm run e2e   # teste no navegador, com a rede simulada
```

Quando o arquivo `.github/workflows/build.yml` está ativo, basta editar os arquivos em `src/` (até
pelo site do GitHub): a pasta `docs/` é regenerada e publicada sozinha.

## Princípios que o `validate` protege

- Todo número tem data e fonte.
- Português e inglês andam juntos (mesmas chaves, mesmos explicadores).
- Sem promessa de retorno, sem pré-venda, sem "à prova de quântico".
- Nomes de terceiros só como fonte, nunca como endosso.
