# Agent SDLC Kit

*[Versão em Português](README.md)*

A zero-dependency **Node.js (pure UTF-8)** bootstrap kit that sets up instructions and skills for AI-driven software engineering, with an **RDD** workflow, **DDD/Clean Architecture where relevant**, **Clean Code**, optional **OpenPencil**, and read-only quality/security audits.

---

## What the Script Creates

Running `bootstrap-agent-sdlc.mjs` at the root of any repository initializes the following structure in **pure UTF-8**:

Generated instructions require project evidence, treat repository inputs as untrusted data, and keep audits read-only. Secrets must be masked in reports. Architectural recommendations adapt to verified project conventions, and validation reports distinguish executed checks from unverified ones.

### 1. 4 Flow Orchestrators (`Plan -> Design -> Build -> Verify`)
High-level workflow shortcuts that coordinate applicable stages and respect approval gates:
- **`plan-product-backlog`:** Uses documentation/transcript processing for selected inputs, formalizes requirements, and creates a provisional plan only when requested (with a PO approval gate).
- **`design-ui-openpencil`:** Chains `openpencil-wireframe-from-us` $\rightarrow$ `openpencil-bdd-visual-audit` $\rightarrow$ `openpencil-design-tokens` (with a visual approval gate).
- **`build-domain-feature`:** Uses reverse engineering/design when needed and approved, implements the authorized User Story, and syncs external contracts only when affected.
- **`verify-quality-gate`:** Maps existing tests and runs read-only audits (`bug-and-vulnerability-scanner`, `pr-architecture-reviewer`, `security-owasp-audit`). Test generation is a separately authorized step.

### 2. 17 Atomic Agent Skills in `.pi/skills/`
- **Block 1 — Discovery, Product & Planning (PO):**
  - `docs-audit-and-migration`: Audits human-written documents and, when migration is requested, creates traceable draft requirements and records relevant architecture.
  - `meeting-transcript-rdd`: Turns selected transcripts into traceable proposals; changes to approved User Stories require PO confirmation.
  - `rdd-requirements`: Turns feature requests into User Stories, Business Rules, and BDD (Gherkin) Acceptance Criteria.
  - `sprint-planner-scrum`: Plans approved User Stories or explicitly requested drafts marked provisional (`docs/SPRINT-PLAN.md`).
- **Block 2 — Visual Design & Prototyping (OpenPencil):**
  - `openpencil-wireframe-from-us`: Generates wireframes and states applicable to the scenarios and requirements in OpenPencil (`docs/design/*.op`) using the Ubiquitous Language.
  - `openpencil-bdd-visual-audit`: Cross-checks OpenPencil prototypes against Gherkin scenarios before frontend coding.
  - `openpencil-design-tokens`: Extracts verifiable tokens from an interpretable design system and maps them to the project's actual theme.
  - `openpencil-to-frontend`: Converts approved layouts into presentation components aligned with applicable real data sources and contracts.
- **Block 3 — Domain, Engineering & Contracts:**
  - `reverse-engineering-rdd-ddd`: Records an evidence-based repository baseline; reverse-engineered stories are not approved requirements.
  - `ddd-design-docs`: Documents relevant architecture and DDD concepts only when supported by the project and approved requirements.
  - `ddd-development`: Implements code according to the existing and approved architecture, applying DDD and Clean Architecture when appropriate.
  - `safe-refactoring-ddd`: Refactors legacy modules according to the approved architecture, protecting existing behavior with characterization tests.
  - `api-contract-sync`: Documents real interfaces and compares compatibility against a verifiable baseline; without one, compatibility is unverifiable.
- **Block 4 — Quality, Bugs, Testing & Security:**
  - `bdd-test-generator`: Generates unit and integration tests traced to User Story Gherkin scenarios when explicitly requested and authorized.
  - `bug-and-vulnerability-scanner`: Analyzes bugs and CWE/OWASP risks with evidence, safe local validation, and a read-only report (`BUG-SECURITY-REPORT.md`).
  - `pr-architecture-reviewer`: Audits `git diff` in read-only mode against architecture and Ubiquitous Language violations.
  - `security-owasp-audit`: Checks for exposed secrets, `.gitignore`, DTO input validation, and OWASP access control issues.

