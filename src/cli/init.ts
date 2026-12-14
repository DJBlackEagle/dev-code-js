import {
  chmodSync,
  closeSync,
  existsSync,
  ftruncateSync,
  mkdirSync,
  openSync,
  readFileSync,
  writeFileSync,
  writeSync,
} from 'node:fs';
import path from 'node:path';

const SUPPORTED_STACKS = ['library', 'nestjs', 'angular'] as const;

type StackType = (typeof SUPPORTED_STACKS)[number];

type ToolFlagKey =
  | 'tsconfig'
  | 'eslint'
  | 'prettier'
  | 'commitlint'
  | 'lintStaged'
  | 'markdownlint'
  | 'vitest'
  | 'editorconfig'
  | 'husky'
  | 'deps';

const OPT_OUT_FLAGS: Readonly<Record<string, ToolFlagKey>> = {
  '--no-tsconfig': 'tsconfig',
  '--no-eslint': 'eslint',
  '--no-prettier': 'prettier',
  '--no-commitlint': 'commitlint',
  '--no-lint-staged': 'lintStaged',
  '--no-markdownlint': 'markdownlint',
  '--no-vitest': 'vitest',
  '--no-editorconfig': 'editorconfig',
  '--no-husky': 'husky',
  '--no-deps': 'deps',
};

interface InitOptions {
  stack: StackType;
  cwd?: string;
  force?: boolean;
  skip?: Partial<Record<ToolFlagKey, boolean>>;
}

interface InitResult {
  created: string[];
  skipped: string[];
  addedDeps: string[];
}

interface ParsedCliArgs {
  command?: string;
  stack?: string;
  force: boolean;
  help: boolean;
  skip: Record<ToolFlagKey, boolean>;
  unknownArg?: string;
}

interface CliIo {
  stdout: (message: string) => void;
  stderr: (message: string) => void;
}

const DEFAULT_IO: CliIo = {
  stdout: (message) => {
    process.stdout.write(`${message}\n`);
  },
  stderr: (message) => {
    process.stderr.write(`${message}\n`);
  },
};

const HELP_TEXT = [
  'Usage: dev-config-js init --stack <library|nestjs|angular> [options]',
  '',
  'Options:',
  '  --stack <stack>     Target stack preset (library, nestjs, angular)',
  '  -f, --force         Overwrite existing configuration files',
  '  --no-tsconfig       Skip generating tsconfig*.json files',
  '  --no-eslint         Skip generating eslint.config.js',
  '  --no-prettier       Skip generating prettier.config.mjs and .prettierignore',
  '  --no-commitlint     Skip generating commitlint.config.js',
  '  --no-lint-staged    Skip generating .lintstagedrc.js',
  '  --no-markdownlint   Skip generating .markdownlint-cli2.jsonc',
  '  --no-vitest         Skip generating vitest.config.ts',
  '  --no-editorconfig   Skip generating .editorconfig',
  '  --no-husky          Skip generating .husky/pre-commit and .husky/commit-msg',
  '  --no-deps           Skip adding missing devDependencies to package.json',
  '  -h, --help          Show this help message',
].join('\n');

const EDITORCONFIG_TEMPLATE = [
  'root = true',
  '',
  '[*]',
  'indent_style = space',
  'indent_size = 2',
  'end_of_line = lf',
  'charset = utf-8',
  'trim_trailing_whitespace = true',
  'insert_final_newline = true',
  '',
  '[*.md]',
  'trim_trailing_whitespace = false',
  '',
].join('\n');

const PRETTIERIGNORE_TEMPLATE = [
  'dist',
  'node_modules',
  'coverage',
  '*.d.ts',
  'pnpm-lock.yaml',
  'package-lock.json',
  'yarn.lock',
  'CHANGELOG.md',
  '',
].join('\n');

const MARKDOWNLINT_TEMPLATE = [
  '{',
  '  "config": {',
  '    "default": true,',
  '    "MD013": {',
  '      "line_length": 120,',
  '      "tables": false,',
  '      "code_blocks": false',
  '    }',
  '  },',
  '  "globs": ["**/*.md"],',
  '  "ignores": ["**/node_modules/**", "**/dist/**", "**/coverage/**"]',
  '}',
  '',
].join('\n');

