# Roteiro de Desenvolvimento — School Manager

> Aplicativo móvel multiplataforma (Android/iOS) para cadastro e gestão de escolas públicas e turmas, desenvolvido com **React Native + Expo**.

---

## Sumário

1. [Visão geral](#1-visão-geral)
2. [Stack tecnológica](#2-stack-tecnológica)
3. [Arquitetura do projeto](#3-arquitetura-do-projeto)
4. [Design system e UX](#4-design-system-e-ux)
5. [Modelagem de dados](#5-modelagem-de-dados)
6. [Mock de API (MirageJS)](#6-mock-de-api-miragejs)
7. [Fases de desenvolvimento](#7-fases-de-desenvolvimento)
   - [Fluxo de trabalho (agente + commits)](#fluxo-de-trabalho-agente--commits)
8. [Detalhamento por módulo](#8-detalhamento-por-módulo)
9. [Hooks personalizados](#9-hooks-personalizados)
10. [Extras e diferenciais](#10-extras-e-diferenciais)
11. [Qualidade de código](#11-qualidade-de-código)
12. [Testes](#12-testes)
13. [Versionamento (Git)](#13-versionamento-git)
14. [README de entrega](#14-readme-de-entrega)
15. [Checklist final](#15-checklist-final)

---

## 1. Visão geral

### Objetivo do produto

Substituir o controle manual em planilhas por um app centralizado que permita:

| Módulo   | Operações                                      |
|----------|------------------------------------------------|
| Escolas  | Listar, adicionar, editar, excluir             |
| Turmas   | Listar, adicionar, editar, excluir (por escola)|

### Escopo mínimo vs. diferenciais

| Prioridade | Item                                              |
|------------|---------------------------------------------------|
| Obrigatório| CRUD escolas e turmas, mock API, navegação, UI    |
| Diferencial| Busca/filtro, layout responsivo, hooks, testes    |
| Opcional   | Persistência offline com AsyncStorage             |

### Fluxo principal do usuário

```mermaid
flowchart TD
    A[Abrir app] --> B[Lista de Escolas]
    B --> C{Escolher ação}
    C -->|Nova escola| D[Formulário Escola]
    C -->|Editar/Excluir| E[Ações na escola]
    C -->|Selecionar escola| F[Lista de Turmas]
    F --> G{Escolher ação}
    G -->|Nova turma| H[Formulário Turma]
    G -->|Editar/Excluir| I[Ações na turma]
    D --> B
    H --> F
    E --> B
    I --> F
```

---

## 2. Stack tecnológica

### Versões alvo

| Tecnologia        | Versão mínima     | Papel                          |
|-------------------|-------------------|--------------------------------|
| Node.js           | 20 LTS            | Runtime                        |
| Expo SDK          | 54+               | Framework mobile               |
| React             | 19                | UI                             |
| React Native      | 0.81+             | Plataforma nativa              |
| TypeScript        | 5.x               | Tipagem estática               |
| Expo Router       | 4.x               | Navegação file-based           |
| Gluestack UI      | 2.x               | Componentes de interface       |
| Zustand           | 5.x               | Estado global (recomendado)    |
| MirageJS          | 0.1.x             | Mock de back-end               |
| React Hook Form   | 7.x               | Formulários                    |
| Zod               | 3.x               | Validação de schemas           |
| ESLint + Prettier | latest            | Lint e formatação              |
| Jest + RNTL       | latest            | Testes (diferencial)           |

### Por que essas escolhas?

- **Zustand**: API simples, pouco boilerplate, ótimo com TypeScript.
- **MirageJS**: mock embutido no app, ideal para desafios sem servidor real.
- **React Hook Form + Zod**: validação declarativa e performance em formulários.
- **Expo Router**: navegação moderna, deep linking e tipagem de rotas.

---

## 3. Arquitetura do projeto

### Princípios

- **Feature-first**: código organizado por domínio (`schools`, `classes`), não por tipo de arquivo.
- **Separação de responsabilidades**: UI → hooks → services → API.
- **Inversão de dependência**: telas dependem de abstrações (repositories), não de Mirage diretamente.
- **Single source of truth**: estado de listas no Zustand; formulários locais com RHF.

### Estrutura de pastas sugerida

```
school-manager/
├── app/                          # Expo Router (rotas)
│   ├── _layout.tsx               # Layout raiz + providers
│   ├── index.tsx                 # Redirect → /schools
│   ├── schools/
│   │   ├── index.tsx             # Lista de escolas
│   │   ├── new.tsx               # Nova escola
│   │   └── [id]/
│   │       ├── index.tsx         # Detalhe / editar escola
│   │       └── classes/
│   │           ├── index.tsx     # Lista de turmas
│   │           ├── new.tsx       # Nova turma
│   │           └── [classId].tsx # Editar turma
│   └── +not-found.tsx
│
├── src/
│   ├── features/
│   │   ├── schools/
│   │   │   ├── components/       # SchoolCard, SchoolForm, SchoolList
│   │   │   ├── hooks/            # useSchools, useSchoolForm
│   │   │   ├── store/            # schoolStore (Zustand)
│   │   │   ├── services/         # schoolRepository
│   │   │   └── types/            # School, CreateSchoolDTO
│   │   └── classes/
│   │       ├── components/
│   │       ├── hooks/
│   │       ├── store/
│   │       ├── services/
│   │       └── types/
│   │
│   ├── shared/
│   │   ├── components/           # AppHeader, EmptyState, SearchInput
│   │   ├── hooks/                # useDebounce, useResponsive
│   │   ├── theme/                # tokens, cores, espaçamentos
│   │   ├── utils/                # formatters, validators
│   │   └── types/                # ApiResponse, Paginated
│   │
│   ├── api/
│   │   ├── client.ts             # fetch wrapper tipado
│   │   ├── endpoints.ts          # constantes de rotas
│   │   └── mirage/
│   │       ├── server.ts         # makeServer()
│   │       ├── routes/
│   │       │   ├── schools.ts
│   │       │   └── classes.ts
│   │       └── seeds/            # dados iniciais
│   │
│   └── providers/
│       ├── AppProviders.tsx      # Gluestack + Zustand hydrate
│       └── MirageProvider.tsx    # Inicializa mock em dev
│
├── assets/
├── __tests__/                    # ou co-localizado por feature
├── .eslintrc.js
├── .prettierrc
├── app.json
├── package.json
├── tsconfig.json
└── README.md
```

### Camadas e responsabilidades

```mermaid
flowchart LR
    subgraph UI
        A[Screens / Components]
    end
    subgraph Logic
        B[Custom Hooks]
        C[Zustand Store]
    end
    subgraph Data
        D[Repository]
        E[API Client]
        F[MirageJS]
    end
    A --> B
    B --> C
    B --> D
    D --> E
    E --> F
```

| Camada      | Responsabilidade                          | Não deve fazer              |
|-------------|-------------------------------------------|-----------------------------|
| Screen      | Compor UI, chamar hooks                   | Fetch direto, lógica pesada |
| Hook        | Orquestrar estado, side effects           | JSX complexo                |
| Store       | Cache global, loading/error               | Validação de formulário     |
| Repository  | CRUD, mapeamento DTO ↔ entidade           | Conhecer componentes        |
| API Client  | HTTP, headers, tratamento de erro           | Regra de negócio            |

### Design Patterns recomendados

| Pattern    | Onde aplicar                                      |
|------------|---------------------------------------------------|
| Repository | `schoolRepository`, `classRepository`             |
| Factory    | `createSchool()`, `createClass()` para entidades    |
| Adapter    | Transformar resposta da API em modelo de domínio  |
| Provider   | Gluestack, Mirage, tema                           |

---

## 4. Design system e UX

### Identidade visual

Objetivo: interface **limpa, institucional e acessível**, adequada a gestores públicos.

#### Paleta sugerida

| Token            | Hex       | Uso                        |
|------------------|-----------|----------------------------|
| `primary`        | `#1E40AF` | Ações principais, header   |
| `primaryLight`   | `#3B82F6` | Links, destaques           |
| `secondary`      | `#0F766E` | Turmas, badges de turno    |
| `background`     | `#F8FAFC` | Fundo das telas            |
| `surface`        | `#FFFFFF` | Cards e modais             |
| `textPrimary`    | `#0F172A` | Títulos                    |
| `textSecondary`  | `#64748B` | Subtítulos, placeholders   |
| `error`          | `#DC2626` | Erros e exclusão           |
| `success`        | `#16A34A` | Confirmações               |
| `border`         | `#E2E8F0` | Divisores                  |

#### Tipografia

- Títulos: **semibold**, 20–24px
- Corpo: **regular**, 14–16px
- Labels de formulário: **medium**, 12–14px
- Usar tokens do Gluestack (`$text`, `$heading`)

#### Espaçamento

Escala base **4px**: `4 | 8 | 12 | 16 | 24 | 32`

### Componentes de UI (Gluestack)

| Componente interno | Base Gluestack              | Uso                          |
|--------------------|-----------------------------|------------------------------|
| `AppHeader`        | Box + Heading + IconButton  | Título + voltar + ação       |
| `SchoolCard`       | Card + VStack + Badge       | Item da lista de escolas     |
| `ClassCard`        | Card + HStack               | Item da lista de turmas      |
| `FormField`        | FormControl + Input         | Campo com label e erro       |
| `SelectField`      | Select                      | Turno (manhã/tarde/noite)    |
| `EmptyState`       | Center + Text + Button      | Lista vazia                  |
| `ConfirmDialog`    | AlertDialog                 | Confirmar exclusão           |
| `SearchBar`        | Input + InputIcon           | Busca (diferencial)          |
| `FloatingButton`   | Fab                         | Adicionar escola/turma       |

### Padrões de UX

1. **Feedback imediato**: loading skeleton ou spinner em listas; toast em sucesso/erro.
2. **Confirmação destrutiva**: sempre pedir confirmação antes de excluir.
3. **Estados vazios úteis**: mensagem + CTA "Cadastrar primeira escola".
4. **Navegação previsível**: botão voltar consistente; título da tela reflete o contexto.
5. **Validação inline**: erros abaixo do campo, não apenas no submit.
6. **Acessibilidade**: `accessibilityLabel` em botões de ícone; contraste WCAG AA.

### Layout responsivo (tablet)

| Breakpoint | Comportamento                                      |
|------------|----------------------------------------------------|
| < 768px    | Lista em coluna única, FAB no canto inferior       |
| ≥ 768px    | Grid 2 colunas para cards; formulário centralizado |
| ≥ 1024px   | Master-detail: lista à esquerda, detalhe à direita |

Implementar com hook `useResponsive()` retornando `{ isTablet, isPhone, columns }`.

### Wireframes textuais

**Lista de Escolas**
```
┌─────────────────────────────────┐
│  Escolas Públicas        [+]    │
├─────────────────────────────────┤
│  🔍 Buscar escola...            │
├─────────────────────────────────┤
│ ┌─────────────────────────────┐ │
│ │ EMEF João da Silva          │ │
│ │ Rua das Flores, 123         │ │
│ │ 3 turmas              [>]   │ │
│ └─────────────────────────────┘ │
│ ┌─────────────────────────────┐ │
│ │ ...                         │ │
│ └─────────────────────────────┘ │
└─────────────────────────────────┘
```

**Lista de Turmas**
```
┌─────────────────────────────────┐
│  ← Turmas — EMEF João da Silva  │
├─────────────────────────────────┤
│ ┌─────────────────────────────┐ │
│ │ 5º Ano A                    │ │
│ │ Manhã · 2026          [✎][🗑]│ │
│ └─────────────────────────────┘ │
│                          [+]    │
└─────────────────────────────────┘
```

---

## 5. Modelagem de dados

### Entidades TypeScript

```typescript
// src/features/schools/types/school.types.ts
export interface School {
  id: string;
  name: string;
  address: string;
  classes: ClassSummary[]; // resumo para listagem
  createdAt: string;
  updatedAt: string;
}

export interface ClassSummary {
  id: string;
  name: string;
}

export interface CreateSchoolDTO {
  name: string;
  address: string;
}

export interface UpdateSchoolDTO extends Partial<CreateSchoolDTO> {}
```

```typescript
// src/features/classes/types/class.types.ts
export type Shift = 'morning' | 'afternoon' | 'night';

export interface SchoolClass {
  id: string;
  schoolId: string;
  name: string;
  shift: Shift;
  academicYear: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateClassDTO {
  name: string;
  shift: Shift;
  academicYear: number;
}

export interface UpdateClassDTO extends Partial<CreateClassDTO> {}
```

### Validação com Zod

```typescript
export const schoolSchema = z.object({
  name: z.string().min(3, 'Nome deve ter ao menos 3 caracteres'),
  address: z.string().min(5, 'Endereço é obrigatório'),
});

export const classSchema = z.object({
  name: z.string().min(2, 'Nome da turma é obrigatório'),
  shift: z.enum(['morning', 'afternoon', 'night']),
  academicYear: z.coerce.number().min(2000).max(2100),
});
```

---

## 6. Mock de API (MirageJS)

### Endpoints obrigatórios

#### Escolas — `/schools`

| Método   | Rota            | Descrição                    |
|----------|-----------------|------------------------------|
| `GET`    | `/schools`      | Listar todas (com contagem)  |
| `GET`    | `/schools/:id`  | Detalhe com turmas           |
| `POST`   | `/schools`      | Criar escola                 |
| `PUT`    | `/schools/:id`  | Atualizar escola             |
| `DELETE` | `/schools/:id`  | Excluir escola e turmas      |

#### Turmas — `/classes`

| Método   | Rota                              | Descrição           |
|----------|-----------------------------------|---------------------|
| `GET`    | `/schools/:schoolId/classes`      | Turmas da escola    |
| `POST`   | `/schools/:schoolId/classes`      | Criar turma         |
| `PUT`    | `/classes/:id`                    | Atualizar turma     |
| `DELETE` | `/classes/:id`                    | Excluir turma       |

### Formato de resposta padrão

```typescript
interface ApiResponse<T> {
  data: T;
  message?: string;
}

interface ApiError {
  error: string;
  status: number;
}
```

### Seeds iniciais

Criar **3 escolas** com **2–4 turmas** cada para demonstração imediata ao abrir o app.

### Inicialização

```typescript
// src/providers/MirageProvider.tsx
// Iniciar Mirage apenas em __DEV__ para não afetar build de produção
if (__DEV__) {
  makeServer({ environment: 'development' });
}
```

Documentar no README que o mock sobe automaticamente em desenvolvimento.

---

## 7. Fases de desenvolvimento

### Fluxo de trabalho (agente + commits)

Durante a implementação assistida por agente (Cursor), **cada entrega de código deve ser acompanhada de uma sugestão de commit message** para que o desenvolvedor possa versionar manualmente em seguida.

#### Regra obrigatória

> Sempre que o usuário pedir para implementar algo (tarefa, fase ou item do checklist), a resposta do agente **deve terminar** com uma seção **"Sugestão de commit"** contendo uma mensagem pronta para uso, seguindo [Conventional Commits](#convenção-de-commits-conventional-commits).

O agente **não deve executar `git commit`** — apenas sugerir a mensagem. O commit é sempre manual pelo desenvolvedor.

#### Formato da sugestão

Ao final de cada entrega, incluir:

```markdown
---

### Sugestão de commit

\`\`\`
<tipo>(<escopo opcional>): <descrição curta no imperativo>
\`\`\`

**Arquivos principais:** `caminho/arquivo1`, `caminho/arquivo2`
```

#### Exemplos por tipo de entrega

| Entrega                              | Sugestão de commit                                      |
|--------------------------------------|---------------------------------------------------------|
| Estrutura de pastas                  | `chore: add feature-first folder structure`             |
| Tema Gluestack                       | `feat: add gluestack theme and app providers`           |
| Mock MirageJS                        | `feat(api): setup mirage server with schools routes`    |
| Lista de escolas                     | `feat(schools): add school list screen`                 |
| Correção de bug                      | `fix(schools): handle empty address validation`        |
| Atualização do roteiro (sem código)  | `docs: update development roadmap`                      |

#### Boas práticas

- **Um commit por entrega pedida** — manter commits atômicos e focados no que foi solicitado.
- **Imperativo em inglês** — `add`, `fix`, `update` (padrão Conventional Commits).
- **Escopo claro** — `schools`, `classes`, `api`, `shared`, `docs`, etc.
- **Corpo opcional** — para entregas maiores, o agente pode sugerir corpo com bullet points após a linha de assunto (separada por linha em branco).

#### Exemplo completo de resposta do agente

```markdown
## O que foi feito
- Criada estrutura `src/features`, `src/shared`, `src/api` e `src/providers`
- Adicionados arquivos `.gitkeep` nas pastas vazias

---

### Sugestão de commit

\`\`\`
chore: add feature-first folder structure
\`\`\`

**Arquivos principais:** `src/features/`, `src/shared/`, `src/api/`, `src/providers/`
```

---

### Visão geral das fases

| Fase | Nome                    | Duração estimada | Entregável                    |
|------|-------------------------|------------------|-------------------------------|
| 0    | Setup e fundação        | 0,5–1 dia        | Projeto rodando no Expo Go    |
| 1    | Infraestrutura          | 1 dia            | API mock + navegação + tema   |
| 2    | Módulo Escolas          | 1–1,5 dia        | CRUD escolas completo         |
| 3    | Módulo Turmas           | 1–1,5 dia        | CRUD turmas completo          |
| 4    | Polimento e extras      | 1 dia            | Busca, responsivo, toasts     |
| 5    | Testes e documentação   | 0,5–1 dia        | README + testes + GitHub      |

**Total estimado: 5–7 dias** (ritmo confortável para um desafio técnico)

---

### Fase 0 — Setup e fundação

**Objetivo**: projeto criado, dependências instaladas, app abrindo no dispositivo.

#### Passos

1. Criar projeto:
   ```bash
   npx create-expo-app@latest school-manager -t expo-template-blank-typescript
   cd school-manager
   ```

2. Instalar dependências core:
   ```bash
   npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar
   npm install zustand miragejs react-hook-form zod @hookform/resolvers
   npx expo install @gluestack-ui/themed @gluestack-style/react react-native-svg
   ```

3. Configurar Expo Router (`package.json` → `"main": "expo-router/entry"`).

4. Configurar TypeScript com paths:
   ```json
   {
     "compilerOptions": {
       "baseUrl": ".",
       "paths": { "@/*": ["src/*"] }
     }
   }
   ```

5. Configurar ESLint + Prettier.

6. Primeiro commit: `chore: initial project setup with expo sdk 54`

**Critério de conclusão**: `npx expo start` abre sem erros.

---

### Fase 1 — Infraestrutura

**Objetivo**: arquitetura base pronta para receber features.

#### Tarefas

- [x] Criar estrutura de pastas (`src/features`, `src/shared`, `src/api`)
- [x] Configurar `AppProviders` (Gluestack UI)
- [x] Definir tokens de tema em `src/shared/theme`
- [x] Implementar `api/client.ts` com fetch tipado e tratamento de erro
- [x] Configurar MirageJS com rotas e seeds
- [x] Criar layouts do Expo Router (`app/_layout.tsx`)
- [x] Implementar componentes shared: `AppHeader`, `EmptyState`, `LoadingState`
- [x] Configurar redirect `app/index.tsx` → `/schools`

**Critério de conclusão**: `GET /schools` retorna dados do mock; tela placeholder lista escolas.

---

### Fase 2 — Módulo de Escolas

**Objetivo**: CRUD completo de escolas.

#### Tarefas

- [x] Tipos e schemas (`School`, `schoolSchema`)
- [x] `schoolRepository` (list, getById, create, update, delete)
- [x] `useSchoolStore` (Zustand): schools, isLoading, error, actions
- [x] `useSchools` hook: fetch, refresh, search (se já implementar busca)
- [x] `SchoolCard` component
- [x] `SchoolForm` component (create/edit)
- [x] Tela `app/schools/index.tsx` — listagem
- [x] Tela `app/schools/new.tsx` — criação
- [x] Tela `app/schools/[id]/index.tsx` — edição + navegação para turmas
- [x] `ConfirmDialog` para exclusão
- [x] Toasts de feedback

**Critério de conclusão**: usuário consegue criar, listar, editar e excluir escolas com validação.

---

### Fase 3 — Módulo de Turmas

**Objetivo**: CRUD de turmas vinculadas à escola selecionada.

#### Tarefas

- [x] Tipos e schemas (`SchoolClass`, `classSchema`, `Shift`)
- [x] `classRepository`
- [x] `useClassStore` ou estender store por `schoolId`
- [x] `useClasses(schoolId)` hook
- [x] `ClassCard` e `ClassForm`
- [x] Tela `app/schools/[id]/classes/index.tsx`
- [x] Tela `app/schools/[id]/classes/new.tsx`
- [x] Tela `app/schools/[id]/classes/[classId].tsx`
- [x] Atualizar contagem de turmas na listagem de escolas após CRUD
- [x] Badge de turno com cores distintas

**Critério de conclusão**: fluxo completo escola → turmas → CRUD funcional.

---

### Fase 4 — Polimento e extras

**Objetivo**: elevar qualidade percebida e implementar diferenciais.

#### Tarefas

- [x] `useDebounce` + `SearchBar` na lista de escolas
- [x] Filtro por turno na lista de turmas (opcional)
- [x] `useResponsive` + layout tablet (grid / master-detail)
- [x] Skeleton loading nas listas
- [x] Pull-to-refresh (`FlatList` `refreshing` + `onRefresh`)
- [x] Animações sutis (Gluestack `Animated` ou Reanimated leve)
- [x] Tratamento global de erros de rede
- [x] (Opcional) Persistência com AsyncStorage + hydrate no Zustand

**Critério de conclusão**: app fluido, busca funcional, boa experiência em tablet.

---

### Fase 5 — Testes e documentação

**Objetivo**: entrega profissional no GitHub.

#### Tarefas

- [x] Testes unitários: schemas Zod, repositories, stores
- [x] Testes de componente: `SchoolCard`, `SchoolForm`
- [x] README completo (ver seção 14)
- [ ] Screenshots do app
- [x] Revisão de commits e push para repositório público
- [x] `.gitignore` correto (node_modules, .expo, etc.)

**Critério de conclusão**: README permite clonar e rodar em < 5 minutos.

---

## 8. Detalhamento por módulo

### 8.1 Lista de Escolas

**Campos exibidos**: nome, endereço, número de turmas

**Comportamentos**:
- Tap no card → navega para turmas da escola
- Swipe ou botões → editar / excluir
- FAB ou header button → nova escola
- Pull-to-refresh recarrega lista

**Estado da tela**:
```typescript
type SchoolsScreenState =
  | { status: 'loading' }
  | { status: 'empty' }
  | { status: 'success'; data: School[] }
  | { status: 'error'; message: string };
```

### 8.2 Formulário de Escola

| Campo    | Tipo   | Obrigatório | Validação        |
|----------|--------|-------------|------------------|
| Nome     | text   | Sim         | min 3 caracteres |
| Endereço | text   | Sim         | min 5 caracteres |

**Modos**: `create` | `edit` (mesmo componente, prop `mode`)

### 8.3 Lista de Turmas

**Contexto**: sempre vinculada a `schoolId` (parâmetro de rota)

**Campos exibidos**: nome, turno (label traduzido), ano letivo

**Turnos**:
| Valor       | Label PT   | Cor badge  |
|-------------|------------|------------|
| `morning`   | Manhã      | `#F59E0B`  |
| `afternoon` | Tarde      | `#3B82F6`  |
| `night`     | Noite      | `#6366F1`  |

### 8.4 Formulário de Turma

| Campo       | Tipo   | Obrigatório | Validação     |
|-------------|--------|-------------|---------------|
| Nome        | text   | Sim         | min 2 chars   |
| Turno       | select | Sim         | enum          |
| Ano letivo  | number | Sim         | 2000–2100     |

---

## 9. Hooks personalizados

### Hooks essenciais

```typescript
// useSchools.ts
export function useSchools() {
  // fetch, refresh, searchQuery, filteredSchools
}

// useSchoolForm.ts
export function useSchoolForm(schoolId?: string) {
  // defaultValues, onSubmit, isSubmitting, errors
}

// useClasses.ts
export function useClasses(schoolId: string) {
  // classes, refresh, create, update, remove
}

// useDebounce.ts
export function useDebounce<T>(value: T, delay = 300): T {}

// useResponsive.ts
export function useResponsive() {
  // isTablet, isPhone, numColumns
}
```

### Contrato de um hook de feature

1. Encapsula chamadas ao repository/store
2. Expõe loading, error e data de forma consistente
3. Não retorna JSX
4. É testável isoladamente

---

## 10. Extras e diferenciais

### Busca e filtro

```typescript
const filtered = schools.filter(s =>
  s.name.toLowerCase().includes(query.toLowerCase()) ||
  s.address.toLowerCase().includes(query.toLowerCase())
);
```

Usar `useDebounce` para evitar re-renders excessivos.

### Offline com AsyncStorage (opcional)

1. Após cada mutação bem-sucedida, persistir snapshot no storage
2. No boot, hidratar Zustand com `persist` middleware
3. Exibir banner "Modo offline — dados locais" quando sem rede

```typescript
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
```

### TypeScript avançado

- `satisfies` para configs de tema
- Generics em `apiClient.get<T>()`
- Discriminated unions para estados de UI
- `as const` para enums de turno

---

## 11. Qualidade de código

### Convenções de nomenclatura

| Tipo        | Padrão           | Exemplo              |
|-------------|------------------|----------------------|
| Componente  | PascalCase       | `SchoolCard`         |
| Hook        | camelCase + use  | `useSchools`         |
| Store       | camelCase + Store| `useSchoolStore`     |
| Tipo        | PascalCase       | `School`             |
| Arquivo     | kebab ou camel   | `school-card.tsx`    |
| Constante   | UPPER_SNAKE      | `API_BASE_URL`       |

### Regras ESLint sugeridas

- `no-unused-vars` (TypeScript)
- `import/order` — externos → internos → relativos
- `@typescript-eslint/no-explicit-any` — evitar `any`
- `react-hooks/exhaustive-deps`

### Princípios SOLID no contexto mobile

| Princípio | Aplicação                                          |
|-----------|----------------------------------------------------|
| SRP       | Um hook = uma responsabilidade                     |
| OCP       | Form genérico extensível via props                 |
| LSP       | Repositories intercambiáveis (mock vs real API)    |
| ISP       | Hooks pequenos, não um "god hook"                  |
| DIP       | Telas dependem de interfaces, não de Mirage        |

### O que evitar

- Lógica de negócio dentro de componentes de UI
- `fetch` direto nas telas
- Estado duplicado (lista no componente e no store)
- Arquivos com mais de ~200 linhas sem divisão
- Commits gigantes com várias features misturadas

---

## 12. Testes

### Setup

```bash
npm install -D jest jest-expo @testing-library/react-native @testing-library/jest-native
```

### O que testar (prioridade)

| Prioridade | Alvo                         | Tipo        |
|------------|------------------------------|-------------|
| Alta       | `schoolSchema`, `classSchema`| Unitário    |
| Alta       | `schoolRepository`           | Unitário    |
| Média      | `useSchoolStore` actions     | Unitário    |
| Média      | `SchoolForm` validação       | Componente  |
| Baixa      | Navegação entre telas        | Integração  |

### Exemplo — validação

```typescript
describe('schoolSchema', () => {
  it('rejeita nome curto', () => {
    const result = schoolSchema.safeParse({ name: 'AB', address: 'Rua X' });
    expect(result.success).toBe(false);
  });
});
```

### Exemplo — componente

```typescript
it('exibe erro quando endereço está vazio', async () => {
  render(<SchoolForm mode="create" onSubmit={jest.fn()} />);
  fireEvent.press(screen.getByText('Salvar'));
  expect(await screen.findByText('Endereço é obrigatório')).toBeTruthy();
});
```

---

## 13. Versionamento (Git)

### Commits manuais com sugestão do agente

Este projeto segue um fluxo em que **o desenvolvedor commita manualmente** após cada entrega do agente. Consulte [Fluxo de trabalho (agente + commits)](#fluxo-de-trabalho-agente--commits) na seção 7.

Resumo:

1. Usuário pede uma tarefa (ex.: "crie a estrutura de pastas").
2. Agente implementa e responde com resumo + **Sugestão de commit**.
3. Desenvolvedor revisa, `git add` e `git commit` com a mensagem sugerida (ou adaptada).

### Estratégia de branches

| Branch      | Uso                              |
|-------------|----------------------------------|
| `main`      | Código estável e entregável      |
| `develop`   | Integração (opcional)            |
| `feat/*`    | Features isoladas                |
| `fix/*`     | Correções                        |

Para desafio técnico, `main` com commits atômicos já é suficiente.

### Convenção de commits (Conventional Commits)

```
feat(schools): add school list screen with pull-to-refresh
feat(classes): implement class form with shift selector
fix(api): handle 404 on school delete
chore: setup eslint and prettier
docs: add installation instructions to readme
test(schools): add schoolSchema validation tests
```

### Sequência de commits sugerida

1. `chore: initial expo project setup`
2. `chore: configure eslint, prettier and path aliases`
3. `feat: add gluestack theme and shared components`
4. `feat(api): setup mirage server with schools and classes routes`
5. `feat(schools): add types, repository and zustand store`
6. `feat(schools): add school list and card components`
7. `feat(schools): add create and edit school screens`
8. `feat(schools): add delete confirmation dialog`
9. `feat(classes): add types, repository and store`
10. `feat(classes): add class list and form screens`
11. `feat: add search with debounce on schools list`
12. `feat: add responsive layout for tablet`
13. `test: add unit tests for schemas and repositories`
14. `docs: add readme with setup and screenshots`

---

## 14. README de entrega

O `README.md` do repositório público deve conter:

### Template

```markdown
# School Manager

Aplicativo mobile para gestão de escolas públicas e turmas.

## Versões

| Ferramenta   | Versão |
|--------------|--------|
| Node.js      | 20.x   |
| Expo SDK     | 54.x   |
| React        | 19.x   |
| React Native | 0.81.x |
| TypeScript   | 5.x    |

## Funcionalidades

- CRUD de escolas (nome, endereço)
- CRUD de turmas (nome, turno, ano letivo)
- Mock de API com MirageJS
- Busca de escolas
- Layout responsivo (mobile/tablet)

## Instalação

\`\`\`bash
git clone https://github.com/seu-usuario/school-manager.git
cd school-manager
npm install
\`\`\`

## Executando

\`\`\`bash
npx expo start
\`\`\`

Escaneie o QR Code com o app **Expo Go** (Android/iOS).

## Mock de back-end

O MirageJS é iniciado automaticamente em modo desenvolvimento (`__DEV__`).
Endpoints disponíveis:

- `GET/POST /schools`
- `GET/PUT/DELETE /schools/:id`
- `GET/POST /schools/:schoolId/classes`
- `PUT/DELETE /classes/:id`

## Testes

\`\`\`bash
npm test
\`\`\`

## Estrutura do projeto

(feature-first — ver pasta `src/features`)

## Screenshots

![Lista de escolas](./docs/screenshots/schools.png)
```

---

## 15. Checklist final

### Requisitos obrigatórios

- [ ] Expo SDK 54+
- [ ] React 19 / RN 0.81+
- [ ] TypeScript em todo o projeto
- [ ] Expo Router configurado
- [ ] Gluestack UI como base de componentes
- [ ] Zustand (ou alternativa permitida) para estado
- [ ] MirageJS com `/schools` e `/classes`
- [ ] Escola com array de turmas associadas
- [ ] CRUD completo de escolas
- [ ] CRUD completo de turmas
- [ ] README com instalação e execução
- [ ] Repositório público no GitHub

### Diferenciais

- [x] Busca/filtro
- [x] Layout responsivo (tablet)
- [x] Hooks personalizados
- [x] Componentização consistente
- [x] ESLint + Prettier
- [x] Testes unitários
- [x] Commits convencionais e histórico limpo
- [x] AsyncStorage (opcional)

### Antes de enviar

- [ ] App testado em Android e/ou iOS (Expo Go)
- [ ] Nenhum erro crítico no console
- [ ] Fluxos de criar → editar → excluir validados
- [ ] Exclusão de escola remove turmas associadas
- [ ] Validação de formulários funcionando
- [ ] README reproduzível do zero

---

## Cronograma visual

```mermaid
gantt
    title Cronograma School Manager
    dateFormat  YYYY-MM-DD
    section Fundação
    Setup Expo           :a1, 2026-01-01, 1d
    Infra + Mirage       :a2, after a1, 1d
    section Features
    Módulo Escolas       :b1, after a2, 2d
    Módulo Turmas        :b2, after b1, 2d
    section Entrega
    Polimento + Extras   :c1, after b2, 1d
    Testes + README      :c2, after c1, 1d
```

---

## Referências úteis

- [Expo Router — Documentação](https://docs.expo.dev/router/introduction/)
- [Gluestack UI](https://gluestack.io/ui/docs)
- [Zustand](https://zustand.docs.pmnd.rs/)
- [MirageJS](https://miragejs.com/)
- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev/)
- [Testing Library — React Native](https://callstack.github.io/react-native-testing-library/)

---

*Documento gerado como roteiro de desenvolvimento para o desafio técnico School Manager.*
