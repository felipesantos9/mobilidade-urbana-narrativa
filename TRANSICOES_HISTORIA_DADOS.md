# Da história aos dados: 4 transições

Arquivo de teste: **`transicoes-historia-dados.html`**. Ele é autocontido: abra direto no navegador, sem `npm run dev`. Dá para abrir já numa transição com `?transicao=corte|zoom|registro|ancoras`.

## Estrutura

A ordem é fixa: primeiro a história, depois os dados.

| Bloco                               | Origem                                                                                                          | Cenas                                                      |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| **Parte I: história e entrevistas** | Narrativa da `main` (abertura `192` / "Vamos ver onde essa história começa", de `content/cenas/abertura.yaml`)  | I · 192, I.1 Relato (3 trechos), I.2 Entrevistas (3 falas) |
| **Transição I → II**                | Nova, com 4 alternativas na barra do topo                                                                       | Uma seção por alternativa; só a escolhida entra no scroll  |
| **Parte II: análise de dados**      | Versão 4 do `scrollytelling-dinamico.html` (Noite de Plantão), cenas 2 a 5, com o mesmo motor e os mesmos dados | II.1 Frota, II.2 Impacto e 192, II.3 72 : 1, II.4 Coletivo |

A Parte II não foi redesenhada: o markup, o CSS e a coreografia de scroll são os da versão 4. As mudanças foram o tema fixo em Noite de Plantão, a renumeração das cenas (II.1 a II.4) e o HUD, que agora mostra Parte I, a transição escolhida e a Parte II.

## As 4 transições

| #      | Nome                    | O que acontece no scroll                                                                                                                                             | Ponto forte                                                                                      | Risco / atenção                                                                               |
| ------ | ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| **01** | Corte seco              | A última frase do relato some, a tela escurece e aparece uma cartela "Parte II · O que os dados do Recife mostram" com o índice II.1 a II.4.                         | É a mais simples e modular: as duas partes podem ser feitas por pessoas diferentes sem conflito. | É a que menos costura as partes. O corte precisa parecer intencional, como um documentário.   |
| **02** | De uma para 218.501     | A câmera se afasta da moto da história (um ponto vermelho) até mostrar a frota inteira. O contador vai de 1 a 218.501.                                               | Mostra o argumento central da passagem: o caso individual também é um padrão.                    | A escala dos pontos é ilustrativa (o rodapé informa quantas motos cada ponto representa).     |
| **03** | A chamada vira registro | O 192 que fecha o relato vira uma ficha da central de regulação, que se preenche e entra numa pilha de registros. O contador vai de 1 a 16.037 atendimentos do SAMU. | Usa o 192, motivo central da `main`, como ponte. Explica de onde vêm os dados.                   | A ficha é ilustrativa e genérica (sem nome ou data). O número 16.037 aparece de novo em II.2. |
| **04** | Fala sublinhada         | Um trecho da entrevista tem palavras-âncora (moto, garupa, 192, ônibus). Cada uma é marcada e mostra o dado que a mede, com link para a cena da Parte II.            | Os dados respondem à fala da entrevista, e a lista vira um sumário clicável da Parte II.         | Depende de uma fala real que contenha essas palavras. Se a fala mudar, as âncoras mudam.      |

## Pendências (decisão da equipe)

- **PENDENTE · roteiro:** os 3 trechos do relato (I.1) e a última frase, que se repete na transição 01. Hoje estão como marcadores amarelos.
- **PENDENTE · entrevistas:** perfis e falas das 3 entrevistas (I.2) e o trecho usado na transição 04.
- **PENDENTE · escolha:** qual das 4 transições segue para a `main`. Também é possível combinar, por exemplo a 04 seguida da cartela da 01.
- **PENDENTE · validação visual:** celular `390px`, zoom e movimento reduzido. Nada foi conferido no navegador.

## Validação feita

- `node --check` no script extraído do HTML: ok.
- Smoke test com DOM simulado, executando as 4 transições com movimento completo e reduzido: ok, sem exceções.
- Todos os `id` referenciados no script existem no HTML, e não há `id` duplicado.
- `npm run lint`, `npm run format:check` e `npm run build`: ok (Node 24.16, dentro de `engines >=22`).