function isStackType(value: string): value is StackType {
  return (SUPPORTED_STACKS as readonly string[]).includes(value);
}

function getTsConfigTemplate(stack: StackType): string {
  if (stack === 'angular') {
    return [
      '{',
      '  "$schema": "https://json.schemastore.org/tsconfig",',
      '  "extends": "@djblackeagle/dev-config-js/tsconfig/angular.json"',
      '}',
      '',
    ].join('\n');
  }

  return [
    '{',
    '  "$schema": "https://json.schemastore.org/tsconfig",',
    `  "extends": "@djblackeagle/dev-config-js/tsconfig/${stack}.json",`,
    '  "compilerOptions": {',
    '    "outDir": "./dist",',
    '    "rootDir": "."',
    '  },',
    '  "include": ["src/**/*", "tests/**/*"],',
    '  "exclude": ["node_modules", "dist", "coverage"]',
    '}',
    '',
  ].join('\n');
}

function getTsConfigBuildTemplate(): string {
  return [
    '{',
    '  "$schema": "https://json.schemastore.org/tsconfig",',
    '  "extends": "./tsconfig.json",',
    '  "compilerOptions": {',
    '    "rootDir": "./src",',
    '    "outDir": "./dist",',
    '    "noEmit": false',
    '  },',
    '  "include": ["src/**/*"],',
    '  "exclude": [',
    '    "node_modules",',
    '    "dist",',
    '    "coverage",',
    '    "tests",',
    '    "**/*.spec.ts",',
    '    "**/*.test.ts",',
    '    "eslint.config.js",',
    '    "vitest.config.ts"',
    '  ]',
    '}',
    '',
  ].join('\n');
}

function getTsConfigEslintTemplate(stack: StackType): string {
  const includeEntries = [
    '"src/**/*"',
    '"tests/**/*"',
    '".lintstagedrc.js"',
    '"commitlint.config.js"',
    '"eslint.config.js"',
  ];

  if (stack !== 'angular') {
    includeEntries.push('"vitest.config.ts"');
  }

  return [
    '{',
    '  "$schema": "https://json.schemastore.org/tsconfig",',
    '  "extends": "./tsconfig.json",',
    '  "compilerOptions": {',
    '    "noEmit": true,',
    '    "allowJs": true',
    '  },',
    '  "include": [',
    ...includeEntries.map((entry, index) =>
      index < includeEntries.length - 1 ? `    ${entry},` : `    ${entry}`,
    ),
    '  ],',
    '  "exclude": ["node_modules", "dist", "coverage"]',
    '}',
    '',
  ].join('\n');
}

