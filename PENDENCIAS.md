# Pendências — história + dados

Arquivo vivo: cada item é marcado com `[x]` assim que é resolvido, e o commit que resolveu fica anotado.

**Versões:**

- **1.0:** tag local `v1.0`, no commit `7e16db9` (história contínua, textos do roteiro, tela cheia no celular). Não foi enviada ao GitHub.
- **Depois da 1.0:**
  - `d925f3e`: dados do guidão, bloco Cepam/TomTom e fechamento tipo 192.
  - O commit deste documento.

**Legenda de quem resolve:** **[você]** = decisão ou validação sua; **[eu]** = posso fazer assim que você liberar; **[dados]** = equipe de dados.

---

## 1. Antes da apresentação (prioridade)

- [ ] **[você]** Ver no navegador e no celular os pontos que ainda não foram vistos:
  - Os 5 cards do guidão (posição sobre os mostradores).
  - A fusão entre as cenas.
  - A tela final no padrão do 192.
  - A história em tela cheia no celular.
  - O movimento da moto no Ato 1.
- [ ] **[você]** Aprovar o texto da tela final. Ele foi **escrito por mim** e não está no roteiro: "192" + "Agora, os dados por trás dessa história" + botão "Ver os dados ↓". Fica `PENDENTE`.
- [ ] **[você]** Decidir se o parágrafo da Alepe (750 mil → 1,3 milhão de passageiros) e o card `l1` (+34,62% na frota de ônibus) ficam:
  - Os dois **não estão no roteiro**.
  - O dado da Alepe **enfraquece a tese da evasão** do transporte público.
- [ ] **[você]** Decidir como apresentar:
  - Arquivo baixado.
  - `npm run dev` neste worktree.
  - Preview da Vercel (exige push, que dispara deploy e precisa da sua ordem).

## 2. Mais elementos visuais na história (propostas para decidir)

A história ainda tem mais texto que imagem. Pela ordem de impacto e esforço:

- [ ] **[eu]** **Números que contam:** os cards do guidão sobem de 0 até o valor quando aparecem (+20,38%, +41,8%, +84,6%, 64,7%). Esforço baixo.
- [ ] **[eu]** **"7 em cada 10" em pictogramas:** 10 figuras, 7 em vermelho, junto ao texto do HR e do HGV. "4 em cada 10" em seguida, com 4 figuras de leito. Esforço baixo.
- [ ] **[eu]** **Mortes 39 → 72:** duas barras ou duas colunas de ícones dentro da moto parada (Ato 2), com o 244 no total. Esforço baixo.
- [ ] **[eu]** **Faixa exclusiva da Antônio de Góes:** diagrama de 6 faixas (1 azul, 5 cinzas) e "5× mais pessoas" ao lado da fala do Gustavo no ônibus. Esforço médio.
- [ ] **[eu]** **Velocímetro vivo:** o número do velocímetro sobe com a rolagem até a queda. Esforço médio. Fica melhor com as camadas do Gemini (item 6).
- [ ] **[você]** **Trajeto do Thiago:** linha com os 4 ônibus (Alto da Bondade → TI Xambá → Encruzilhada → TI Macaxeira → Dois Irmãos) e "2 h de ônibus × 20 min de moto". Depende do texto do Thiago entrar (item 3).
- [ ] **[você]** **INSS:** 3 marcos numa linha (afastamento a partir do 16º dia → auxílio-acidente → aposentadoria por incapacidade). Depende do texto do INSS entrar.
- [ ] **[você]** **Tríade educação · fiscalização · legislação** como fechamento gráfico da fala final da Jackeline.

## 3. Conteúdo do roteiro que ainda falta na história

