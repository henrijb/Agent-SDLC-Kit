# Pi RDD + DDD Kit

🌎 **Idioma / Language:** **Português** | [English](README.en.md)

Kit de inicialização (*bootstrap*) em **Node.js (UTF-8 puro)** que configura automaticamente um pipeline completo de engenharia de software orientada a **RDD (Requirements · Documentation · Development)**, **DDD (Domain-Driven Design)**, **Clean Architecture**, **Clean Code** e **OpenPencil** para agentes de codificação compatíveis com o padrão **Agent Skills** (`.pi/skills/`).

---

## O que o script faz

Ao executar `bootstrap-rdd-ddd.mjs` na raiz de um projeto, ele cria e inicializa em **UTF-8 puro** (sem dependências externas):

### 1. 4 Orquestradores de Fluxo (Automação Ponta a Ponta)
Para operar o pipeline com **apenas 1 comando por fase**, o kit inclui 4 skills orquestradoras que encadeiam automaticamente as skills atômicas no disco:

- **`plan-product-backlog` (Planejar Produto & Backlog):** Encadeia `docs-audit-and-migration` $\rightarrow$ `meeting-transcript-rdd` $\rightarrow$ `rdd-requirements` $\rightarrow$ `sprint-planner-scrum`, parando no portão de aprovação das User Stories.
- **`design-ui-openpencil` (Prototipar Interface Visual):** Encadeia `openpencil-wireframe-from-us` $\rightarrow$ `openpencil-bdd-visual-audit` $\rightarrow$ `openpencil-design-tokens`, parando para revisão visual em `docs/design/`.
- **`build-domain-feature` (Modelar Domínio & Implementar):** Encadeia `reverse-engineering-rdd-ddd` (se legado sem docs) $\rightarrow$ `ddd-design-docs` $\rightarrow$ `ddd-development` / `safe-refactoring-ddd` / `openpencil-to-frontend` $\rightarrow$ `api-contract-sync`.
- **`verify-quality-gate` (Portão de Qualidade & Segurança):** Encadeia `bdd-test-generator` $\rightarrow$ `pr-architecture-reviewer` $\rightarrow$ `security-owasp-audit` e atualiza `STATUS.md` e `RELEASE-NOTES.md`.

### 2. 16 Agent Skills Atômicas em `.pi/skills/`
- **Descoberta, Produto & Planejamento (PO):**
  - `docs-audit-and-migration`: Audita documentação escrita por humanos (links quebrados, ambiguidades, vazamento técnico, conflitos de termos) e converte para RDD + DDD.
  - `meeting-transcript-rdd`: Processa transcrições de reuniões em `docs/meetings/` para criar novas User Stories ou atualizar histórias existentes.
  - `rdd-requirements`: Transforma demandas em User Stories, Regras de Negócio e Critérios de Aceite BDD (Gherkin).
  - `sprint-planner-scrum`: Quebra User Stories aprovadas em tarefas técnicas atômicas por camada DDD (`docs/SPRINT-PLAN.md`).
- **Design Visual & Prototipação (OpenPencil):**
  - `openpencil-wireframe-from-us`: Gera protótipos e wireframes em `docs/design/` a partir das User Stories usando os termos oficiais da Linguagem Ubíqua e cobrindo estados feliz, vazio, *loading* e erro.
  - `openpencil-bdd-visual-audit`: Audita os frames do OpenPencil contra os cenários BDD (Gherkin) das User Stories antes da codificação do frontend.
  - `openpencil-design-tokens`: Extrai cores, tipografia e espaçamentos de `docs/design/design-system.op` e sincroniza os design tokens do projeto (`docs/design/DESIGN-TOKENS.md`).
  - `openpencil-to-frontend`: Converte layouts aprovados em componentes de frontend limpos conectados aos DTOs de `docs/domain/API-CONTRACTS.md`, sem duplicar regras de negócio na UI.
- **Domínio, Engenharia & Contratos:**
  - `reverse-engineering-rdd-ddd`: Faz engenharia reversa de repositórios existentes para reconstruir Mapa de Contextos, Linguagem Ubíqua, ADRs, User Stories e diagnóstico técnico.
  - `ddd-design-docs`: Modela Bounded Contexts, Aggregates, Entities, Value Objects, Domain Events, Ports e ADRs antes da codificação.
  - `ddd-development`: Implementa código nas camadas `domain/`, `application/`, `interfaces/` e `infrastructure/` seguindo Clean Architecture, Clean Code e bloqueando modelos anêmicos.
  - `safe-refactoring-ddd`: Refatora módulos legados em passos seguros protegidos por testes de caracterização.
  - `api-contract-sync`: Sincroniza rotas e DTOs reais com `docs/domain/API-CONTRACTS.md` e detecta *breaking changes*.
