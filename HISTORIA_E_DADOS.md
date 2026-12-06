# História e dados em duas páginas

Arquivos: **`index.html`** (página principal: a história; até 2026-12-04 se chamava `historia-e-dados.html`) e **`dados.html`** (os dados). No site: `/` e `/dados.html`. Abrem direto no navegador, sem `npm run dev`; para o botão entre elas funcionar, os dois precisam estar na mesma pasta.

A página principal vai da capa aos créditos. O botão "Ver os dados da reportagem →" dos créditos abre `dados.html`, que começa com a tela 192 de passagem e tem o link "← Voltar à história". Desde 2026-12-04 os dois arquivos são editados direto (o build a partir do `index (6).html` foi aposentado).

| Parte            | Referência                                                   | O que entra                                                                                                  |
| ---------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| **1 · História** | Protótipo dos designers (`index (6).html`, versão mais nova) | Capa, moto, tela 192, números, reflexão, ônibus (fala final da Jackeline Diniz) e créditos; com som opcional |
| **2 · Dados**    | `scrollytelling-dinamico.html`, versão 4 (Noite de Plantão)  | Cenas 2 a 5: a frota, o impacto e o 192, moto × ônibus e o coletivo                                          |

As outras versões em HTML (propostas visuais, fusão POV e transições) foram descontinuadas. Elas continuam no histórico do Git, e a última versão das transições, com a lista de ideias, está no commit `cca7dba`.

## O que mudou em cada referência

**História (protótipo)**

- Motor de scroll, estrutura e elementos do `index (6)` (discos nos mostradores, máquina de escrever, cards, gráfico, listas, balão com crachá). Textos do roteiro aprovado; falas longas divididas em vários balões. Divergências em [`PENDENCIAS.md`](PENDENCIAS.md), seção 9.
- **Fundos:** `assets/historia/moto-pov-noite.jpg` (Atos 1 e 2) e `assets/historia/onibus-interior.jpg` (Atos 3 e 4). Eles vão embutidos no HTML (`const FOTOS`), e os cards da moto (`POS.wE`/`POS.wD`) foram recalibrados sobre os mostradores dessa foto.
- **Movimento da moto (Ato 1):** zoom no ponto de fuga com o painel parado por cima, balanço leve, vibração e rajadas que seguem a velocidade da rolagem. Com movimento reduzido, fica só um zoom lento.
- O visual segue o sistema da Parte 2, elemento por elemento:

| Elemento                | Como ficou (igual à Parte 2)                                                                                                                                                                                                                    |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cores                   | Os mesmos tokens: `--bg`, `--ink`, `--ink-muted`, vermelho `--accent` para moto, azul `--bus` para ônibus, âmbar `--signal` para rótulos, e `--rule`/`--rule-strong` para filetes                                                               |
| Fontes                  | Barlow Condensed (títulos e números), DM Sans (texto e falas) e JetBrains Mono (rótulos e fontes). A Newsreader fica só na chamada do 192, como na abertura original da Parte 2                                                                 |
| Moldura das cenas       | Uma moldura só para toda a história: o mesmo `.pin-top` ("01 A história · Mobilidade urbana no Recife") e o mesmo `.pin-foot` (todas as fontes e os três entrevistados). Sem rótulo de ato e sem filete entre as cenas. Os dados vão de 02 a 09 |
| Foto 9:19,5             | Encaixada entre o topo e o rodapé, com réguas de 2px em cima e embaixo. A foto escurece nas bordas, como as fotos da Parte 2                                                                                                                    |
| Texto narrativo e falas | Faixa escura com filete, sem blur, sem cantos arredondados e sem balão de HQ. O nome vem em Barlow maiúscula âmbar, e o cargo em mono                                                                                                           |
| Cards de números        | Padrão `.odometer`: número em Barlow 800, vermelho para moto e azul para ônibus, com a fonte em mono                                                                                                                                            |
| Gráfico do coletivo     | Feridos em azul e mortos em vermelho, o mesmo par da matriz 72 : 1. Duas linhas na mesma escala (180): dentro do ônibus e atingidos por um ônibus. Rótulos em mono                                                                              |
| 192                     | O "192" em Barlow, com borda vermelha à esquerda e sem glow. Sem feixe giratório e sem faixas zebradas. Os botões têm o estilo das abas da Parte 2                                                                                              |
| Reflexão                | Frase em Barlow maiúscula, como as linhas do mantra da cena 10                                                                                                                                                                                  |
| Impacto                 | Pulso vermelho único e contido, como o `.impact-veil`. A luz da viatura faz um ciclo lento                                                                                                                                                      |
| Encerramento            | Escuro, com a mesma barra de topo, emendando direto nos dados                                                                                                                                                                                   |

