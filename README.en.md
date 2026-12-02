# Pi RDD + DDD Kit

🌎 **Language / Idioma:** [Português](README.md) | **English**

A **Node.js (pure UTF-8)** bootstrap kit that automatically configures a complete software engineering pipeline oriented around **RDD (Requirements · Documentation · Development)**, **DDD (Domain-Driven Design)**, **Clean Architecture**, **Clean Code**, and **OpenPencil** for coding agents compatible with the **Agent Skills** standard (`.pi/skills/`).

---

## What the Script Does

When you run `bootstrap-rdd-ddd.mjs` at the root of a project, it creates and initializes in **pure UTF-8** (with zero external dependencies):

1. **16 Specialized Agent Skills inside `.pi/skills/`:**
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

2. **Rule Orchestrator (`AGENTS.md`):**
   - Enforces mandatory gates preventing the agent from writing code before formalizing requirements (R) and the domain model (D) on disk.

3. **Living Documentation Structure (`docs/` and `STATUS.md`):**
   ```text
   ├── AGENTS.md                        # Master guidelines and routing for all 16 skills
   ├── STATUS.md                        # Living delivery status and technical debt
   ├── .pi/skills/                      # All 16 ready-to-use Agent Skills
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

After running the bootstrap script, open your coding agent at the project root and follow the workflow matching your repository state (complete prompts are available in `docs/TUTORIAL-PROMPTS.md` and `docs/TUTORIAL-PROMPTS.en.md`):

### 1. Greenfield Project (From Scratch)
1. **[R] Requirements:** Ask the agent to apply `rdd-requirements` describing the feature. Review the generated User Story and Gherkin scenarios in `docs/requirements/`.
2. **[Visual Design — Optional]:** Use `openpencil-wireframe-from-us` to create prototypes in `docs/design/` and `openpencil-bdd-visual-audit` to validate Gherkin criteria against the UI.
3. **[D1] Domain & SDD:** Once the User Story is approved, apply `ddd-design-docs` to update `UBIQUITOUS-LANGUAGE.md`, `CONTEXT-MAP.md`, and the tactical design.
4. **[D2] Code & Tests:** Start a clean session and run `ddd-development` (plus `openpencil-to-frontend` for the UI) to implement across the DDD layers, execute tests/linters, and update `STATUS.md`.

### 2. Existing Project (Undocumented)
Run the `reverse-engineering-rdd-ddd` skill across 4 stages (one per turn) to map architecture, Ubiquitous Language, reverse-engineered User Stories, and technical debt from the actual codebase.

### 3. Meeting Transcript
Save the transcript to `docs/meetings/YYYY-MM-DD-topic.md` and trigger `meeting-transcript-rdd` to create new User Stories or update existing ones with a revision history.

### 4. Legacy Human Documentation
Place existing documents inside `docs/legacy/` and run `docs-audit-and-migration` to generate the audit report (`AUDIT-REPORT.md`) and migrate requirements to the RDD + DDD standard.

## License

MIT