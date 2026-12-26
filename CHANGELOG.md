# Changelog

## [2.1.0](https://github.com/DJBlackEagle/dev-config-js/compare/2.0.1...2.1.0) (2026-12-26)


### Features

* **vitest:** add angular vitest preset ([#223](https://github.com/DJBlackEagle/dev-config-js/issues/223)) ([82c2796](https://github.com/DJBlackEagle/dev-config-js/commit/82c27965928ccdee136db372eb403e7bc89cbb77)), refs [#208](https://github.com/DJBlackEagle/dev-config-js/issues/208) [#202](https://github.com/DJBlackEagle/dev-config-js/issues/202)


### Bug Fixes

* **cli:** align markdownlint ignores template and docs with preset ([#221](https://github.com/DJBlackEagle/dev-config-js/issues/221)) ([f079c6d](https://github.com/DJBlackEagle/dev-config-js/commit/f079c6d52bf873e37f86c6ca704950796385752c))
* **cli:** exclude vitest.config.ts in angular tsconfig and test all stacks ([#224](https://github.com/DJBlackEagle/dev-config-js/issues/224)) ([3ec4e85](https://github.com/DJBlackEagle/dev-config-js/commit/3ec4e8507b65a02cea3a0d6e84cf6e9c8d9274f0)), refs [#215](https://github.com/DJBlackEagle/dev-config-js/issues/215)

## [2.0.1](https://github.com/DJBlackEagle/dev-config-js/compare/2.0.0...2.0.1) (2026-12-26)


### Bug Fixes

* **package:** update repository URLs and DevContainer paths to dev-config-js ([#198](https://github.com/DJBlackEagle/dev-config-js/issues/198)) ([74f2900](https://github.com/DJBlackEagle/dev-config-js/commit/74f2900ecc941d2732d306271c04498afac751a9)), refs [#197](https://github.com/DJBlackEagle/dev-config-js/issues/197)

## [2.0.0](https://github.com/DJBlackEagle/dev-config-js/compare/1.0.1...2.0.0) (2026-12-26)


### ⚠ BREAKING CHANGES

* Removes internal DEFAULT_*/JS_TS_FILES/TEST_FILE_PATTERNS/ NESTJS_COVERAGE_EXCLUDE exports and the `presets` alias from `@djblackeagle/dev-config-js/eslint` (`./eslint/*`, `./vitest`, `./vitest/*`). Renames `DEFAULT_IGNORES` to `DEFAULT_ESLINT_IGNORES`, `DEFAULT_JSONC_FILES` to `DEFAULT_ESLINT_JSONC_FILES`, and `DEFAULT_COVERAGE_EXCLUDE` to `DEFAULT_VITEST_COVERAGE_EXCLUDE`.

### Features

* **cli:** add missing devDependencies to package.json during init ([#176](https://github.com/DJBlackEagle/dev-config-js/issues/176)) ([cc78d97](https://github.com/DJBlackEagle/dev-config-js/commit/cc78d97428331e2372c3f63657996da2d7d98664)), refs [#164](https://github.com/DJBlackEagle/dev-config-js/issues/164)
* **cli:** add missing standard scripts to package.json during init ([#177](https://github.com/DJBlackEagle/dev-config-js/issues/177)) ([289b33d](https://github.com/DJBlackEagle/dev-config-js/commit/289b33d7f73414e23fdf985d91f8d653afa75570)), refs [#166](https://github.com/DJBlackEagle/dev-config-js/issues/166)
* **cli:** generate .editorconfig during dev-config-js init ([#173](https://github.com/DJBlackEagle/dev-config-js/issues/173)) ([5bab55a](https://github.com/DJBlackEagle/dev-config-js/commit/5bab55a4d547046c95d08a4950343c33bc44a6e6)), refs [#168](https://github.com/DJBlackEagle/dev-config-js/issues/168)
* **cli:** generate .husky/pre-commit and .husky/commit-msg hooks during init ([#175](https://github.com/DJBlackEagle/dev-config-js/issues/175)) ([034e87a](https://github.com/DJBlackEagle/dev-config-js/commit/034e87ad5d1fa17bfb8d92ec5b3c343b1158685c)), refs [#165](https://github.com/DJBlackEagle/dev-config-js/issues/165)
* **cli:** generate .prettierignore during dev-config-js init ([#171](https://github.com/DJBlackEagle/dev-config-js/issues/171)) ([ad8dc2f](https://github.com/DJBlackEagle/dev-config-js/commit/ad8dc2ff4aeaebb91d57e08c8070dd126c8b6e80)), refs [#162](https://github.com/DJBlackEagle/dev-config-js/issues/162)
* **cli:** generate tsconfig.build.json and tsconfig.eslint.json during init ([#174](https://github.com/DJBlackEagle/dev-config-js/issues/174)) ([2802b1f](https://github.com/DJBlackEagle/dev-config-js/commit/2802b1f414737dded3aed07c362462f402413c4e)), refs [#167](https://github.com/DJBlackEagle/dev-config-js/issues/167)
* **cli:** support --no-&lt;tool&gt; opt-out flags in dev-config-js init ([#172](https://github.com/DJBlackEagle/dev-config-js/issues/172)) ([e1633f4](https://github.com/DJBlackEagle/dev-config-js/commit/e1633f487ea7d623fa58f394a8388ef0857a4298)), refs [#163](https://github.com/DJBlackEagle/dev-config-js/issues/163)


### Bug Fixes

* **package:** move eslint and husky to dependencies and document consumer requirements ([#160](https://github.com/DJBlackEagle/dev-config-js/issues/160)) ([7c0c111](https://github.com/DJBlackEagle/dev-config-js/commit/7c0c1110e668d35bb650519b7b4f4a6f577097a8)), refs [#158](https://github.com/DJBlackEagle/dev-config-js/issues/158)


### Code Refactoring

* prune internal constant exports, rename kept defaults, and remove presets alias ([#156](https://github.com/DJBlackEagle/dev-config-js/issues/156)) ([8662881](https://github.com/DJBlackEagle/dev-config-js/commit/8662881afee96627088b0c158cc2ab81f9c3ab23)), refs [#155](https://github.com/DJBlackEagle/dev-config-js/issues/155)


### Documentation

* fix tsconfig.json allowDefaultProject conflict in README library guide ([#180](https://github.com/DJBlackEagle/dev-config-js/issues/180)) ([2f84dd0](https://github.com/DJBlackEagle/dev-config-js/commit/2f84dd02561fd80efae371acdbbcefc6129b2868)), refs [#178](https://github.com/DJBlackEagle/dev-config-js/issues/178)
* summarize init scaffolding and package.json updates in README.md ([#181](https://github.com/DJBlackEagle/dev-config-js/issues/181)) ([509dc4b](https://github.com/DJBlackEagle/dev-config-js/commit/509dc4b96a7d6dee3117eb6b01ffeb548d53ab72)), refs [#179](https://github.com/DJBlackEagle/dev-config-js/issues/179)

## [1.0.1](https://github.com/DJBlackEagle/dev-code-js/compare/1.0.0...1.0.1) (2026-11-17)


### Bug Fixes

* **eslint,cli:** verify init CLI in smoke test and fix scaffolded config checks ([#127](https://github.com/DJBlackEagle/dev-code-js/issues/127)) ([a707230](https://github.com/DJBlackEagle/dev-code-js/commit/a707230b1cb89a238042303e4253347895517db6)), closes [#123](https://github.com/DJBlackEagle/dev-code-js/issues/123)


### Documentation

* **readme:** document @types/node requirement or types override for tsconfig presets ([#118](https://github.com/DJBlackEagle/dev-code-js/issues/118)) ([fc08b91](https://github.com/DJBlackEagle/dev-code-js/commit/fc08b91fc1a796ef923f597b2840a936bf8c30be)), closes [#114](https://github.com/DJBlackEagle/dev-code-js/issues/114)
* **readme:** update ESLint version label to ESLint 10+ in exports overview ([#126](https://github.com/DJBlackEagle/dev-code-js/issues/126)) ([8e12840](https://github.com/DJBlackEagle/dev-code-js/commit/8e12840b8fa071de9b27e20b6cc8000762e61a25)), closes [#122](https://github.com/DJBlackEagle/dev-code-js/issues/122)

## 1.0.0 (2026-11-16)

### Features

- **build,ci:** verify package exports and dist artifacts with publint ([#102](https://github.com/DJBlackEagle/dev-code-js/issues/102)) ([bde3fca](https://github.com/DJBlackEagle/dev-code-js/commit/bde3fcafbb7ab97198f18fcbd2fdbe57a3944bca)), closes [#77](https://github.com/DJBlackEagle/dev-code-js/issues/77)
- **build,ci:** verify TypeScript module resolution with arethetypeswrong ([#103](https://github.com/DJBlackEagle/dev-code-js/issues/103)) ([e4601b3](https://github.com/DJBlackEagle/dev-code-js/commit/e4601b3ac0ad937fedf4fcd9b7e1e3f453ff7c09)), closes [#80](https://github.com/DJBlackEagle/dev-code-js/issues/80)
- **cli:** add init CLI to scaffold stack configurations ([#105](https://github.com/DJBlackEagle/dev-code-js/issues/105)) ([0ece3d3](https://github.com/DJBlackEagle/dev-code-js/commit/0ece3d394786640981b3ad417745a7e2ce1e3e55)), closes [#82](https://github.com/DJBlackEagle/dev-code-js/issues/82)
- **commitlint:** add shared Commitlint Conventional Commits preset ([#28](https://github.com/DJBlackEagle/dev-code-js/issues/28)) ([24e34b7](https://github.com/DJBlackEagle/dev-code-js/commit/24e34b7113582308ccc5623359f8e3ab61f467af)), closes [#7](https://github.com/DJBlackEagle/dev-code-js/issues/7)
- **commitlint:** increase body and footer max line length to 200 ([#42](https://github.com/DJBlackEagle/dev-code-js/issues/42)) ([b105e8d](https://github.com/DJBlackEagle/dev-code-js/commit/b105e8d572fbfea5d91a53b9a07d033596c5758c)), closes [#41](https://github.com/DJBlackEagle/dev-code-js/issues/41)
- **eslint:** add CSS linting support to Angular preset via @eslint/css ([#100](https://github.com/DJBlackEagle/dev-code-js/issues/100)) ([9c6c4bd](https://github.com/DJBlackEagle/dev-code-js/commit/9c6c4bdae0a5bee6c953132eb071cb7522abaeea)), closes [#75](https://github.com/DJBlackEagle/dev-code-js/issues/75)
- **eslint:** add JS/TS best-practice rules, naming conventions, and ignore generated files ([#101](https://github.com/DJBlackEagle/dev-code-js/issues/101)) ([3b811b3](https://github.com/DJBlackEagle/dev-code-js/commit/3b811b3a39a96a398c5b91336e7e0d99a2258205)), closes [#76](https://github.com/DJBlackEagle/dev-code-js/issues/76)
- **eslint:** add JSON and JSONC linting support via @eslint/json ([#89](https://github.com/DJBlackEagle/dev-code-js/issues/89)) ([b175cba](https://github.com/DJBlackEagle/dev-code-js/commit/b175cba5440b20b1608c39233cebfd418c230af1)), closes [#68](https://github.com/DJBlackEagle/dev-code-js/issues/68)
- **eslint:** add Markdown code-block linting via @eslint/markdown ([#93](https://github.com/DJBlackEagle/dev-code-js/issues/93)) ([bfa1ba0](https://github.com/DJBlackEagle/dev-code-js/commit/bfa1ba0f61218c82a01e4c23de7cf5f0aefb8263)), closes [#70](https://github.com/DJBlackEagle/dev-code-js/issues/70)
- **eslint:** add modular ESLint Flat Config presets ([#25](https://github.com/DJBlackEagle/dev-code-js/issues/25)) ([6e3e6d2](https://github.com/DJBlackEagle/dev-code-js/commit/6e3e6d270f4606080a2e2ddde266da989cf730bf))
- **eslint:** add Node.js ESM and import hygiene linting rules ([#98](https://github.com/DJBlackEagle/dev-code-js/issues/98)) ([93e5669](https://github.com/DJBlackEagle/dev-code-js/commit/93e5669b7aeb4147179ed5befe8b92e544412dfd)), closes [#73](https://github.com/DJBlackEagle/dev-code-js/issues/73)
- **eslint:** add package.json linting via eslint-plugin-package-json ([#97](https://github.com/DJBlackEagle/dev-code-js/issues/97)) ([4e34937](https://github.com/DJBlackEagle/dev-code-js/commit/4e3493722469438b14119c265d863534c82bf3a3)), closes [#72](https://github.com/DJBlackEagle/dev-code-js/issues/72)
- **eslint:** add YAML linting support via eslint-plugin-yml ([#92](https://github.com/DJBlackEagle/dev-code-js/issues/92)) ([986d81c](https://github.com/DJBlackEagle/dev-code-js/commit/986d81c13c114bbb8c79cd21cfe72022cbe5ec88)), closes [#69](https://github.com/DJBlackEagle/dev-code-js/issues/69)
- **eslint:** enforce clean eslint-disable comments and unused directive reporting ([#99](https://github.com/DJBlackEagle/dev-code-js/issues/99)) ([8b94206](https://github.com/DJBlackEagle/dev-code-js/commit/8b94206e04217683e5d87f82ed268c6df109a40f)), closes [#74](https://github.com/DJBlackEagle/dev-code-js/issues/74)
- initialize project structure with developer tooling and configuration files ([#1](https://github.com/DJBlackEagle/dev-code-js/issues/1)) ([6e389bb](https://github.com/DJBlackEagle/dev-code-js/commit/6e389bbba4b97df253543138b4efec28fe880add))
- **lint-staged:** add shared lint-staged pre-commit configuration preset ([#29](https://github.com/DJBlackEagle/dev-code-js/issues/29)) ([122dc6a](https://github.com/DJBlackEagle/dev-code-js/commit/122dc6afed8a1840b01c0319c4d4cc83b5f2a91a)), closes [#8](https://github.com/DJBlackEagle/dev-code-js/issues/8)
- **lint-staged:** include ESLint checks for JSON, JSONC, YAML, and Markdown files ([#96](https://github.com/DJBlackEagle/dev-code-js/issues/96)) ([75909c9](https://github.com/DJBlackEagle/dev-code-js/commit/75909c9cd6fc76a76ed73e04037e95a421e54f47)), closes [#71](https://github.com/DJBlackEagle/dev-code-js/issues/71)
- **markdownlint:** add shared markdownlint-cli2 configuration preset ([#26](https://github.com/DJBlackEagle/dev-code-js/issues/26)) ([3fd129e](https://github.com/DJBlackEagle/dev-code-js/commit/3fd129eed6c7c161e0234eeac51c29aab0ce2a67)), closes [#5](https://github.com/DJBlackEagle/dev-code-js/issues/5)
- **prettier:** add shared Prettier configuration preset ([#24](https://github.com/DJBlackEagle/dev-code-js/issues/24)) ([020a162](https://github.com/DJBlackEagle/dev-code-js/commit/020a162397e8ce94ecfa7addfb8728763e794679)), closes [#3](https://github.com/DJBlackEagle/dev-code-js/issues/3)
- **test,ci:** add packed consumer smoke test for dist artifacts and presets ([#104](https://github.com/DJBlackEagle/dev-code-js/issues/104)) ([1f47d53](https://github.com/DJBlackEagle/dev-code-js/commit/1f47d53b56a316fb0021395f9e3077aff43cdc2e)), closes [#83](https://github.com/DJBlackEagle/dev-code-js/issues/83)
- **tsconfig:** add modular TypeScript configuration presets ([#23](https://github.com/DJBlackEagle/dev-code-js/issues/23)) ([856c088](https://github.com/DJBlackEagle/dev-code-js/commit/856c0880d74be787e6565a9d00f07ac7b72e0085)), closes [#2](https://github.com/DJBlackEagle/dev-code-js/issues/2)
- **vitest:** add modular Vitest configuration presets (base, nestjs) ([#27](https://github.com/DJBlackEagle/dev-code-js/issues/27)) ([e7e1960](https://github.com/DJBlackEagle/dev-code-js/commit/e7e19609ddf1dd2773989f3b4d5266a0e1c8d613)), closes [#6](https://github.com/DJBlackEagle/dev-code-js/issues/6)

### Documentation

- complete end-to-end stack integration guides and final package verification ([#31](https://github.com/DJBlackEagle/dev-code-js/issues/31)) ([56db84c](https://github.com/DJBlackEagle/dev-code-js/commit/56db84c77b780d98865e5818d18684f5b14b7ca8)), closes [#10](https://github.com/DJBlackEagle/dev-code-js/issues/10)
- **readme:** add Dependabot Updates status badge ([#32](https://github.com/DJBlackEagle/dev-code-js/issues/32)) ([b655a8b](https://github.com/DJBlackEagle/dev-code-js/commit/b655a8b7da2b2d9f34bc3f92c1131f42166a8524))
