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

- O texto, as falas e o motor de scroll estão iguais ao protótipo. O roteiro aprovado já pede mudanças: veja [`ROTEIRO_X_IMPLEMENTACAO.md`](ROTEIRO_X_IMPLEMENTACAO.md).
- **Fundos:** `assets/historia/moto-pov-noite.jpg` (Atos 1 e 2) e `assets/historia/onibus-interior.jpg` (Atos 3 e 4). Eles vão embutidos no HTML (`const FOTOS`), e os cards da moto (`POS.wE`/`POS.wD`) foram recalibrados sobre os mostradores dessa foto.
- **Movimento da moto (Ato 1):** zoom no ponto de fuga com o painel parado por cima, balanço leve, vibração e rajadas que seguem a velocidade da rolagem. Com movimento reduzido, fica só um zoom lento.
- O visual segue o sistema da Parte 2, elemento por elemento:

| Elemento                | Como ficou (igual à Parte 2)                                                                                                                                                                                                                                          |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cores                   | Os mesmos tokens: `--bg`, `--ink`, `--ink-muted`, vermelho `--accent` para moto, azul `--bus` para ônibus, âmbar `--signal` para rótulos, e `--rule`/`--rule-strong` para filetes                                                                                     |
| Fontes                  | Barlow Condensed (títulos e números), DM Sans (texto e falas) e JetBrains Mono (rótulos e fontes). A Newsreader fica só na chamada do 192, como na abertura original da Parte 2                                                                                       |
| Moldura das cenas       | Uma moldura só para toda a história: o mesmo `.pin-top` ("01 A história · Mobilidade urbana no Recife") e o mesmo `.pin-foot` (todas as fontes e os três entrevistados). Sem rótulo de ato e sem filete entre as cenas. Os dados mantêm a numeração da v4, de 02 a 05 |
| Foto 9:19,5             | Encaixada entre o topo e o rodapé, com réguas de 2px em cima e embaixo. A foto escurece nas bordas, como as fotos da Parte 2                                                                                                                                          |
| Texto narrativo e falas | Faixa escura com filete, sem blur, sem cantos arredondados e sem balão de HQ. O nome vem em Barlow maiúscula âmbar, e o cargo em mono                                                                                                                                 |
| Cards de números        | Padrão `.odometer`: número em Barlow 800, vermelho para moto e azul para ônibus, com a fonte em mono                                                                                                                                                                  |
| Gráfico do coletivo     | Feridos em azul e mortos em vermelho, o mesmo par da matriz 72 : 1. Rótulos em mono                                                                                                                                                                                   |
| 192                     | O "192" em Barlow, com borda vermelha à esquerda e sem glow. Sem feixe giratório e sem faixas zebradas. Os botões têm o estilo das abas da Parte 2                                                                                                                    |
| Reflexão                | Frase em Barlow maiúscula, como as linhas do mantra da cena 10                                                                                                                                                                                                        |
| Impacto                 | Pulso vermelho único e contido, como o `.impact-veil`. A luz da viatura faz um ciclo lento                                                                                                                                                                            |
| Encerramento            | Escuro, com a mesma barra de topo, emendando direto nos dados                                                                                                                                                                                                         |

- **História contínua:**
  - Não há divisão visível por atos. Cada cena começa por cima da anterior, sem o quadro deslizar para fora, e entra em fusão durante meia tela de rolagem depois que a anterior termina (`FUSAO = .5` em `dimensionar()` e `fundir()`).
  - O HUD tem uma entrada só, "História".
  - O único corte da página fica na passagem da história para os dados (o encerramento e a transição continuam pendentes).
  - Os nomes "Ato 1" a "Ato 5" ficam só no código (`ATO1`, `#s1`…) e neste documento, como referência ao protótipo.
- **Classes:** `.pin` e `.cena` do protótipo viraram `.h-pin` e `.h-cena`, porque a Parte 2 também usa `.pin`.
- **Celular (até 600 px de largura):** a história ocupa a tela inteira, sem topo, rodapé, margens nem réguas. A caixa deixa de ter a proporção fixa 9:19,5 e as fotos se ajustam pela altura, cortando as laterais. Os cards e textos continuam em % da caixa, e a máscara do painel da moto fica em % da foto, então continua alinhada aos mostradores.

