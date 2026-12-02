# Pi RDD + DDD Kit

🌎 **Language / Idioma:** [Português](README.md) | **English**

A **Node.js (pure UTF-8)** bootstrap kit that automatically configures a complete software engineering pipeline oriented around **RDD (Requirements · Documentation · Development)**, **DDD (Domain-Driven Design)**, **Clean Architecture**, **Clean Code**, and **OpenPencil** for coding agents compatible with the **Agent Skills** standard (`.pi/skills/`).

---

## What the Script Does

When you run `bootstrap-rdd-ddd.mjs` at the root of a project, it creates and initializes in **pure UTF-8** (with zero external dependencies):

### 1. 4 Flow Orchestrators (End-to-End Automation)
To drive the pipeline with **a single command per phase**, the kit includes 4 high-level orchestrator skills that automatically chain the atomic skills on disk:

- **`plan-product-backlog` (Plan Product & Backlog):** Chains `docs-audit-and-migration` $\rightarrow$ `meeting-transcript-rdd` $\rightarrow$ `rdd-requirements` $\rightarrow$ `sprint-planner-scrum`, stopping at the User Story approval gate.
- **`design-ui-openpencil` (Visual UI Prototyping):** Chains `openpencil-wireframe-from-us` $\rightarrow$ `openpencil-bdd-visual-audit` $\rightarrow$ `openpencil-design-tokens`, stopping for visual sign-off in `docs/design/`.
- **`build-domain-feature` (Model Domain & Implement):** Chains `reverse-engineering-rdd-ddd` (for undocumented legacy codebases) $\rightarrow$ `ddd-design-docs` $\rightarrow$ `ddd-development` / `safe-refactoring-ddd` / `openpencil-to-frontend` $\rightarrow$ `api-contract-sync`.
- **`verify-quality-gate` (Quality & Security Gate):** Chains `bdd-test-generator` $\rightarrow$ `pr-architecture-reviewer` $\rightarrow$ `security-owasp-audit` and updates `STATUS.md` and `RELEASE-NOTES.md`.

### 2. 16 Atomic Agent Skills inside `.pi/skills/`
- **Discovery, Product & Planning (PO):**
  - `docs-audit-and-migration`: Audits human-written documentation (broken links, ambiguities, technical leakage, term conflicts) and migrates it to RDD + DDD.
  - `meeting-transcript-rdd`: Processes meeting transcripts in `docs/meetings/` to create new User Stories or update existing ones.
  - `rdd-requirements`: Transforms demands into User Stories, Business Rules, and BDD (Gherkin) Acceptance Criteria.
  - `sprint-planner-scrum`: Breaks approved User Stories into atomic technical tasks by DDD layer (`docs/SPRINT-PLAN.md`).
- **Visual Design & Prototyping (OpenPencil):**
  - `openpencil-wireframe-from-us`: Generates wireframes and prototypes in `docs/design/` from User Stories using official Ubiquitous Language terms and covering happy, empty, loading, and error states.
  - `openpencil-bdd-visual-audit`: Audits OpenPencil frames against the BDD (Gherkin) scenarios of User Stories before frontend implementation.
  - `openpencil-design-tokens`: Extracts colors, typography, and spacing from `docs/design/design-system.op` and syncs project design tokens (`docs/design/DESIGN-TOKENS.md`).
  - `openpencil-to-frontend`: Converts approved layouts into clean frontend components wired to `docs/domain/API-CONTRACTS.md` DTOs without duplicating business rules in the UI.
- **Domain, Engineering & Contracts:**
  - `reverse-engineering-rdd-ddd`: Reverse-engineers existing repositories to reconstruct the Context Map, Ubiquitous Language, ADRs, User Stories, and technical diagnostics.
  - `ddd-design-docs`: Models Bounded Contexts, Aggregates, Entities, Value Objects, Domain Events, Ports, and ADRs prior to coding.
  - `ddd-development`: Implements code across `domain/`, `application/`, `interfaces/`, and `infrastructure/` layers following Clean Architecture, Clean Code, and prohibiting anemic models.
  - `safe-refactoring-ddd`: Refactors legacy modules in safe incremental steps protected by characterization tests.
  - `api-contract-sync`: Syncs real routes and DTOs with `docs/domain/API-CONTRACTS.md` and flags *breaking changes*.
