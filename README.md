# Pi RDD + DDD Kit

🌎 **Idioma / Language:** **Português** | [English](README.en.md)

Kit de inicialização (*bootstrap*) em **Node.js (UTF-8 puro)** que configura automaticamente um pipeline completo de engenharia de software orientada a **RDD (Requirements · Documentation · Development)**, **DDD (Domain-Driven Design)**, **Clean Architecture**, **Clean Code** e **OpenPencil** para agentes de codificação compatíveis com o padrão **Agent Skills** (`.pi/skills/`).

---

## O que o script faz

Ao executar `bootstrap-rdd-ddd.mjs` na raiz de um projeto, ele cria e inicializa em **UTF-8 puro** (sem dependências externas):

1. **16 Agent Skills especializadas em `.pi/skills/`:**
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

2. **Orquestrador de Regras (`AGENTS.md`):**
   - Define os portões obrigatórios (*gates*) impedindo o agente de escrever código antes de formalizar os requisitos (R) e o modelo de domínio (D) no disco.

3. **Estrutura Viva de Documentação (`docs/` e `STATUS.md`):**
   ```text
   ├── AGENTS.md                        # Diretrizes mestre e roteamento das 16 skills
   ├── STATUS.md                        # Estado vivo da entrega e dívidas técnicas
   ├── .pi/skills/                      # As 16 skills prontas para o agente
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

Após rodar o bootstrap, abra seu agente na raiz do projeto e siga o fluxo correspondente ao estado do repositório (os prompts completos estão em `docs/TUTORIAL-PROMPTS.md` e `docs/TUTORIAL-PROMPTS.en.md`):

### 1. Projeto Novo (Do Zero)
1. **[R] Requisitos:** Peça para aplicar `rdd-requirements` descrevendo a funcionalidade. Revise a User Story e os cenários Gherkin gerados em `docs/requirements/`.
2. **[Design Visual — Opcional]:** Use `openpencil-wireframe-from-us` para criar os protótipos em `docs/design/` e `openpencil-bdd-visual-audit` para validar os critérios Gherkin na UI.
3. **[D1] Domínio & SDD:** Após aprovar a US, peça para aplicar `ddd-design-docs` para atualizar `UBIQUITOUS-LANGUAGE.md`, `CONTEXT-MAP.md` e o design tático.
4. **[D2] Código & Testes:** Abra uma sessão limpa e acione `ddd-development` (e `openpencil-to-frontend` para a UI) para implementar nas camadas DDD, rodar testes/linter e atualizar `STATUS.md`.

### 2. Projeto Existente (Sem Documentação)
Execute a skill `reverse-engineering-rdd-ddd` em 4 etapas (uma por turno) para mapear arquitetura, Linguagem Ubíqua, User Stories reversas e dívidas técnicas a partir do código real.

### 3. Transcrição de Reunião
Salve a transcrição em `docs/meetings/AAAA-MM-DD-tema.md` e acione `meeting-transcript-rdd` para criar novas USs ou atualizar as existentes com histórico de revisão.

### 4. Documentação Humana Legada
Coloque os arquivos antigos em `docs/legacy/` e execute `docs-audit-and-migration` para gerar o relatório de auditoria (`AUDIT-REPORT.md`) e migrar os requisitos para o padrão RDD + DDD.

---

## Licença

MIT