- **Qualidade, Testes & Segurança:**
  - `bdd-test-generator`: Gera testes unitários e de integração rastreados aos cenários Gherkin das User Stories.
  - `pr-architecture-reviewer`: Audita o `git diff` em modo somente leitura contra violações de arquitetura e Linguagem Ubíqua.
  - `security-owasp-audit`: Verifica segredos expostos, validação de DTOs, controle de acesso e vulnerabilidades OWASP.

### 3. Orquestrador Mestre (`AGENTS.md`) e Estrutura Viva (`docs/`)
```text
├── AGENTS.md                        # Diretrizes mestre, Orquestradores e 16 skills
├── STATUS.md                        # Estado vivo da entrega e dívidas técnicas
├── .pi/skills/                      # 4 Orquestradores + 16 Skills atômicas
├── docs/
│   ├── TUTORIAL-PROMPTS.md          # Guia de prompts em Português
│   ├── TUTORIAL-PROMPTS.en.md       # Guia de prompts em Inglês
│   ├── legacy/                      # Entrada de documentos humanos para auditoria/migração
│   ├── meetings/                    # Transcrições de reuniões de alinhamento
│   ├── requirements/                # User Stories (BDD/Gherkin) e Release Notes
│   ├── design/                      # Protótipos OpenPencil (.op) e Design Tokens
│   └── domain/                      # Linguagem Ubíqua, Context Map e ADRs
└── src/                             # Código-fonte organizado por Bounded Context
```

---

## Pré-requisitos

- **Node.js** `v18+` instalado (utiliza apenas módulos nativos `node:fs` e `node:path`).
- Um agente de codificação compatível com `AGENTS.md` e `.pi/skills/` (ex.: Pi Coding Agent).
- *(Opcional)* **OpenPencil** (local ou web via MCP) para prototipação visual e sincronização de design tokens.

---

## Como Instalar e Inicializar em um Projeto

### Opção 1: Execução direta via arquivo local
1. Copie `bootstrap-rdd-ddd.mjs` para a raiz do projeto alvo.
2. Execute no terminal:
   ```bash
   node bootstrap-rdd-ddd.mjs
   ```
3. *(Opcional)* Remova o script de instalação após gerar os arquivos:
   ```bash
   rm bootstrap-rdd-ddd.mjs
   ```

### Opção 2: Execução direta via GitHub (`npx`)
Com o `package.json` configurado na raiz deste repositório (`"bin": { "pi-rdd-ddd-kit": "./bootstrap-rdd-ddd.mjs" }`), você pode inicializar qualquer projeto novo com um único comando sem clonar:
```bash
npx github:<seu-usuario>/pi-rdd-ddd-kit
```

---

## Como Utilizar

Após rodar o bootstrap, abra uma **sessão limpa** do seu agente na raiz do projeto e utilize os **4 Orquestradores de Fluxo** (ou acione as skills individualmente conforme detalhado em `docs/TUTORIAL-PROMPTS.md`):

### Fluxo Rápido (1 Comando por Etapa)
1. **Planejar Produto, Atas & Backlog (`plan-product-backlog`):**
   > *"Leia `AGENTS.md` e execute `plan-product-backlog` para: **[descreva a demanda ou aponte `docs/meetings/` / `docs/legacy/`]**."*
2. **Prototipar e Auditar Telas no OpenPencil (`design-ui-openpencil`):**
   > *"Leia `AGENTS.md` e execute `design-ui-openpencil` para a `US-001`."*
3. **Modelar Domínio DDD, Implementar & Sincronizar Contratos (`build-domain-feature`):**
   > *"Leia `AGENTS.md` e execute `build-domain-feature` para a `US-001`."*
4. **Rodar Testes BDD, Revisão de Arquitetura & Segurança (`verify-quality-gate`):**
   > *"Leia `AGENTS.md` e execute `verify-quality-gate` para a `US-001`."*

---

## Licença

MIT