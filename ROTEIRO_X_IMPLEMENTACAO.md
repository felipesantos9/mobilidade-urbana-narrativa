# Roteiro aprovado × `index.html` (antigo `historia-e-dados.html`)

Base: o Google Doc "TEXTOS MOBILIDADE URBANA E TRANSPORTE PÚBLICO" (aba "Preliminar"), lido em 04/12/2026. Ele foi comparado com o `historia-e-dados.html` deste branch.

**Pendências consolidadas em [`PENDENCIAS.md`](PENDENCIAS.md).**

**Atualização 2 (04/12/2026):** entraram os 8 trechos do Thiago, as descrições do INSS e a separação de "Diante disso…" e "E como é possível…". Conferência com o roteiro: todo o texto roteirizado está na página; fora do roteiro só fica o parágrafo da Alepe (decisão pendente). As linhas **FALTA** abaixo sobre esses trechos ficam como histórico.

**Atualização (04/12/2026):** os textos que **já existiam** na história foram trocados pelas versões do roteiro (narração, falas, cargos, card `w2`, destaques e fala final da Jackeline). Os itens marcados **FEITO** abaixo saíram desse ajuste. Os trechos que só existem no roteiro (Thiago, Cepam, TomTom, INSS e as falas 1 e 2 da Jackeline) continuam **FALTA**. O parágrafo da Alepe e o card `l1`, que não estão no roteiro, foram mantidos até sua decisão.

Os textos ficam em `_textos-roteiro.js`, a peça do gerador que monta `ATO1`, `ATO2`, `ATO4` e `FALA_FINAL`.

---

## 1. Fundos da história e movimento da moto (feito neste bloco)

| Item                 | Situação                                                                                                                                                                                                                                                           |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Fundo da moto        | `assets/historia/moto-pov-noite.jpg` (896×1200) nos Atos 1 e 2 (`#img-moto`, `#img-moto-2`)                                                                                                                                                                        |
| Fundo do ônibus      | `assets/historia/onibus-interior.jpg` (848×1264) nos Atos 3 e 4                                                                                                                                                                                                    |
| Como entram          | Embutidas uma vez no JS (`const FOTOS`, data URI) e aplicadas a todo `img[data-foto]`. O HTML continua abrindo sozinho no celular (≈ 1,47 MB)                                                                                                                      |
| Cards sobre o painel | `POS.wE` e `POS.wD` passaram para `x 31 / 69`, `y 76`, `w 40`. Na caixa 9:19,5 a foto aparece de x 19% a 81%, e os mostradores ficam nesses pontos                                                                                                                 |
| Movimento (Ato 1)    | A foto dá zoom a partir do ponto de fuga da avenida (50%, 47%). Uma cópia recortada nos mostradores e no guidão fica parada por cima. Há também balanço lateral leve, vibração do painel e rajadas que crescem com a velocidade da rolagem e somem quando ela para |
| Movimento reduzido   | Com `prefers-reduced-motion`, sobra só um zoom lento, sem balanço, vibração ou rajadas                                                                                                                                                                             |
| Queda                | Igual ao protótipo (tremor, giro de 45°, flash e escurecimento)                                                                                                                                                                                                    |

**O que observei nas imagens** (decisão de vocês):

- **Moto:** há uma fachada com a marca **7-Eleven** à direita (x ≈ 76–87% da foto), parcialmente visível no recorte do celular. A rede não existe no Recife.
- **Moto:** o conta-giros tem texto sem sentido ("v608 win"). Os prompts da seção 5 corrigem os dois pontos.
- **Ônibus:** a imagem é diurna, em traço de anime, enquanto a moto é noturna e realista. Mantive a imagem sem filtro, porque a luz do dia pode ler como "o cenário diferente" do Ato 3. Escurecê-la é uma linha de CSS. A coerência de estilo entre as duas fica `PENDENTE` de decisão visual.
- **Limite do movimento com uma foto só:** o zoom mexe a cena inteira de uma vez. Carros, prédios e a faixa central não se deslocam em velocidades diferentes. Isso só fica convincente com as camadas da seção 5.

---

## 2. Roteiro × implementação

Legenda: **OK** = igual ou equivalente; **FEITO** = ajustado ao roteiro em 04/12; **AJUSTAR** = existe, mas o texto ou o número difere do roteiro; **FALTA** = não existe na página.

### 2.1 Estrutura de páginas

