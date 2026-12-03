# Relatório de Direção Visual e Caminhos Ousados

**Projeto:** Mobilidade Urbana — Scrollytelling sobre motos, o 192 e o transporte no Recife (2022–2025)  
**Disciplina:** Narrativas Inovadoras com Dados na Comunicação Digital (UFPE, 2026.2)  
**Branch:** `dev` (a `main` permanece intocada)

---

## 1. Diagnóstico: por que a versão atual tem cara de "AI Slop"

O esqueleto atual em `main` tem uma base técnica bem pensada (Vite, GSAP com `prefers-reduced-motion`, separação limpa de conteúdo em YAML e CI pronta), mas a execução visual em `src/styles/tokens.css`, `src/styles/base.css` e `src/cenas/abertura.js` cai diretamente nos padrões mais reconhecíveis de interface gerada por IA sem direção de arte:

1. **Clichê "Dark Neon Alert":** fundo `#000` chapado combinado com `text-shadow: 0 0 30px var(--sirene), 0 0 70px var(--sirene)`. O brilho difuso vermelho em fundo preto comunica banner gamer, thriller genérico ou template cyberpunk, não jornalismo de dados brasileiro nem saúde pública.
2. **Ausência de lugar e de lastro humano:** nada na tela remete ao Recife, às pontes sobre o Capibaribe, à chuva quente no asfalto, aos corredores de ônibus ou à secura documental de um boletim do SAMU / Hospital da Restauração.
3. **Animação sem significado narrativo:** encolher o número `192` para `scale: 0.6` e `opacity: 0.2` é um movimento decorativo genérico. Em jornalismo de dados de referência (_Nexo_, _The Pudding_, _Reuters Graphics_, _NYT Graphics_), o scroll precisa encenar uma relação entre dados ou uma mudança de escala.
4. **Risco de "Card Hell" nas próximas cenas:** se as cenas seguintes forem construídas com cartões arredondados, bordas coloridas laterais, badges em caixa alta sobre todo título e travessões excessivos no texto, o projeto ganhará aparência de landing page de SaaS genérica.

### Regras anti-AI-Slop aplicadas na branch `dev`

Todas as 4 alternativas entregues passaram por uma auditoria explícita:

- **Zero `text-shadow` neon** e zero gradientes decorativos roxo/ciano/vermelho.
- **Zero "card-within-a-card":** números, gráficos, citações e tabelas respiram diretamente sobre a página, organizados por espaço em branco, escala tipográfica e filetes horizontais.
- **Zero "eyebrow overload":** removidos rótulos em pílula/caixa alta repetitivos acima de cada título; substituídos por numeração editorial seca (`01`, `02`, `03`, `04`).
- **Redação jornalística direta:** removidos travessões decorativos em títulos e fórmulas retóricas gastas ("Não é X. É Y."), preservando literalmente a abertura (`192` / `Vamos ver onde essa história começa`) e o rigor metodológico de `TRABALHO_ANALISADO_COMPARADO_v3.docx`.

---

## 2. As Duas Entregas Comparáveis na Branch `dev` (4 Direções em Cada)

Na branch `dev`, agora convivem **duas páginas únicas autocontidas** (além do app Vite modular) para decidir tanto a estética quanto o **grau de dinamicidade do scroll**:

