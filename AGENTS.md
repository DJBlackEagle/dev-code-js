# Agent Guidelines & Engineering Standards: @djblackeagle/dev-config-js

This document defines binding engineering standards, architectural rules, and developer workflows for AI coding
assistants (Gemini, Antigravity, etc.) writing, refactoring, or testing code in this repository.

---

## 1. Tech Stack & Runtime Environment

- **Runtime:** Node.js 26 (LTS) in a DevContainer environment
- **Package Manager:** `pnpm` (exclusively use `pnpm` – never `npm` or `yarn`)
- **Module System:** Pure ECMAScript Modules (`"type": "module"` in `package.json`)
- **Language:** TypeScript 6 (`^6.0.3`, `<6.1.0` for `typescript-eslint` compatibility) with strict type checking
  (`"strict": true`, `"verbatimModuleSyntax": true`, `"exactOptionalPropertyTypes": true`)
- **Target Stacks Provided by Package:**
  - **Shared Libraries:** Pure TypeScript (Node.js & Universal)
  - **Backend:** NestJS
  - **Frontend:** Angular
- **Testing:** `vitest` with V8 coverage (`@vitest/coverage-v8`) and test UI (`@vitest/ui`)
- **Linting & Formatting:** ESLint 10 (Flat Config `eslint.config.js` with `typescript-eslint` Strict/Stylistic type
  checking), `markdownlint-cli2`, and Prettier
- **Git Tooling:** `husky`, `commitlint` (configured via `commitlint.config.js`), and `lint-staged`

---

## 2. Project Structure & Test Conventions

- **Strict Source / Root Separation:** All exported package presets and configurations reside under `src/` and
  compile/copy into `dist/` during the build step. Root configuration files (`tsconfig*.json`, `eslint.config.js`,
  `.prettierrc.json`, `.markdownlint-cli2.jsonc`, `.lintstagedrc.js`, `commitlint.config.js`, `vitest.config.ts`)
  belong exclusively to this repository's own development workflow (Self-Dogfooding).
- **Co-located Specs:** All unit tests reside directly alongside their corresponding source file as `*.spec.ts`
  (e.g., `src/index.ts` and `src/index.spec.ts`). The file extension `*.test.ts` is strictly prohibited.
- **Integration Tests:** End-to-end and preset verification tests reside under `tests/`.
- **Build Isolation:** `tsconfig.build.json` strictly excludes all `*.spec.ts` files and `tests/` from the production
  build (`dist/`).