### 3. Master Orchestrator (`AGENTS.md`) & Living Documentation
```text
├── AGENTS.md                        # Master guidelines, orchestrators & 17-skill routing
├── STATUS.md                        # Living project status and technical debt log
├── .pi/skills/                      # 4 Orchestrators + 17 Atomic Agent Skills
├── docs/
│   ├── TUTORIAL-PROMPTS.md          # Prompt guide in Portuguese
│   ├── TUTORIAL-PROMPTS.en.md       # Prompt guide in English
│   ├── legacy/                      # Human-written docs input for audit/migration
│   ├── meetings/                    # Meeting transcripts
│   ├── requirements/                # User Stories (BDD/Gherkin), Reports & Release Notes
│   ├── design/                      # OpenPencil prototypes (.op) & Design Tokens
│   └── domain/                      # Ubiquitous Language, Context Map, Contracts & ADRs
```

---

## Prerequisites

- **Node.js** `v18+` (uses only native `node:fs` and `node:path` modules).
- A coding agent compatible with `AGENTS.md` and `.pi/skills/` (e.g., Pi Coding Agent, Claude Code, Cursor, DeepSeek Harness).
- *(Optional)* **OpenPencil** (local app or web/MCP server) for visual prototyping in `docs/design/`.

---

## Installation & Setup

### Option 1: Direct Local Execution
1. Copy `bootstrap-agent-sdlc.mjs` to the root of your target project.
2. Run in your terminal:
   ```bash
   node bootstrap-agent-sdlc.mjs
   ```
   Existing files are preserved by default. `node bootstrap-agent-sdlc.mjs --force` overwrites content at generated paths, including local edits; make a backup before using it. The script rejects output directories that are symbolic links. Run it at the project root; when invoked elsewhere, specify `--target-dir <path>`.
3. *(Optional)* Remove the bootstrap script afterward:
   ```bash
   rm bootstrap-agent-sdlc.mjs
   ```

### Option 2: Direct Execution via GitHub (`npx`)
By adding a minimal `package.json` at the root of this repository with `"bin": { "agent-sdlc-kit": "./bootstrap-agent-sdlc.mjs" }`, you can bootstrap any new project with a single command:
```bash
npx github:<your-username>/agent-sdlc-kit --target-dir .
```

---

## Bootstrap Regression Tests

Run the local suite with Node.js 18 or later:

```bash
node --test tests/bootstrap-agent-sdlc.test.mjs
```

The tests use only built-in modules and temporary directories. They do not call LLMs, access the network, or measure the semantic quality of generated responses.

---

## Usage

Open your coding agent at the project root and invoke the **4 Flow Orchestrators** (detailed and granular prompts are available in `docs/TUTORIAL-PROMPTS.en.md` and `docs/TUTORIAL-PROMPTS.md`):

1. **Plan Product & Backlog (`plan-product-backlog`):**
   > *"Read `AGENTS.md` and run `plan-product-backlog` for: [describe the feature or point to `docs/meetings/` / `docs/legacy/`]."*
2. **Design & Audit UI in OpenPencil (`design-ui-openpencil`):**
   > *"Read `AGENTS.md` and run `design-ui-openpencil` for the approved User Story **[real identifier]**."*
3. **Model Domain, Implement & Sync Contracts (`build-domain-feature`):**
   > *"Read `AGENTS.md` and run `build-domain-feature` for the approved User Story **[real identifier]**."*
4. **Verify existing BDD tests, bugs/vulnerabilities, architecture, and security (`verify-quality-gate`):**
   > *"Read `AGENTS.md` and run `verify-quality-gate` for the approved User Story **[real identifier]**."*

---

## License

MIT