1. **`scrollytelling-dinamico.html` + App Vite (`npm run dev`) — Fiel à proposta cinética da `main`:**
   - Palco `sticky 100svh` contínuo pensado _mobile-first_ (`390px`), onde o próprio scroll dirige cada cena 1:1 (`scrub`):
     - **Cena 1 (`192`, `200svh`):** abertura sem neon, abrindo a faixa da avenida conforme o scroll avança.
     - **Cena 2 (`moto`, `300svh`):** a moto acelera pelo corredor entre carros que se estreitam, o garupa entra em 45% do scroll (`+94,7%`) e o odômetro da frota sobe ao vivo de `181.507` para `218.501`.
     - **Cena 3 (`impacto`, `280svh`):** frenagem com marca no asfalto e corte de impacto ético (pulso único seguro para WCAG 2.3.1, zero estroboscópio e zero gore), seguido da revelação do `192` (`0 → 16.037` feridos) e dos `7 em cada 10` blocos acendendo no scroll.
     - **Cena 4 (`escala`, `260svh`):** preenchimento progressivo da matriz `72 : 1` (SAMU 2025, com abas para `67 : 1` hospitais e `244 vs 6` mortes) + nota sobre a invisibilidade do ônibus na CTTU.
     - **Cena 5 (`onibus`, `280svh`):** ônibus articulado entra pela faixa exclusiva reunindo os pontos individuais dispersos, riscando ao vivo _“Eu tenho que chegar”_ e elevando _“Nós temos que chegar”_ (`1,3 milhão` de passageiros/dia).
   - Inclui **4 abas estéticas anti-AI-Slop** (`01 · Fiel Cinético`, `02 · Grafia em Movimento`, `03 · Prontuário & Telemetria`, `04 · Noite de Plantão`), simulador `Celular 390px` e botão `Scroll Motion`.
2. **`propostas-visuais.html` — Alternativa editorial corrida (preservada na branch `dev`):**
   - Mantida para comparação caso o grupo queira avaliar o ritmo de reportagem especial mais próxima de _Nexo_ / _NYT_ (inclui o comparador _Antes × Depois_ reproduzindo o neon da `main`).

| Alternativa                                                    | DNA Visual                                                                                                                                                                               | Tipografia                                            | Série de Imagens                                  | Quando escolher                                                                                                                                 |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| **01 · Evolução Fiel (Sem Slop)**                              | Preserva a paleta original (`#e5202e`, `#2a62ff`, `#ffb81c`, `#f3efe8`) e a estrutura `sticky` `100svh` do time, eliminando o neon glow e ancorando a abertura em fotografia documental. | `Big Shoulders Display` + `Figtree` + `IBM Plex Mono` | Série C (noturno documental em baixa exposição)   | Quando o grupo quer **atrito zero** com o que já decidiu no design e precisa subir o nível visual imediatamente sem refazer o guia de estilo.   |
| **02 · Prontuário de Asfalto** _(Recomendada para jornalismo)_ | Fundo claro de papel-jornal (`#F4EFE6`), tinta carvão, vermelho clínico seco, filetes de ficha técnica e leitura limpa no celular.                                                       | `Newsreader` + `DM Sans` + `IBM Plex Mono`            | Série A (fotojornalismo 35mm diurno no Recife)    | Quando a prioridade é **credibilidade jornalística máxima**, conforto de leitura em `390px` e estética de reportagem especial (_Nexo_ / _NYT_). |
| **03 · Grafia do Recife** _(Mais autoral)_                     | Papel creme (`#F6F1E6`), risografia e xilogravura contemporânea de 3 tintas fundidas ao papel (`mix-blend-mode: multiply`), sinalização viária.                                          | `Syne` + `IBM Plex Sans` + `Space Mono`               | Série B (risografia / xilogravura de 3 cores)     | Quando o objetivo é **identidade pernambucana inconfundível** e alto impacto em banca universitária ou prêmios estudantis (Expocom).            |
| **04 · Noite de Plantão**                                      | Dark editorial cinematográfico em grafite/asfalto molhado (`#0E1114`), luz âmbar de vapor de sódio e vermelho contido de lanterna traseira.                                              | `Barlow Condensed` + `Newsreader` + `JetBrains Mono`  | Série C (foto-ensaio noturno sob chuva no Recife) | Quando o grupo faz questão do **clima noturno de urgência do 192**, mas quer executá-lo com sobriedade de _Reuters_ / _The Guardian_.           |

### Direção de arte das 3 séries visuais geradas (`public/images/propostas/`)

Todas as imagens foram concebidas sob três restrições editoriais rígidas: **localidade reconhecível do Recife** (pontes sobre o Capibaribe, postes e arquitetura locais, ônibus urbanos, chuva tropical), **zero texto gerado dentro da imagem** e **ética jornalística** (zero sangue, zero sensacionalismo de acidente).