| Roteiro                                                                        | Página atual                                              | Situação                                                                                                                               |
| ------------------------------------------------------------------------------ | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| "Página inicial com imagem de fundo que pode ser uma rua" + abertura do Thiago | Não existe: a página começa direto no POV da moto (Ato 1) | **FALTA**: nova cena antes do Ato 1                                                                                                    |
| "Página normal da moto"                                                        | Ato 1 (`#s1`)                                             | OK                                                                                                                                     |
| "Página inicial do 192"                                                        | Ato 2, tela 192 (`#s2`)                                   | OK                                                                                                                                     |
| "Página 'E se esse cenário fosse diferente?'"                                  | Ato 3, Reflexão (`#s4`), só com a frase                   | **AJUSTAR**: falta o parágrafo "E se, em vez de termos um trânsito centrado…"                                                          |
| Parte do ônibus (gráfico dentro do ônibus)                                     | Ato 4 (`#s5`)                                             | OK na estrutura; textos na 2.3                                                                                                         |
| "Página de encerramento, com destaque para fala interativa"                    | Ato 5 (`#fim`), com a fala do Gustavo                     | **AJUSTADO**: a fala final da Jackeline está no ônibus, e a história termina numa tela no padrão do 192 que leva aos dados — `d925f3e` |

### 2.2 Personagem e entrevistados

| Item                                       | Situação                                                                                                                                                             |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Thiago Castro** (fio narrativo inteiro)  | **FALTA**. São 6 trechos: abertura, trajeto de 4 ônibus/2 h, decisão (20 min), cuidados e percepção de perigo, desatenção dos motoristas, conclusão ("Para Thiago…") |
| **Gustavo Sales**                          | Existe. Cargo OK                                                                                                                                                     |
| **Petrus Moura**                           | **FEITO**: cargo como no roteiro                                                                                                                                     |
| **Jackeline Diniz**, coordenadora do Cepam | **PARCIAL**: retrato e fala final entraram; faltam as falas 1 e 2 (itens 19 e 21)                                                                                    |
| Retratos `gustavo.png` e `petrus.png`      | **FEITO**: `assets/historia/gustavo.png`, `petrus.png` e `jackeline.png`, embutidos no HTML                                                                          |

### 2.3 Texto, trecho a trecho (na ordem do roteiro)

