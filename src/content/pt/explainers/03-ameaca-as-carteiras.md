---
n: 3
slug: por-que-um-computador-quantico-ameaca-carteiras
title: Por que um computador quântico grande ameaça as assinaturas das carteiras
summary: O algoritmo de Shor, as curvas elípticas e as estimativas de recursos, com a distância até hoje.
updated: 2026-12-02
facts_until: 2026-12-01
---

Quem tem cripto prova que é o dono com uma assinatura digital, feita com a chave privada. Bitcoin e Ethereum assinam com ECDSA e a Solana com Ed25519, e as duas famílias se apoiam em curvas elípticas. O algoritmo de Shor, de 1994, resolve o problema matemático que protege essas chaves, se existir um computador quântico grande o bastante. A pergunta é quão grande, e a distância até hoje.

## O que as estimativas dizem

- **Curva de 256 bits** (a das carteiras). Um artigo de pesquisadores do Google e colaboradores, de 30/03/2026, estima menos de 1.200 qubits lógicos e menos de 90 milhões de portas Toffoli, ou menos de 1.450 qubits lógicos e menos de 70 milhões de portas. Em chips supercondutores com taxa de erro de 10^-3, o circuito rodaria em minutos com menos de meio milhão de qubits físicos ([arXiv 2603.28846](https://arxiv.org/abs/2603.28846)).
- **RSA-2048.** Craig Gidney estimou, em maio de 2025, menos de 1 milhão de qubits ruidosos e menos de uma semana ([arXiv 2505.15917](https://arxiv.org/abs/2505.15917)). As curvas elípticas das blockchains caem antes do RSA.
- **O que existe hoje.** Em 30/07/2026, IBM e a Universidade de Chicago rodaram 70 qubits lógicos, o recorde do ano ([IBM](https://newsroom.ibm.com/2026-07-30-ibm-and-the-university-of-chicago-demonstrate-quantum-advantage,-establishing-trusted-quantum-computation-on-logical-circuits)). Em 19/10/2026, a Quantinuum relatou fidelidade lógica de 99,9995% no Helios e previu uma máquina tolerante a falhas até 2029 ([HPCwire](https://hpcwire.com/off-the-wire/quantinuum-reports-99-9995-logical-fidelity-on-helios-quantum-computer)).

Dividindo 1.200 por 70, faltam cerca de 17 vezes em qubits lógicos (conta do Y2Q a partir das duas fontes). Além disso, o circuito precisaria rodar dezenas de milhões de operações sem erro.

## O que isso não significa

- **Não significa que o computador existe.** Nenhuma máquina hoje chega perto de rodar esse ataque.
- **Não é uma data.** Estimativas de recursos dizem quanto custa o ataque, não quando alguém terá a máquina. Elas caem ano a ano, e é por isso que o assunto é acompanhado.
- **Não afeta quem não usa curvas elípticas.** Hash e criptografia simétrica seguem firmes (veja o [explicador 5](../o-que-o-ataque-nao-alcanca/)).

## Por que a fila de transações importa

Uma máquina muito rápida poderia atacar uma transação enquanto ela espera na fila pública da rede, porque no momento do envio a chave pública já aparece. Por isso o verificador do Y2Q separa endereços que já mostraram a chave dos que ainda não gastaram (veja o [explicador 2](../chave-publica-exposta/)).

## Quando começa a corrida

O Global Risk Institute estimou, em 2025, entre 28% e 49% de chance de um computador capaz de quebrar a criptografia atual em 10 anos, e entre 51% e 70% em 15 anos ([GRI](https://globalriskinstitute.org/publication/quantum-threat-timeline-report-2025b/)). A Ethereum Foundation projeta essa máquina entre o início e meados da década de 2030 ([pq.ethereum.org](https://pq.ethereum.org/)).

A regra de Mosca resume a decisão: se o tempo que o ativo precisa ficar seguro (x) somado ao tempo de migrar (y) passa do tempo até o computador quântico (z), o atraso já começou. Um segredo que precisa durar de 5 a 15 anos, com 28% a 49% de chance de z ficar abaixo de 10 anos, já cai nessa conta.

## Fontes

- [Babbush et al., Securing Elliptic Curve Cryptocurrencies against Quantum Vulnerabilities (arXiv 2603.28846)](https://arxiv.org/abs/2603.28846)
- [Gidney, RSA-2048 com menos de 1 milhão de qubits (arXiv 2505.15917)](https://arxiv.org/abs/2505.15917)
- [IBM e Universidade de Chicago, 70 qubits lógicos](https://newsroom.ibm.com/2026-07-30-ibm-and-the-university-of-chicago-demonstrate-quantum-advantage,-establishing-trusted-quantum-computation-on-logical-circuits)
- [HPCwire, Quantinuum Helios](https://hpcwire.com/off-the-wire/quantinuum-reports-99-9995-logical-fidelity-on-helios-quantum-computer)
- [Global Risk Institute, Quantum Threat Timeline Report 2025](https://globalriskinstitute.org/publication/quantum-threat-timeline-report-2025b/)
- [pq.ethereum.org](https://pq.ethereum.org/)
