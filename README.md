# Welcome to @djblackeagle/dev-config-js <!-- omit in toc -->

[![npm version](https://img.shields.io/npm/v/@djblackeagle/dev-config-js.svg)][REF_INTERN_URL_NPMJS_PACKAGE]
[![Downloads](https://img.shields.io/npm/dm/@djblackeagle/dev-config-js.svg)][REF_INTERN_URL_NPMJS_PACKAGE]
[![License](https://img.shields.io/badge/License-MIT-blue.svg)][REF_INTERN_FILE_MD_LICENSE]
[![CodeQL](https://github.com/DJBlackEagle/dev-config-js/actions/workflows/codeql.yml/badge.svg)][REF_INTERN_URL_WORKFLOW_CODEQL]
[![Build Status](https://github.com/DJBlackEagle/dev-config-js/actions/workflows/pullrequest-status-checks.yml/badge.svg)][REF_INTERN_URL_WORKFLOW_CQAT]
[![Release & Publish](https://github.com/DJBlackEagle/dev-config-js/actions/workflows/release.yml/badge.svg)][REF_INTERN_URL_WORKFLOW_RELEASE]
[![Dependabot Updates](https://github.com/DJBlackEagle/dev-config-js/actions/workflows/dependabot/dependabot-updates/badge.svg)][REF_INTERN_URL_WORKFLOW_DEPENDABOT]
[![Code Style](https://img.shields.io/badge/code_style-@djblackeagle--dev--config--js-blue.svg)][REF_INTERN_FILE_MD_README]

Centralized, modular TypeScript, ESLint (Flat Config), Prettier, Markdownlint, Vitest, and Git tooling configuration
for Node.js, NestJS, and Angular projects.

## Table of Contents <!-- omit in toc -->

- [Benefits](#benefits)
- [Package Exports Overview](#package-exports-overview)
- [Getting Started](#getting-started)
  - [TypeScript (`tsconfig`) Presets](#typescript-tsconfig-presets)
  - [Prettier Preset](#prettier-preset)
  - [ESLint Flat Config Presets](#eslint-flat-config-presets)
  - [Markdownlint Preset](#markdownlint-preset)
  - [Vitest Presets](#vitest-presets)
  - [Commitlint Preset](#commitlint-preset)
  - [Lint-Staged Preset](#lint-staged-preset)
- [End-to-End Stack Integration Guides](#end-to-end-stack-integration-guides)
  - [1. Shared TypeScript Library (Node.js / Universal)](#1-shared-typescript-library-nodejs--universal)
  - [2. NestJS Backend Service](#2-nestjs-backend-service)
  - [3. Angular Frontend Application](#3-angular-frontend-application)
- [Contributing](#contributing)
- [Code of Conduct](#code-of-conduct)
- [Security](#security)
- [License](#license)
- [Additional Resources](#additional-resources)

## Benefits

Using `@djblackeagle/dev-config-js` offers several advantages for your projects:

- **Single Source of Truth:** Unified configuration presets for TypeScript, ESLint, Prettier, Vitest, Markdownlint,
  Commitlint, and Lint-Staged across all repositories.
- **Modern ESM & Flat Config Architecture:** Built natively as an ECMAScript Module (`"type": "module"`) using the
  modern ESLint Flat Config system.
- **Modular & Composable:** Dedicated presets tailored for Shared TypeScript Libraries, NestJS Backends, and Angular
  Frontends.

## Package Exports Overview

| Export Path                                         | Target Tool       | Description                                                                      |
| :-------------------------------------------------- | :---------------- | :------------------------------------------------------------------------------- |
| `@djblackeagle/dev-config-js`                       | Central API       | Re-exports all JavaScript/TypeScript presets, factories, and types               |
| `@djblackeagle/dev-config-js/tsconfig/base.json`    | TypeScript        | Strict ES2023 / NodeNext base compiler configuration                             |
| `@djblackeagle/dev-config-js/tsconfig/library.json` | TypeScript        | Shared TypeScript library preset (`declaration`, `sourceMap`)                    |
| `@djblackeagle/dev-config-js/tsconfig/nestjs.json`  | TypeScript        | NestJS backend preset (`experimentalDecorators`, `emitDecoratorMetadata`)        |
| `@djblackeagle/dev-config-js/tsconfig/angular.json` | TypeScript        | Angular frontend preset (`bundler` resolution, `angularCompilerOptions`)         |
| `@djblackeagle/dev-config-js/prettier`              | Prettier          | Shared Prettier configuration (`singleQuote`, `printWidth: 100`, JSONC override) |
| `@djblackeagle/dev-config-js/eslint`                | ESLint 10+        | Stack presets (`eslintPresets.library`, `.nestjs`, `.angular`) & blocks          |
| `@djblackeagle/dev-config-js/markdownlint`          | markdownlint-cli2 | Shared Markdownlint ruleset (`MD013` 120 chars, standard ignores)                |
| `@djblackeagle/dev-config-js/vitest`                | Vitest            | Base Node.js / library test & V8 coverage preset (`vitestBaseConfig`)            |
| `@djblackeagle/dev-config-js/vitest/nestjs`         | Vitest            | NestJS test & V8 coverage preset (`vitestNestjsConfig`)                          |
| `@djblackeagle/dev-config-js/vitest/angular`        | Vitest            | Angular test & V8 coverage preset (`vitestAngularConfig`, `jsdom` env)           |
| `@djblackeagle/dev-config-js/commitlint`            | Commitlint        | Conventional Commits preset (`commitlintConfig`, `createCommitlintConfig`)       |
| `@djblackeagle/dev-config-js/lint-staged`           | lint-staged       | Pre-commit staged files preset (`lintStagedConfig`, `createLintStagedConfig`)    |

## Getting Started

This section will guide you through setting up and configuring `@djblackeagle/dev-config-js`
in your project.

Install the package together with `typescript` (which is intentionally not bundled so each project can control its own
TypeScript version):

```bash
pnpm add -D @djblackeagle/dev-config-js typescript
```

### Bundled vs. Required Dependencies

| Category                                              | Packages                                                                                                                                                 | What to do in your project                                         |
| :---------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------- |
| **Not bundled (install as `devDependencies`)**        | `typescript`, `@types/node` (for `base.json`, `library.json`, `nestjs.json`)                                                                             | Install explicitly in your consumer project                        |
| **Bundled (`dependencies`, loaded via config)**       | All ESLint plugins (`typescript-eslint`, `angular-eslint`, `@eslint/*`, `eslint-plugin-*`, `eslint-config-prettier`, `globals`)                          | Nothing — resolved automatically via `@djblackeagle/dev-config-js` |
| **Bundled (`dependencies`, CLI / test / hook tools)** | `eslint`, `husky`, `prettier`, `vitest`, `@vitest/coverage-v8`, `markdownlint-cli2`, `lint-staged`, `@commitlint/cli`, `@commitlint/config-conventional` | Included as transitive dependencies; see the `pnpm` note below     |

> [!NOTE]
> **Strict `pnpm` isolation:** Because `pnpm` does not hoist transitive dependencies by default, any CLI binary invoked
> directly from `package.json` scripts or Husky hooks (`eslint`, `husky`, `prettier`, `vitest`, `markdownlint-cli2`,
> `lint-staged`, `commitlint`)—as well as direct imports in code (e.g. `import { describe, it, expect } from 'vitest'`
> in `*.spec.ts`)—should also be installed as direct `devDependencies` in your consumer project (or invoked via
> `node_modules/@djblackeagle/dev-config-js/node_modules/.bin/<tool>`). When running `vitest` with `--coverage.enabled`,
> install `@vitest/coverage-v8` alongside `vitest`.

To scaffold the matching configuration files automatically for your stack (`library`, `nestjs`, or `angular`), run:

```bash
pnpm dlx @djblackeagle/dev-config-js init --stack library
# or: npx @djblackeagle/dev-config-js init --stack nestjs
# add --force to overwrite existing configuration files
# add --no-<tool> (e.g. --no-prettier, --no-commitlint, --no-vitest) to skip specific files
# add --no-deps to skip adding missing devDependencies to package.json
# add --no-scripts to skip adding missing standard scripts to package.json
```

`init` creates `tsconfig*.json`, `eslint.config.js`, `prettier.config.mjs`, `.prettierignore`, `commitlint.config.js`,
`.lintstagedrc.js`, `.markdownlint-cli2.jsonc`, `.editorconfig`, `.husky/pre-commit`, `.husky/commit-msg`, and
`vitest.config.ts`. If a `package.json` exists in the target directory, it also appends missing
`devDependencies` and standard `scripts` without overwriting existing entries (unless `--no-deps` or `--no-scripts`
is passed).

### TypeScript (`tsconfig`) Presets

Extend one of the modular TypeScript presets in your project's `tsconfig.json`:

- **Shared Library (`@djblackeagle/dev-config-js/tsconfig/library.json`):**

  ```json
  {
    "$schema": "https://json.schemastore.org/tsconfig",
    "extends": "@djblackeagle/dev-config-js/tsconfig/library.json",
    "compilerOptions": {
      "outDir": "./dist",
      "rootDir": "./src"
    },
    "include": ["src/**/*"]
  }
  ```

- **NestJS Backend (`@djblackeagle/dev-config-js/tsconfig/nestjs.json`):**

  ```json
  {
    "$schema": "https://json.schemastore.org/tsconfig",
    "extends": "@djblackeagle/dev-config-js/tsconfig/nestjs.json",
    "compilerOptions": {
      "outDir": "./dist",
      "baseUrl": "./"
    },
    "include": ["src/**/*"]
  }
  ```

- **Angular Frontend (`@djblackeagle/dev-config-js/tsconfig/angular.json`):**

  ```json
  {
    "$schema": "https://json.schemastore.org/tsconfig",
    "extends": "@djblackeagle/dev-config-js/tsconfig/angular.json"
  }
  ```

- **Base Configuration (`@djblackeagle/dev-config-js/tsconfig/base.json`):**

  ```json
  {
    "$schema": "https://json.schemastore.org/tsconfig",
    "extends": "@djblackeagle/dev-config-js/tsconfig/base.json"
  }
  ```

> [!NOTE]
> `base.json` (and therefore `library.json` and `nestjs.json`) sets `"types": ["node"]`. Install `@types/node` as a
> `devDependency` (`pnpm add -D @types/node`), or override `"types": []` in your `tsconfig.json` for pure
> browser/universal libraries to avoid `TS2688: Cannot find type definition file for 'node'`.

### Prettier Preset

Reference the shared Prettier preset directly in your `package.json`:

```json
{
  "prettier": "@djblackeagle/dev-config-js/prettier"
}
```

Or import and extend it in `prettier.config.js` to customize options:

```js
import prettierConfig from '@djblackeagle/dev-config-js/prettier';

export default {
  ...prettierConfig,
};
```

### ESLint Flat Config Presets

Use one of the pre-assembled stack presets (`eslintPresets.library`, `eslintPresets.nestjs`, `eslintPresets.angular`)
in your project's `eslint.config.js`. All presets build on `baseConfig` (which ignores `dist/**`, `node_modules/**`,
`coverage/**`, `*.d.ts`, `.tmp/**`, and `**/generated/**` by default, and enforces Prettier-compatible JS/TS
best-practice rules and strict `@typescript-eslint/naming-convention` rules):

- **Shared TypeScript Library:**

  ```js
  import { eslintPresets } from '@djblackeagle/dev-config-js/eslint';

  export default [...eslintPresets.library];
  ```

- **NestJS Backend:**

  ```js
  import { eslintPresets } from '@djblackeagle/dev-config-js/eslint';

  export default [...eslintPresets.nestjs];
  ```

- **Angular Frontend:**

  ```js
  import { eslintPresets } from '@djblackeagle/dev-config-js/eslint';

  export default [...eslintPresets.angular];
  ```

- **Custom Composition (Individual Building Blocks):**

  ```js
  import {
    createBaseConfig,
    jsonConfig,
    markdownEslintConfig,
    nestjsConfig,
    packageJsonConfig,
    prettierEslintConfig,
    vitestConfig,
    yamlConfig,
  } from '@djblackeagle/dev-config-js/eslint';

  export default [
    ...createBaseConfig({
      project: ['./tsconfig.eslint.json'],
      tsconfigRootDir: import.meta.dirname,
    }),
    ...jsonConfig,
    ...packageJsonConfig,
    ...yamlConfig,
    ...markdownEslintConfig,
    ...nestjsConfig,
    ...vitestConfig,
    ...prettierEslintConfig,
  ];
  ```

  _(Note: `eslintPresets.library`, `eslintPresets.nestjs`, and `eslintPresets.angular` already include `jsonConfig` for
  `*.json`/`*.jsonc` linting via `@eslint/json`, `packageJsonConfig` for `package.json` validation via
  `eslint-plugin-package-json`, `yamlConfig` for `*.yml`/`*.yaml` linting via `eslint-plugin-yml`, and
  `markdownEslintConfig` for fenced code-block linting in `*.md` via `@eslint/markdown`. `eslintPresets.angular`
  additionally includes `cssConfig` for `*.css` linting via `@eslint/css`. When extending default patterns in custom
  compositions, `DEFAULT_ESLINT_IGNORES` and `DEFAULT_ESLINT_JSONC_FILES` are exported from
  `@djblackeagle/dev-config-js/eslint`.)_

### Markdownlint Preset

Run `markdownlint-cli2` with the shared configuration preset (`@djblackeagle/dev-config-js/markdownlint`):

```bash
pnpm exec markdownlint-cli2 --config node_modules/@djblackeagle/dev-config-js/dist/markdownlint/index.jsonc
```

Or extend/copy the preset in your project's `.markdownlint-cli2.jsonc`:

```jsonc
{
  "config": {
    "default": true,
    "MD013": {
      "line_length": 120,
      "tables": false,
      "code_blocks": false,
    },
  },
  "globs": ["**/*.md"],
  "ignores": [
    "**/node_modules/**",
    "**/dist/**",
    "**/coverage/**",
    "**/.tmp/**",
    "**/CHANGELOG.md",
  ],
}
```

### Vitest Presets

Use the modular Vitest presets in your project's `vitest.config.ts`:

- **Shared TypeScript Library / Node.js (`@djblackeagle/dev-config-js/vitest`):**

  ```ts
  import { vitestBaseConfig } from '@djblackeagle/dev-config-js/vitest';

  export default vitestBaseConfig;
  ```

- **NestJS Backend (`@djblackeagle/dev-config-js/vitest/nestjs`):**

  ```ts
  import { vitestNestjsConfig } from '@djblackeagle/dev-config-js/vitest/nestjs';

  export default vitestNestjsConfig;
  ```

- **Angular Frontend (`@djblackeagle/dev-config-js/vitest/angular`):**

  ```ts
  import { vitestAngularConfig } from '@djblackeagle/dev-config-js/vitest/angular';

  export default vitestAngularConfig;
  ```

  _(Note: `vitestAngularConfig` sets `environment: 'jsdom'`. Install `jsdom` as a `devDependency` in your consumer
  project when running Vitest directly without overriding `environment`.)_

- **Custom Overrides (`createVitestConfig` / `createNestjsVitestConfig`):**

  ```ts
  import {
    DEFAULT_VITEST_COVERAGE_EXCLUDE,
    createVitestConfig,
  } from '@djblackeagle/dev-config-js/vitest';

  export default createVitestConfig({
    test: {
      setupFiles: ['./test/setup.ts'],
      coverage: {
        exclude: [...DEFAULT_VITEST_COVERAGE_EXCLUDE, 'src/generated/**'],
      },
    },
  });
  ```

### Commitlint Preset

Use the shared Commitlint Conventional Commits preset in your project's `commitlint.config.js`:

```js
import commitlintConfig from '@djblackeagle/dev-config-js/commitlint';

export default commitlintConfig;
```

Or customize rules using `createCommitlintConfig`:

```js
import { createCommitlintConfig } from '@djblackeagle/dev-config-js/commitlint';

export default createCommitlintConfig({
  rules: {
    'header-max-length': [2, 'always', 120],
  },
});
```

### Lint-Staged Preset

Use the shared `lint-staged` pre-commit preset in your project's `.lintstagedrc.js` (runs `eslint --fix` and
`prettier --write` on JS/TS, JSON/JSONC, YAML, and Markdown files, plus `markdownlint-cli2 --fix` on Markdown):

```js
import lintStagedConfig from '@djblackeagle/dev-config-js/lint-staged';

export default lintStagedConfig;
```

Or extend the preset with custom file globs using `createLintStagedConfig`:

```js
import { createLintStagedConfig } from '@djblackeagle/dev-config-js/lint-staged';

export default createLintStagedConfig({
  '*.{html,scss}': ['prettier --write'],
});
```

## End-to-End Stack Integration Guides

Below are complete, copy-paste-ready setup recipes for integrating `@djblackeagle/dev-config-js` into new or existing
projects across all three supported stacks.

### 1. Shared TypeScript Library (Node.js / Universal)

1. **Install dependencies:**

   ```bash
   pnpm add -D @djblackeagle/dev-config-js typescript @types/node eslint husky prettier vitest @vitest/coverage-v8 markdownlint-cli2
   # Optional, when invoking lint-staged / commitlint via Husky hooks under strict pnpm:
   pnpm add -D lint-staged @commitlint/cli
   ```

2. **Configure `package.json`:**

   ```json
   {
     "type": "module",
     "prettier": "@djblackeagle/dev-config-js/prettier",
     "scripts": {
       "prepare": "husky",
       "build": "tsc -p tsconfig.build.json",
       "typecheck": "tsc --noEmit",
       "lint": "eslint . && markdownlint-cli2 --config node_modules/@djblackeagle/dev-config-js/dist/markdownlint/index.jsonc",
       "lint:fix": "eslint . --fix && markdownlint-cli2 --fix --config node_modules/@djblackeagle/dev-config-js/dist/markdownlint/index.jsonc",
       "format": "prettier --check .",
       "format:fix": "prettier --write .",
       "test": "vitest run --coverage.enabled --coverage.reporter=text",
       "test:watch": "vitest"
     }
   }
   ```

3. **Create `tsconfig.json`, `tsconfig.build.json`, and `tsconfig.eslint.json`:**

   ```jsonc
   // tsconfig.json
   {
     "$schema": "https://json.schemastore.org/tsconfig",
     "extends": "@djblackeagle/dev-config-js/tsconfig/library.json",
     "compilerOptions": {
       "outDir": "./dist",
       "rootDir": ".",
     },
     "include": ["src/**/*", "tests/**/*"],
     "exclude": ["node_modules", "dist", "coverage"],
   }
   ```

   ```jsonc
   // tsconfig.build.json
   {
     "$schema": "https://json.schemastore.org/tsconfig",
     "extends": "./tsconfig.json",
     "compilerOptions": {
       "rootDir": "./src",
       "outDir": "./dist",
       "noEmit": false,
     },
     "include": ["src/**/*"],
     "exclude": [
       "node_modules",
       "dist",
       "coverage",
       "tests",
       "**/*.spec.ts",
       "**/*.test.ts",
       "eslint.config.js",
       "vitest.config.ts",
     ],
   }
   ```

   ```jsonc
   // tsconfig.eslint.json
   {
     "$schema": "https://json.schemastore.org/tsconfig",
     "extends": "./tsconfig.json",
     "compilerOptions": {
       "noEmit": true,
       "allowJs": true,
     },
     "include": [
       "src/**/*",
       "tests/**/*",
       ".lintstagedrc.js",
       "commitlint.config.js",
       "eslint.config.js",
       "vitest.config.ts",
     ],
   }
   ```

4. **Create `eslint.config.js`, `vitest.config.ts`, `commitlint.config.js`, and `.lintstagedrc.js`:**

   ```js
   // eslint.config.js
   import { eslintPresets } from '@djblackeagle/dev-config-js/eslint';

   export default [...eslintPresets.library];
   ```

   ```ts
   // vitest.config.ts
   import { vitestBaseConfig } from '@djblackeagle/dev-config-js/vitest';

   export default vitestBaseConfig;
   ```

   ```js
   // commitlint.config.js
   import commitlintConfig from '@djblackeagle/dev-config-js/commitlint';

   export default commitlintConfig;
   ```

   ```js
   // .lintstagedrc.js
   import lintStagedConfig from '@djblackeagle/dev-config-js/lint-staged';

   export default lintStagedConfig;
   ```

---

### 2. NestJS Backend Service

1. **Install dependencies:**

   ```bash
   pnpm add -D @djblackeagle/dev-config-js typescript @types/node eslint husky prettier vitest @vitest/coverage-v8 markdownlint-cli2
   ```

2. **Create `tsconfig.json`:**

   ```json
   {
     "$schema": "https://json.schemastore.org/tsconfig",
     "extends": "@djblackeagle/dev-config-js/tsconfig/nestjs.json",
     "compilerOptions": {
       "outDir": "./dist",
       "baseUrl": "./"
     },
     "include": ["src/**/*", "test/**/*"]
   }
   ```

3. **Create `eslint.config.js` and `vitest.config.ts`:**

   ```js
   // eslint.config.js
   import { eslintPresets } from '@djblackeagle/dev-config-js/eslint';

   export default [...eslintPresets.nestjs];
   ```

   ```ts
   // vitest.config.ts
   import { vitestNestjsConfig } from '@djblackeagle/dev-config-js/vitest/nestjs';

   export default vitestNestjsConfig;
   ```

---

### 3. Angular Frontend Application

1. **Install dependencies:**

   ```bash
   pnpm add -D @djblackeagle/dev-config-js typescript eslint husky prettier markdownlint-cli2 lint-staged
   ```

2. **Create `tsconfig.json`:**

   ```json
   {
     "$schema": "https://json.schemastore.org/tsconfig",
     "extends": "@djblackeagle/dev-config-js/tsconfig/angular.json"
   }
   ```

3. **Create `eslint.config.js`, `vitest.config.ts`, and `.lintstagedrc.js`:**

   ```js
   // eslint.config.js
   import { eslintPresets } from '@djblackeagle/dev-config-js/eslint';

   export default [...eslintPresets.angular];
   ```

   ```ts
   // vitest.config.ts
   import { vitestAngularConfig } from '@djblackeagle/dev-config-js/vitest/angular';

   export default vitestAngularConfig;
   ```

   ```js
   // .lintstagedrc.js
   import { createLintStagedConfig } from '@djblackeagle/dev-config-js/lint-staged';

   export default createLintStagedConfig({
     '*.{html,scss}': ['prettier --write'],
   });
   ```

## Contributing

We welcome contributions from the community! If you're interested in helping to
improve `@djblackeagle/dev-config-js`, please take a look at our
[Contributing Guidelines][REF_INTERN_FILE_MD_CONTRIBUTING] for more information on how to get started.

## Code of Conduct

We are committed to fostering a welcoming and inclusive community. Please review
our [Code of Conduct][REF_INTERN_FILE_MD_CODE_OF_CONDUCT] to understand our
expectations for behavior within the project.

## Security

If you discover a security vulnerability in `@djblackeagle/dev-config-js`, please
follow our [Security Guidelines][REF_INTERN_FILE_MD_SECURITY] to report it responsibly.

## License

This project is licensed under the [MIT License][REF_INTERN_FILE_MD_LICENSE].

## Additional Resources

- [Agent & Engineering Guidelines][REF_INTERN_FILE_MD_AGENTS] – For detailed information
  on development standards, project structure, and `package.json` scripts.

[REF_INTERN_FILE_MD_AGENTS]: ./AGENTS.md
[REF_INTERN_FILE_MD_CODE_OF_CONDUCT]: ./CODE_OF_CONDUCT.md
[REF_INTERN_FILE_MD_CONTRIBUTING]: ./CONTRIBUTING.md
[REF_INTERN_FILE_MD_LICENSE]: ./LICENSE.md
[REF_INTERN_FILE_MD_README]: ./README.md
[REF_INTERN_FILE_MD_SECURITY]: ./SECURITY.md
[REF_INTERN_URL_NPMJS_PACKAGE]: https://www.npmjs.com/package/@djblackeagle/dev-config-js
[REF_INTERN_URL_WORKFLOW_CODEQL]: https://github.com/DJBlackEagle/dev-config-js/actions/workflows/codeql.yml
[REF_INTERN_URL_WORKFLOW_CQAT]: https://github.com/DJBlackEagle/dev-config-js/actions/workflows/pullrequest-status-checks.yml
[REF_INTERN_URL_WORKFLOW_DEPENDABOT]: https://github.com/DJBlackEagle/dev-config-js/actions/workflows/dependabot/dependabot-updates
[REF_INTERN_URL_WORKFLOW_RELEASE]: https://github.com/DJBlackEagle/dev-config-js/actions/workflows/release.yml
