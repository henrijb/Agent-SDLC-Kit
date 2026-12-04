# Agent SDLC Kit

*[English Version](README.en.md)*

Kit de inicialização (*bootstrap*) em **Node.js (UTF-8 puro)** que configura automaticamente uma esteira completa de engenharia de software orientada por agentes de IA, combinando **RDD (Requirements · Documentation · Development)**, **DDD (Domain-Driven Design)**, **Clean Architecture**, **Clean Code**, **OpenPencil** e **Auditoria de Qualidade/Segurança** (`.pi/skills/` + `AGENTS.md`).

---

## O que o script faz

Ao executar `bootstrap-agent-sdlc.mjs` na raiz de um projeto, ele cria e inicializa em **UTF-8 puro** (sem dependências externas):

As instruções geradas exigem evidências do projeto, distinguem validações executadas das não verificadas e limitam a três tentativas de correção por comando de validação com falha. Se o bloqueio persistir ou faltar informação essencial, a skill deve parar e relatar a pendência, sem alegar sucesso.

### 1. 4 Orquestradores de Fluxo (`Plan -> Design -> Build -> Verify`)
Atalhos de alto nível que encadeiam automaticamente todas as etapas no disco:
- **`plan-product-backlog`:** Encadeia `docs-audit-and-migration` $\rightarrow$ `meeting-transcript-rdd` $\rightarrow$ `rdd-requirements` $\rightarrow$ `sprint-planner-scrum` (com portão de aprovação PO).
- **`design-ui-openpencil`:** Encadeia `openpencil-wireframe-from-us` $\rightarrow$ `openpencil-bdd-visual-audit` $\rightarrow$ `openpencil-design-tokens` (com portão de aprovação visual).
- **`build-domain-feature`:** Encadeia `reverse-engineering-rdd-ddd` (se legado sem docs) $\rightarrow$ `ddd-design-docs` $\rightarrow$ `ddd-development` / `safe-refactoring-ddd` / `openpencil-to-frontend` $\rightarrow$ `api-contract-sync`.
- **`verify-quality-gate`:** Encadeia `bdd-test-generator` $\rightarrow$ `bug-and-vulnerability-scanner` $\rightarrow$ `pr-architecture-reviewer` $\rightarrow$ `security-owasp-audit` $\rightarrow$ fechamento de `STATUS.md` e `RELEASE-NOTES.md`.

### 2. 17 Agent Skills Atômicas Especializadas em `.pi/skills/`
- **Bloco 1 — Descoberta, Produto & Planejamento (PO):**
  - `docs-audit-and-migration`: Audita documentação escrita por humanos (links quebrados, ambiguidades, vazamento técnico, conflitos de termos) e converte para RDD + DDD.
  - `meeting-transcript-rdd`: Processa transcrições de reuniões em `docs/meetings/` para criar novas User Stories ou atualizar histórias existentes.
  - `rdd-requirements`: Transforma demandas em User Stories, Regras de Negócio e Critérios de Aceite BDD (Gherkin).
  - `sprint-planner-scrum`: Quebra User Stories aprovadas em tarefas técnicas atômicas por camada DDD (`docs/SPRINT-PLAN.md`).
- **Bloco 2 — Design & Prototipação (OpenPencil):**
  - `openpencil-wireframe-from-us`: Gera wireframes e estados de interface (principal, vazio, *loading*, erro) no OpenPencil (`docs/design/*.op`) usando a Linguagem Ubíqua.
  - `openpencil-bdd-visual-audit`: Cruza os protótipos do OpenPencil com os cenários Gherkin das User Stories antes da codificação.
  - `openpencil-design-tokens`: Extrai cores, tipografia e espaçamentos de `docs/design/design-system.op` e sincroniza os tokens do tema.
  - `openpencil-to-frontend`: Converte layouts aprovados em componentes de apresentação limpos conectados aos DTOs de `API-CONTRACTS.md`, sem regras de negócio na UI.
- **Bloco 3 — Domínio, Engenharia & Contratos:**
  - `reverse-engineering-rdd-ddd`: Faz engenharia reversa de repositórios existentes para reconstruir Mapa de Contextos, Linguagem Ubíqua, ADRs, User Stories e diagnóstico técnico.
  - `ddd-design-docs`: Modela Bounded Contexts, Aggregates, Entities, Value Objects, Domain Events, Ports e ADRs antes da codificação.
  - `ddd-development`: Implementa código nas camadas `domain/`, `application/`, `interfaces/` e `infrastructure/` seguindo Clean Architecture, Clean Code e bloqueando modelos anêmicos.
  - `safe-refactoring-ddd`: Refatora módulos legados em passos seguros protegidos por testes de caracterização.
  - `api-contract-sync`: Sincroniza rotas e DTOs reais com `docs/domain/API-CONTRACTS.md` e detecta *breaking changes*.
