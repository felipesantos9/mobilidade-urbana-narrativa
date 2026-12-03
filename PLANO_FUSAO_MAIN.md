# Plano de Fusão e Manutenção na `main`: Noite de Plantão × POV 1ª Pessoa

**Estética vencedora:** **Noite de Plantão** (asfalto molhado `#0E1114`, luz âmbar de sódio `#E5A42B`, vermelho-sirene controlado `#DF3B2C`, azul coletivo `#5B8DEF`, fotografia documental noturna do Recife, **zero glow neon e zero AI Slop**).  
**Base preservada da `main`:** arquitetura Vite + GSAP `ScrollTrigger` + YAML (`content/historia.yaml`, `content/cenas/*.yaml`, `src/cenas/*.js` com `montar`/`animar`), tokens semânticos (`--sirene`, `--azul`, `--ambar`, `--osso`, `--fundo`), tipografia `Big Shoulders Display` + `Figtree` (complementada por `Barlow Condensed`, `Newsreader` e `JetBrains Mono`) e a premissa narrativa aprovada pelos professores — **um jogo linear em 1ª pessoa conduzido pelo scroll** (pilotar a moto → diálogos e eventos → batida e `192` → despertar na solução do transporte coletivo).

> As estéticas anteriores (Prontuário Claro, Grafia Risografia, Fiel anterior e a página estática) foram descontinuadas na branch `dev`.

---

## 1. Os 4 Caminhos de Fusão Implementados

Teste todos no arquivo único autocontido **`fusao-noite-main.html`** (ou rodando `npm run dev` na branch `dev` com `?caminho=viseira|dividida|atos|rebobinar`):

| Caminho                                          | Mecânica de Fusão (POV + Dados)                                                                                                                                                                                                                                                 | Ponto mais forte                                                                                                                     | Risco / atenção                                                                                                         | Melhor divisão de equipe                                                                                       |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| **01 · Viseira & Painel**                        | A tela inteira é a viseira do motociclista com painel/odômetro na base (`km/h` + frota `181.507→218.501`). No impacto, a viseira trinca (traço geométrico limpo, sem gore) e vira o boletim do `192`; no fim, o olhar abre ao amanhecer no ônibus.                              | Máxima imersão subjetiva em `390px`; os dados entram organicamente como telemetria do painel/triagem.                                | Menos espaço na Cena 2 para animação de planta viária vista de cima (fica reservada para as Cenas 3 e 5).               | 1 pessoa de narrativa/POV + 1 pessoa de dados/SVG no mesmo `.pin`.                                             |
| **02 · Olho & Mapa**                             | Tela dividida em 2 planos sincronizados pelo mesmo scroll: em cima o POV 1ª pessoa + diálogos; em baixo a planta viária animada de cima (moto, garupa, carros fechando o corredor e depois o ônibus articulado).                                                                | Une literalmente os dois mundos ao mesmo tempo: você **sente** a pressa individual em cima e **enxerga** a escala coletiva em baixo. | Mais denso verticalmente em celulares pequenos (`390px`); exige disciplina de texto curto nos diálogos.                 | Design/foto cuida da faixa superior; dados/SVG cuida da faixa inferior.                                        |
| **03 · Atos de Câmera** _(Mais limpo e modular)_ | Separação cinematográfica em 3 atos: **Ato I** (Cenas 1–2) 100% POV puro com diálogos e zero gráficos; **Ato II** (Cenas 3–4) corte seco na batida para jornalismo de dados frio (`16.037`, `7/10`, `72:1`); **Ato III** (Cena 5) volta à 1ª pessoa acordando dentro do ônibus. | Melhor legibilidade no celular `390px`, zero poluição visual e narrativa com impacto dramático real no corte entre Ato I e Ato II.   | A mudança de câmera precisa estar bem afinada no roteiro para o corte parecer intencional (e não duas páginas coladas). | **Ideal para o grupo:** narrativa/jogo faz Atos I e III; dados faz o Ato II em paralelo sem conflito de merge. |
| **04 · Rebobinar Trajeto** _(Mais ousado)_       | Cenas 1–3 jogam o trajeto das 18h40 sob chuva de moto até o impacto e o `192`; após a escala `72:1`, a Cena 5 **rebobina o mesmo trajeto** (_“Mesma chuva, mesma avenida, outro meio”_) colocando o jogador no ônibus (0 mortes em 2024–25).                                    | Maior fator “Narrativa Inovadora” para a banca da UFPE mantendo 100% de linearidade (só rolar, sem menus ramificados).               | Exige coerência fina de relógio/lugar entre o Trajeto A (moto) e o Trajeto B (ônibus).                                  | Roteiro amarra o espelhamento A/B no YAML; dev reutiliza o mesmo motor de cena.                                |

