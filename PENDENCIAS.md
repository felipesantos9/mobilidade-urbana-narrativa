# Pendências — história + dados

Arquivo vivo: cada item é marcado com `[x]` assim que é resolvido, e o commit que resolveu fica anotado.

**Versões:**

- **1.0:** tag local `v1.0`, no commit `7e16db9` (história contínua, textos do roteiro, tela cheia no celular). Não foi enviada ao GitHub.
- **Depois da 1.0:**
  - `d925f3e`: dados do guidão, bloco Cepam/TomTom e fechamento tipo 192.
  - O commit deste documento.
  - **Protótipo atualizado:** a Parte 1 passou a ser gerada do `index (6).html` dos designers (versão mais nova), com tudo o que já existia reaplicado por cima (ver seção 9).

**Legenda de quem resolve:** **[você]** = decisão ou validação sua; **[eu]** = posso fazer assim que você liberar; **[dados]** = equipe de dados.

---

## 1. Antes da apresentação (prioridade)

- [ ] **[você]** Ver no navegador e no celular os pontos que ainda não foram vistos:
  - Os 5 cards do guidão (posição sobre os mostradores).
  - A fusão entre as cenas.
  - A abertura da página de dados (`dados.html`), no padrão do 192, com o link "← Voltar à história".
  - A história em tela cheia no celular.
  - O movimento da moto no Ato 1.
  - Novidades do `index (6)`: discos com anel sobre os mostradores, texto digitado ao rolar, números em destaque, listas com marcação e falas divididas em vários balões.
  - Narração do ônibus com a mesma estética da moto: faixa no topo, digitada ao rolar e subindo de baixo (antes era caixa no piso com borda azul, aparecendo inteira).
  - Gráfico de vítimas no transporte coletivo (`l2`) parado por mais tempo: agora fica completo por cerca de 1,25 tela de rolagem (antes sumia logo depois de as barras terminarem de crescer). Dizer se ainda está curto ou ficou longo.
  - Capa com o título "Quando todos querem chegar: os impactos dos sinistros de moto e ônibus na saúde e na segurança do Recife", barra que se estende e dica "Role para começar ↓" (padrão da abertura da Parte 2), sobre a foto da moto escurecida.
  - Créditos no fim da história, com o mesmo fundo da capa: integrantes do grupo com o curso, disciplina, professores e o botão "Ver os dados da reportagem →". É a última tela da página principal. No celular, conferir se cabem sem rolar dentro da tela.
  - Narrações do Thiago em quadro expandido, com o parágrafo inteiro de uma vez; na moto, o quadro vai no máximo até a linha dos espelhos (~61% da foto). Conferir no celular se algum ainda rola por dentro.
  - Botão fixo "Som: desligado/ligado" no canto inferior esquerdo: conferir se atrapalha o retrato das falas no celular.
- [ ] **[você]** Aprovar os textos **escritos por mim** (não estão no roteiro), `PENDENTE`: abertura dos dados ("192" + "Agora, os dados por trás dessa história" + "Role para ver os dados ↓"), botão dos créditos ("Ver os dados da reportagem →") e convite do som ("Ativar som · melhor com fones").
- [ ] **[você]** Decidir se o parágrafo da Alepe (750 mil → 1,3 milhão de passageiros) e o card `l1` ficam:
  - Os dois **não estão no roteiro**. Estão como no `index (6)`: texto da Alepe revisto pelos designers ("Logo, existe a demanda pelo transporte coletivo…") e `l1` = +34,1% (6.717 → 9.010 ônibus e micro-ônibus, Senatran), que antes era +34,62%.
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
- [x] **[eu]** **Faixa exclusiva da Antônio de Góes:** diagrama de 6 faixas (1 azul, 5 cinzas) e "5× mais pessoas", na cena 08 da Parte 2 — branch `cena/graficos-dados`.
- [ ] **[eu]** **Velocímetro vivo:** o número do velocímetro sobe com a rolagem até a queda. Esforço médio. Fica melhor com as camadas do Gemini (item 6).
- [ ] **[você]** **Trajeto do Thiago:** linha com os 4 ônibus (Alto da Bondade → TI Xambá → Encruzilhada → TI Macaxeira → Dois Irmãos) e "2 h de ônibus × 20 min de moto". O texto do Thiago já entrou.
- [ ] **[você]** **INSS:** 3 marcos numa linha (afastamento a partir do 16º dia → auxílio-acidente → aposentadoria por incapacidade). O texto do INSS já entrou.
- [x] **Tríade educação · fiscalização · legislação:** lista com marcação no texto da solução, antes da fala final da Jackeline (vem do `index (6)`).
- [x] **Discos nos mostradores:** o anel de cada dado do guidão se preenche na proporção do número (vem do `index (6)`).

