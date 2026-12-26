import { execFileSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const repoRoot = path.resolve(import.meta.dirname, '..');

const COMMON_CLI_FILES = [
  'tsconfig.json',
  'tsconfig.eslint.json',
  'eslint.config.js',
  'prettier.config.mjs',
  '.prettierignore',
  'commitlint.config.js',
  '.lintstagedrc.js',
  '.markdownlint-cli2.jsonc',
  '.editorconfig',
  '.husky/pre-commit',
  '.husky/commit-msg',
  'vitest.config.ts',
];

const STACK_CONFIGS = [
  {
    name: 'library',
    hasBuildConfig: true,
    expectedFiles: [...COMMON_CLI_FILES, 'tsconfig.build.json'],
    extraDevDeps: ['@types/node'],
    importPath: './index.js',
  },
  {
    name: 'nestjs',
    hasBuildConfig: true,
    expectedFiles: [...COMMON_CLI_FILES, 'tsconfig.build.json'],
    extraDevDeps: ['@types/node'],
    importPath: './index.js',
  },
  {
    name: 'angular',
    hasBuildConfig: false,
    expectedFiles: COMMON_CLI_FILES,
    extraDevDeps: ['jsdom'],
    importPath: './index',
  },
];

const repoNodeModules = path.join(repoRoot, 'node_modules');

function getIsolatedConsumerEnv() {
  const pathKey = Object.keys(process.env).find((key) => key.toLowerCase() === 'path') ?? 'PATH';
  const currentPath = process.env[pathKey] ?? '';
  const filteredEntries = currentPath
    .split(path.delimiter)
    .filter((entry) => entry.length > 0 && !entry.startsWith(repoNodeModules));

  return {
    ...process.env,
    [pathKey]: filteredEntries.join(path.delimiter),
  };
}

function run(command, args, cwd, env) {
  process.stdout.write(`> ${command} ${args.join(' ')}\n`);
  execFileSync(command, args, {
    cwd,
    env: env ?? process.env,
    stdio: 'inherit',
  });
}

function writeJson(filePath, data) {
  writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

function getRepoTypescriptRange() {
  const pkg = JSON.parse(readFileSync(path.join(repoRoot, 'package.json'), 'utf8'));
  return pkg.devDependencies?.typescript ?? '^6.0.3';
}

function createConsumerProject(consumerDir, stack, tarballPath, consumerEnv) {
  const srcDir = path.join(consumerDir, 'src');
  mkdirSync(srcDir, { recursive: true });

  writeJson(path.join(consumerDir, 'package.json'), {
    name: `dev-config-js-smoke-${stack.name}`,
    version: '0.0.0',
    description: `Minimal ${stack.name} consumer project for smoke testing.`,
    private: true,
    type: 'module',
  });

  const typescriptRange = getRepoTypescriptRange();
  run('pnpm', ['add', tarballPath], consumerDir, consumerEnv);
  run(
    'pnpm',
    [
      'add',
      '-D',
      `typescript@${typescriptRange}`,
      ...stack.extraDevDeps,
      'eslint',
      'prettier',
      'vitest',
      'markdownlint-cli2',
      '--prefer-offline',
    ],
    consumerDir,
    consumerEnv,
  );
  run('pnpm', ['exec', 'dev-config-js', 'init', '--stack', stack.name], consumerDir, consumerEnv);

  for (const file of stack.expectedFiles) {
    if (!existsSync(path.join(consumerDir, file))) {
      throw new Error(`[${stack.name}] Expected CLI-generated file to exist: ${file}`);
    }
  }

  writeFileSync(
    path.join(srcDir, 'index.ts'),
    [
      'function greet(name: string): string {',
      '  return `Hello, ${name}!`;',
      '}',
      '',
      'export { greet };',
      '',
    ].join('\n'),
    'utf8',
  );

  writeFileSync(
    path.join(srcDir, 'index.spec.ts'),
    [
      "import { describe, expect, it } from 'vitest';",
      `import { greet } from '${stack.importPath}';`,
      '',
      "describe('greet', () => {",
      "  it('returns a greeting message', () => {",
      "    expect(greet('world')).toBe('Hello, world!');",
      '  });',
      '});',
      '',
    ].join('\n'),
    'utf8',
  );

  writeFileSync(
    path.join(consumerDir, 'README.md'),
    `# Smoke Consumer (${stack.name})\n\nMinimal ${stack.name} consumer project for smoke testing.\n`,
    'utf8',
  );
}

function verifyStack(tempRoot, stack, tarballPath, consumerEnv) {
  process.stdout.write(`\n=== Smoke testing stack: ${stack.name} ===\n`);
  const consumerDir = path.join(tempRoot, `consumer-${stack.name}`);
  createConsumerProject(consumerDir, stack, tarballPath, consumerEnv);

  run('pnpm', ['exec', 'tsc', '--noEmit'], consumerDir, consumerEnv);
  if (stack.hasBuildConfig) {
    run('pnpm', ['exec', 'tsc', '-p', 'tsconfig.build.json'], consumerDir, consumerEnv);
  }
  run('pnpm', ['exec', 'eslint', '.'], consumerDir, consumerEnv);
  run('pnpm', ['exec', 'prettier', '--check', '.'], consumerDir, consumerEnv);
  run('pnpm', ['exec', 'vitest', 'run'], consumerDir, consumerEnv);
  run(
    'pnpm',
    [
      'exec',
      'markdownlint-cli2',
      '--config',
      'node_modules/@djblackeagle/dev-config-js/dist/markdownlint/index.jsonc',
    ],
    consumerDir,
    consumerEnv,
  );
}

function main() {
  const tempRoot = mkdtempSync(path.join(os.tmpdir(), 'dev-config-js-smoke-'));
  const packDir = path.join(tempRoot, 'pack');

  try {
    mkdirSync(packDir, { recursive: true });
    run('pnpm', ['pack', '--pack-destination', packDir], repoRoot);

    const tarballs = readdirSync(packDir).filter((file) => file.endsWith('.tgz'));
    if (tarballs.length !== 1) {
      throw new Error(`Expected 1 packed tarball in ${packDir}, found ${String(tarballs.length)}`);
    }

    const tarballPath = path.join(packDir, tarballs[0]);
    const consumerEnv = getIsolatedConsumerEnv();

    for (const stack of STACK_CONFIGS) {
      verifyStack(tempRoot, stack, tarballPath, consumerEnv);
    }

    process.stdout.write('\nAll consumer smoke tests passed (library, nestjs, angular)!\n');
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
}

main();
