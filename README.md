# Mobilidade Urbana

Scrollytelling sobre motos, o 192 e o transporte no Recife. Projeto da disciplina Narrativas Inovadoras com Dados na Comunicação Digital (UFPE, 2026.2).

https://mobilidade-urbana-narrativa.vercel.app/

## Rodar localmente

Requer Node.js 22 ou mais novo.

```bash
npm install
npm run dev
```

| Comando                | O que faz                                 |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | Servidor local com recarga automática     |
| `npm run build`        | Gera o site final em `dist/`              |
| `npm run preview`      | Serve o `dist/` para conferir o build     |
| `npm run lint`         | Verifica o código com ESLint              |
| `npm run format`       | Formata tudo com Prettier                 |
| `npm run format:check` | Confere a formatação sem alterar arquivos |

## Páginas do site

| Arquivo           | Endereço           | O que é                                                                                |
| ----------------- | ------------------ | -------------------------------------------------------------------------------------- |
| `index.html`      | `/`                | Página principal: a história, da capa aos créditos (detalhes em `HISTORIA_E_DADOS.md`) |
| `dados.html`      | `/dados.html`      | Os dados, abertos pelo botão dos créditos                                              |
| `app-antigo.html` | `/app-antigo.html` | App anterior, montado com `src/` e `content/`; fora do caminho principal               |

As duas primeiras são autocontidas (imagens embutidas) e também abrem direto no navegador; os dois arquivos precisam estar na mesma pasta. As três entram no build (`vite.config.js`, `build.rollupOptions.input`).

## Estrutura do app antigo

```
content/        textos, números e posições (jornalismo e design editam aqui)
  historia.yaml ordem das cenas e altura de cada uma
  cenas/        um YAML por cena
data/           origem dos números: link do Drive, fontes e scripts de extração (não roda no site)
src/
  main.js       monta as cenas e liga as animações
  cenas/        um módulo por cena
  styles/       tokens.css (cores e fontes) + estilos base
```

## Como adicionar uma cena

1. Crie `content/cenas/<id>.yaml` com o conteúdo.
2. Crie `src/cenas/<id>.js` exportando `id`, `montar(el)` e `animar(el, { reduzido })`.
3. Importe o módulo em `src/main.js` e inclua no objeto `cenas`.
4. Adicione `{ id, altura }` em `content/historia.yaml`, na posição da cena.

Regras: todo texto da matéria vem do YAML; seletores dentro da cena usam `gsap.utils.selector(el)`; com `reduzido`, a cena fica estática.

## Contribuir

- `main` sempre publicável; mudanças entram por pull request revisado.
- Branches curtas: `cena/moto`, `dados/samu`, `fix/flash-queda`.
- Ao commitar, o hook do husky roda ESLint e Prettier nos arquivos em stage e corrige o que der.
- Todo PR roda a CI do GitHub Actions (lint, formatação e build). PR com CI vermelha não entra.

## Deploy

O site é publicado pela Vercel, conectada a este repositório:

- Cada push na `main` atualiza o site de produção.
- Cada pull request ganha um link de preview, comentado no próprio PR. É por ele que jornalismo e design revisam no celular.

Configuração do projeto na Vercel (uma vez só): importar o repositório do GitHub, framework **Vite**, comando de build `npm run build`, pasta de saída `dist`.