---

## 2. Como Incorporar na `main` Sem Jogar Nada Fora (Roteiro de PRs)

A `main` permanece 100% intacta e sempre publicável. Para levar o caminho escolhido para a `main` respeitando o fluxo já aprovado pelos professores e pelo CI do repositório, abra **5 PRs curtos e independentes** nesta ordem:

1. **PR 1 — `style/noite-de-plantao` (zero quebra de estrutura):**
   - Atualiza `src/styles/tokens.css`, `src/styles/base.css`, `index.html` e `content/cenas/abertura.yaml`.
   - Remove o `text-shadow` neon da abertura `192`, aplica a paleta **Noite de Plantão** preservando os nomes exatos dos tokens da `main` (`--sirene`, `--azul`, `--ambar`, `--osso`, `--fundo`) e adiciona `public/images/noite/c1-noite-asfalto.jpg`.
   - _Resultado:_ a `main` já deixa de ter cara de IA em 1 PR pequeno e revisável no preview da Vercel em `390px`.
2. **PR 2 — `cena/moto-pov`:**
   - Adiciona `content/cenas/moto.yaml`, `src/cenas/moto.js` e `public/images/noite/c4-pov-guidao-recife.jpg`.
   - Entrega o deslocamento em 1ª pessoa conduzido pelo scroll, os 3 diálogos sincronizados (piloto, garupa, alerta) e a mecânica do caminho escolhido (`viseira`, `dividida`, `atos` ou `rebobinar`).
3. **PR 3 — `fix/impacto-192`:**
   - Adiciona `content/cenas/impacto.yaml`, `src/cenas/impacto.js` e `public/images/noite/c2-corredor-noturno.jpg`.
   - Implementa a frenagem/impacto ético (pulso único WCAG 2.3.1 seguro, zero estroboscópio e zero gore), rádio da Central 192, contador `0 → 16.037`, `+94,7%` garupas e `7 em cada 10`.
4. **PR 4 — `dados/escala-onibus`:**
   - Adiciona `content/cenas/escala.yaml` e `src/cenas/escala.js`.
   - Entrega a matriz `72 : 1` animada no scroll com abas (`SAMU 72:1`, `Hospitais 67:1`, `Mortes 244 vs 6`) e a nota de transparência sobre a invisibilidade do ônibus nos relatórios da CTTU.
5. **PR 5 — `cena/despertar-onibus`:**
   - Adiciona `content/cenas/onibus.yaml`, `src/cenas/onibus.js` e `public/images/noite/c3-amanhecer-onibus.jpg` / `c5-interior-onibus.jpg`.
   - Entrega o despertar no amanhecer, o ônibus articulado recolhendo os pontos dispersos na faixa exclusiva, o risco animado em _“Eu tenho que chegar”_ e o fechamento _“Nós temos que chegar”_ (`1,3 milhão` de passageiros/dia).

> **Observação para produção na `main`:** na hora de abrir os PRs para a `main`, remova apenas a barra flutuante de teste (`src/caminhos.js` e `#caminhoBarra`) e fixe o CSS do único caminho escolhido pelo grupo — todo o resto do código (`content/cenas/*.yaml`, `src/cenas/*.js`, `public/images/noite/`) já está no formato exato da `main`.

---

## 3. Recomendação para a Escolha Final

- Se quiser **máxima facilidade de manutenção em grupo e máxima limpeza no celular `390px`**: escolha o **Caminho 03 · Atos de Câmera** (ou combine o **Ato I com o painel discreto do Caminho 01**).
- Se quiser **o maior impacto autoral/narrativo na apresentação para os professores**: escolha o **Caminho 04 · Rebobinar Trajeto**, que fecha o arco emocional da 1ª pessoa (_acordar na solução_) com a tese contrafactual exata da pesquisa (_Moto × Ônibus_).