```text
├── src/
│   ├── cli/
│   │   ├── bin.ts                   # CLI Binary Entrypoint
│   │   ├── bin.spec.ts              # Co-located Unit Spec
│   │   ├── init.ts                  # Init CLI Scaffolding Logic
│   │   └── init.spec.ts             # Co-located Unit Spec
│   ├── commitlint/
│   │   ├── index.ts                 # Shared Commitlint Conventional Commits Preset
│   │   └── index.spec.ts            # Co-located Unit Spec
│   ├── eslint/
│   │   ├── angular.ts               # Angular ESLint Flat Config Building Block
│   │   ├── angular.spec.ts          # Co-located Unit Spec
│   │   ├── base.ts                  # Strict Base JS/TS + JSDoc ESLint Config
│   │   ├── base.spec.ts             # Co-located Unit Spec
│   │   ├── css.ts                   # CSS ESLint Flat Config Building Block
│   │   ├── css.spec.ts              # Co-located Unit Spec
│   │   ├── index.ts                 # Central ESLint Exports & Stack Presets
│   │   ├── index.spec.ts            # Co-located Unit Spec
│   │   ├── json.ts                  # JSON & JSONC ESLint Flat Config Building Block
│   │   ├── json.spec.ts             # Co-located Unit Spec
│   │   ├── markdown.ts              # Markdown Code-Block ESLint Flat Config Building Block
│   │   ├── markdown.spec.ts         # Co-located Unit Spec
│   │   ├── nestjs.ts                # NestJS ESLint Flat Config Building Block
│   │   ├── nestjs.spec.ts           # Co-located Unit Spec
│   │   ├── package-json.ts          # package.json ESLint Flat Config Building Block
│   │   ├── package-json.spec.ts     # Co-located Unit Spec
│   │   ├── prettier.ts              # Prettier Rule Conflict Disabler
│   │   ├── prettier.spec.ts         # Co-located Unit Spec
│   │   ├── vitest.ts                # Vitest Spec/Test ESLint Building Block
│   │   ├── vitest.spec.ts           # Co-located Unit Spec
│   │   ├── yaml.ts                  # YAML ESLint Flat Config Building Block
│   │   └── yaml.spec.ts             # Co-located Unit Spec
│   ├── lint-staged/
│   │   ├── index.ts                 # Shared Lint-Staged Pre-Commit Preset
│   │   └── index.spec.ts            # Co-located Unit Spec
│   ├── markdownlint/
│   │   ├── index.jsonc              # Shared Markdownlint-cli2 Preset
│   │   └── index.spec.ts            # Co-located Unit Spec
│   ├── prettier/
│   │   ├── index.ts                 # Shared Prettier Configuration Preset
│   │   └── index.spec.ts            # Co-located Unit Spec for Prettier Preset
│   ├── tsconfig/
│   │   ├── angular.json             # Angular TypeScript Preset
│   │   ├── angular.spec.ts          # Co-located Unit Spec
│   │   ├── base.json                # Strict Base TypeScript Preset
│   │   ├── base.spec.ts             # Co-located Unit Spec
│   │   ├── library.json             # Shared Library TypeScript Preset
│   │   ├── library.spec.ts          # Co-located Unit Spec
│   │   ├── nestjs.json              # NestJS TypeScript Preset
│   │   └── nestjs.spec.ts           # Co-located Unit Spec
│   ├── vitest/
│   │   ├── angular.ts               # Angular Vitest Configuration Preset
│   │   ├── angular.spec.ts          # Co-located Unit Spec
│   │   ├── base.ts                  # Base Vitest Configuration Preset (Library / Node.js)
│   │   ├── base.spec.ts             # Co-located Unit Spec
│   │   ├── index.ts                 # Central Vitest Exports
│   │   ├── index.spec.ts            # Co-located Unit Spec
│   │   ├── nestjs.ts                # NestJS Vitest Configuration Preset
│   │   └── nestjs.spec.ts           # Co-located Unit Spec
│   ├── index.ts                     # Public Package Root Exports
│   └── index.spec.ts                # Co-located Unit Spec
├── tests/
│   ├── package-exports.spec.ts      # End-to-End Package & Stack Verification Spec
│   └── smoke.mjs                    # Packed Consumer Smoke Test Runner
├── .devcontainer/                   # Repository DevContainer Setup (Node 22-26 via NVM)
├── .github/
│   ├── ISSUE_TEMPLATE/              # Structured GitHub Issue Forms
│   ├── workflows/                   # GitHub Actions CI & Automation Workflows
│   ├── dependabot.yml               # Automated Dependency Updates
│   ├── labels.yml                   # Repository Label Definitions
│   └── PULL_REQUEST_TEMPLATE.md     # Pull Request Checklist Template
├── .husky/
│   ├── commit-msg                   # Commitlint Git Hook
│   └── pre-commit                   # Lint-Staged Git Hook
├── .tmp/
│   └── .gitkeep                     # Keeps .tmp/ directory for local tarball builds
├── .vscode/
│   └── settings.json                # Workspace Editor & Formatter Settings
├── .editorconfig                    # IDE Standardization (LF, 2 Spaces, UTF-8)
├── .gitattributes                   # LF Enforcement & Binary Handling
├── .gitignore                       # Node, pnpm, build, env, coverage
├── .lintstagedrc.js                 # Pre-commit Staged Files Linting & Formatting
├── .markdownlint-cli2.jsonc         # Markdownlint Rules & Ignores
├── .prettierrc.json                 # Prettier Rules
├── .prettierignore                  # Prettier Exclusions
├── .release-please-manifest.json    # Release Please Version Manifest
├── AGENTS.md                        # AI Agent Guidelines & Engineering Standards
├── CHANGELOG.md                     # Auto-generated by Release Please – do not edit manually
├── CODE_OF_CONDUCT.md               # Contributor Covenant Code of Conduct
├── CODEOWNERS                       # Repository Code Owners
├── commitlint.config.js             # Conventional Commits Configuration
├── CONTRIBUTING.md                  # Contribution & Commit Message Guidelines
├── eslint.config.js                 # ESLint Flat Config (Strict Type-Checked)
├── LICENSE.md                       # MIT License
├── package.json                     # Scripts, Exports & Dependencies
├── pnpm-workspace.yaml              # pnpm Supply-Chain & Build Policies
├── README.md                        # Project Documentation & Quickstart
├── release-please-config.json       # Release Please Configuration
├── SECURITY.md                      # Security & Vulnerability Disclosure Policy
├── tsconfig.json                    # Base TypeScript Config (Workspace/Editor)
├── tsconfig.build.json              # Production Build (excludes *.spec.ts)
├── tsconfig.eslint.json             # Linting Config (Type-checked across repo)
└── vitest.config.ts                 # Test Runner Config (node env, v8 coverage)
```