- [ ] **[você]** Página inicial "com imagem de fundo que pode ser uma rua" + abertura do Thiago. Falta a imagem. Sem essa abertura, o primeiro parágrafo ("para atender a essas necessidades") fica sem referência.
- [ ] **[eu]** Thiago: trajeto de 4 ônibus em 2 h e a decisão pela moto (20 min).
- [ ] **[eu]** Thiago: "o ônibus virou sinônimo de desgaste…".
- [ ] **[eu]** Thiago: cuidados e percepção de perigo.
- [ ] **[eu]** Thiago: desatenção dos motoristas e falta de espaço para o ônibus.
- [ ] **[eu]** Parágrafo "E se, em vez de termos um trânsito centrado…" na tela da reflexão.
- [ ] **[eu]** INSS (3 benefícios), "Diante disso…", "E como é possível…", a solução segundo a Jackeline e "Para Thiago, isso já é um fato…".
- [x] Cards do guidão w1, w3, w4 (de volta, com o texto do roteiro) e w5 TomTom (novo) — `d925f3e`.
- [x] Bloco Cepam: texto, duas falas da Jackeline e CTTU/TomTom — `d925f3e`.
- [x] Textos existentes trocados pelas versões do roteiro — `a042a4a`.
- [x] Cargo em todas as falas — `22e28ff`.
- [x] Fala final da Jackeline no ônibus — `64d8468`.

## 4. Parte 2: desenvolver melhor tudo o que a história mostra

Regra combinada: **o que a história mostra em dados, a Parte 2 aprofunda.**

| Dado na história                           | Onde a Parte 2 aprofunda                     | Situação                                                                        |
| ------------------------------------------ | -------------------------------------------- | ------------------------------------------------------------------------------- |
| Frota +20,38% (w1)                         | 02 · contador da frota                       | [ ] **[eu]** corrigir os anos intermediários (hoje são interpolados, não reais) |
| Frota +6,07% 2022→2023 (w2)                | 02 · contador para em 2023 com a citação R23 | [ ] **[eu]** implementar · [ ] **[dados]** valor de 2024                        |
| TomTom 64,7%, 130 h (w5)                   | 02 · corredor (carros parados)               | [ ] **[eu]** implementar                                                        |
| Excesso de velocidade (CTTU)               | 02 ou 03                                     | [ ] **[dados]** número ou percentual                                            |
| Samu 16.037, +41,8% (w3)                   | 03 · série anual                             | [ ] **[dados]** valores de 2023 e 2024 (somam 8.820)                            |
| Mortes 39 → 72, 244 (w4)                   | 03 · série anual                             | [ ] **[dados]** valores de 2023 e 2024 (somam 133)                              |
| 7 em cada 10 / 4 em cada 10                | 03 e 04 · matriz e recorte hospitais         | [ ] **[eu]** corrigir o escopo do "7 em 10" e incluir o "4 em 10"               |
| Gráfico do coletivo (41/22/25/33; 3/3/0/0) | 04 · recorte "Mortes"                        | [ ] **[eu]** mostrar a série ano a ano                                          |
| Feridos 132× menores                       | 04 · novo recorte "Feridos"                  | [ ] **[dados]** validar a mistura Samu × CTTU antes                             |
| Antônio de Góes: 5× mais pessoas           | 05 · diagrama de faixas                      | [ ] **[eu]** implementar                                                        |

## 5. Correções de dados na Parte 2 (detalhes em `ROTEIRO_X_IMPLEMENTACAO.md`, seção 3)

- [ ] **[eu]** "7 em cada 10 feridos **no trânsito do Recife**" → "…atendidos no HR e no HGV".
- [ ] **[eu]** Hospitais 2024: 67 : 1 → **68 : 1**.
- [ ] **[eu]** Reescrever "No pós-pandemia, o hábito do transporte individual ficou", que é uma afirmação sem fonte.
- [ ] **[eu]** "Nos relatórios da CTTU…" → "nos **relatórios anuais** da CTTU…".
- [ ] **[eu]** Legenda da USIATT: deixar claro que 2.173 são os **levados às unidades**.
- [ ] **[eu]** Escrever as siglas de fonte por extenso (FF, C23/C24, R23, ONB).
- [ ] **[dados]** De onde vêm os 121 feridos em ônibus "da CTTU"?
- [ ] **[dados]** Conferir condutores +35%, automóveis −0,8%, 1.754/26 e 2.173/30.
- [ ] **[você]** Autorizar a leitura do `TRABALHO_ANALISADO_COMPARADO_v3.docx` no Drive para conferir as fontes primárias.
- [ ] **[você]** Roteiro: "quase 132 vezes" fica abaixo da conta (132,5). Trocar por "cerca de 132".

## 6. Imagens

