# Projeto

Aplicacao web minimalista em Next.js que exibe uma lista centralizada de nomes.

## Stack e estrutura

- Next.js 16 com App Router e React 19.
- `app/page.js` define a pagina inicial.
- `app/layout.js` define o layout raiz, idioma e metadados.
- `app/globals.css` contem os estilos globais.
- Mantenha componentes como funcoes e use JavaScript, salvo necessidade clara de migracao.

## Desenvolvimento

- `npm run dev` inicia o servidor de desenvolvimento.
- `npm run build` gera e valida o build de producao.
- `npm run lint` executa o ESLint.
- `npm run format` formata os arquivos com o Prettier.
- `npm run start` serve o build de producao.

## Convencoes

- Prefira a estrutura do App Router em `app/` para novas rotas e layouts.
- Mantenha a interface simples e responsiva.
- Atualize `package-lock.json` ao alterar dependencias.
- Toda rota nova deve incluir um teste E2E que acesse o servidor HTTP e as dependencias reais.
- Execute `npm run format` antes de finalizar alteracoes.
- Execute `npm run lint` para validar o codigo sem corrigir automaticamente os problemas.
- Execute `npm run build` ao mudar codigo de aplicacao.

## Fluxo de trabalho

- Siga o GitHub Flow: toda alteracao e feita em uma branch propria e integrada a `main` via pull request.
- Sempre crie a branch a partir da `main` atualizada (`git checkout main && git pull` antes de `git checkout -b <branch>`).
- Depois do merge, apague a branch local e a remota.