| #   | Trecho do roteiro                                                         | Página atual                                                                          | Situação                                                                                              |
| --- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 1   | Abertura do Thiago ("Todos os dias, Thiago Castro sai de casa…")          | Ato 1 abre com "Todos os dias, recifenses saem de casa…"                              | **FALTA** (texto novo)                                                                                |
| 2   | Frota 181.507 → **218.501**, fonte **Senatran**                           | 181.507 → **218.500**, fonte **Samu/Compat**                                          | **FEITO** (texto do roteiro aplicado)                                                                 |
| 3   | "Não pode ser explicado apenas pela preferência…"                         | Igual                                                                                 | OK                                                                                                    |
| 4   | Fala Gustavo 1 (objeções: tarifa, tempo, segurança)                       | Versão longa ("por conta do aumento do custo do combustível…")                        | **FEITO** (texto do roteiro aplicado)                                                                 |
| 5   | Thiago: Alto da Bondade → UFRPE, 4 ônibus, 2 h; moto em 20 min            | —                                                                                     | **FALTA**                                                                                             |
| 6   | CTTU R23: "um dos fatores… especificamente de um ano para o outro"        | "a prefeitura relacionou o crescimento… à evasão"                                     | **FEITO** (texto do roteiro aplicado)                                                                 |
| 7   | Fala Gustavo 2 (porta a porta)                                            | Versão longa                                                                          | **FEITO** (texto do roteiro aplicado)                                                                 |
| 8   | Thiago: "o ônibus virou sinônimo de desgaste…"                            | —                                                                                     | **FALTA**                                                                                             |
| 9   | "Nela, o corpo do condutor e do passageiro está vulnerável…"              | Versão longa ("não há uma estrutura de cabine…")                                      | **FEITO** (texto do roteiro aplicado)                                                                 |
| 10  | Fala Petrus 1 ("O para-choque da moto…")                                  | Versão longa                                                                          | **FEITO** (texto do roteiro aplicado)                                                                 |
| 11  | Samu: **16.037** atendimentos                                             | "mais de 16 mil"                                                                      | **FEITO** (texto do roteiro aplicado)                                                                 |
| 12  | Fala Gustavo 3 ("Quando uma pessoa sai de casa…")                         | Igual                                                                                 | **FEITO** (agora depois do texto do Samu, na ordem do roteiro)                                        |
| 13  | Thiago: cuidados, fechadas bruscas                                        | —                                                                                     | **FALTA**                                                                                             |
| 14  | Mortes 39 → 72 (Compat)                                                   | Igual                                                                                 | **FEITO** (39 e 72 em destaque)                                                                       |
| 15  | Fala Petrus 2 (custo, 80% ≥ 72 h)                                         | Uma fala longa que junta 15 e 17                                                      | **FEITO** (fala própria, texto do roteiro)                                                            |
| 16  | HR e HGV: 95%, 7 em cada 10, 4 em cada 10 (Sinatt)                        | Igual (só "segundo dados do" × "conforme o")                                          | **FEITO** (texto do roteiro; 7 em 10 e 4 em 10 em destaque)                                           |
| 17  | Fala Petrus 3 (vagas na tomografia, bloco e UTI; fisioterapia)            | Dentro da fala longa do item 15                                                       | **FEITO** (fala própria, texto do roteiro)                                                            |
| 18  | Cepam: motociclistas "não são os vilões"                                  | —                                                                                     | **FEITO** (texto do roteiro) — `d925f3e`                                                              |
| 19  | Fala Jackeline 1 (aplicativo de entrega)                                  | —                                                                                     | **FEITO** (texto do roteiro) — `d925f3e`                                                              |
| 20  | CTTU: excesso de velocidade; TomTom: "pior trânsito do Brasil"            | —                                                                                     | **FEITO** (texto do roteiro, com card w5 TomTom) — `d925f3e`                                          |
| 21  | Fala Jackeline 2 (conduta)                                                | —                                                                                     | **FEITO** (texto do roteiro) — `d925f3e`                                                              |
| 22  | Thiago: desatenção dos motoristas; ônibus sem espaço delimitado           | —                                                                                     | **FALTA**                                                                                             |
| 23  | "E se, em vez de termos um trânsito centrado…"                            | Só a frase "E se esse cenário fosse diferente?"                                       | **FALTA** o parágrafo                                                                                 |
| 24  | Fala Gustavo 4 (faixas exclusivas, Antônio de Góes, **no Pina**)          | Versão longa                                                                          | **FEITO** (texto do roteiro aplicado)                                                                 |
| 25  | 121 feridos e 6 mortos no coletivo (CTTU; SDS-PE e Compat)                | Igual em conteúdo ("acidentes" × "sinistros")                                         | **FEITO** (texto do roteiro)                                                                          |
| 26  | Feridos **quase 132×** menores; mortes **≈ 40,7×** menores                | "quase **oito** vezes" e "cerca de **57** vezes"                                      | **FEITO** (132× e 40,7×, com parágrafo próprio)                                                       |
| 27  | Estrutura do ônibus ("estrutura em gaiola…")                              | Outra redação ("imitam, inclusive, um cômodo") misturada com a lista de investimentos | **FEITO** (texto do roteiro aplicado)                                                                 |
| 28  | Fala Petrus 4 ("O volume de acidentados…")                                | Versão longa                                                                          | **FEITO** (texto do roteiro aplicado)                                                                 |
| 29  | INSS: 3 benefícios (auxílio temporário, auxílio-acidente, aposentadoria)  | —                                                                                     | **FALTA**                                                                                             |
| 30  | "Diante disso…" e "E como é possível…"                                    | —                                                                                     | **FALTA**                                                                                             |
| 31  | Jackeline: educação, fiscalização e legislação; investimentos no coletivo | Parte da lista de investimentos está no item 27                                       | **FALTA** (texto novo)                                                                                |
| 32  | "Para Thiago, isso já é um fato…"                                         | —                                                                                     | **FALTA**                                                                                             |
| 33  | Encerramento: fala final da **Jackeline**                                 | Fala final do **Gustavo** ("A modernização…")                                         | **FEITO**: fala da Jackeline como última fala do ônibus, dividida como as outras (≈ 44 + 21 palavras) |

**Está na página, mas não está no roteiro aprovado** (sair ou ficar é decisão de vocês):

- **Ato 4:** o parágrafo da audiência na Alepe (750 mil → 1,3 milhão de passageiros). Ele também abre a cena 10 da Parte 2.
- **Card `l1`:** +34,62% na frota de ônibus (6.655 → 8.959, Senatran).
- **Card `w2`:** +9,33% em dois anos (CTTU). No lugar dele, o roteiro pede **+6,07%** (2.5).
- **Fala final do Gustavo** ("A modernização, reestruturação…").

