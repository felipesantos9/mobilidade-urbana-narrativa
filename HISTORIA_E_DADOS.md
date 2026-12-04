# História e dados numa página só

Arquivo: **`historia-e-dados.html`**. Ele abre direto no navegador, sem `npm run dev`.

A página tem duas partes, uma depois da outra na rolagem, sem transição especial por enquanto:

| Parte            | Referência                                                              | O que entra                                                                           |
| ---------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| **1 · História** | Protótipo dos designers (`projetao mobilidade - site versao nova.html`) | Atos 1 a 5: moto, tela 192, números, reflexão, ônibus e a fala final do Gustavo Sales |
| **2 · Dados**    | `scrollytelling-dinamico.html`, versão 4 (Noite de Plantão)             | Cenas 2 a 5: a frota, o impacto e o 192, moto × ônibus e o coletivo                   |

As outras versões em HTML (propostas visuais, fusão POV e transições) foram descontinuadas. Elas continuam no histórico do Git, e a última versão das transições, com a lista de ideias, está no commit `cca7dba`.

## O que mudou em cada referência

**História (protótipo)**

- O texto, as falas, os números, as posições dos cards (`POS`) e o motor de scroll estão iguais ao protótipo.
- O visual foi reescrito na estética Noite de Plantão:
  - **Paleta e fontes:** as da v4, com Barlow Condensed, DM Sans, JetBrains Mono e Newsreader nas falas.
  - **Ato 2 (192):** sem glow neon, sem feixe giratório e sem faixas zebradas.
  - **Falas:** sem balão de HQ.
  - **Cards de dados:** no padrão odômetro da Parte 2.
  - **Encerramento:** escuro, para emendar direto nos dados.
- **Impacto:** o flash branco virou um pulso vermelho contido, e a luz da viatura virou um ciclo lento, sem estroboscópio.
- **Classes:** `.pin` e `.cena` do protótipo viraram `.h-pin` e `.h-cena`, porque a Parte 2 também usa `.pin`.

**Dados (versão 4)**

- **Tema:** fixo em Noite de Plantão. O CSS e as fotos dos outros 3 temas e a barra de troca de tema saíram.
- **Cena 1 (192):** saiu, porque repetia a tela 192 do Ato 2 da história.
- **Movimento reduzido:** segue a preferência do sistema, como antes, mas sem o botão manual.
- **HUD de progresso** (canto inferior direito, só em telas largas): lista todas as cenas das duas partes.

## Repetições entre as partes

A história não mostra mais cards com números que a Parte 2 apresenta. O texto narrativo e as falas continuam iguais.

| Card da história                      | Situação     | Onde o número aparece na Parte 2                        |
| ------------------------------------- | ------------ | ------------------------------------------------------- |
| `w1` · +20,4% na frota de motos       | **Removido** | Dados · A frota (contador de 181.507 a 218.501, +20,4%) |
| `w3` · +41,8% feridos (2.985 → 4.232) | **Removido** | Dados · O 192 (16.037 feridos, +41,8%)                  |
| `w4` · +84,6% mortes, 244 em 4 anos   | **Removido** | Dados · O 192 (244 mortes, de 39 para 72, +84,6%)       |
| `w2` · +9,33% em dois anos (CTTU)     | Mantido      | Não aparece                                             |
| `l1` · +34,62% na frota de ônibus     | Mantido      | Não aparece                                             |
| `l2` · gráfico de vítimas no coletivo | Mantido      | Só o total de 6 mortes se repete (Moto × ônibus)        |

Para recolocar um card, basta voltar a entrada dele em `WDEF` e o `w: '…'` no trecho correspondente de `ATO1` ou `ATO2`.

**Números que ainda se repetem dentro do texto da história** (decisão de edição, não alterados):

- **Ato 1:**
  - A frota passa de 181.507 para **218.500**, com fonte Samu/Compat. Na Parte 2 é **218.501**, com fonte SENATRAN. Os números divergem.
  - A relação que a CTTU (R23) faz entre a frota de motos e a evasão do transporte público também é citada na Parte 2, na cena "A frota".
- **Ato 2:** "mais de 16 mil" atendimentos, 39 → 72 mortes e "7 em cada 10". A Parte 2 repete os três na cena "O 192".
- **Ato 4:**
  - A audiência na Alepe (750 mil → 1,3 milhão de passageiros) aparece quase com o mesmo texto no fechamento da Parte 2.
  - As 6 mortes em ônibus e o "cerca de 57 vezes menores" aparecem na Parte 2 como 244 contra 6 (≈ 41:1). As proporções divergem.

## Pendências

- **Imagens da história:** `moto.jpg`, `onibus.jpg`, `gustavo.png` e `petrus.png` não estão no repositório. Colocadas ao lado do HTML, elas aparecem. Sem elas, ficam os fundos e avatares provisórios, agora em tons noturnos.
- **Números divergentes:** 218.500 contra 218.501, e 57× contra 41:1. Quem decide é a equipe de dados.
- **Transição entre as partes:** ainda não começou.
- **Validação visual:** celular, zoom e movimento reduzido estão `PENDENTE`.
