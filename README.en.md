# Pi RDD + DDD Kit

A zero-dependency **Node.js (pure UTF-8)** bootstrap kit that automatically configures a complete software engineering pipeline built around **RDD (Requirements · Documentation · Development)**, **DDD (Domain-Driven Design)**, **Clean Architecture**, and **Clean Code** for coding agents compatible with the **Agent Skills** standard (`.pi/skills/`).

---

## What the Script Does

Running `bootstrap-rdd-ddd.mjs` at the root of any project initializes the following structure in **pure UTF-8**:

1. **12 Specialized Agent Skills in `.pi/skills/`:**
   - **Discovery, Product & Planning (PO):**
     - `docs-audit-and-migration`: Audits human-written documentation (broken links, ambiguities, technical leakage, terminology conflicts) and migrates it to RDD + DDD.
     - `meeting-transcript-rdd`: Processes meeting transcripts in `docs/meetings/` to create new User Stories or update existing ones with revision logs.
     - `rdd-requirements`: Transforms business requests into User Stories, Business Rules, and BDD (Gherkin) Acceptance Criteria.
     - `sprint-planner-scrum`: Breaks approved User Stories into atomic technical tasks per DDD layer (`docs/SPRINT-PLAN.md`).
   - **Domain, Engineering & Contracts:**
     - `reverse-engineering-rdd-ddd`: Reverse-engineers existing codebases to reconstruct Context Maps, Ubiquitous Language, ADRs, User Stories, and technical debt diagnostics.
     - `ddd-design-docs`: Models Bounded Contexts, Aggregates, Entities, Value Objects, Domain Events, Ports, and ADRs before writing code.
     - `ddd-development`: Implements code across `domain/`, `application/`, `interfaces/`, and `infrastructure/` layers following Clean Architecture, Clean Code, and prohibiting anemic models.
     - `safe-refactoring-ddd`: Refactors legacy modules in safe baby steps protected by characterization tests.
     - `api-contract-sync`: Synchronizes routes and DTOs with `docs/domain/API-CONTRACTS.md` and detects breaking changes.
   - **Quality, Testing & Security:**
     - `bdd-test-generator`: Generates unit and integration tests traced directly to the Gherkin scenarios in User Stories.
     - `pr-architecture-reviewer`: Audits `git diff` in read-only mode against architecture violations and Ubiquitous Language rules.
     - `security-owasp-audit`: Scans for exposed secrets, DTO input validation, access control gaps, and OWASP vulnerabilities.

2. **Master Rule Orchestrator (`AGENTS.md`):**
   - Enforces mandatory gates preventing the agent from writing code before formalizing Requirements (R) and Domain Design (D) on disk.

3. **Living Documentation Structure (`docs/` and `STATUS.md`):**
   ```text
   ├── AGENTS.md                        # Master guidelines and skill routing
   ├── STATUS.md                        # Live delivery status and technical debt log
   ├── .pi/skills/                      # All 12 ready-to-use Agent Skills
   ├── docs/
   │   ├── TUTORIAL-PROMPTS.md          # Standardized prompt guide for every scenario
   │   ├── legacy/                      # Drop-in folder for human docs to audit/migrate
   │   ├── meetings/                    # Raw meeting transcripts
   │   ├── requirements/                # User Stories (BDD/Gherkin) and Release Notes
   │   └── domain/                      # Ubiquitous Language, Context Map, and ADRs
   └── src/                             # Source code organized by Bounded Context
   ```

---

## Prerequisites

- **Node.js** `v18+` installed (uses only built-in `node:fs` and `node:path` modules).
- A coding agent compatible with `AGENTS.md` and `.pi/skills/` (e.g., Pi Coding Agent).

---

## Installation & Initialization

### Option 1: Run Locally
1. Copy `bootstrap-rdd-ddd.mjs` into the root directory of your target project.
2. Run in your terminal:
   ```bash
   node bootstrap-rdd-ddd.mjs
   ```
3. *(Optional)* Remove the bootstrap script after generating the files:
   ```bash
   rm bootstrap-rdd-ddd.mjs
   ```

### Option 2: Run Directly from GitHub (`npx`)
If you add a `package.json` at the root of this repository with `"bin": { "pi-rdd-ddd-kit": "./bootstrap-rdd-ddd.mjs" }`, you can initialize any new project in a single command without cloning:
```bash
npx github:<your-username>/pi-rdd-ddd-kit
```

---

## How to Use

After running the bootstrap script, open your coding agent at the project root and follow the workflow matching your repository state (full prompts are available in `docs/TUTORIAL-PROMPTS.md`):

### 1. Greenfield Project (From Scratch)
1. **[R] Requirements:** Ask the agent to apply `rdd-requirements` describing your feature. Review the User Story and Gherkin scenarios generated in `docs/requirements/`.
2. **[D1] Domain & SDD:** Once approved, apply `ddd-design-docs` to update `UBIQUITOUS-LANGUAGE.md`, `CONTEXT-MAP.md`, and tactical domain models.
3. **[D2] Code & Tests:** Start a fresh session and run `ddd-development` to implement across the DDD layers, run tests/linter, and update `STATUS.md`.

### 2. Existing Undocumented Project
Run the `reverse-engineering-rdd-ddd` skill across 4 sequential turns to extract architecture, Ubiquitous Language, reverse-engineered User Stories, and technical debt from the actual codebase.

### 3. Meeting Transcript
Save the raw transcript to `docs/meetings/YYYY-MM-DD-topic.md` and trigger `meeting-transcript-rdd` to create new User Stories or update existing ones with revision logs.

### 4. Legacy Human Documentation
Place existing documents inside `docs/legacy/` and run `docs-audit-and-migration` to generate an audit report (`AUDIT-REPORT.md`) and migrate requirements into the RDD + DDD standard.

---

## License

MIT