### 2.4 Dados que o roteiro manda pôr "no guidão da moto"

| Dado do roteiro                                              | Página atual                                                            | Situação                                                     |
| ------------------------------------------------------------ | ----------------------------------------------------------------------- | ------------------------------------------------------------ |
| +20,38% na frota de duas rodas (Senatran)                    | Card `w1` removido no commit `81b6889` porque a Parte 2 mostra o número | **FEITO**: card `w1` de volta (Senatran) — `d925f3e`         |
| +6,07% de 2022 (181.507) para 2023 (192.532) (Senatran)      | No lugar, card `w2` com +9,33% (CTTU)                                   | **FEITO**: card `w2` com +6,07%, 181.507 → 192.532, Senatran |
| +41,8% feridos, de 2.985 para 4.232 (Samu)                   | Card `w3` removido no `81b6889`                                         | **FEITO**: card `w3` de volta — `d925f3e`                    |
| +84,6% mortes; 244 em quatro anos (Compat)                   | Card `w4` removido no `81b6889`                                         | **FEITO**: card `w4` de volta — `d925f3e`                    |
| 64,7% de congestionamento, ≈ 130 h perdidas por ano (TomTom) | —                                                                       | **FEITO**: card `w5` — `d925f3e`                             |

> **Decisão sua:** a remoção de `w1`/`w3`/`w4` seguiu o seu pedido de tirar repetições entre as partes, mas o roteiro aprovado pede esses três números no guidão.
>
> - **Voltar com os cards:** devolve `w1`, `w3` e `w4` em `WDEF`. Os números se repetem na Parte 2, que então aprofunda o mesmo dado.
> - **Manter fora:** a história desobedece o roteiro nesses três pontos.

### 2.5 Pedidos de destaque e gráfico do roteiro

| Pedido                                                                                                                             | Situação                                                            |
| ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| "Colocar os números em cor diferente e com o corpo de texto um pouco maior": 181.507/218.501; 39/72; "7 em cada 10"/"4 em cada 10" | **FEITO**: `<strong class="destaque">` em `--accent`, 1,15× o corpo |
| "Gráfico de barras dentro do ônibus" (feridos 41/22/25/33; mortos 3/3/0/0)                                                         | OK: card `l2` (`GRAFICO`), com os mesmos valores                    |

---

## 3. Validação dos dados da Parte 2

**O que foi checado:** a conta de cada número, a consistência entre números relacionados e o cruzamento com o roteiro aprovado.

**O que não foi checado:** as fontes primárias (Senatran, Samu, Compat, CTTU, Sinatt, USIATT, TomTom) e o `TRABALHO_ANALISADO_COMPARADO_v3.docx` citado no rodapé da Parte 2. Abrir o documento no Drive é acesso externo e fica `PENDENTE` da sua autorização.

### 3.1 Bate com o roteiro e com a conta

| Dado na Parte 2                                       | Conta                      | Roteiro                            |
| ----------------------------------------------------- | -------------------------- | ---------------------------------- |
| Frota 181.507 → 218.501 (+20,4%)                      | +20,38% ✓                  | Igual ✓ (Senatran)                 |
| CTTU R23: "evasão dos usuários de transporte público" | —                          | Igual ✓                            |
| 16.037 motociclistas feridos, +41,8%                  | 2.985 → 4.232 = +41,78% ✓  | Igual ✓                            |
| 244 mortes; 39 → 72 (+84,6%)                          | +84,62% ✓; 2023+2024 = 133 | Igual ✓                            |
| Mortes moto × ônibus 244 vs 6 (41 : 1)                | 40,67 ✓                    | "cerca de 40,7 vezes" ✓            |
| 6 mortes no coletivo, 0 em 2024 e 2025                | 3+3+0+0 = 6 ✓              | Tabela do roteiro ✓                |
| Hospitais 2024: 71,7% motociclistas                   | —                          | "cerca de 7 em cada 10" (Sinatt) ✓ |

### 3.2 Correto na conta, mas a redação ou o arredondamento precisa de ajuste

