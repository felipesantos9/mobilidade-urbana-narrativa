# Da história aos dados: transições

Arquivo de teste: **`transicoes-historia-dados.html`**. Ele reúne as duas partes num arquivo só, para refinar cada uma separadamente e testar a passagem entre elas. Abre direto no navegador, sem `npm run dev`. Para abrir numa transição específica, use `?transicao=corte|zoom|registro|ancoras`. A barra de transições fica recolhida no botão **"Transições I → II"**, no canto superior direito, para não cobrir o protótipo.

## Estrutura

| Bloco                   | Origem                                                                                     | O que entra                                                                           |
| ----------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| **Parte I: a história** | Protótipo de alta fidelidade dos designers (`projetao mobilidade - site versao nova.html`) | Atos 1 a 5: moto, tela 192, números, reflexão, ônibus e a fala final do Gustavo Sales |
| **Transição I → II**    | Nova, com 4 alternativas                                                                   | Só a escolhida entra no scroll                                                        |
| **Parte II: os dados**  | Versão 4 do `scrollytelling-dinamico.html` (Noite de Plantão), cenas 2 a 5                 | II.1 Frota, II.2 Impacto e 192, II.3 Moto × ônibus, II.4 Coletivo                     |

O texto e o motor das duas partes não mudaram. As mudanças foram só estas:

- **Protótipo:** as classes `.pin` e `.cena` viraram `.h-pin` e `.h-cena`, porque a v4 também usa `.pin`. O JS do protótipo acompanha a troca.
- **Versão 4:** a cena 1 (192) saiu, porque o 192 agora é o Ato 2 do protótipo. O tema ficou fixo em Noite de Plantão, e as cenas foram renumeradas de II.1 a II.4.
- **Junção:** o encerramento do protótipo (`#fim`) é claro (osso). Toda transição começa nessa mesma cor e escurece, então não há emenda seca entre o fundo claro e o escuro.

## As 4 transições implementadas

| #      | Nome                    | O que acontece no scroll                                                                                                                                                                                | Ponto forte                                                                                 | Risco / atenção                                                                                   |
| ------ | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| **01** | Corte seco              | A última frase do Gustavo ("o transporte público é a solução do trânsito") fica no fundo claro. A tela escurece e entra a cartela "Parte II · Os dados por trás da história", com o índice II.1 a II.4. | É a mais simples e modular. Cada parte pode ser refinada sem mexer na outra.                | É a que menos costura as partes. O corte precisa parecer intencional, como num documentário.      |
| **02** | De uma para 218.501     | A câmera se afasta da moto do Ato 1 (um ponto vermelho) até mostrar a frota inteira. O contador vai de 1 a 218.501.                                                                                     | Mostra o argumento central: o caso individual também é um padrão.                           | A escala dos pontos é ilustrativa, e o rodapé informa quantas motos cada ponto representa.        |
| **03** | A chamada vira registro | A tela 192 do Ato 2 vira uma ficha genérica da central de regulação, que se preenche e entra numa pilha de registros. O contador vai de 1 a 16.037.                                                     | Usa o 192, o motivo visual mais forte do protótipo, e explica de onde vêm os dados.         | O 16.037 aparece de novo em II.2, e o protótipo já fala em "mais de 16 mil".                      |
| **04** | Ecos das entrevistas    | Quatro falas reais do Gustavo e do Petrus são sublinhadas uma a uma. Cada trecho marcado revela o dado que o mede, com link para a cena da Parte II.                                                    | Os dados respondem aos entrevistados, e a lista funciona como sumário clicável da Parte II. | Repete falas que o leitor acabou de ler. Para funcionar como eco, os trechos precisam ser curtos. |

Falas usadas na transição 04, transcritas do protótipo:

- "sociedade centrada na motocicleta" (Gustavo) → II.1
- "O para-choque da moto é o corpo do condutor" (Petrus) → II.2
- "muito menor do que em motos" (Petrus) → II.3
- "o transporte público é a solução do trânsito" (Gustavo) → II.4

## Outras ideias de transição (ainda não implementadas)

| Ideia                           | Como seria                                                                                                                                   | Por que considerar                                                                                   |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| **A tela se abre**              | A moldura de celular 9:19,5 do protótipo se alarga com o scroll até ocupar a largura toda, quando começam os dados.                          | Traduz o "do pessoal para o panorama" no próprio formato. Combina com qualquer uma das 4 transições. |
| **Linha 192, próximas paradas** | O letreiro "LINHA 192" do ônibus do Ato 4 vira um painel de parada que lista os capítulos da Parte II como próximas paradas.                 | Reaproveita um detalhe que já está no protótipo e transforma o sumário em itinerário.                |
| **Volta ao guidão**             | A visão em 1ª pessoa do Ato 1 encolhe e vira a moto vista de cima no corredor da cena II.1 (match cut).                                      | É a costura visual mais direta entre as duas partes.                                                 |
| **A pergunta volta**            | A frase do Ato 3, "E se esse cenário fosse diferente?", reaparece em tela cheia e é respondida: "Os números mostram o tamanho da diferença". | Usa um recurso narrativo que o protótipo já criou, sem inventar nada novo.                           |
| **Caderno de apuração**         | A fala final vira uma folha de anotações em que as fontes (SAMU, COMPAT, CTTU, SENATRAN, Grande Recife) são carimbadas antes dos gráficos.   | Deixa a metodologia explícita para a banca e prepara o tom analítico da Parte II.                    |
| **Escolha do leitor**           | No fim da história, dois botões: "Ver os dados" ou "Ir para o fim".                                                                          | Dá controle ao leitor, mas quebra a linearidade do scroll. Avaliar com os professores.               |

## Fica para o refinamento das partes

- **Dados repetidos:** o protótipo já mostra +20,4%, mais de 16 mil feridos, +84,6%, 7 em cada 10 e o gráfico do ônibus. A Parte II repete boa parte disso.
- **Números divergentes:** frota de 218.500 no protótipo contra 218.501 na v4, com fontes diferentes (SAMU/COMPAT contra SENATRAN). O protótipo diz que as mortes de ônibus são "cerca de 57 vezes menores", e a v4 usa 244 contra 6 (≈ 41:1). Quem decide é a equipe de dados.
- **Imagens do protótipo:** `moto.jpg`, `onibus.jpg`, `gustavo.png` e `petrus.png` não estão no repositório. Colocadas ao lado do HTML, elas aparecem. Sem elas, ficam os fundos e avatares provisórios do próprio protótipo.
- **Validação visual (PENDENTE):** celular, zoom e movimento reduzido. Nada foi conferido no navegador.

## Validação feita

- `node --check` nos dois scripts do HTML (protótipo e v4 com as transições): ok.
- Smoke test com DOM simulado, executando as 4 transições com movimento completo e reduzido: ok, sem exceções.
- Todos os `id` usados pelos scripts existem no HTML, e não há `id` duplicado. As exceções são `mn` e `mp`, que o protótipo cria em tempo de execução no modo `?ajuste`.
- `npm run lint`, `npm run format:check` e `npm run build`: ok (Node 24.16, dentro de `engines >=22`).