- **Gráficos dos corredores (Ato 4, ônibus):** duas etapas `{t:'w'}` logo depois da tríade da Jackeline (educação, fiscalização e legislação), cada uma com um card no centro da telinha (`POS.cG`). No computador o card fica dentro da moldura 9:19,5, como o resto do conteúdo, e encolhe por inteiro se a janela for baixa. O módulo `GRAFICOS_CORREDORES` monta os cards a partir de `CORREDORES`, `RADARES` e `MAPA_RECIFE`. Cada card tem descrição para leitor de tela e, com movimento reduzido, já aparece pronto.
  - **Corredores:** os 15 com mais feridos de jan/2025 a abr/2026 e os radares da CTTU em cada um.
  - **Mapa:** os corredores, mais grossos onde há mais feridos, e os 87 radares, com base do OpenStreetMap gerada por `data/scripts/mapa_corredores.py`.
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
- **Numeração:** de 02 a 09 (a história é a 01), com o rótulo "Dados" no HUD: 02 A escalada no corredor, 03 O ponto de impacto e o 192, 04 Ano a ano, 05 Quem morre, 06 Quem são as vítimas, 07 Moto × ônibus, 08 Uma faixa para o coletivo e 09 A alternativa coletiva.
- **Cenas de gráficos (04 a 06):** entre o 192 e a matriz 72 : 1, cada uma com legendas por passo, nota de ressalva e o botão "Ver dados", que abre a tabela por cima do gráfico (Esc fecha). Os gráficos são montados no JS a partir de `SERIE_ANUAL`, `MORTES_POR_VITIMA` e `PERFIL_POR_ANO`, que também geram as tabelas e os textos para leitor de tela. Cor com sentido fixo: vermelho = moto e mortes, âmbar = pedestres e mulheres, cinza = contexto.
  - **04 Ano a ano:** feridos (Samu) e mortos (Compat/SDS) de motociclistas em dois painéis, cada um com a sua escala (bases diferentes); no segundo passo, 2025 fica em destaque.
  - **05 Quem morre:** linhas de mortes por tipo de vítima; a moto passa os pedestres em 2023.
  - **06 Quem são as vítimas:** 84% homens em 2025 (100 quadrados) e mortes por faixa etária, com 20–29 em destaque. No celular, os dois gráficos dividem o mesmo espaço e se revezam na rolagem.
  - **08 Uma faixa para o coletivo:** a Av. Antônio de Góes vista de cima, com 6 faixas (1 azul, exclusiva do ônibus, e 5 de carros parados em fila, enquanto o ônibus atravessa). No segundo passo, blocos do mesmo tamanho comparam as pessoas transportadas: 5 para a faixa exclusiva, 1 para as outras cinco. A proporção vem da entrevista de Gustavo Sales (`FAIXA_EXCLUSIVA`, módulo `cenaFaixas`).
  - Com movimento reduzido, tudo aparece no estado final.
- **HUD de progresso** (canto inferior direito, só em telas largas): lista todas as cenas das duas partes, nas cores dos tokens.

## Repetições entre as partes

Regra combinada: **o que a história mostra em dados, a Parte 2 aprofunda.** Os cards do guidão seguem o roteiro: `w1` +20,38% na frota, `w2` +6,07% de 2022 para 2023, `w3` +41,8% feridos, `w4` +84,6% mortes e `w5` 64,7% de congestionamento (TomTom). O ônibus tem `l1` (+34,62%, fora do roteiro) e o gráfico `l2`. A tabela do que a Parte 2 ainda precisa aprofundar está em [`PENDENCIAS.md`](PENDENCIAS.md), seção 4.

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
- **Créditos e passagem para os dados:** os créditos fecham a página principal; a tela 192 ("Agora, os dados por trás dessa história", texto `PENDENTE` de aprovação) abre `dados.html`.
- **Som:** estrutura e situação de cada som em [`PENDENCIAS.md`](PENDENCIAS.md), seção 10.
- **Fundo da moto em camadas:** os prompts do Gemini estão em [`ROTEIRO_X_IMPLEMENTACAO.md`](ROTEIRO_X_IMPLEMENTACAO.md) (seção 5).
- **Roteiro aprovado:** textos, falas e cenas que faltam estão listados em [`ROTEIRO_X_IMPLEMENTACAO.md`](ROTEIRO_X_IMPLEMENTACAO.md) (seção 2).
- **Números divergentes:** resolvidos pelo roteiro. A história agora traz 218.501 (Senatran) e ≈ 40,7×, em linha com a Parte 2.
- **Thiago:** os 8 trechos do roteiro entraram como narração (04/12), inclusive a abertura que dá antecedente a "para atender a essas necessidades". A página inicial com imagem de rua ainda depende da imagem.
- **Transição entre as partes:** agora é a troca de página pelo botão dos créditos.
- **Validação visual:** celular, zoom e movimento reduzido estão `PENDENTE`.
