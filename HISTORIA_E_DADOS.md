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

## Pendências

- **Imagens da história:** `moto.jpg`, `onibus.jpg`, `gustavo.png` e `petrus.png` não estão no repositório. Colocadas ao lado do HTML, elas aparecem. Sem elas, ficam os fundos e avatares provisórios, agora em tons noturnos.
- **Dados repetidos e números divergentes entre as partes:** por exemplo, frota de 218.500 contra 218.501 e mortes em ônibus "57 vezes menores" contra 244 × 6. Isso fica para o refinamento das partes.
- **Transição entre as partes:** ainda não começou.
- **Validação visual:** celular, zoom e movimento reduzido estão `PENDENTE`.
