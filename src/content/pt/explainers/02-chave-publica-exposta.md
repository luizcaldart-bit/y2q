---
n: 2
slug: chave-publica-exposta
title: Chave pública exposta: o que é e como checar o seu endereço
summary: Quando a chave pública de uma carteira fica à vista, e por que isso importa para o risco quântico.
updated: 2026-12-02
facts_until: 2026-12-01
---

Uma carteira tem uma chave privada, que assina as operações e é secreta, e uma chave pública, que serve para conferir a assinatura e pode ficar à vista. Dizemos que um endereço está **exposto** quando a chave pública dele já aparece na blockchain. Um computador quântico grande poderia derivar a chave privada a partir da pública. Isso não significa que alguém possa fazer isso hoje.

## Quando a chave pública fica à vista

| Rede | Quando a chave pública fica visível | Como o Y2Q checa |
| --- | --- | --- |
| Bitcoin, endereços que começam com 1, 3 ou bc1q | Só depois do primeiro gasto | Histórico de gastos do endereço, num explorador de blocos público |
| Bitcoin, endereços Taproot (bc1p) | Desde a criação | Sem consulta: a regra vale para todo endereço desse tipo |
| Ethereum | Depois da primeira transação enviada pela conta | Número de transações enviadas (nonce), num nó público: maior que zero significa exposta |
| Solana | Sempre: o endereço é a própria chave pública | Sem consulta |

Nas redes que usam um hash da chave no endereço, como o Bitcoin legado, a chave só aparece quando o dono gasta. Por isso um endereço que só recebeu moedas continua com a chave oculta. Na Ethereum, toda conta comum que já enviou uma transação revelou sua chave pública, segundo o [pq.ethereum.org](https://pq.ethereum.org/).

## Quanto bitcoin está exposto

Depende da definição. A Glassnode conta 1,92 milhão de BTC estruturalmente expostos (9,6% da oferta) e 4,12 milhões operacionalmente expostos (20,6%), segundo o [Cointelegraph](https://cointelegraph.com/news/nearly-10-bitcoin-supply-structurally-unsafe-quantum-breakthrough-glassnode). Outras contas chegam a 6,4 a 6,9 milhões de BTC, segundo a [FXStreet](https://www.fxstreet.com/cryptocurrencies/news/the-estimates-keep-falling-why-bitcoins-quantum-countdown-is-accelerating-202610221331).

## O que o resultado do verificador não diz

- **Exposta não é roubada.** Ninguém tem hoje um computador quântico capaz de usar a chave pública. O resultado mostra uma condição técnica, não um ataque.
- **Oculta não é segura para sempre.** Quando o dono gastar, a chave aparece. Um computador rápido o bastante poderia tentar atacar a transação enquanto ela espera na fila pública da rede.
- **Só olhamos a rede principal da Ethereum.** Se o mesmo endereço já enviou transações em outra rede compatível, como Polygon ou Base, a chave também está à vista, e o verificador não vê isso.
- **Contratos inteligentes não têm chave própria.** Se o endereço for um contrato, o risco depende de quem o controla.
- **Endereço vazio.** Quando o endereço está sem saldo, não há o que proteger nele, mesmo que a chave esteja exposta.

## O que dá para fazer hoje

Nenhuma rede grande tem proteção pós-quântica pronta para o usuário comum (veja o [explicador 6](../como-as-redes-planejam-migrar/)). Uma prática comum é não reutilizar endereços de Bitcoin, porque cada gasto expõe a chave do endereço usado. Fora isso, acompanhe os anúncios oficiais da sua rede. Não há urgência que justifique mover dinheiro por causa de um aviso na internet, e quem pede sua frase de recuperação em nome de uma "atualização quântica" está aplicando um golpe.

## Privacidade

O Y2Q nunca pede chave privada nem frase de recuperação, só o endereço público. A consulta passa por serviços públicos de terceiros, descritos na [página de privacidade](../../privacidade/).

## Fontes

- [pq.ethereum.org, roteiro pós-quântico da Ethereum Foundation](https://pq.ethereum.org/)
- [Cointelegraph, estimativa da Glassnode sobre bitcoin exposto](https://cointelegraph.com/news/nearly-10-bitcoin-supply-structurally-unsafe-quantum-breakthrough-glassnode)
- [FXStreet, outras estimativas de bitcoin exposto](https://www.fxstreet.com/cryptocurrencies/news/the-estimates-keep-falling-why-bitcoins-quantum-countdown-is-accelerating-202610221331)
- [BIP-360, nova saída do Bitcoin sem caminho de chave (rascunho)](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki)