## 3. Conteúdo do roteiro que ainda falta na história

- [x] Abertura do Thiago ("Todos os dias, Thiago Castro sai de casa…") como primeira narração da moto; a frase do `index (6)` que ocupava o lugar dela saiu.
- [ ] **[você]** Página inicial "com imagem de fundo que pode ser uma rua": a capa usa a foto da moto escurecida até haver a imagem da rua.
- [x] Thiago: trajeto de 4 ônibus em 2 h e a decisão pela moto (20 min), em três narrações depois da 1ª fala do Gustavo.
- [x] Thiago: "o ônibus virou sinônimo de desgaste…" (com "Apesar das facilidades…", como no roteiro).
- [x] Thiago: cuidados e percepção de perigo, depois do card de feridos (`w3`).
- [x] Thiago: desatenção dos motoristas e falta de espaço para o ônibus, depois da 2ª fala da Jackeline.
- [x] Parágrafo "E se, em vez de termos um trânsito centrado…" na tela da reflexão (vem do `index (6)`).
- [x] INSS (3 benefícios, só os nomes), "Diante disso…", "E como é possível…" e a solução segundo a Jackeline, com os textos do roteiro na estrutura do `index (6)`.
- [x] INSS com as descrições do roteiro: cada benefício numa narração própria (como lista, os três ocupariam meia tela no celular). "Diante disso…" e "E como é possível…" em narrações separadas, como no roteiro.
- [x] "Para Thiago, isso já é um fato…", depois da solução da Jackeline e antes da fala final.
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
| Samu 16.037, +41,8% (w3)                   | 04 · Ano a ano                               | [x] série anual (FF p. 12) — branch `cena/graficos-dados`                       |
| Mortes 39 → 72, 244 (w4)                   | 04 Ano a ano e 05 Quem morre                 | [x] série anual (FF p. 5) — branch `cena/graficos-dados`                        |
| 7 em cada 10 / 4 em cada 10                | 03 e 07 · matriz e recorte hospitais         | [ ] **[eu]** corrigir o escopo do "7 em 10" e incluir o "4 em 10"               |
| Gráfico do coletivo (41/22/25/33; 3/3/0/0) | 07 · recorte "Mortes"                        | [ ] **[eu]** mostrar a série ano a ano                                          |
| Feridos 132× menores                       | 07 · novo recorte "Feridos"                  | [ ] **[dados]** validar a mistura Samu × CTTU antes                             |
| Antônio de Góes: 5× mais pessoas           | 08 · Uma faixa para o coletivo               | [x] diagrama de faixas na cena 08 — branch `cena/graficos-dados`                |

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

## 5b. Gráficos novos (Parte 2 e Ato 4) e linha "atingidos" no gráfico do ônibus (branch `cena/graficos-dados`)

