# 🏫 School Manager

Aplicativo móvel multiplataforma (Android/iOS) para **cadastro e gestão de escolas públicas e suas turmas**, desenvolvido com **React Native + Expo**.

O objetivo é substituir o controle manual em planilhas por uma solução centralizada, com CRUD de escolas e turmas, back-end simulado e interface moderna.

---

## 📑 Sumário

- [Funcionalidades](#-funcionalidades)
- [Stack tecnológica](#-stack-tecnológica)
- [Versões utilizadas](#-versões-utilizadas)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação](#-instalação)
- [Executando o app](#-executando-o-app)
- [Mock de back-end (MirageJS)](#-mock-de-back-end-miragejs)
- [Estrutura do projeto](#-estrutura-do-projeto)
- [Arquitetura](#-arquitetura)
- [Testes](#-testes)
- [Scripts disponíveis](#-scripts-disponíveis)
- [Convenções de código](#-convenções-de-código)
- [Screenshots](#-screenshots)

---

## ✨ Funcionalidades

### 📍 Escolas
- Listar escolas (nome, endereço e número de turmas)
- Adicionar nova escola (nome e endereço obrigatórios)
- Editar e excluir escola (a exclusão remove também as turmas associadas)

### 📚 Turmas
- Listar turmas vinculadas a cada escola
- Cadastrar nova turma (nome, turno e ano letivo)
- Editar e excluir turma

### 🔍 Diferenciais implementados
- Busca de escolas com _debounce_ e filtro de turmas por turno
- Layout responsivo (grid em tablets/desktop via `useResponsive`)
- _Skeleton loading_ e _pull-to-refresh_ nas listas
- Animações sutis de entrada (fade-in)
- Tratamento global de erros de rede com _toasts_
- Persistência local com AsyncStorage (hidratação no Zustand)
- Componentização e hooks personalizados
- Testes unitários com Jest (schemas, repositories e stores)

---

## 🧱 Stack tecnológica

| Camada             | Tecnologia                          |
|--------------------|-------------------------------------|
| Framework          | Expo (React Native)                 |
| Linguagem          | TypeScript                          |
| Navegação          | Expo Router (file-based)            |
| UI                 | Gluestack UI                        |
| Estado global      | Zustand (com `persist`)             |
| Formulários        | React Hook Form + Zod               |
| Persistência local | AsyncStorage                        |
| Back-end simulado  | MirageJS                            |
| Testes             | Jest (`jest-expo`) + Testing Library |
| Lint/Format        | ESLint (`eslint-config-expo`) + Prettier |
| Alias de imports   | `@/*` → `src/*` (Babel + TS paths)  |

---

## 📦 Versões utilizadas

| Ferramenta          | Versão      |
|---------------------|-------------|
| Node.js             | 22.12.0     |
| npm                 | 11.13.0     |
| Expo CLI            | 57.0.6      |
| Expo SDK            | ~57.0.4     |
| React               | 19.2.3      |
| React Native        | 0.86.0      |
| TypeScript          | ~6.0.3      |
| Expo Router         | ~57.0.4     |
| Gluestack UI (themed)| ^1.1.73    |
| MirageJS            | ^0.1.48     |

> As versões exatas das dependências estão no [`package.json`](./package.json).

---

## ⚙️ Pré-requisitos

- **Node.js** 20 LTS ou superior (recomendado 22.x)
- **npm** (ou yarn/pnpm)
- App **Expo Go** instalado no celular (Android/iOS) **ou** um emulador/simulador configurado
- Git

---

## 🚀 Instalação

Clone o repositório e instale as dependências:

```bash
git clone https://github.com/<seu-usuario>/school-manager.git
cd school-manager
npm install
```

> ℹ️ Devido a peer dependencies do Gluestack UI, caso encontre conflitos de resolução, use:
>
> ```bash
> npm install --legacy-peer-deps
> ```

---

## ▶️ Executando o app

Inicie o servidor de desenvolvimento do Expo:

```bash
npx expo start
```

Em seguida, escolha uma das opções:

- **Celular físico**: escaneie o QR Code com o app **Expo Go**
- **Android**: pressione `a` (emulador Android) ou rode `npm run android`
- **iOS**: pressione `i` (simulador iOS, apenas macOS) ou rode `npm run ios`
- **Web**: pressione `w` ou rode `npm run web`

---

## 🔌 Mock de back-end (MirageJS)

O back-end é **simulado com MirageJS** e sobe **automaticamente** em modo de desenvolvimento (`__DEV__`) — não é necessário rodar nenhum servidor separado.

A inicialização acontece em `src/providers/MirageProvider.tsx`, que é montado dentro do `AppProviders`.

Ao abrir o app, o mock já vem populado com **3 escolas** e suas turmas (via seeds).

### Endpoints simulados

**Escolas**

| Método   | Rota            | Descrição                        |
|----------|-----------------|----------------------------------|
| `GET`    | `/schools`      | Lista escolas (com resumo de turmas) |
| `GET`    | `/schools/:id`  | Detalhe de uma escola            |
| `POST`   | `/schools`      | Cria escola                      |
| `PUT`    | `/schools/:id`  | Atualiza escola                  |
| `DELETE` | `/schools/:id`  | Exclui escola e suas turmas      |

**Turmas**

| Método   | Rota                            | Descrição            |
|----------|---------------------------------|----------------------|
| `GET`    | `/schools/:schoolId/classes`    | Lista turmas da escola |
| `POST`   | `/schools/:schoolId/classes`    | Cria turma           |
| `PUT`    | `/classes/:id`                  | Atualiza turma       |
| `DELETE` | `/classes/:id`                  | Exclui turma         |

### Formato das respostas

Sucesso:

```json
{ "data": { }, "message": "Opcional" }
```

Erro:

```json
{ "error": "Mensagem de erro", "status": 400 }
```

---

## 🗂️ Estrutura do projeto

```
school-manager/
├── app/                          # Rotas (Expo Router)
│   ├── _layout.tsx               # Layout raiz + providers + Stack
│   ├── index.tsx                 # Tela inicial
│   └── +not-found.tsx            # Rota 404
│
├── src/
│   ├── api/                      # Camada de dados
│   │   ├── client.ts             # Wrapper fetch tipado
│   │   ├── endpoints.ts          # Constantes de rotas
│   │   └── mirage/               # Back-end simulado
│   │       ├── server.ts         # makeServer()
│   │       ├── routes/           # schools.ts, classes.ts
│   │       ├── seeds/            # Dados iniciais
│   │       └── utils.ts          # Helpers de resposta
│   │
│   ├── features/                 # Domínios (feature-first)
│   │   ├── schools/              # components, hooks, store, services, schemas, types
│   │   │   └── **/__tests__/      # Testes de schemas, services e store
│   │   └── classes/              # components, hooks, store, services, schemas, types
│   │       └── **/__tests__/      # Testes de schemas, services, store e utils
│   │
│   ├── shared/                   # Recursos compartilhados
│   │   ├── components/           # AppHeader, EmptyState, LoadingState, SearchBar, Skeleton, FadeInView...
│   │   ├── hooks/                # useDebounce, useAppToast, useResponsive
│   │   ├── store/                # zustandStorage (AsyncStorage)
│   │   ├── theme/                # Tokens de cor, espaçamento, tipografia
│   │   ├── types/                # Tipos globais (ApiResponse, ApiClientError...)
│   │   └── utils/                # Utilitários
│   │
│   └── providers/                # AppProviders, MirageProvider, GlobalNetworkErrorHandler
│
├── assets/                       # Ícones e imagens
├── app.json                      # Configuração do Expo
├── babel.config.js               # Babel + alias @/*
├── tsconfig.json                 # TypeScript + paths
└── package.json
```

---

## 🏗️ Arquitetura

O projeto segue uma organização **feature-first** com separação clara de responsabilidades:

```
UI (telas/componentes)  →  Hooks  →  Store  →  Repository  →  API Client  →  MirageJS
```

**Princípios adotados:**

- **Feature-first**: código agrupado por domínio (`schools`, `classes`)
- **Separação de camadas**: UI não conhece detalhes de rede
- **Inversão de dependência**: telas dependem de abstrações, não do Mirage
- **Tipagem forte**: entidades e DTOs em TypeScript

**Design tokens** (em `src/shared/theme`):

| Token         | Uso                        |
|---------------|----------------------------|
| `primary`     | Ações principais / header  |
| `secondary`   | Turmas / badges            |
| `background`  | Fundo das telas            |
| `error`       | Erros e exclusão           |
| `success`     | Confirmações               |

---

## 🧪 Testes

Os testes usam **Jest** (`jest-expo`) e **React Native Testing Library**. Cobrem as camadas de negócio e os componentes principais:

- **Schemas Zod** (`school`, `class`) — regras de validação e mensagens
- **Utils** (`shift`) — rótulos e cores dos turnos
- **Repositories** (`school`, `class`) — endpoints/verbos corretos e propagação de erros (com `@/api` mockado)
- **API client** — sucesso, erros HTTP, timeout e falha de rede
- **Stores Zustand** (`school`, `class`) — CRUD, tratamento de erro e sincronização do resumo de turmas
- **Componentes** (`SchoolCard`, `SchoolForm`) — render, interação e validação de formulário

Rodar a suíte completa:

```bash
npm test
```

Modo _watch_ (re-executa ao salvar):

```bash
npm run test:watch
```

Relatório de cobertura:

```bash
npm run test:coverage
```

Os testes ficam em pastas `__tests__/` próximas ao código testado (co-localização).

---

## 📜 Scripts disponíveis

| Comando               | Descrição                            |
|-----------------------|--------------------------------------|
| `npm start`           | Inicia o Expo Dev Server             |
| `npm run android`     | Abre no emulador/dispositivo Android |
| `npm run ios`         | Abre no simulador iOS (macOS)        |
| `npm run web`         | Abre a versão web                    |
| `npm test`            | Executa os testes (Jest)             |
| `npm run test:watch`  | Executa os testes em modo _watch_    |
| `npm run test:coverage` | Gera o relatório de cobertura      |
| `npm run lint`        | Roda o ESLint                        |
| `npm run lint:fix`    | Corrige problemas de lint automaticamente |
| `npm run format`      | Formata o código com Prettier        |

---

## 🧭 Convenções de código

- **Componentes**: `PascalCase` (`SchoolCard`)
- **Hooks**: `camelCase` com prefixo `use` (`useSchools`)
- **Tipos/Interfaces**: `PascalCase` (`School`, `CreateSchoolDTO`)
- **Imports internos**: sempre via alias `@/` (ex.: `@/shared/components`)
- **Commits**: [Conventional Commits](https://www.conventionalcommits.org/) (`feat`, `fix`, `chore`, `docs`, `test`)

---

## 📸 Screenshots

> Substitua os placeholders abaixo pelas imagens reais em `docs/screenshots/`.

| Lista de escolas | Cadastro de escola | Turmas |
|------------------|--------------------|--------|
| ![Lista de escolas](./docs/screenshots/schools.jpg) | ![Cadastro de escola](./docs/screenshots/school-form.jpg) | ![Turmas](./docs/screenshots/classes.jpg) |

---

## 📄 Licença

Projeto desenvolvido como parte de um desafio técnico.