| Ponto                                                                       | Problema                                                                                                                             | Sugestão                                                                  |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| Cena 08: "7 em cada 10 **feridos no trânsito do Recife** são motociclistas" | O roteiro e o Sinatt limitam o dado às **vítimas atendidas no HR e no HGV** (95% dos atendimentos). A frase da Parte 2 generaliza    | "7 em cada 10 feridos atendidos no HR e no HGV são motociclistas"         |
| Cena 09: "Hospitais 2024 (67 : 1)"                                          | 71,7 / 1,06 = 67,6, que arredonda para **68 : 1** (≈1.754 / ≈26 = 67,5)                                                              | Usar 68 : 1 ou "≈ 67 : 1", conforme a regra da equipe                     |
| Roteiro: feridos "**quase 132** vezes menor"                                | 16.037 / 121 = **132,5**, ou seja, mais de 132. "Quase 132" fica abaixo do valor                                                     | "cerca de 132 vezes" (ajuste no roteiro, não na Parte 2)                  |
| Comparação 16.037 × 121                                                     | Mistura bases: **Samu** para a moto e **CTTU** para o ônibus. A própria cena 09 diz que a CTTU soma ocupantes de ônibus aos de carro | A equipe de dados precisa confirmar de onde vem o 121 (CTTU "preliminar") |

### 3.3 Está na Parte 2, mas não está no roteiro: pertinência para o projeto

Critério: o dado **reforça a tese do roteiro** (crescimento da moto ligado à fragilidade do coletivo, custo humano e de saúde, coletivo como alternativa mais segura)? E ele **pode ser defendido** (base clara, mesma unidade de comparação)? Nenhuma fonte primária foi reaberta (ver 3.4).

| Dado na Parte 2 (cena)                                                              | Conta                    | Pertinência                                                                                                                                                                                                                 | Recomendação                                                                                                                                         |
| ----------------------------------------------------------------------------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Garupas feridos** 532 → 1.036 (+94,7%); condutores +35% (07 e 08)                 | +94,74% ✓; +35% sem base | **Alta.** O roteiro fala do "corpo do condutor e do passageiro" vulnerável, e o dado mostra que o passageiro é quem mais cresce entre os feridos. É um achado próprio da Parte 2                                            | **Manter.** Conferir o +35% e os valores absolutos de condutores na fonte (SAMU, "FF p. 13")                                                         |
| **Automóveis −0,8%** no mesmo período (07)                                          | sem base                 | **Alta.** Mostra que a troca é por moto, e não uma motorização geral. Isso sustenta a "evasão do transporte público" (CTTU R23) que o roteiro cita                                                                          | **Manter.** Conferir o valor absoluto na Senatran                                                                                                    |
| **SAMU/USIATT 2025:** 2.173 motociclistas × 30 usuários de ônibus (72 : 1) (09)     | 72,4 ✓                   | **Alta, e metodologicamente melhor que o "132×" do roteiro:** compara moto e ônibus **na mesma base** (SAMU → USIATT), enquanto o roteiro cruza SAMU (16.037) com CTTU (121)                                                | **Manter.** Explicar na legenda que 2.173 são os **levados às unidades**, não os 4.232 atendimentos de 2025, para o leitor não estranhar a diferença |
| **Hospitais 2024:** 71,7% motociclistas × 1,06% usuários de ônibus (09)             | 67,6 : 1                 | **Alta.** É a origem do "7 em cada 10" do roteiro (Sinatt, HR e HGV) e acrescenta a contraparte do ônibus                                                                                                                   | **Manter.** Corrigir para 68 : 1 e trocar "hospitais sentinela" por "Hospital da Restauração e Getúlio Vargas", como no roteiro                      |
| **"Invisibilidade oficial":** a CTTU soma ocupantes de ônibus aos de carro (09)     | —                        | **Média-alta.** É um bom achado de método, mas **contradiz o roteiro**, que cita "dados preliminares da CTTU" com 121 feridos em ônibus                                                                                     | **Manter, ajustando:** "nos **relatórios anuais** da CTTU…". A equipe de dados precisa confirmar se os 121 vêm de pedido específico à CTTU           |
| **"Ainda falta o volume de viagens por modal…"** (09)                               | —                        | **Alta.** É uma ressalva honesta e protege a comparação moto × ônibus                                                                                                                                                       | **Manter**                                                                                                                                           |
| **Grande Recife na Alepe:** 750 mil → 1,3 milhão de passageiros/dia, 2023–2025 (10) | +73%                     | **Baixa e arriscada.** É uma declaração em audiência, não uma série de dados. Um aumento de 73% na demanda do ônibus **enfraquece a tese da evasão** (CTTU R23) que o roteiro sustenta, e o roteiro aprovado não usa o dado | **Tirar** da Parte 2 e da história (Ato 4), ou contextualizar (retomada pós-pandemia? mudança de contagem?) com fonte documental                     |
| **"No pós-pandemia, o hábito do transporte individual ficou"** (07)                 | —                        | **Baixa.** É uma afirmação interpretativa sem fonte. O roteiro explica o crescimento por tarifa, tempo, segurança, subsídio e evasão                                                                                        | **Reescrever** com o enquadramento do roteiro (ex.: "Entre 2022 e 2025, a frota de motos…"), sem atribuir causa à pandemia                           |
| **"A culpa não é de quem precisa se mover…"** (10)                                  | —                        | **Alta.** Repete a posição do Cepam e da Jackeline no roteiro ("não são os vilões")                                                                                                                                         | **Manter**                                                                                                                                           |