- [x] **[eu]** Parte 2 (`dados.html`): cenas 04 Ano a ano, 05 Quem morre, 06 Quem são as vítimas e 08 Uma faixa para o coletivo (Antônio de Góes); as antigas 04 e 05 viraram 07 e 09.
- [x] **[eu]** História, Ato 4 (ônibus): gráficos Corredores e Mapa, dentro da telinha, depois da tríade da Jackeline (educação, fiscalização e legislação).
- [x] **[eu]** Gráfico `l2` da história com a segunda linha, "Atingidos por um ônibus" (537 feridos e 63 mortos em 2022–2025), na mesma escala da primeira; a legenda deixou de quebrar linha.
- [ ] **[você]** Ver no navegador e no celular as cenas 04 a 06 e 08 da Parte 2, os gráficos Corredores e Mapa da história e o `l2` com duas linhas.
- [ ] **[você]** Aprovar os textos **escritos por mim**, `PENDENTE`, fora do roteiro: títulos, legendas e notas das cenas 04 a 06 e 08 e dos gráficos Corredores e Mapa, e os títulos das duas linhas do `l2`.
- [ ] **[você]** Decidir se entra no Ato 4, depois do `l2`, a narração (texto meu, `PENDENTE`, fora do roteiro): "Fora do ônibus, o quadro muda: no mesmo período, {{537}} pessoas ficaram feridas e {{63}} morreram atingidas por um ônibus." Por enquanto não entrou.
- [ ] **[dados]** Conferir o casamento dos radares e câmeras com os corredores pelo endereço (42 dos 87 radares e 14 das 51 câmeras) e se a lista da CTTU deixa de fora equipamentos das rodovias federais. Na lista da CTTU, o radar da Av. República do Líbano (Pina) tem as mesmas coordenadas de um radar da Agamenon; no mapa ele aparece sobre a Agamenon, em cinza, embaixo do âmbar.
- [ ] **[você]** Confirmar com o Gustavo a frase da Antônio de Góes: a faixa exclusiva leva 5 vezes mais pessoas que as outras cinco **somadas** (é como a cena 08 desenha) ou que cada uma delas? E se há a contagem de passageiros por faixa que deu origem à conta, para citar na fonte.
- [ ] **[dados]** A planilha ONB não diz quem foram os atingidos por ônibus (pedestre, ciclista, motociclista), e 2023 tem bem menos feridos (43). Conferir antes da apresentação.

## 6. Imagens

- [x] Fundos da moto e do ônibus — `8f4eff6`.
- [x] Retratos de Gustavo, Petrus e Jackeline — `a042a4a`.
- [ ] **[você]** Foto da moto: tirar a fachada **7-Eleven** e o texto "v608 win" do conta-giros (prompt 0 da seção 5 do `ROTEIRO_X_IMPLEMENTACAO.md`).
- [ ] **[você]** Ônibus: decidir se fica diurno ou ganha a versão noturna (prompt opcional).
- [ ] **[você]** Gerar as camadas da moto no Gemini (prompts 1 a 8). **[eu]** depois as ligo no código.
- [ ] **[você]** Imagem da rua para a página inicial (item 3).

## 7. Transição e repositório

- [x] História termina numa tela no padrão do 192 com botão para os dados — `d925f3e`.
- [x] Dados numa página separada (`dados.html`), aberta pelo botão dos créditos; a página principal termina nos créditos. A tela 192 de passagem virou a abertura da página de dados.
- [x] A história virou o `index.html` (raiz do site) e os dados ficam em `dados.html`; os dois entram no build da Vercel.
- [ ] **[você]** App antigo, agora em `app-antigo.html` (com `src/` e `content/`): manter publicado fora do caminho principal ou remover.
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

---

## 9. Protótipo atualizado (`index (6).html`): o que entrou e o que diverge do roteiro

A Parte 1 agora é gerada do `index (6).html`. Tudo o que já existia continua: história contínua com fusão, fotos e retratos, movimento da moto, cargo em todas as falas, fala final da Jackeline no ônibus, fechamento tipo 192, tela cheia no celular e estética Noite de Plantão.

**Entrou do `index (6)`:** discos com anel nos mostradores, máquina de escrever, `{{números em destaque}}`, texto que sobe de trás do guidão, cards e gráfico do ônibus maiores, listas com marcação, balão com rolagem, retrato com crachá, reflexão com o parágrafo "E se…", fontes com TomTom.

**Não entrou (e por quê):**

- Estilo HQ (bordas grossas, retícula, fios pendurados, fonte Courier): estética fixada em Noite de Plantão.
- Painel de encerramento `#s6`: a fala final da Jackeline está inteira no ônibus e a história termina na tela tipo 192. As fontes do painel foram para o rodapé da história.
- A fala final no `#s6` estava **sem** a primeira frase ("É necessário que se tenha educação…"). Ficou a versão completa do roteiro.

