# Dados

Registro de onde veio cada número da matéria. Nada aqui roda no site: os números entram no texto e nas cenas à mão, já fechados. Esta pasta existe para que qualquer pessoa consiga refazer a conta e conferir.

```
raw/      arquivos baixados das fontes (CSV, GeoJSON, PDF). Fora do Git
scripts/  um script ou notebook por fonte, com a extração e o cálculo
saida/    tabelas pequenas já tratadas (CSV), com os números usados na matéria
```

## Regras

- Todo script começa com um cabeçalho dizendo a fonte, a URL, a data do download, o que ele calcula e como rodar.
- Notebook é commitado sem as saídas das células (no Jupyter: _Clear All Outputs_ antes de salvar).
- Rodar o mesmo script com o mesmo arquivo de `raw/` dá o mesmo resultado.
- Dependências do Python ficam em `requirements.txt`, nesta pasta, criado junto com o primeiro script.
- Arquivo em `raw/` não vai para o Git; anote na tabela abaixo para que dê para baixar de novo.

## Fontes

| Arquivo em `raw/` | Origem (URL) | Baixado em | Script |
| ----------------- | ------------ | ---------- | ------ |

## Números usados na matéria

| Número | Onde aparece | Saída ou fonte |
| ------ | ------------ | -------------- |