- **Bloco 4 — Qualidade, Bugs, Testes & Segurança:**
  - `bdd-test-generator`: Gera testes unitários e de integração rastreados aos cenários Gherkin das User Stories.
  - `bug-and-vulnerability-scanner`: Realiza varredura profunda no código em busca de bugs lógicos, *edge cases*, *race conditions*, vazamentos de recursos e falhas CWE/OWASP (`BUG-SECURITY-REPORT.md`).
  - `pr-architecture-reviewer`: Audita o `git diff` em modo somente leitura contra violações de arquitetura e Linguagem Ubíqua.
  - `security-owasp-audit`: Verifica segredos expostos, `.gitignore`, validação de DTOs e controle de acesso OWASP.

### 3. Orquestrador de Regras (`AGENTS.md`) e Documentação Viva
```text
├── AGENTS.md                        # Diretrizes mestre, orquestradores e roteamento das 17 skills
├── STATUS.md                        # Estado vivo da entrega e dívidas técnicas
├── .pi/skills/                      # 4 Orquestradores + 17 Agent Skills atômicas
├── docs/
│   ├── TUTORIAL-PROMPTS.md          # Guia de prompts em Português
│   ├── TUTORIAL-PROMPTS.en.md       # Guia de prompts em Inglês
│   ├── legacy/                      # Entrada de documentos humanos para auditoria/migração
│   ├── meetings/                    # Transcrições de reuniões de alinhamento
│   ├── requirements/                # User Stories (BDD/Gherkin), Relatórios e Release Notes
│   ├── design/                      # Protótipos OpenPencil (.op) e Design Tokens
│   └── domain/                      # Linguagem Ubíqua, Context Map, Contratos e ADRs
└── src/                             # Código-fonte organizado por Bounded Context
```

---

## Pré-requisitos

- **Node.js** `v18+` instalado (utiliza apenas módulos nativos `node:fs` e `node:path`).
- Um agente de codificação compatível com `AGENTS.md` e `.pi/skills/` (ex.: Pi Coding Agent, Claude Code, Cursor, DeepSeek Harness).
- *(Opcional)* **OpenPencil** (app local ou servidor web/MCP) para prototipação visual em `docs/design/`.

---

## Como Instalar e Inicializar em um Projeto

### Opção 1: Execução direta via arquivo local
1. Copie `bootstrap-agent-sdlc.mjs` para a raiz do projeto alvo.
2. Execute no terminal:
   ```bash
   node bootstrap-agent-sdlc.mjs
   ```
   Por padrão, arquivos já existentes são preservados. Para regenerar os arquivos de template do kit explicitamente, use `node bootstrap-agent-sdlc.mjs --force`; ele sobrescreve arquivos do kit com o mesmo caminho, mas nunca remove diretórios ou links de skills existentes. O script exige execução na raiz do projeto; se for chamado de outro local, informe `--target-dir <caminho>`.
3. *(Opcional)* Remova o script de instalação após gerar os arquivos:
   ```bash
   rm bootstrap-agent-sdlc.mjs
   ```

### Opção 2: Execução direta via GitHub (`npx`)
Adicionando um `package.json` na raiz deste repositório com `"bin": { "agent-sdlc-kit": "./bootstrap-agent-sdlc.mjs" }`, você pode inicializar qualquer projeto novo com um único comando:
```bash
npx github:<seu-usuario>/agent-sdlc-kit --target-dir .
```

---

## Como Utilizar

Abra seu agente na raiz do projeto e utilize os **4 Orquestradores de Fluxo** (os prompts detalhados e granulares estão em `docs/TUTORIAL-PROMPTS.md` e `docs/TUTORIAL-PROMPTS.en.md`):

1. **Planejar Produto & Backlog (`plan-product-backlog`):**
   > *"Leia `AGENTS.md` e execute `plan-product-backlog` para: [descreva a demanda ou aponte `docs/meetings/` / `docs/legacy/`]."*
2. **Prototipar Interface no OpenPencil (`design-ui-openpencil`):**
   > *"Leia `AGENTS.md` e execute `design-ui-openpencil` para a `US-001`."*
3. **Modelar Domínio, Codar e Sincronizar Contratos (`build-domain-feature`):**
   > *"Leia `AGENTS.md` e execute `build-domain-feature` para a `US-001`."*
4. **Rodar Testes BDD, Caça a Bugs/Vulnerabilidades, Revisão e Segurança (`verify-quality-gate`):**
   > *"Leia `AGENTS.md` e execute `verify-quality-gate` para a `US-001`."*

---

## Licença

MIT
