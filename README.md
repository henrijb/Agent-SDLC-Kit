# Agent SDLC Kit

*[English Version](README.en.md)*

Kit de inicialização (*bootstrap*) em **Node.js (UTF-8 puro)** que configura instruções e skills para engenharia de software orientada por agentes de IA, com fluxo **RDD**, práticas de **DDD/Clean Architecture quando pertinentes**, **Clean Code**, **OpenPencil opcional** e auditorias de qualidade/segurança.

---

## O que o script faz

Ao executar `bootstrap-agent-sdlc.mjs` na raiz de um projeto, ele cria e inicializa em **UTF-8 puro** (sem dependências externas):

As instruções geradas exigem evidências do projeto, tratam entradas do repositório como dados não confiáveis e mantêm auditorias somente de leitura. Segredos devem ser mascarados nos relatórios. Recomendações arquiteturais se adaptam às convenções comprovadas do projeto; validações distinguem o que foi executado do que não foi verificado.

### 1. 4 Orquestradores de Fluxo (`Plan -> Design -> Build -> Verify`)
Atalhos de alto nível que coordenam as etapas aplicáveis e respeitam os portões de aprovação:
- **`plan-product-backlog`:** Usa auditoria/migração e processamento de atas quando houver entradas selecionadas, formaliza requisitos e gera um plano provisório somente quando solicitado (com portão de aprovação PO).
- **`design-ui-openpencil`:** Encadeia `openpencil-wireframe-from-us` $\rightarrow$ `openpencil-bdd-visual-audit` $\rightarrow$ `openpencil-design-tokens` (com portão de aprovação visual).
- **`build-domain-feature`:** Usa engenharia reversa/design quando necessários e aprovados, implementa a US autorizada e sincroniza contratos externos somente quando afetados.
- **`verify-quality-gate`:** Mapeia testes existentes e executa auditorias somente de leitura (`bug-and-vulnerability-scanner`, `pr-architecture-reviewer`, `security-owasp-audit`). Geração de testes ocorre em etapa separada e autorizada.

### 2. 17 Agent Skills Atômicas Especializadas em `.pi/skills/`
- **Bloco 1 — Descoberta, Produto & Planejamento (PO):**
  - `docs-audit-and-migration`: Audita documentos humanos e, quando a migração for solicitada, cria requisitos rastreáveis em rascunho e registra arquitetura pertinente.
  - `meeting-transcript-rdd`: Converte transcrições selecionadas em propostas rastreáveis; alterações em User Stories aprovadas aguardam confirmação do PO.
  - `rdd-requirements`: Transforma demandas em User Stories, Regras de Negócio e Critérios de Aceite BDD (Gherkin).
  - `sprint-planner-scrum`: Planeja User Stories aprovadas ou rascunhos explicitamente solicitados e marcados como provisórios (`docs/SPRINT-PLAN.md`).
- **Bloco 2 — Design & Prototipação (OpenPencil):**
  - `openpencil-wireframe-from-us`: Gera wireframes e estados aplicáveis aos cenários e requisitos no OpenPencil (`docs/design/*.op`) usando a Linguagem Ubíqua.
  - `openpencil-bdd-visual-audit`: Cruza os protótipos do OpenPencil com os cenários Gherkin das User Stories antes da codificação.
  - `openpencil-design-tokens`: Extrai tokens comprováveis de um sistema visual interpretável e os mapeia para o tema real do projeto.
  - `openpencil-to-frontend`: Converte layouts aprovados em componentes de apresentação alinhados às fontes de dados e contratos reais aplicáveis.
- **Bloco 3 — Domínio, Engenharia & Contratos:**
  - `reverse-engineering-rdd-ddd`: Registra um baseline do repositório com evidências; histórias reversas não equivalem a requisitos aprovados.
  - `ddd-design-docs`: Documenta arquitetura e conceitos DDD pertinentes somente quando sustentados pelo projeto e requisitos aprovados.
  - `ddd-development`: Implementa código conforme a arquitetura existente e aprovada, aplicando DDD e Clean Architecture quando pertinentes.
  - `safe-refactoring-ddd`: Refatora módulos legados conforme arquitetura aprovada, protegendo comportamento existente com testes de caracterização.
  - `api-contract-sync`: Documenta interfaces reais e compara compatibilidade com um baseline verificável; sem baseline, marca como não verificável.
- **Bloco 4 — Qualidade, Bugs, Testes & Segurança:**
  - `bdd-test-generator`: Gera testes unitários e de integração rastreados aos cenários Gherkin quando solicitado e autorizado.
  - `bug-and-vulnerability-scanner`: Analisa bugs e riscos CWE/OWASP com evidências, validação local segura e relatório somente de leitura (`BUG-SECURITY-REPORT.md`).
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
   Por padrão, arquivos já existentes são preservados. `node bootstrap-agent-sdlc.mjs --force` sobrescreve conteúdo nos caminhos gerados, inclusive edições locais; faça backup antes de usá-lo. O script recusa diretórios de saída que sejam links simbólicos. Ele exige execução na raiz do projeto; se for chamado de outro local, informe `--target-dir <caminho>`.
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

## Testes de Regressão do Bootstrap

Execute a suíte local com Node.js 18 ou superior:

```bash
node --test tests/bootstrap-agent-sdlc.test.mjs
```

Os testes usam apenas módulos nativos e diretórios temporários. Não chamam LLMs, não acessam a rede e não medem a qualidade semântica das respostas geradas.

---

## Como Utilizar

Abra seu agente na raiz do projeto e utilize os **4 Orquestradores de Fluxo** (os prompts detalhados e granulares estão em `docs/TUTORIAL-PROMPTS.md` e `docs/TUTORIAL-PROMPTS.en.md`):

1. **Planejar Produto & Backlog (`plan-product-backlog`):**
   > *"Leia `AGENTS.md` e execute `plan-product-backlog` para: [descreva a demanda ou aponte `docs/meetings/` / `docs/legacy/`]."*
2. **Prototipar Interface no OpenPencil (`design-ui-openpencil`):**
   > *"Leia `AGENTS.md` e execute `design-ui-openpencil` para a User Story aprovada **[identificador real]**."*
3. **Modelar Domínio, Codar e Sincronizar Contratos (`build-domain-feature`):**
   > *"Leia `AGENTS.md` e execute `build-domain-feature` para a User Story aprovada **[identificador real]**."*
4. **Verificar testes BDD existentes, bugs/vulnerabilidades, revisão e segurança (`verify-quality-gate`):**
   > *"Leia `AGENTS.md` e execute `verify-quality-gate` para a User Story aprovada **[identificador real]**."*

---

## Licença

MIT