**Problemas de apresentação dos dados encontrados nesta revisão:**

- **Contador da frota (cena 07):**
  - O contador interpola em linha reta de 181.507 a 218.501 e mostra os rótulos "2022", "2023" e "2024" no caminho.
  - Os valores exibidos com o rótulo de 2023 (≈ 190.755 a 200.004) e de 2024 **não são dados reais**. O roteiro traz 2023 = **192.532**.
  - **Correção:** usar os valores reais por ano. Falta o de 2024 (`PENDENTE`). Até lá, mostrar só "2022 → 2025".
- **Siglas de fonte que o leitor não decifra:** "FF p. 12–13", "C23/C24", "R23 p. 17" e "ONB" (rodapés das cenas 07 a 09).
  - **Correção:** escrever o nome do documento por extenso, ou levar as siglas para uma nota de fontes no fim.
- **Escopo do "7 em cada 10" (cena 08):** ver 3.2.

### 3.4 O que esta validação não cobre

- Os números foram conferidos na conta e contra o roteiro aprovado. **As fontes primárias não foram reabertas**: Senatran, SAMU, Compat/SDS, Sinatt, USIATT, CTTU e o `TRABALHO_ANALISADO_COMPARADO_v3.docx` no Drive.
- Os valores sem base aqui (condutores +35%, automóveis −0,8%, 1.754/26, 2.173/30) dependem dessa conferência.

**Conclusão:**

- **Conferem com o roteiro e na conta:** os números centrais da Parte 2 (frota, Samu, Compat, 41 : 1 e 7 em 10).
- **Fora do roteiro e pertinentes, para manter com ajuste de redação:** garupas, automóveis, USIATT 72 : 1 e hospitais 68 : 1.
- **Pouco pertinentes ou arriscados:** o dado da Alepe e a frase do pós-pandemia.
- **Erros de apresentação a corrigir:** os anos intermediários do contador e o escopo do "7 em cada 10".

---

## 4. Dados e gráficos do roteiro que ainda não estão na Parte 2