- **Série A (`a1`, `a2`, `a3`) — Fotojornalismo 35mm:** ponte sobre o Capibaribe no fim da tarde com motos e ônibus (`a1`), capacete na faixa amarela desgastada com ambulância desfocada ao fundo (`a2`), e interior iluminado de um ônibus urbano em corredor arborizado (`a3`).
- **Série B (`b1`, `b2`, `b3`) — Risografia & Xilogravura (3 tintas):** cartografia isométrica das ilhas e pontes do Recife atravessadas por um rio vermelho de motos (`b1`), piloto e garupa sob aceleração (`b2`), e corte lateral de um ônibus coletivo sobre uma faixa caótica de motos (`b3`).
- **Série C (`c1`, `c2`, `c3`) — Foto-ensaio Noturno Documental:** asfalto molhado sob luz de vapor de sódio (`c1`), motos avançando no corredor estreito sob chuva (`c2`), e embarque no ônibus ao amanhecer após a chuva (`c3`).

> **Nota sobre uso final:** essas 9 imagens funcionam tanto como peças finais coesas quanto como **storyboard fotográfico/ilustrativo** caso a equipe decida substituir a Série A ou C por fotos autorais captadas em campo no Recife (ver Rota 5 abaixo).

---

## 3. Caminhos Mais Ousados (Para Além do Que Já Está Posto)

Se o grupo quiser transformar o projeto de um bom trabalho de cadeira em uma **peça de portfólio / prêmio de jornalismo de dados (Expocom / Intercom / Sigma Awards)**, abaixo estão 6 caminhos que vão além da narrativa linear atual — todos apoiados nos dados que vocês já têm no Drive.

### Rota 1 — A "Caixa-Preta" dos Dados Públicos (Jornalismo Investigativo)

- **A ideia:** O maior achado investigativo escondido no fim de `TRABALHO_ANALISADO_COMPARADO_v3.docx` é que **os relatórios anuais da CTTU tornam o transporte coletivo invisível** (somam ocupantes de ônibus aos de carro) e que **números do mesmo indicador divergem entre CTTU e COMPAT**. Em vez de deixar isso numa nota de rodapé, transforme esse achado em uma **cena própria interativa**: mostrar um recorte estilizado da tabela oficial da CTTU onde "Ônibus" está oculto dentro de "Automóveis", e conforme o leitor rola (ou clica em "Separar bases"), os dados da planilha `ONB` e do `COMPAT/SINATT` abrem o gráfico revelando a proporção `67 : 1` e `244 vs 6`.
- **Esforço técnico:** Baixo a médio (SVG/HTML puro, sem novas dependências).
- **Impacto editorial:** Altíssimo. Diferencia o grupo por **auditoria real de dados públicos**, não apenas repetição de estatísticas.

### Rota 2 — Simulador Físico: "Quantas motos cabem no seu ônibus?"

- **A ideia:** Traduzir o fechamento (_"eu tenho que chegar"_ vs. _"nós temos que chegar"_) em um **experimento interativo de espaço viário**. Um controle deslizante de **1 a 70 pessoas** (lotação de um ônibus padrão) mostra em planta baixa animada quantos metros de faixa da Av. Agamenon Magalhães são ocupados por 1 ônibus versus ~55 motocicletas (com garupas) — e, ao lado, quantos chamados proporcionais ao 192 cada cenário representa segundo os dados do Recife.
- **Esforço técnico:** Médio (Canvas 2D ou SVG leve com GSAP, 100% responsivo em 390px).
- **Impacto editorial:** Muito alto. É o tipo de peça interativa assinada pelo _The Pudding_ que o leitor compartilha no WhatsApp.

### Rota 3 — Mapa dos Corredores Críticos do Recife (Usando os CSVs da CTTU que já estão no Drive)

- **A ideia:** A pasta `CTTU - DADOS ABERTOS` no Drive já contém `2017.csv` a `2024.csv` com endereços/bairros dos sinistros e até a lista de semáforos e fiscalização eletrônica. Um script Python em `data/scripts/` pode gerar um JSON estático minúsculo (`< 30 KB`) com o ranking dos 10 corredores mais críticos para motos no Recife (ex.: Av. Recife, Mascarenhas de Morais, Caxangá, Agamenon Magalhães, Abdias de Carvalho) e um buscador simples: **"Consulte seu bairro"**.
- **Esforço técnico:** Médio (extração em Python já prevista em `data/scripts/` + mapa SVG estilizado do Recife, sem custo de API de mapas).
- **Impacto editorial:** Altíssimo. Personalização geográfica prende o leitor recifense na hora ("isso acontece na avenida por onde passo todo dia").