---

## 3. Developer Workflows & Commands

Always execute commands via `pnpm`:

- **Run typecheck:** `pnpm typecheck` (`tsc --noEmit`)
- **Run all tests with text coverage:** `pnpm test` (`vitest run --coverage.enabled --coverage.reporter=text`)
- **Run unit tests:** `pnpm test:unit` (`vitest run src --coverage.enabled --coverage.reporter=text`)
- **Run consumer smoke test:** `pnpm test:smoke` (`node tests/smoke.mjs`, installs packed tarball into a clean
  temporary consumer project and runs `tsc`, `eslint`, `prettier`, `vitest`, and `markdownlint-cli2`, run after
  `pnpm build`)
- **Run tests in watch mode:** `pnpm test:watch` (`vitest`)
- **Generate coverage report:** `pnpm test:coverage` (`vitest run --coverage`)
- **Lint code & markdown:** `pnpm lint` (`eslint . && markdownlint-cli2`)
- **Automatically fix lint issues:** `pnpm lint:fix` (`eslint . --fix && markdownlint-cli2 --fix`)
- **Check formatting:** `pnpm format` (`prettier --check .`)
- **Apply formatting:** `pnpm format:fix` (`prettier --write .`)
- **Clean workspace:** `pnpm clean` (executes `clean:build`, `clean:node`, `clean:coverage`, `clean:tmp`)
- **Compile production build:** `pnpm build` (`tsc -p tsconfig.build.json && pnpm run build:assets`, where
  `build:assets` runs modular `build:assets:*` sub-scripts via `pnpm run "/^build:assets:.*/"`, such as
  `build:assets:cli`, `build:assets:markdownlint`, and `build:assets:tsconfig`)
- **Pack local tarball for testing:** `pnpm build:pack` (packs the `.tgz` tarball into `.tmp/`, run after `pnpm build`)
- **Verify package exports & dist artifacts:** `pnpm verify:package` (`publint --strict` and `pnpm verify:types` via
  `@arethetypeswrong/cli` (`attw --profile esm-only`), run after `pnpm build`)
- **Verify TypeScript module resolution:** `pnpm verify:types` (packs tarball via `pnpm pack` and runs `attw`)

### Verification Strategy by Change Scope

To optimize turnaround times and avoid redundant compute cycles, execute only the verification commands appropriate
for the scope of modified files:

| Change Scope                     | Modified Files                                                         | Required Verification Commands                                                                                                      | Redundant / Skip                                   |
| :------------------------------- | :--------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------- |
| **Documentation & Config Data**  | `*.md`, `.editorconfig`, `.prettierrc.json`, `.gitignore`, `.vscode/*` | `pnpm format` + `pnpm lint`                                                                                                         | ⏭️ Skip `typecheck` and all `test` suites          |
| **Preset Logic & Specs**         | `src/**/*.ts`, `src/**/*.json`, `src/**/*.jsonc`                       | `pnpm format` + `pnpm lint` + `pnpm typecheck` + `pnpm test:unit`                                                                   | ⏭️ Skip full build unless verifying `dist/` output |
| **Dependencies & Build Tooling** | `package.json`, `pnpm-lock.yaml`, `tsconfig*.json`, `eslint.config.js` | Full suite: `pnpm format` + `pnpm lint` + `pnpm typecheck` + `pnpm test` + `pnpm build` + `pnpm verify:package` + `pnpm test:smoke` | —                                                  |

---

## 4. TypeScript & Coding Standards

1. **Strict Type Safety:**
   - No `any`. Use `unknown` and narrow types with explicit type guards.
   - Type assertions (`as TargetType`) are strictly forbidden unless technically unavoidable and explicitly justified
     with JSDoc comments.