function getTemplatesForStack(
  stack: StackType,
  skip: Partial<Record<ToolFlagKey, boolean>> = {},
): Record<string, string> {
  const templates: Record<string, string> = {};

  if (!skip.tsconfig) {
    templates['tsconfig.json'] = getTsConfigTemplate(stack);
    if (stack === 'library' || stack === 'nestjs') {
      templates['tsconfig.build.json'] = getTsConfigBuildTemplate();
    }
    templates['tsconfig.eslint.json'] = getTsConfigEslintTemplate(stack);
  }
  if (!skip.eslint) {
    templates['eslint.config.js'] = [
      "import { eslintPresets } from '@djblackeagle/dev-config-js/eslint';",
      '',
      `export default [...eslintPresets.${stack}];`,
      '',
    ].join('\n');
  }
  if (!skip.prettier) {
    templates['prettier.config.mjs'] =
      "export { default } from '@djblackeagle/dev-config-js/prettier';\n";
    templates['.prettierignore'] = PRETTIERIGNORE_TEMPLATE;
  }
  if (!skip.commitlint) {
    templates['commitlint.config.js'] =
      "export { default } from '@djblackeagle/dev-config-js/commitlint';\n";
  }
  if (!skip.lintStaged) {
    templates['.lintstagedrc.js'] =
      "export { default } from '@djblackeagle/dev-config-js/lint-staged';\n";
  }
  if (!skip.markdownlint) {
    templates['.markdownlint-cli2.jsonc'] = MARKDOWNLINT_TEMPLATE;
  }
  if (!skip.editorconfig) {
    templates['.editorconfig'] = EDITORCONFIG_TEMPLATE;
  }
  if (!skip.husky) {
    if (!skip.lintStaged) {
      templates['.husky/pre-commit'] = 'npx --no -- lint-staged\n';
    }
    if (!skip.commitlint) {
      templates['.husky/commit-msg'] = 'npx --no -- commitlint --edit "$1"\n';
    }
  }

  if (!skip.vitest) {
    if (stack === 'library') {
      templates['vitest.config.ts'] = [
        "import { vitestPresets } from '@djblackeagle/dev-config-js/vitest';",
        '',
        'export default vitestPresets.base;',
        '',
      ].join('\n');
    } else if (stack === 'nestjs') {
      templates['vitest.config.ts'] = [
        "import { vitestPresets } from '@djblackeagle/dev-config-js/vitest';",
        '',
        'export default vitestPresets.nestjs;',
        '',
      ].join('\n');
    }
  }

  return templates;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function extractStringRecord(value: unknown): Record<string, string> {
  const result: Record<string, string> = {};
  if (!isRecord(value)) {
    return result;
  }

  for (const [key, entry] of Object.entries(value)) {
    if (typeof entry === 'string') {
      result[key] = entry;
    }
  }

  return result;
}

function getOwnPackageVersions(): Record<string, string> {
  const ownPackagePath = path.resolve(import.meta.dirname, '..', '..', 'package.json');
  const raw: unknown = JSON.parse(readFileSync(ownPackagePath, 'utf8'));
  if (!isRecord(raw)) {
    return {};
  }

  const versions: Record<string, string> = {
    ...extractStringRecord(raw.devDependencies),
    ...extractStringRecord(raw.dependencies),
  };

  if (typeof raw.name === 'string' && typeof raw.version === 'string') {
    versions[raw.name] = `^${raw.version}`;
  }

  return versions;
}

function getDesiredPackageNames(
  stack: StackType,
  skip: Partial<Record<ToolFlagKey, boolean>>,
): string[] {
  const packages: string[] = ['@djblackeagle/dev-config-js'];

  if (!skip.tsconfig) {
    packages.push('typescript');
    if (stack === 'library' || stack === 'nestjs') {
      packages.push('@types/node');
    }
  }
  if (!skip.eslint) {
    packages.push('eslint');
  }
  if (!skip.prettier) {
    packages.push('prettier');
  }
  if (!skip.vitest && (stack === 'library' || stack === 'nestjs')) {
    packages.push('vitest', '@vitest/coverage-v8');
  }
  if (!skip.markdownlint) {
    packages.push('markdownlint-cli2');
  }
  if (!skip.lintStaged) {
    packages.push('lint-staged');
  }
  if (!skip.commitlint) {
    packages.push('@commitlint/cli');
  }
  if (!skip.husky && (!skip.lintStaged || !skip.commitlint)) {
    packages.push('husky');
  }

  return packages;
}

function addMissingDevDependencies(
  cwd: string,
  stack: StackType,
  skip: Partial<Record<ToolFlagKey, boolean>> = {},
): string[] {
  if (skip.deps) {
    return [];
  }

  const targetPackagePath = path.join(cwd, 'package.json');
  let fd: number;
  try {
    fd = openSync(targetPackagePath, 'r+');
  } catch {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(readFileSync(fd, 'utf8'));
    if (!isRecord(parsed)) {
      return [];
    }

    const ownVersions = getOwnPackageVersions();
    const existingDeps = extractStringRecord(parsed.dependencies);
    const existingDevDeps = extractStringRecord(parsed.devDependencies);
    const nextDevDeps: Record<string, string> = { ...existingDevDeps };
    const added: string[] = [];

    for (const pkgName of getDesiredPackageNames(stack, skip)) {
      if (pkgName in existingDeps || pkgName in existingDevDeps) {
        continue;
      }
      const versionRange = ownVersions[pkgName];
      if (versionRange !== undefined) {
        nextDevDeps[pkgName] = versionRange;
        added.push(pkgName);
      }
    }

    if (added.length === 0) {
      return [];
    }

    const sortedDevDeps: Record<string, string> = {};
    for (const key of Object.keys(nextDevDeps).sort()) {
      const val = nextDevDeps[key];
      if (val !== undefined) {
        sortedDevDeps[key] = val;
      }
    }

    parsed.devDependencies = sortedDevDeps;
    ftruncateSync(fd, 0);
    writeSync(fd, `${JSON.stringify(parsed, null, 2)}\n`, 0, 'utf8');
    return added;
  } finally {
    closeSync(fd);
  }
}

function initProject(options: InitOptions): InitResult {
  const { stack, cwd = process.cwd(), force = false, skip } = options;
  const templates = getTemplatesForStack(stack, skip);
  const created: string[] = [];
  const skipped: string[] = [];

  for (const [relativePath, content] of Object.entries(templates)) {
    const targetPath = path.join(cwd, relativePath);
    if (!force && existsSync(targetPath)) {
      skipped.push(relativePath);
      continue;
    }

    mkdirSync(path.dirname(targetPath), { recursive: true });
    writeFileSync(targetPath, content, 'utf8');
    if (relativePath.startsWith('.husky/')) {
      chmodSync(targetPath, 0o755);
    }
    created.push(relativePath);
  }

  const addedDeps = addMissingDevDependencies(cwd, stack, skip);

  return { created, skipped, addedDeps };
}

function parseCliArgs(argv: readonly string[]): ParsedCliArgs {
  const result: ParsedCliArgs = {
    force: false,
    help: false,
    skip: {
      tsconfig: false,
      eslint: false,
      prettier: false,
      commitlint: false,
      lintStaged: false,
      markdownlint: false,
      vitest: false,
      editorconfig: false,
      husky: false,
      deps: false,
    },
  };

  let expectStackValue = false;

  for (const arg of argv) {
    if (expectStackValue) {
      result.stack = arg;
      expectStackValue = false;
      continue;
    }

    const optOutKey = OPT_OUT_FLAGS[arg];
    if (arg === '--help' || arg === '-h') {
      result.help = true;
    } else if (arg === '--force' || arg === '-f') {
      result.force = true;
    } else if (optOutKey !== undefined) {
      result.skip[optOutKey] = true;
    } else if (arg === '--stack') {
      expectStackValue = true;
    } else if (arg.startsWith('--stack=')) {
      result.stack = arg.slice('--stack='.length);
    } else if (!arg.startsWith('-') && result.command === undefined) {
      result.command = arg;
    } else {
      result.unknownArg = arg;
      break;
    }
  }

  return result;
}

function runCli(
  argv: readonly string[] = process.argv.slice(2),
  io: CliIo = DEFAULT_IO,
  cwd: string = process.cwd(),
): number {
  const parsed = parseCliArgs(argv);

  if (parsed.help) {
    io.stdout(HELP_TEXT);
    return 0;
  }

  if (parsed.unknownArg !== undefined) {
    io.stderr(`Unknown argument: ${parsed.unknownArg}`);
    io.stderr(HELP_TEXT);
    return 1;
  }

  if (parsed.command !== 'init') {
    io.stderr(
      parsed.command === undefined
        ? 'Missing command. Expected "init".'
        : `Unknown command: ${parsed.command}. Expected "init".`,
    );
    io.stderr(HELP_TEXT);
    return 1;
  }

  if (parsed.stack === undefined || !isStackType(parsed.stack)) {
    io.stderr(`Invalid or missing --stack. Expected one of: ${SUPPORTED_STACKS.join(', ')}.`);
    io.stderr(HELP_TEXT);
    return 1;
  }

  const result = initProject({
    stack: parsed.stack,
    cwd,
    force: parsed.force,
    skip: parsed.skip,
  });

  if (result.created.length === 0 && result.skipped.length === 0 && result.addedDeps.length === 0) {
    io.stdout('No files selected to scaffold.');
    return 0;
  }

  if (result.created.length > 0) {
    io.stdout(`Created (${parsed.stack}): ${result.created.join(', ')}`);
  }
  if (result.skipped.length > 0) {
    io.stdout(`Skipped (already exists): ${result.skipped.join(', ')}`);
  }
  if (result.addedDeps.length > 0) {
    io.stdout(`Added devDependencies: ${result.addedDeps.join(', ')}`);
    io.stdout(
      'Run your package manager install command (e.g. pnpm install, npm install, or yarn install) to install added devDependencies.',
    );
  }

  return 0;
}

export { runCli, type CliIo };