- **Quality, Testing & Security:**
  - `bdd-test-generator`: Generates unit and integration tests traced directly to the Gherkin scenarios in User Stories.
  - `pr-architecture-reviewer`: Audits `git diff` in read-only mode against architecture and Ubiquitous Language violations.
  - `security-owasp-audit`: Checks for exposed secrets, DTO input validation, access control, and OWASP vulnerabilities.

### 3. Master Orchestrator (`AGENTS.md`) & Living Documentation (`docs/`)
```text
├── AGENTS.md                        # Master guidelines, Orchestrators & 16 skills
├── STATUS.md                        # Living delivery status and technical debt
├── .pi/skills/                      # 4 Orchestrators + 16 atomic Agent Skills
├── docs/
│   ├── TUTORIAL-PROMPTS.md          # Prompt guide in Portuguese
│   ├── TUTORIAL-PROMPTS.en.md       # Prompt guide in English
│   ├── legacy/                      # Drop-in folder for human docs to audit/migrate
│   ├── meetings/                    # Alignment meeting transcripts
│   ├── requirements/                # User Stories (BDD/Gherkin) and Release Notes
│   ├── design/                      # OpenPencil prototypes (.op) and Design Tokens
│   └── domain/                      # Ubiquitous Language, Context Map, and ADRs
└── src/                             # Source code organized by Bounded Context
```

---

## Prerequisites

- **Node.js** `v18+` installed (uses only built-in `node:fs` and `node:path` modules).
- A coding agent compatible with `AGENTS.md` and `.pi/skills/` (e.g., Pi Coding Agent).
- *(Optional)* **OpenPencil** (local or web via MCP) for visual prototyping and design token synchronization.

---

## How to Install and Initialize in a Project

### Option 1: Direct Execution via Local File
1. Copy `bootstrap-rdd-ddd.mjs` to the root of your target project.
2. Run in your terminal:
   ```bash
   node bootstrap-rdd-ddd.mjs
   ```
3. *(Optional)* Remove the bootstrap script after generating the files:
   ```bash
   rm bootstrap-rdd-ddd.mjs
   ```

### Option 2: Direct Execution via GitHub (`npx`)
With `package.json` configured at the root of this repository (`"bin": { "pi-rdd-ddd-kit": "./bootstrap-rdd-ddd.mjs" }`), you can initialize any new project with a single command without cloning:
```bash
npx github:<your-usuario>/pi-rdd-ddd-kit
```

---

## How to Use

After running the bootstrap script, open a **clean session** of your coding agent at the project root and use the **4 Flow Orchestrators** (or invoke individual skills as detailed in `docs/TUTORIAL-PROMPTS.en.md`):

### Fast Workflow (1 Command per Stage)
1. **Plan Product, Transcripts & Backlog (`plan-product-backlog`):**
   > *"Read `AGENTS.md` and run `plan-product-backlog` for: **[describe the feature or point to `docs/meetings/` / `docs/legacy/`]**."*
2. **Prototype & Audit Screens in OpenPencil (`design-ui-openpencil`):**
   > *"Read `AGENTS.md` and run `design-ui-openpencil` for `US-001`."*
3. **Model DDD Domain, Implement & Sync Contracts (`build-domain-feature`):**
   > *"Read `AGENTS.md` and run `build-domain-feature` for `US-001`."*
4. **Run BDD Tests, Architecture Review & Security Audit (`verify-quality-gate`):**
   > *"Read `AGENTS.md` and run `verify-quality-gate` for `US-001`."*

---

## License

MIT