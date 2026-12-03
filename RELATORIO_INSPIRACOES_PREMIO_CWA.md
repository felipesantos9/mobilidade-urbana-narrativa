# Relatório de Inspirações — Prêmio Cláudio Weber Abramo (2019–2026)

> **Contexto da curadoria:** Este relatório foi elaborado especificamente para o projeto **Mobilidade Urbana** (UFPE 2026.2) — um scrollytelling mobile-first (Vite + GSAP + cenas modulares em YAML) sobre **motos, o 192 (SAMU) e o transporte no Recife**, apoiado em bases da CTTU, COMPAT, SINATT/USIATT, SAMU e SENATRAN.

---

## 1. Metodologia e Filtro de Acesso Aberto

1. **Mapeamento integral do prêmio (2019–2026):** Navegamos pelas **8 edições** publicadas em [premio.jornalismodedados.org.br](https://premio.jornalismodedados.org.br/) (do I ao VIII Prêmio), catalogando todos os **98 projetos** listados entre vencedores (29), menções honrosas (6) e finalistas (63).
2. **Triagem temática e narrativa:** Selecionamos os **26 artefatos** com maior potencial de diálogo com o projeto — cobrindo cidades, mobilidade/veículos, saúde pública/emergências, contagem de vítimas urbanas, recortes nordestinos e referências de scrollytelling e originalidade visual.
3. **Verificação direta no navegador (sem paywall):** Todos os 26 artefatos foram abertos e rolados diretamente no navegador. **23 estão 100% abertos e funcionais**; 3 foram descartados das recomendações principais por restrição de acesso ou indisponibilidade técnica:
   - **Descartado (Paywall rígido):** _Rota +Segura_ (Estadão, Menção Honrosa 2023) — bloqueia a ferramenta de rotas e o texto sob assinatura.
   - **Descartado (Paywall via Tinypass):** _Entre a fila do SUS e a vida_ (O Globo, Finalista 2025) — abre a calculadora inicialmente, mas aciona modal/overlay de assinatura (`buy.tinypass.com`) ao interagir e rolar.
   - **Descartado (Fora do ar):** _Uma por Uma_ (Portal NE10 / JC Pernambuco, Finalista 2019) — apesar de ser um marco histórico de jornalismo de dados em Pernambuco, retorna atualmente erro HTTP `503 Service Temporarily Unavailable`.
   - Matérias de jornais tradicionalmente fechados (_Folha de S.Paulo_, _O Globo_, _Estadão_ principal e _Piauí_) não entraram na seleção — com uma ótima surpresa aberta: o microsite `arte.estadao.com.br` (_10 anos de chuvas_) está **totalmente livre de paywall**.

---

## 2. Top 10 Artefatos Abertos para Inspirar o Projeto

As dez referências abaixo foram escolhidas pelo equilíbrio entre **afinidade com o tema (cidade, vítimas, saúde e deslocamento)**, **criatividade na linguagem visual** e **aplicabilidade direta ao formato de scrollytelling em GSAP** adotado pela equipe.

### A. Maior afinidade temática (cidades, vítimas urbanas, emergência e território)

#### 1. Futuro Exterminado — Instituto Fogo Cruzado

- **Edição e status:** Vencedor de Visualização (2026) | **Acesso:** 100% aberto
- **Link:** https://futuroexterminado.com.br/
- **O que faz na tela:** Abre em uma tela imersiva de carregamento em índigo texturizado com convite explícito para colocar fones de ouvido (_"Use fones de ouvido para uma experiência mais imersiva"_). Logo em `/introducao`, antes de exibir qualquer gráfico, apresenta **retratos em carrossel com depoimentos em áudio de vítimas** — incluindo **casos no próprio Recife** (Jordão e Sítio dos Pintos) — para só depois abrir para o panorama agregado (`2.197` vítimas desde 2016; `12/mês`; divisão clara entre `feridas` e `mortas`). Usa gráficos radiais animados, textura granulada de papel, paleta escura com coral (mortos) e violeta (feridos) e navegação por estado/cidade (incluindo Pernambuco).
- **Por que é a referência nº 1:** Resolve exatamente o dilema ético e narrativo do projeto: **como contar uma crise de vítimas urbanas sem reduzir pessoas a planilhas**. A dicotomia visual _feridos × mortos_ dialoga diretamente com o cruzamento **SAMU/USIATT (feridos) × COMPAT (fatais)** no Recife, e a abertura sensorial combina perfeitamente com a cena inicial do `192`.

#### 2. Rio 60°C — Ambiental Media

- **Edição e status:** Finalista de Visualização (2025) | **Acesso:** 100% aberto
- **Link:** https://rio60.ambiental.media/
- **O que faz na tela:** Abre em tela cheia cor terracota/vermelho-queimado com silhueta urbana e uma pergunta direta (_"A cidade do Rio de Janeiro encara sua nova realidade climática. Estamos preparados?"_). Seu grande trunfo é um **scrollytelling de mapa fixo em 3 camadas aditivas**: primeiro acende em laranja a suscetibilidade física (deslizamentos); ao rolar, entra em lilás a vulnerabilidade socioeconômica; no terceiro passo, as duas se fundem em vermelho-carmesim revelando as áreas de risco composto (~70 mil domicílios). Depois, oferece um explorador dedicado (`/pt/mapa-de-risco/`).
- **O que adaptar para o Recife:** Essa gramática de **sobreposição progressiva de camadas** é ideal para mostrar o território do Recife em etapas curtas de scroll:
  1. Camada 1: concentração de sinistros envolvendo motos (CSVs da CTTU 2017–2024);
  2. Camada 2: onde estão concentradas as 3 USIATTs ou os pontos de fiscalização/corredores de ônibus;
  3. Camada 3: a zona crítica onde o volume de acidentes e a pressão sobre o 192 colidem.

#### 3. Panorama das Favelas de São Paulo — Agência Mural

- **Edição e status:** Vencedor de Visualização (2024) | **Acesso:** 100% aberto
- **Link:** https://www.agenciamural.org.br/especiais/favelas-de-sao-paulo/
- **O que faz na tela:** Combina ilustração autoral na capa com **scrollytelling geográfico em satélite 3D** (Mapbox GL), onde blocos de texto curtos em pílulas escuras translúcidas flutuam enquanto a câmera "voa" sobre territórios destacados em laranja. Logo na abertura, traduz um número abstrato em **escala tangível**: os ~390 mil domicílios em favelas formariam o _19º maior município do Brasil_ (maior que João Pessoa). Ao final, entrega um **comparador interativo** e busca pelos 96 distritos.
- **O que adaptar para o Recife:** Dois recursos de ouro: (1) **traduzir grandes números em comparações locais reconhecíveis** (ex.: o crescimento da frota de motos ou os atendimentos do 192 equivalem a quantos estádios/bairros/ônibus do Recife?); (2) usar **pílulas curtas de texto sobre um palco visual fixo**, que funciona excepcionalmente bem no celular.

#### 4. 10 anos de chuvas (Debaixo d'água) — Estadão (`arte.estadao.com.br`)

- **Edição e status:** Finalista de Visualização (2020) | **Acesso:** 100% aberto _(fora do paywall do Estadão)_
- **Link:** https://arte.estadao.com.br/sao-paulo/10-anos-de-chuvas/
- **O que faz na tela:** Abertura atmosférica e minimalista em azul-marinho profundo: antes mesmo do título principal, mostra uma única visualização brilhante em ciano (_"Essa é a representação de um período com chuvas de alta precipitação"_), seguida por um mapa luminoso de pontos de alagamento na cidade ao longo de 10 anos, conduzindo até a pergunta central e o título `"debaixo d'água"`. Destaca vias e pontes específicas (Marginais, Av. Sumaré, pontes críticas), faz comparações de antes/depois em 5 anos e publica o código da análise no GitHub.
- **O que adaptar para o Recife:** É o modelo mais próximo de uma **estética limpa, escura e minimalista para a abertura** — apresentar _um elemento visual por vez_ no scroll, destacando vias emblemáticas do Recife (Agamenon Magalhães, Mascarenhas de Moraes, Caxangá, Norte, Abdias de Carvalho etc.) a partir dos dados de 2017–2024 da CTTU.

---

### B. Máxima criatividade e originalidade narrativa (metáforas visuais e ritmo de scroll)

#### 5. O voo dos MEIs — Agência Tatu _(Referência nordestina)_

- **Edição e status:** Finalista de Visualização (2022) | **Acesso:** 100% aberto
- **Link:** https://www.agenciatatu.com.br/voos-meis-alagoas/
- **O que faz na tela:** Produzido em Alagoas, transforma dados secos de registros de MEIs nos 102 municípios em uma **metáfora vertical contínua guiada pelo scroll**: um avião de papel desce por camadas atmosféricas (_Exosfera_ para crescimentos >71%, _Mesosfera_, _Troposfera_, até o chão da cidade), enquanto o gradiente de fundo muda do espaço escuro ao céu azul e ao horizonte urbano — aterrissando, por fim, em perfis humanos reais.
- **Por que brilha para a stack do projeto:** É leve, criativo e **100% reproduzível com Vite + GSAP + SVG/CSS**, sem depender de servidores pesados ou 3D complexo. É possível criar uma **metáfora visual de travessia contínua** no scroll (por exemplo: a cor de fundo, a velocidade de um traço/faixa viária ou a frequência de um pulso/sirene acompanhando a escalada da frota de motos e dos chamados do 192 até "aterrissar" nas pessoas).

#### 6. Caminhos da Alimentação — Gênero e Número

- **Edição e status:** Vencedor de Inovação (2024) | **Acesso:** 100% aberto
- **Link:** https://alimentacao.generonumero.media/
- **O que faz na tela:** Abandona o formato tradicional de matéria longa e abre como um mosaico vertical de quatro retratos (_Gercina, Claudecir, Conceição e Lindalva_) ao lado de _Especialistas_ e _Dados_. Ao entrar em uma história (ex.: `/gercina`), o leitor aciona um palco audiovisual (_"clique para começar"_) que combina vídeo curto legendado com um **contador concreto do cotidiano**: o _"Cardápio em sete dias"_, mostrando exatamente o que entra no prato ao longo de uma semana.
- **O que adaptar para o Recife:** O conceito de **"contador concreto do cotidiano"** tira o leitor da abstração. Em vez de apenas dizer "X mil chamados por ano", uma cena pode rodar um **"Relógio de 24 horas do 192 no Recife"** ou um comparativo concreto de **uma semana no trânsito** (moto × ônibus: tempo, risco, custo e impacto hospitalar).

#### 7. 100 mil mortes no Brasil: o cálculo de uma tragédia — Nexo

- **Edição e status:** Vencedor de Visualização (2020) | **Acesso:** 100% aberto
- **Link:** https://www.nexojornal.com.br/especial/2020/08/08/100-mil-mortes-no-Brasil-o-c%C3%A1lculo-de-uma-trag%C3%A9dia
- **O que faz na tela:** Organizado em cinco capítulos curtos com barra de progresso no topo e estética austera de altíssima legibilidade, tem como peça central um **gráfico vertical longo da média móvel de mortes** desde o primeiro óbito. Conforme o leitor rola a tela para baixo, a curva cresce e marcos temporais surgem anotados na lateral.
- **O que adaptar para o Recife:** Aqui, **a distância física do scroll vira parte da mensagem**. Como o `content/historia.yaml` já define a altura (`svh`) como o "tempo" de cada cena, uma cena mais longa (`300svh`–`400svh`) faz o usuário literalmente rolar para sentir o salto da frota de motos (SENATRAN) ou o acúmulo de vítimas levadas pelo SAMU às USIATTs.

#### 8. Branco e masculino, STF pode mudar em 2023 — Gênero e Número

- **Edição e status:** Vencedor de Visualização (2023) | **Acesso:** 100% aberto
- **Link:** https://www.generonumero.media/reportagens/homens-brancos-stf/
- **O que faz na tela:** Prova sua tese inteira em uma única visualização vertical magistral (_"A cor e o gênero do STF [1891–2023]"_): 170 linhas paralelas contínuas mostram 95% do tempo ocupado por homens brancos, destacando visualmente apenas as 6 exceções com retratos monocromáticos e a ausência absoluta (0%) de mulheres negras.
- **O que adaptar para o Recife:** Lição de **economia e clareza para mobile**. Em vez de encher a página de gráficos convencionais (barras/pizza repetitivas), desenhar **uma visualização-assinatura** que faça o argumento saltar aos olhos em 3 segundos — por exemplo, a proporção esmagadora de motociclistas entre as vítimas atendidas no trauma em comparação a outros modais (como ônibus).

---

### C. Narrativa investigativa, rastreamento urbano e impacto em saúde pública

#### 9. A Política da Bala (2026) & Onde vai parar o lixo reciclável (2021) — Metrópoles

- **Edição e status:** Vencedor de Investigação (2026) e Finalista (2021) | **Acesso:** 100% abertos
- **Links:**
  - https://www.metropoles.com/materias-especiais/pm-sp-desarmados-tiros-costas
  - https://www.metropoles.com/materias-especiais/onde-vai-parar-o-lixo-que-voce-separa-rastreamos-os-caminhoes-de-reciclaveis-por-um-mes-na-capital-federal
- **O que fazem na tela:**
  - _A Política da Bala_ abre com **quatro vinhetas humanas relâmpago** antes de apresentar a dimensão estatística (246 mortes, 85 desarmados, 47 tiros pelas costas), divide a narrativa em capítulos com títulos cinematográficos (_"CEP à prova de balas"_, _"Jardins e Jardins"_), usa **comparações lado a lado entre territórios desiguais da mesma cidade** (a apenas 6 km de distância) e embute **áudio real** como prova narrativa.
  - _Onde vai parar o lixo reciclável_ aposta em jornalismo experimental sobre **veículos em movimento na cidade** (72 rastreadores GPS nos caminhões do DF) com estética tátil/colagem, carrosséis fotográficos e mini-docs em vídeo.
- **O que adaptar para o Recife:** O recurso de **comparação territorial lado a lado** (dois corredores ou dois modais no mesmo trajeto do Recife) e a estrutura _"micro-histórias humanas curtas → dado estrutural → capítulos curtos com ritmo"_ prendem muito bem quem lê no celular.

#### 10. Mapa dos Conflitos (Agência Pública + CPT) & Engolindo Fumaça (InfoAmazonia)

- **Edição e status:** Finalista de Visualização (2022) e Ganhador (2021) | **Acesso:** 100% abertos
- **Links:**
  - https://mapadosconflitos.apublica.org/
  - https://infoamazonia.org/project/engolindo-fumaca/
- **O que fazem na tela:**
  - _Mapa dos Conflitos_ combina um **prólogo de scrollytelling em tela cheia** (com acumulação dramática de contadores — mortes, vítimas, famílias, ocorrências —, 5 faixas de áudio ambiente e botão _"pular introdução"_) que desemboca em um mapa interativo com **8 "lentes temáticas"** no topo para cruzar variáveis diferentes no mesmo território.
  - _Engolindo Fumaça_ usa uma paleta escura impactante (grafite + contorno vermelho vibrante + nuvens de poluição PM2.5) para unir **dados ambientais/espaciais com internações hospitalares na rede pública de saúde**, articulando um hub visual com reportagens aprofundadas.
- **O que adaptar para o Recife:** A estrutura em **dois tempos** de _Mapa dos Conflitos_ (primeiro uma sequência guiada curta com números escalonados; no final, uma visão explorável livre para quem quiser consultar dados por ano/região) casa perfeitamente com a arquitetura de cenas do projeto.

---

## 3. Menções Honrosas Abertas (Ideias Pontuais para Pinçar)

Além do Top 10, outros projetos abertos verificados trazem soluções pontuais muito úteis:

| Projeto                                                                                                                                                                                                                                                                                        | Veículo / Edição                                    | O que vale observar e pinçar                                                                                                                                                                        |
| :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [**Aquazônia**](https://aquazonia.ambiental.media/) & [**Cerrado**](https://cerrado.ambiental.media/pt/)                                                                                                                                                                                       | Ambiental Media (2022 Vencedor / 2026 Finalista)    | Cards numéricos gigantes em ritmo editorial, botão de **Metodologia** sempre acessível no topo e separação limpa entre _narrativa guiada_ e _dashboard exploratório_.                               |
| [**A Constituição dos Sonhos**](https://www12.senado.leg.br/noticias/constituicao-dos-sonhos/)                                                                                                                                                                                                 | Agência Senado (2025 Finalista)                     | Estética documental tátil (textura de arquivo/papel), carrosséis didáticos para explicar análise de dados complexos e botão de download direto do CSV.                                              |
| [**Existe uma Wakanda da política brasileira?**](https://datalabe.org/existe-uma-wakanda-da-politica-brasileira/)                                                                                                                                                                              | data_labe + Alma Preta (2021 Ganhador)              | Enquadramento cultural provocativo que foge do tom burocrático + **barra de acessibilidade nativa** (contraste, fonte, escala de cinza) + seção _Making-of_.                                        |
| [**Mar de papéis: Santinhos no chão**](https://agenciamural.org.br/especiais/santinhos-no-chao-da-votos-mas-nao-garantem-vitoria/)                                                                                                                                                             | Agência Mural (2025 Finalista)                      | Índice lateral fixo de capítulos para orientar o leitor em matérias longas + cruzamento de observação de rua com bases oficiais.                                                                    |
| [**Doenças tropicais negligenciadas**](https://www.nexojornal.com.br/especial/2024/09/12/dengue-doenca-de-chagas-e-outras-doencas-tropicais-como-combater)                                                                                                                                     | Nexo (2025 Finalista)                               | Gráficos de círculos proporcionais muito fáceis de ler e catálogo clicável por categoria (ideia para um bloco _"Entenda as bases: CTTU × SAMU × COMPAT × SINATT"_).                                 |
| [**Orçamentômetro**](https://orcamentometro.agenciamural.org.br/) & [**Mapa de roubos de veículos**](https://g1.globo.com/monitor-da-violencia/noticia/2023/08/13/mapa-exclusivo-7-a-cada-10-roubos-e-furtos-de-veiculos-no-estado-de-sp-estao-na-regiao-metropolitana-pesquise-sua-rua.ghtml) | Agência Mural (2026 Vencedor) / G1 (2023 Finalista) | O gancho de utilidade pessoal (_"pesquise seu bairro / sua rua"_). _(Obs.: no Orçamentômetro, os dados de 2025 carregam normalmente, mas a aba 2026 apresenta erro de carregamento no site atual.)_ |

---

## 4. Tradução Direta para o Projeto _Mobilidade Urbana (Recife)_

Como o repositório já está estruturado em **cenas sequenciais (`content/historia.yaml` + `src/cenas/*.js` + GSAP + `reduzido`)** e com a documentação de dados organizada em [data/README.md](./data/README.md), aqui está como combinar o melhor dessas referências em um arco narrativo original:

```mermaid
flowchart LR
    A["Cena 1: Abertura '192'<br/>(10 anos de chuvas + Futuro Exterminado)"] --> B["Cena 2: Escala pelo Scroll<br/>(100 mil mortes + O voo dos MEIs)"]
    B --> C["Cena 3: O Território em Camadas<br/>(Rio 60°C + Panorama Favelas)"]
    C --> D["Cena 4: Moto vs Ônibus & Cotidiano<br/>(STF Gênero e Número + Caminhos)"]
    D --> E["Cena 5: Desfecho + Metodologia Aberta<br/>(Aquazônia + data_labe)"]
```

| Etapa do scrollytelling                               | Ideia concreta inspirada nas referências                                                                                                                                                                                                                                                                                           | Base de dados que alimenta a cena                                                     |
| :---------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| **1. Cena `abertura` (`192`)**                        | Começar em tela escura minimalista com o número **192** pulsando ou sendo discado (estilo _10 anos de chuvas_), seguido por um micro-retrato ou áudio curto opcional que humaniza o chamado antes dos gráficos (estilo _Futuro Exterminado_ / _A Política da Bala_).                                                               | Chamada em [content/cenas/abertura.yaml](./content/cenas/abertura.yaml) + dados SAMU. |
| **2. Ritmo físico do crescimento**                    | Usar o próprio comprimento do scroll (`svh` no GSAP) e mudança gradual de cor/ritmo (estilo _O voo dos MEIs_ + _100 mil mortes_) para fazer o leitor _sentir_ o crescimento da frota de motos e dos sinistros ano a ano.                                                                                                           | SENATRAN (frota 2022–2025) + CTTU (`2017.csv`–`2024.csv`).                            |
| **3. Proporção de impacto (visualização-assinatura)** | Criar **uma única visualização icônica** (estilo _STF — Gênero e Número_) contrastando vítimas de moto × vítimas de ônibus/outros modais, separando visualmente **feridos** e **fatais** com duas cores consistentes do início ao fim (como coral/violeta em _Futuro Exterminado_).                                                | `FERIDOS E FATAIS RECIFE 2021-2025`, USIATT/SAMU, COMPAT e `ONIBUS_VITIMAS`.          |
| **4. Recife em camadas aditivas**                     | Em um mapa limpo e fixo do Recife (pode ser até SVG estilizado — mais leve que Mapbox no 4G), acender passo a passo: (1) corredores/vias com mais sinistros da CTTU, (2) localização das 3 USIATTs, (3) pontos de fiscalização/semáforos (estilo _Rio 60°C_).                                                                      | CTTU (sinistros + equipamentos de fiscalização) + SDS/SINATT (3 USIATTs).             |
| **5. Contador concreto ("Um dia no 192")**            | Traduzir totais anuais em escala cotidiana: _"A cada X minutos/horas, uma moto aciona o 192 no Recife"_ ou um comparativo lado a lado de um trajeto típico (estilo _Caminhos da Alimentação_ + _Panorama das Favelas_).                                                                                                            | SAMU / USIATT + SINATT (informes motociclista 2023–2026).                             |
| **6. Bastidores, erros oficiais e acessibilidade**    | Incluir no rodapé uma seção **Metodologia / Como fizemos a conta** destacando a conferência entre bases e as divergências encontradas nos relatórios oficiais — diferencial jornalístico raro. Manter o suporte rigoroso a `reduzido` (`prefers-reduced-motion`) como trunfo de acessibilidade (estilo _Aquazônia_ + _data_labe_). | [data/README.md](./data/README.md) + pasta de dados abertos no Drive.                 |

---

## 5. Resumo da Verificação de Acesso (26 artefatos testados)

| Status verificado no navegador      | Quantidade | Exemplos                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| :---------------------------------- | :--------: | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **100% Aberto (recomendáveis)**     |   **23**   | _Futuro Exterminado_, _Rio 60°C_, _Panorama Favelas SP_, _10 anos de chuvas_ (`arte.estadao.com.br`), _O voo dos MEIs_, _Caminhos da Alimentação_, _100 mil mortes_ (Nexo), _STF_ (Gênero e Número), _A Política da Bala_, _Lixo Reciclável_, _Mapa dos Conflitos_, _Engolindo Fumaça_, _Aquazônia_, _Cerrado_, _Constituição dos Sonhos_, _Wakanda_, _Santinhos_, _Doenças Tropicais_, _Cada Passo Importa_, _Amazon Underworld_, _Assédio nos Câmpus_, _Orçamentômetro_ (aba 2025), _Mapa G1_. |
| **Paywall / Overlay de assinatura** |   **2**    | _Rota +Segura_ (Estadão — bloqueio rígido) e _Entre a fila do SUS e a vida_ (O Globo — Tinypass ao interagir).                                                                                                                                                                                                                                                                                                                                                                                   |
| **Indisponível / Erro HTTP**        |   **1**    | _Uma por Uma_ (NE10 / JC Pernambuco — erro `503`).                                                                                                                                                                                                                                                                                                                                                                                                                                               |
