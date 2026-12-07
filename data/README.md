# Dados

Registro de onde veio cada número da matéria. Nada aqui roda no site: os números entram no texto e nas cenas à mão, já fechados. Esta pasta existe para que qualquer pessoa consiga refazer a conta e conferir.

Os dados e as análises do grupo ficam no Drive, na [pasta Dados](https://drive.google.com/drive/folders/1ODdvFTNUjfKIcPkX-EIvWSQftWTSh44a), aberta para leitura:

- `Dados brutos`: as fontes listadas abaixo.
- `Dados analisados`: a análise do grupo. A versão final (`TRABALHO_ANALISADO_COMPARADO_v3.docx`) traz cada número da matéria com a fonte e a página. A versão anterior (`TRABALHO_ANALISADO_COMPARADO_v2`) tem a conferência detalhada entre as fontes e os erros dos relatórios oficiais.

Aqui no repositório ficam só este índice e, em `scripts/`, os scripts de extração. Para rodar um script, baixe os arquivos do Drive para `data/raw/`, que fica fora do Git.

## Regras

- Todo script começa com um cabeçalho dizendo a fonte, a URL, a data do download, o que ele calcula e como rodar.
- Notebook é commitado sem as saídas das células (no Jupyter: _Clear All Outputs_ antes de salvar).
- Rodar o mesmo script com o mesmo arquivo de `raw/` dá o mesmo resultado.
- Dependências do Python ficam em `requirements.txt`, nesta pasta, criado junto com o primeiro script.
- Arquivo novo usado por um script entra no Drive e na tabela abaixo.

## Fontes

Ficam em `Dados brutos`, no Drive, menos os marcados como "não está na pasta". A sigla é a usada na análise.

| Sigla       | Arquivo                                                                        | Quem produziu                                     | Subpasta no Drive           |
| ----------- | ------------------------------------------------------------------------------ | ------------------------------------------------- | --------------------------- |
| CSV17–CSV24 | `2017.csv` a `2024.csv` (sinistros de trânsito, um por ano) e `metadados.json` | CTTU, [dados abertos do Recife][acidentes]        | CTTU - DADOS ABERTOS        |
| —           | Listas de equipamentos de monitoramento, de fiscalização e de semáforos (CSV)  | CTTU, dados abertos do Recife                     | CTTU - DADOS ABERTOS        |
| —           | Relatório anual de sinistros de trânsito, dados de 2017–2020 e de 2021 (PDF)   | CTTU                                              | CTTU - DADOS CONSOLIDADOS   |
| R22         | Relatório anual de sinistros de trânsito, dados de 2022 (PDF)                  | CTTU                                              | CTTU - DADOS CONSOLIDADOS   |
| R23         | Relatório anual de segurança viária 2023 (PDF)                                 | CTTU                                              | CTTU - DADOS CONSOLIDADOS   |
| R24         | Relatório anual de vítimas de trânsito 2024 (PDF)                              | CTTU                                              | CTTU - DADOS CONSOLIDADOS   |
| MA          | Relatório preliminar Maio Amarelo 2026 (PDF)                                   | CTTU / Prefeitura do Recife                       | CTTU - DADOS CONSOLIDADOS   |
| C22         | `boletim-compat-2022.pdf`                                                      | COMPAT (mortes de 2022)                           | COMPAT - DADOS CONSOLIDADOS |
| C23         | `boletim-compat-1-2023.pdf`                                                    | COMPAT, com dados do SINATT (hospitais, 2023)     | COMPAT - DADOS CONSOLIDADOS |
| C24         | `boletim-do-COMPAT-no-01_2024.pdf`                                             | COMPAT, com dados do SINATT (hospitais, 2024)     | COMPAT - DADOS CONSOLIDADOS |
| SIN         | Informes SINATT edição especial motociclista, 2023 a 2026 (PDF)                | Secretaria Estadual de Saúde (Pernambuco inteiro) | SINATT - DADOS CONSOLIDADOS |
| FF          | `FERIDOS E FATAIS RECIFE 2021-2025.pdf`                                        | Gestão de dados (bases SAMU e COMPAT/SDS)         | raiz de Dados brutos        |
| SEN         | Frota por município e tipo, dez. 2022, dez. 2023 e dez. 2025 (XLS/XLSX)        | SENATRAN                                          | raiz de Dados brutos        |
| ONB         | `ONIBUS_VITIMAS_POR_ANO_E_BASE 2021 - 2026.xlsx`                               | Bases USIATT/CTTU (feridos) e SDS/COMPAT (mortes) | não está na pasta           |
| USI         | Tabela de vítimas levadas pelo SAMU às três USIATT do Recife                   | SDS / SINATT, enviada ao grupo                    | não está na pasta           |

[acidentes]: http://dados.recife.pe.gov.br/dataset/acidentes-de-transito-com-e-sem-vitimas

## Números usados na matéria

Até a matéria fechar, a referência é a seção 1 da versão final da análise, no Drive. Quando um número entrar no texto, registre aqui.

| Número                                                                                                     | Onde aparece         | Fonte                                           |
| ---------------------------------------------------------------------------------------------------------- | -------------------- | ----------------------------------------------- |
| Motociclistas feridos: 2.985 / 3.933 / 4.887 / 4.232 (2022–2025)                                           | Dados, cena 04       | FF p. 12 (SAMU)                                 |
| Motociclistas mortos: 39 / 68 / 65 / 72                                                                    | Dados, cena 04       | FF p. 5 (COMPAT/SDS)                            |
| Motociclistas feridos, pilotos: 2.301 / 2.981 / 3.620 / 3.107; garupas: 532 / 826 / 1.109 / 1.036          | Dados, cenas 03 e 05 | FF p. 13 (SAMU)                                 |
| Vítimas fatais por sexo e por faixa etária (2025: 117 homens e 22 mulheres; 32 de 20–29 anos)              | Dados, cena 06       | FF p. 6–7 (COMPAT/SDS)                          |
| Av. Antônio de Góes: 6 faixas, 1 exclusiva do transporte público, que leva 5× mais pessoas que as outras 5 | Dados, cena 08       | Entrevista de Gustavo Sales (sem base de dados) |