### Rota 4 — Fotojornalismo Autoral de Campo + Micro-Depoimentos Verticais (9:16)

- **A ideia:** Usar a **Série A** ou a **Série C** geradas aqui como lista exata de planos (_shot list_) e sair 1 fim de tarde no Recife (Ponte Duarte Coelho, Conde da Boa Vista, Agamenon Magalhães, parada da UFPE) com celular em RAW/35mm ou câmera DSLR para substituir as fotos conceituais por **fotografia autoral real da equipe**, somada a 2 micro-depoimentos mudos/legendados de 12 segundos (um motociclista/entregador ou garupa + um passageiro de ônibus ou socorrista).
- **Esforço técnico:** Muito baixo (troca de arquivos em `public/images/`).
- **Impacto editorial:** 10/10. Elimina qualquer resquício de imagem sintética e entrega autenticidade documental imbatível.

### Rota 5 — Paisagem Sonora Opt-in da Cidade ("Ouvir o trajeto")

- **A ideia:** Um botão discreto no topo da matéria — sempre desligado por padrão (respeitando acessibilidade e uso no celular) — que mistura áudio real captado nas ruas do Recife: som abafado de corredor de motos na chuva na Cena 3, silêncio abrupto na matriz `72 : 1` da Cena 4, e som ambiente calmo de embarque no ônibus na Cena 5.
- **Esforço técnico:** Baixo (Web Audio API com crossfade no ScrollTrigger, ~40 linhas de JS).
- **Impacto editorial:** Forte fator "Narrativa Inovadora", especialmente em apresentações ao vivo em sala.

### Rota 6 — Conceito Radical: "Ficha de Regulação do 192" (Papel Contínuo)

- **A ideia:** Abandonar o formato de seções tradicionais e desenhar a reportagem inteira como um **longo prontuário contínuo de regulação de emergência** (papel térmico / ficha hospitalar com código de barras, carimbos de data 2022–2025, marcas de dobra e anotações à margem). Conforme o usuário rola, a ficha vai acumulando cada dado (181.507 motos → 16.037 atendimentos → +94,7% garupas → 244 mortes) até chegar ao diagnóstico final sobre o transporte coletivo.
- **Esforço técnico:** Médio (CSS editorial + SVG + tipografia monoespaçada).
- **Impacto editorial:** Altíssimo risco criativo, mas altíssima originalidade visual.

---

## 4. Matriz de Decisão e Recomendação Prática

| Cenário da equipe                                             | Direção visual recomendada                                                             | Rota ousada para somar                                                                                |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| **Prazo curto (1 semana) e time já alinhado no estilo atual** | **01 · Evolução Fiel** ou **02 · Prontuário de Asfalto**                               | **Rota 1** (cena da invisibilidade do ônibus nos PDFs da CTTU)                                        |
| **Prazo médio (2–3 semanas) buscando destaque na UFPE**       | **02 · Prontuário de Asfalto** (com fotos reais de campo) ou **03 · Grafia do Recife** | **Rota 1 + Rota 2** (simulador "Quantas motos cabem no ônibus?") + **Rota 4** (fotos reais no Recife) |
| **Ambição máxima (Expocom / portfólio nacional)**             | **03 · Grafia do Recife** ou **02 · Prontuário de Asfalto**                            | **Rota 2 + Rota 3** (consulta por bairro/avenida nos CSVs da CTTU) + **Rota 4**                       |

### Próximo passo sugerido

1. Abra **`propostas-visuais.html`** direto no navegador (ou rode `npm run dev` na branch `dev`).
2. Teste as **4 direções** no modo **Desktop** e no modo **390px** (celular) e confira a aba **Antes × Depois**.
3. Decida qual das 4 direções fixa o tom do projeto e se quer atacar alguma das rotas ousadas (recomendo fortemente **Rota 1** pelo custo baixíssimo e **Rota 2 ou 3** como peça central de interatividade).