**Dados (versão 4)**

- **Tema:** fixo em Noite de Plantão. O CSS e as fotos dos outros 3 temas e a barra de troca de tema saíram.
- **Cena 1 (192):** saiu, porque repetia a tela 192 do Ato 2 da história.
- **Movimento reduzido:** segue a preferência do sistema, como antes, mas sem o botão manual.
- **Numeração:** a original da v4, de 02 a 05 (a história é a 01), com o rótulo "Dados" no HUD.
- **HUD de progresso** (canto inferior direito, só em telas largas): lista todas as cenas das duas partes, nas cores dos tokens.

## Repetições entre as partes

A história não mostra mais cards com números que a Parte 2 apresenta. O texto narrativo e as falas continuam iguais.

| Card da história                                    | Situação     | Onde o número aparece na Parte 2                        |
| --------------------------------------------------- | ------------ | ------------------------------------------------------- |
| `w1` · +20,4% na frota de motos                     | **Removido** | Dados · A frota (contador de 181.507 a 218.501, +20,4%) |
| `w3` · +41,8% feridos (2.985 → 4.232)               | **Removido** | Dados · O 192 (16.037 feridos, +41,8%)                  |
| `w4` · +84,6% mortes, 244 em 4 anos                 | **Removido** | Dados · O 192 (244 mortes, de 39 para 72, +84,6%)       |
| `w2` · +6,07% de 2022 para 2023 (Senatran, roteiro) | Mantido      | Não aparece                                             |
| `l1` · +34,62% na frota de ônibus                   | Mantido      | Não aparece                                             |
| `l2` · gráfico de vítimas no coletivo               | Mantido      | Só o total de 6 mortes se repete (Moto × ônibus)        |

Para recolocar um card, basta voltar a entrada dele em `WDEF` e o `w: '…'` no trecho correspondente de `ATO1` ou `ATO2`.

**Números que ainda se repetem dentro do texto da história** (texto do roteiro aprovado, mantido como está):

- **Ato 1:**
  - A frota passa de 181.507 para 218.501 (Senatran), o mesmo valor e a mesma fonte da Parte 2.
  - A relação que a CTTU (R23) faz entre a frota de motos e a evasão do transporte público também é citada na cena "A frota".
- **Ato 2:** 16.037 atendimentos, 39 → 72 mortes e "7 em cada 10". A Parte 2 repete os três na cena "O 192".
- **Ato 4:**
  - A audiência na Alepe (750 mil → 1,3 milhão de passageiros) aparece quase com o mesmo texto no fechamento da Parte 2. Esse parágrafo não está no roteiro.
  - As 6 mortes em ônibus e o "cerca de 40,7 vezes menores" equivalem ao 244 contra 6 (≈ 41:1) da Parte 2.

## Pendências

- **Retratos:** Gustavo, Petrus e Jackeline estão em `assets/historia/` e vão embutidos no HTML. A Jackeline aparece por enquanto só na última fala do ônibus (a fala final do roteiro).
- **Encerramento (`#fim`):** sem fala, só com título e crédito. Fica como ponto de partida da transição para os dados (pendente).
- **Fundo da moto em camadas:** os prompts do Gemini estão em [`ROTEIRO_X_IMPLEMENTACAO.md`](ROTEIRO_X_IMPLEMENTACAO.md) (seção 5).
- **Roteiro aprovado:** textos, falas e cenas que faltam estão listados em [`ROTEIRO_X_IMPLEMENTACAO.md`](ROTEIRO_X_IMPLEMENTACAO.md) (seção 2).
- **Números divergentes:** resolvidos pelo roteiro. A história agora traz 218.501 (Senatran) e ≈ 40,7×, em linha com a Parte 2.
- **Abertura do Ato 1:** o primeiro parágrafo do roteiro diz "para atender a essas necessidades", referência à abertura do Thiago, que ainda não entrou. Até ela entrar, a frase fica sem antecedente.
- **Transição entre as partes:** ainda não começou.
- **Validação visual:** celular, zoom e movimento reduzido estão `PENDENTE`.