| Dado do roteiro                                                                                         | Onde cabe na Parte 2                                                                                                                                                                        | O que falta para implementar                                     |
| ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| **TomTom 2025:** 64,7% de congestionamento, ≈ 130 h perdidas por ano no pico; "pior trânsito do Brasil" | **Cena 07 (corredor):** a cena já mostra a moto entre carros parados e tem o rótulo "Velocidade relativa". O índice entra como segundo contador ao lado da frota, ou na legenda do corredor | Ano e recorte exatos do levantamento TomTom (`PENDENTE`)         |
| **CTTU 2022–2025:** excesso de velocidade como principal motivo dos sinistros de moto                   | **Cena 07**, como fechamento do corredor ("e a velocidade é exigida"), ou **cena 08** antes do impacto                                                                                      | Percentual ou contagem: o roteiro não traz número (`PENDENTE`)   |
| **Frota 2022 → 2023:** 181.507 → 192.532 (+6,07%)                                                       | **Cena 07:** o contador para em 2023 com a citação da R23. Isso liga a evasão ao salto "de um ano para o outro", como diz o roteiro                                                         | Valor de 2024 para a série completa (`PENDENTE`)                 |
| **Samu por ano:** 2.985 (2022) → 4.232 (2025)                                                           | **Cena 08:** mini-série anual sob o 16.037                                                                                                                                                  | Valores de 2023 e 2024 (`PENDENTE`; a soma deles é 8.820)        |
| **Compat por ano:** 39 (2022) → 72 (2025)                                                               | **Cena 08:** mesma série das mortes                                                                                                                                                         | Valores de 2023 e 2024 (`PENDENTE`; a soma deles é 133)          |
| **4 em cada 10** internados por tempo prolongado; **95%** dos atendimentos no HR e no HGV               | **Cena 09**, recorte "Hospitais 2024": linha extra ou segundo bloco da matriz                                                                                                               | Pronto para entrar (dados do Sinatt já no roteiro)               |
| **Feridos moto × ônibus:** 16.037 × 121 (≈ 132 : 1)                                                     | **Cena 09:** novo item em `RECORTES` ("Feridos 2022–2025"), ao lado de "Mortes 2022–2025"                                                                                                   | Validar a mistura Samu × CTTU (3.2) antes                        |
| **Coletivo por ano** (feridos 41/22/25/33, mortos 3/3/0/0)                                              | Já está na história (`l2`). Na Parte 2, pode virar a legenda do recorte de mortes                                                                                                           | Decidir se repete (regra de repetição entre as partes)           |
| **Antônio de Góes (Pina):** 1 faixa exclusiva transporta 5× mais pessoas que as outras 5                | **Cena 10:** diagrama de 6 faixas (1 azul `--bus`, 5 em `--car`) com a proporção de pessoas. Usa a mesma linguagem do corredor da cena 07                                                   | A fonte é a fala do Gustavo (entrevista); rotular assim          |
| **INSS:** auxílio por incapacidade temporária, auxílio-acidente, aposentadoria por incapacidade         | **Cena 10** ou fechamento, como lista de "custo que continua depois do hospital"                                                                                                            | Não há números; é texto. Dados de custo do INSS ficam `PENDENTE` |
| **Tríade:** educação, fiscalização e legislação (Jackeline)                                             | **Cena 10:** o par "Eu tenho que chegar" / "Nós temos que chegar" já fala disso; a tríade pode virar a terceira linha                                                                       | Pronto para entrar (texto do roteiro)                            |

---

## 5. Prompts para o Gemini: fundo da moto em camadas

### 5.1 Como as camadas vão funcionar no código

Cada PNG entra como um `<img>` na caixa, todos com a mesma moldura de 896×1200. Cada camada tem um fator de profundidade. Quanto mais perto, mais ela cresce a partir do ponto de fuga (50%, 47%) conforme a rolagem: o céu quase não mexe, os prédios abrem para os lados, os carros vêm na direção da câmera e o painel fica fixo.

A faixa central passa a ser desenhada no código, com tracejado animado. Os ponteiros giram com a rolagem: o velocímetro sobe até a queda.

| Camada               | Arquivo sugerido                                    | Profundidade (zoom na rolagem) |
| -------------------- | --------------------------------------------------- | ------------------------------ |
| 0 · céu e horizonte  | `moto-0-ceu.png`                                    | 0,02                           |
| 1 · prédios esquerda | `moto-1-esquerda.png`                               | 0,18                           |
| 2 · prédios direita  | `moto-2-direita.png`                                | 0,18                           |
| 3 · pista            | `moto-3-pista.png`                                  | 0,30                           |
| 4 · carros           | `moto-4-carros.png`                                 | 0,45                           |
| 5 · farol            | `moto-5-farol.png`                                  | fixa, opacidade varia          |
| 6 · painel           | `moto-6-painel.png`                                 | fixa (vibração)                |
| 7 · ponteiros        | `moto-7a-velocimetro.png`, `moto-7b-contagiros.png` | fixos, giram                   |

### 5.2 Regras para todos os prompts

- Sempre anexe a imagem original (`moto-pov-noite.jpg`).
- Peça **a mesma moldura, o mesmo enquadramento e a mesma perspectiva** (3:4, 896×1200, ponto de fuga no centro, a cerca de 47% da altura).
- O Gemini não exporta transparência de forma confiável. Peça fundo **verde chapado `#00FF00`** e recorte depois (remove.bg, Photoshop ou `magick … -fuzz 12% -transparent "#00FF00"`).
- O farol (camada 5) é luz: peça fundo **preto puro `#000000`**, que o código mistura com `mix-blend-mode: screen`.
- Gere uma camada por vez, sempre a partir da original, e não a partir da camada anterior. Isso evita deriva de enquadramento.

### 5.3 Prompts (em inglês, que o modelo de imagem segue com mais fidelidade)

**0. Limpeza da imagem base** (antes das camadas)