- [x] Fundos da moto e do ônibus — `8f4eff6`.
- [x] Retratos de Gustavo, Petrus e Jackeline — `a042a4a`.
- [ ] **[você]** Foto da moto: tirar a fachada **7-Eleven** e o texto "v608 win" do conta-giros (prompt 0 da seção 5 do `ROTEIRO_X_IMPLEMENTACAO.md`).
- [ ] **[você]** Ônibus: decidir se fica diurno ou ganha a versão noturna (prompt opcional).
- [ ] **[você]** Gerar as camadas da moto no Gemini (prompts 1 a 8). **[eu]** depois as ligo no código.
- [ ] **[você]** Imagem da rua para a página inicial (item 3).

## 7. Transição e repositório

- [x] História termina numa tela no padrão do 192 com botão para os dados — `d925f3e`.
- [ ] **[você]** Animação de passagem da tela final para os dados: hoje é o único corte da página, como combinado. Ainda não foi desenhada.
- [ ] **[você]** App antigo (`src/`, `content/`, `index.html` da raiz): manter sem uso, remover, ou fazer a página nova virar o `index.html`.
- [ ] **[você]** Push deste branch (`claude/gallant-lewin-f46311`) e da tag `v1.0`. O push gera preview na Vercel, e por isso aguarda sua ordem.

---

## 8. O que saiu das versões iniciais

Comparação com as duas referências: o protótipo dos designers (`projetao mobilidade - site versao nova (1).html`) e a v4 (`scrollytelling-dinamico.html`).

| O que saiu                                                                                                                                               | Origem                | Por quê                                                                                       | Voltar?                                              |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | --------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| **Cena 1 da v4:** abertura 192 com a avenida em movimento ("Role para colocar a avenida em movimento")                                                   | v4                    | Repetia a tela 192 da história                                                                | [ ] **[você]** pode virar a passagem para os dados   |
| **3 temas** da v4 (Fiel Cinético, Grafia, Prontuário), as fotos deles e as abas de troca                                                                 | v4                    | Estética fixada em Noite de Plantão                                                           | Não recomendado                                      |
| **Barra de estúdio** da v4 (visão celular 390 px, botão de movimento, ocultar barra)                                                                     | v4                    | Ferramenta de desenvolvimento, não de leitura                                                 | Não                                                  |
| **Botão manual de movimento reduzido**                                                                                                                   | v4                    | Agora segue a preferência do sistema                                                          | [ ] **[você]** se quiser o botão na página           |
| **Numeração 01–05 da v4** (01 era o 192)                                                                                                                 | v4                    | A história é a 01; os dados são 02–05                                                         | —                                                    |
| **Visual do protótipo:** fontes Big Shoulders e Figtree, balões de HQ, cantos arredondados, desfoque, feixe giratório, faixas zebradas, brilho da sirene | Protótipo             | Unificação com a estética da Parte 2                                                          | Não, salvo decisão de design                         |
| **Encerramento do protótipo:** fundo claro, fala final do Gustavo ("A modernização…") e crédito                                                          | Protótipo             | O roteiro fecha com a Jackeline; agora a história termina na tela tipo 192                    | [ ] **[você]** a fala do Gustavo não está no roteiro |
| **Textos originais do protótipo** (versões longas das falas, 218.500, "mais de 16 mil", "8×"/"57×")                                                      | Protótipo             | Trocados pelo roteiro aprovado                                                                | Não                                                  |
| **Card w2 original** (+9,33% em dois anos, CTTU)                                                                                                         | Protótipo             | O roteiro pede +6,07% (Senatran)                                                              | Não                                                  |
| **Divisão por atos:** rótulos "Ato N", moldura por cena e filetes                                                                                        | Protótipo + adaptação | Pedido seu: história contínua                                                                 | Não                                                  |
| **Fundos provisórios** (desenho da moto e do ônibus)                                                                                                     | Protótipo             | Cobertos pelas fotos reais. Continuam no código como reserva                                  | —                                                    |
| **Faixa central animada** (`--rod`)                                                                                                                      | Protótipo             | Só aparecia no fundo provisório, invisível com a foto. Volta com as camadas (pista sem faixa) | [ ] **[eu]** quando as camadas chegarem              |
