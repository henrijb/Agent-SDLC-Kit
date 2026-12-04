import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const bootstrapPath = join(repositoryRoot, "bootstrap-agent-sdlc.mjs");
const expectedSkillNames = [
  "api-contract-sync",
  "bdd-test-generator",
  "bug-and-vulnerability-scanner",
  "build-domain-feature",
  "ddd-design-docs",
  "ddd-development",
  "design-ui-openpencil",
  "docs-audit-and-migration",
  "meeting-transcript-rdd",
  "openpencil-bdd-visual-audit",
  "openpencil-design-tokens",
  "openpencil-to-frontend",
  "openpencil-wireframe-from-us",
  "plan-product-backlog",
  "pr-architecture-reviewer",
  "rdd-requirements",
  "reverse-engineering-rdd-ddd",
  "safe-refactoring-ddd",
  "security-owasp-audit",
  "sprint-planner-scrum",
  "verify-quality-gate",
];

const withTemporaryTarget = (run) => {
  const targetDirectory = mkdtempSync(join(tmpdir(), "agent-sdlc-test-"));

  try {
    run(targetDirectory);
  } finally {
    rmSync(targetDirectory, { recursive: true, force: true });
  }
};

const runBootstrap = (targetDirectory, extraArguments = []) =>
  spawnSync(
    process.execPath,
    [bootstrapPath, "--target-dir", targetDirectory, ...extraArguments],
    { cwd: repositoryRoot, encoding: "utf8" }
  );

test("generates guarded skill files without inventing a source tree", () =>
  withTemporaryTarget((targetDirectory) => {
    const result = runBootstrap(targetDirectory);
    assert.equal(result.status, 0, result.stderr);

    const skillsDirectory = join(targetDirectory, ".pi", "skills");
    const skillDirectories = readdirSync(skillsDirectory, {
      withFileTypes: true,
    }).filter((entry) => entry.isDirectory());

    assert.deepEqual(
      skillDirectories.map((entry) => entry.name).sort(),
      expectedSkillNames
    );
    for (const skillDirectory of skillDirectories) {
      const skillPath = join(
        skillsDirectory,
        skillDirectory.name,
        "SKILL.md"
      );
      const skill = readFileSync(skillPath, "utf8");
      assert.match(skill, /^---\nname: /);
      assert.ok(
        skill.includes("## Regras Gerais de Evidência, Escopo e Parada"),
        `Missing shared guardrails in ${skillDirectory.name}`
      );
    }

    assert.equal(existsSync(join(targetDirectory, "src")), false);
    const initialStatus = readFileSync(
      join(targetDirectory, "STATUS.md"),
      "utf8"
    );
    assert.match(initialStatus, /Não executadas pelo bootstrap/);

    const backlog = readFileSync(
      join(skillsDirectory, "plan-product-backlog", "SKILL.md"),
      "utf8"
    );
    assert.ok(backlog.includes("${files}${dir_files}"));
  }));

test("preserves generated files by default and replaces them only with --force", () =>
  withTemporaryTarget((targetDirectory) => {
    const initialRun = runBootstrap(targetDirectory);
    assert.equal(initialRun.status, 0, initialRun.stderr);

    const agentsPath = join(targetDirectory, "AGENTS.md");
    const originalContent = readFileSync(agentsPath, "utf8");
    const localContent = "LOCAL_TEST_SENTINEL";
    writeFileSync(agentsPath, localContent, "utf8");

    const preservingRun = runBootstrap(targetDirectory);
    assert.equal(preservingRun.status, 0, preservingRun.stderr);
    assert.equal(readFileSync(agentsPath, "utf8"), localContent);

    const forceRun = runBootstrap(targetDirectory, ["--force"]);
    assert.equal(forceRun.status, 0, forceRun.stderr);
    assert.equal(readFileSync(agentsPath, "utf8"), originalContent);
  }));