2. **ESM & Node Built-ins:**
   - Standard ESM only (`import ... from '...'`).
   - Node built-in modules must always use the `node:` prefix (e.g., `import path from 'node:path';`,
     `import { fileURLToPath } from 'node:url';`).
   - No legacy CommonJS artifacts (`require`, `module.exports`, `__dirname` – use `import.meta.dirname` instead).
3. **Repository Language:**
   - All repository artifacts—source code, inline comments, JSDoc, outputs/error messages, documentation (`*.md`),
     GitHub issues, commit messages, and pull request descriptions—must be written in **English**.
4. **Grouped Exports at File End (Revealing Module Pattern):**
   - No inline named exports (`export function ...`, `export const ...`). All functions, classes, constants,
     interfaces, and types must be declared locally.
   - Each file must end with a single, consolidated `export { ... };` block (types explicitly prefixed with `type`
     per `verbatimModuleSyntax`). Default exports (`export default ...`) are only used at the end of configuration
     entrypoints where required by external tooling (e.g., ESLint, Prettier, Vitest, Commitlint, Lint-Staged).
5. **Public Library API (`src/index.ts` & Subpath Exports):**
   - `package.json` `"exports"` and `src/index.ts` define the clean, documented public API of
     `@djblackeagle/dev-config-js`.
   - Internal helper utilities must not be leaked into public exports unless explicitly designed for consumer use.

---

## 5. Configuration Package Specific Guidelines

1. **ESLint 10 Flat Config Exclusively:**
   - All ESLint configurations must strictly use the modern ESLint v10 Flat Config array/object format with typed
     `ConfigArray` arrays (`import type { ConfigArray } from 'typescript-eslint'`). Avoid deprecated
     `tseslint.config(...)` helpers and legacy `.eslintrc` formats.
2. **Modular & Composable Presets:**
   - Configurations must be modularly separated (`base`, `library`, `nestjs`, `angular`, `vitest`, `prettier`) so
     consumers can either use complete stack presets or compose individual building blocks.
3. **Zero Side Effects at Import Time:**
   - Importing any preset or module from `@djblackeagle/dev-config-js` must be completely side-effect-free. Modules
     must only construct and return configuration objects or arrays.
4. **Self-Dogfooding:**
   - All implemented configuration presets (`tsconfig`, `prettier`, `eslint`, `vitest`, `markdownlint`, `commitlint`,
     `lint-staged`) are adopted by this repository's root configurations or verified against them via co-located
     `*.spec.ts` synchronization tests.

---

## 6. Git, Issue & Pull Request Workflow

1. **Plan-First & Iterative Approval:**
   - Before making any code or file changes, present a concrete implementation plan and wait for explicit user
     approval.
   - If the user initiates a discussion or requests changes to the plan, present the updated plan and wait for
     approval again before modifying any files.
2. **Issues First (with Optional GitHub MCP Creation):**
   - Always create a GitHub issue in English following the exact sections/headings of the matching template in
     `.github/ISSUE_TEMPLATE/` and matching labels from `.github/labels.yml` before starting implementation.
   - When the `github` MCP server is available, the agent may create issues (`issue_write`) upon user approval,
     including when pre-planning multiple issues ahead of implementation. Otherwise, provide the issue details for
     manual creation.
3. **Pre-Implementation Branch Verification & Creation:**
   - Do **not** create a branch when merely planning or filing issues ahead of time; create the issue branch only when
     starting implementation of a specific, approved issue.
   - When starting implementation of an issue and the `github` MCP server is available, update the issue via
     `issue_write` to add the `in-progress` label (and remove `needs-triage` if present).
   - Before starting implementation, check whether the workspace is on the matching issue branch (`git status -sb` /
     `git fetch`).
   - If not on the right branch: if it already exists locally or on `origin`, check it out (`git checkout <branch>`).
     Otherwise, once the issue exists and the plan is approved, create the branch from `origin/main` (locally via
     `git checkout -b <issue-number>-<slug> origin/main`, or via `github` MCP `create_branch` if permitted), or wait
     for the user if manual branch creation is preferred.