```text
Edit the attached image. Keep the exact same framing, camera position, perspective, lighting and art style (night, first-person view from a motorcycle on a city avenue, 3:4, 896x1200).
1) Replace the "7-Eleven" storefront on the right building with a generic Brazilian neighborhood pharmacy facade with a plain green cross sign and NO brand name or readable text.
2) On the right gauge (tachometer), remove the nonsense text "v608 win" and leave only clean "x1000 r/min" in small type.
3) Keep everything else pixel-identical.
```

**1. Céu e horizonte (camada 0)**

```text
Using the attached image as the exact reference for framing and perspective (3:4, 896x1200), output ONLY the background: the night sky, clouds and the distant city skyline at the vanishing point. Paint plausible sky and distant buildings where the foreground buildings, cars, road and motorcycle currently are, so the frame is completely filled with sky and far skyline. No road, no cars, no motorcycle, no near buildings, no streetlights. Same colors and lighting as the original.
```

**2. Prédios da esquerda (camada 1)**

```text
Using the attached image as the exact reference for framing and perspective (3:4, 896x1200), keep ONLY the buildings, trees, streetlights and storefronts on the LEFT side of the avenue, from the left edge up to the curb line. Everything else (sky, right side, road, cars, motorcycle) must be replaced by a flat pure green background #00FF00. Extend the buildings slightly beyond the left edge and downward so there are no gaps when the layer is scaled up by 20%. Same lighting and style.
```

**3. Prédios da direita (camada 2)**

```text
Same as the previous request, but keep ONLY the buildings, power poles, wires, trees, streetlights and storefronts on the RIGHT side of the avenue (use a generic pharmacy facade, no brand names). Everything else is flat pure green #00FF00. Extend slightly beyond the right edge so there are no gaps when scaled up by 20%.
```

**4. Pista (camada 3)**

```text
Using the attached image as the exact reference for framing and perspective (3:4, 896x1200), output ONLY the asphalt road surface from the vanishing point down to the bottom edge, including cracks, puddle reflections and the warm headlight pool on the asphalt. REMOVE the dashed center line completely (it will be animated separately). Remove all cars and the motorcycle, inpainting the asphalt underneath. Sky and buildings become flat pure green #00FF00. Extend the road below the bottom edge so it can be scaled up 30% without gaps.
```

**5. Carros (camada 4)**

```text
Using the attached image as the exact reference for framing and perspective (3:4, 896x1200), keep ONLY the cars on the avenue with their red tail lights and light trails, in the same positions and sizes. Everything else (sky, buildings, road, motorcycle) is flat pure green #00FF00. Complete any car parts currently hidden behind the motorcycle mirrors or handlebar.
```

**6. Feixe do farol (camada 5)**

```text
Using the attached image as reference for perspective (3:4, 896x1200), output ONLY the warm yellow headlight beam of the motorcycle as soft volumetric light on a pure black #000000 background: a cone starting just above the dashboard and spreading onto the road toward the vanishing point. No road texture, no objects, only light.
```

**7. Painel e guidão (camada 6)**

```text
Using the attached image as the exact reference for framing and perspective (3:4, 896x1200), keep ONLY the motorcycle in the foreground: handlebar, gloves, both mirrors (with their reflections), the two gauges, the fuel tank and the ignition area. Remove BOTH gauge needles, leaving the dials clean with their numbers and glow. Fix the tachometer text to "x1000 r/min". Everything else (sky, buildings, road, cars) becomes flat pure green #00FF00.
```

**8. Ponteiros (camada 7, dois arquivos)**

```text
Draw a single orange-lit motorcycle gauge needle, matching the needles in the attached image (same color, glow and thickness), pointing straight UP, centered on a 400x400 canvas with the pivot exactly at the center of the canvas, on a flat pure green #00FF00 background. Nothing else.
```

(Gere uma vez para o velocímetro e outra para o conta-giros, se os ponteiros forem diferentes.)

**Opcional: ônibus no mesmo clima da moto**

```text
Edit the attached bus interior image. Keep the exact same framing, perspective, seats, poles and anime-like illustration style, but change the time to early night: dark blue sky outside the windows with city lights, warm interior ceiling lights, slightly desaturated blue seats, soft reflections on the floor. No people. 2:3, same resolution.
```

### 5.4 O que fazer com os PNGs

Coloque os arquivos em `assets/historia/camadas/` com os nomes da tabela 5.1. A ligação no código (fatores de profundidade, faixa animada e ponteiros) é o próximo bloco de implementação. A foto única de hoje continua como fallback enquanto as camadas não chegam.
