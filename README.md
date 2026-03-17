# atv3-fed-it

Projeto: Atividade 3 | Módulo: Front-end development | Formação: Desenvolvimento Front-End com React da iTalents

Pequena aplicação de exemplo construída com Create React App. O objetivo é demonstrar conceitos básicos de
componentes funcionais, hooks (useState, useEffect), contexto (Context API) e rotas protegidas com react-router.

## Principais funcionalidades
- Página de Login simples que grava o nome do usuário no contexto (AuthContext).
- Rota protegida `/dashboard` que só fica disponível para usuários autenticados.
- `Dashboard` consulta uma API pública (jsonplaceholder) e lista usuários.

## Estrutura (resumida)
src/
- App.js               -> Componente raiz + roteamento
- context/
	- AuthContext.js     -> Contexto simples de autenticação (login/logout)
- pages/
	- Login/             -> Página de login
	- Dashboard/         -> Página protegida (lista usuários)
- routes/
	- PrivateRoute.js    -> Componente para rotas protegidas

## Pré-requisitos
- Node.js (recomenda-se v14 ou superior)
- npm ou yarn

## Como executar

1. Instale as dependências (no diretório raiz do projeto):

```bash
npm install
# ou
yarn install
```

2. Inicie o servidor de desenvolvimento:

```bash
npm start
# ou
yarn start
```

3. Abra http://localhost:3000 no navegador (padrão do Create React App).

## Scripts úteis (definidos em `package.json`)
- `start`  — inicia o servidor de desenvolvimento
- `build`  — cria build para produção
- `test`   — executa os testes do Create React App
- `eject`  — ejetar configuração (irreversível)

## Fluxo de autenticação (simplificado)
- Ao preencher o campo de login com um nome e clicar em Entrar, a aplicação chama `login(nome)` do `AuthContext`.
- O `AuthContext` armazena o nome do usuário no estado (ex.: `usuario`) e isso é usado para liberar o acesso às rotas
	protegidas (via `PrivateRoute`).

## Observações e melhorias possíveis
- A autenticação aqui é apenas ilustrativa (estado em memória). Em um app real é necessário validar credenciais
	em backend, usar tokens (JWT), e armazená-los com segurança (cookies httpOnly ou storage seguro).
- Tratar estados de loading e erros ao buscar dados da API no `Dashboard`.

## Licença

[MIT](https://choosealicense.com/licenses/mit/)