**Divergências do `index (6)` com o roteiro (ficou o roteiro, salvo onde indicado):**

| Trecho                                 | `index (6)`                                                 | Roteiro / o que ficou                                                                           | Decisão           |
| -------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------- |
| Abertura                               | "Todos os dias, recifenses saem de casa…" + "A cada ano, …" | Abertura do Thiago + 2ª frase do roteiro                                                        | ✓ roteiro (04/12) |
| Card w1                                | +20,4%, fonte "Samu e Compat"                               | +20,38%, Senatran (a frota é dado da Senatran)                                                  | [ ] **[você]**    |
| Card w2                                | +5,51%, 172.210 → 181.693, CTTU                             | +6,07%, 181.507 → 192.532, Senatran                                                             | [ ] **[você]**    |
| "Mais que isso, as motos se tornaram…" | parágrafo novo                                              | Fora (não está no roteiro)                                                                      | [ ] **[você]**    |
| Parágrafo do Cepam                     | trocado por "Diante do apresentado, é inegável…"            | Parágrafo do Cepam do roteiro                                                                   | [ ] **[você]**    |
| Samu, Petrus                           | "mais de 16 mil"; "oito vezes / 57 vezes"                   | 16.037; textos do roteiro                                                                       | [ ] **[você]**    |
| Fechamento                             | um piso só "Diante disso… Com educação…"                    | "Diante disso…", "E como é possível…" e a solução da Jackeline em narrações separadas (roteiro) | ✓ roteiro (04/12) |
| Petrus, cargo                          | "…médico-cirurgião de trauma"                               | "…na área de trauma" (roteiro)                                                                  | —                 |

## 10. Som da história

Decisões suas: sons gravados vêm de **banco de sons livres**; o som começa desligado, com **convite na capa**; a batida é **realista, sem nada relativo a sofrimento** (sem voz, grito ou gemido).

| Momento                       | Som                                              | Tipo                          | Situação                        |
| ----------------------------- | ------------------------------------------------ | ----------------------------- | ------------------------------- |
| Capa e moto                   | Cidade à noite                                   | Fundo, arquivo do banco       | Provisório sintetizado          |
| Moto                          | Motor (giro segue o velocímetro e a rolagem)     | Fundo, arquivo do banco       | Provisório sintetizado          |
| Clarão do acidente            | Freada + batida de metal                         | Pontual, arquivo do banco     | Provisório sintetizado          |
| Tela 192                      | Discagem 1-9-2 + dois toques de chamada (425 Hz) | Pontual, sintetizado          | Final                           |
| Fim do 192 e começo da cena 3 | Sirene se aproximando e parando                  | Fundo, sintetizado            | Final (a mesma sirene de antes) |
| Falas do Petrus na cena 3     | Bipe de monitor                                  | Pontual repetido, sintetizado | Final                           |
| Reflexão                      | Silêncio                                         | —                             | Final                           |
| Ônibus                        | Interior do ônibus                               | Fundo, arquivo do banco       | Provisório sintetizado          |
| Entrada no ônibus             | Porta pneumática                                 | Pontual, arquivo do banco     | Provisório sintetizado          |
| Perto do fim do ônibus        | Campainha de parada                              | Pontual, arquivo do banco     | Provisório sintetizado          |
| Créditos                      | O ônibus some aos poucos                         | —                             | Final                           |

- Em todas as falas o fundo abaixa (cerca de 35% na moto e no 192, 40% no ônibus).
- Os arquivos do banco entram em `const SONS` (data URI); enquanto um falta, toca a versão sintetizada.
- [ ] **[você]** Autorizar a busca e o download dos 6 arquivos do banco (cidade, motor, batida, ônibus, porta, campainha), ou mandar os arquivos. Antes de baixar eu listo nome, origem, licença e tamanho de cada um.
- [ ] **[você]** Ouvir e aprovar volumes, momentos e a batida (validação de áudio é sua, como a visual).
- [ ] **[você]** No iPhone, o som só toca com a chave de silencioso desligada (limite do iOS para Web Audio).
- [ ] Créditos dos sons nos créditos da página, quando os arquivos do banco entrarem.