4. **Branching, Rebasing & Merging:**
   - Follow `1 Issue = 1 Branch = 1 Pull Request`. Never push directly to `main`.
   - Keep feature branches up to date with `git rebase main` rather than creating merge commits (`git merge main`).
   - Pull requests are integrated into `main` via **Squash and merge** with linear history, signed commits, and the
     passing `All status checks passed` CI gate.
5. **Commit Messages & Signed Local Commits:**
   - Write commit messages in English following Conventional Commits as enforced by `commitlint.config.js`, and include
     `Closes #<number>` in the footer when resolving an issue.
   - Choose commit types by **published package impact** according to `release-please-config.json`: only use
     changelog-visible types (`feat:`, `fix:`, `perf:`, `revert:`, `refactor:`, `docs:`) when the published npm package
     (`src/`, `package.json`) or user-facing package documentation (`README.md`, API/JSDoc) changes. Always use `ci:`
     or `chore:` for internal repository, CI workflow, template, root-config, and AI/community files (`.github/*`,
     `AGENTS.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`)—including CI/workflow bugfixes (e.g.,
     `ci(workflows): fix ...`, never `fix(workflows): ...`)—so they stay hidden from `CHANGELOG.md`.
   - Always create commits locally via `git` so commits remain signed—never commit or push code changes through GitHub
     MCP file-write APIs (`create_or_update_file`, `push_files`).
6. **Pull Requests:**
   - Write PR titles (Conventional Commits) and descriptions in English following `.github/PULL_REQUEST_TEMPLATE.md`.
   - When the `github` MCP server is available and the branch has been pushed, the agent may create the PR via
     `create_pull_request` after user approval.
7. **Post-Implementation Handover & Interactive Commit Approval:**
   - After completing implementation and verification, always output a ready-to-use **commit message** (Conventional
     Commits per `commitlint.config.js`, including `Closes #<number>`) and a **PR title + description** following
     `.github/PULL_REQUEST_TEMPLATE.md`.
   - Ask the user whether the agent should execute the local `git commit` (signed) and `git push` (and open the PR via
     GitHub MCP if available) after they have reviewed the changes—never commit or push without explicit user
     approval.

---

## 7. Agent Do's & Don'ts

- **DO:**
  - Always present a plan (and any updated plan after discussion) for approval and verify the active issue branch before
    modifying files.
  - Always output a ready-to-use commit message and PR title/description after finishing implementation and
    verification, and ask for explicit approval before running `git commit` / `git push`.
  - Always co-locate unit tests alongside source files as `*.spec.ts`.
  - Always declare symbols locally and group exports in a single `export { ... };` statement at the end of each file.
  - Apply scoped verification matching the change scope (see Section 3): For pure documentation (`*.md`) or
    formatting rules, running `pnpm format` and `pnpm lint` is sufficient. Run `pnpm typecheck`, `pnpm lint`, and
    relevant tests (`pnpm test:unit` or `pnpm test`) whenever TypeScript source code or dependencies are altered.
  - Monitor test coverage: Run `pnpm test:coverage` whenever adding new features or logic branches, ensuring all
    metrics at least meet the thresholds configured in `vitest.config.ts` with a target of **100% coverage**.
  - Keep `AGENTS.md` and `README.md` synchronized whenever changing architecture, directory structure, scripts, or
    exported presets.
- **DON'T:**
  - Never create branches or modify files before an issue exists and the plan is approved, and never run `git commit`
    or `git push` without explicit user confirmation after handover.
  - Never commit or push file changes via GitHub MCP APIs (`create_or_update_file`, `push_files`), as those bypass
    local commit signing.
  - Never execute heavy test suites (`pnpm test`) unnecessarily when only markdown documents, JSON config data,
    comments, or formatting rules are modified.
  - Never let `AGENTS.md` or `README.md` become outdated when introducing new features, configuration presets, new
    scripts, or structural adjustments.
  - Never edit `CHANGELOG.md` manually — it is generated and updated automatically by Release Please via
    `.github/workflows/release.yml`.
  - Never use the file extension `*.test.ts`.
  - Never leave non-English comments, documentation, commit messages, or PR/issue descriptions.
  - Never modify build, ESLint, or Prettier configurations without explicit user consultation.
  - Never perform unrequested file modifications when the user only asks for a comparison, explanation, or
    recommendation.
  - Never introduce legacy packages such as `jest`, `@alanta/*`, `eslint-config-airbnb*`, `ts-node`, or
    CommonJS-only tooling.
