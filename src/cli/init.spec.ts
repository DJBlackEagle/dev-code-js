import { existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { runCli, type CliIo } from './init.js';

const EXPECTED_HELP_TEXT = [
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
  '  --no-scripts        Skip adding missing standard scripts to package.json',
  '  -h, --help          Show this help message',
].join('\n');

describe('CLI Init (init.ts)', () => {
  const tempDirs: string[] = [];

  afterEach(() => {
    for (const dir of tempDirs.splice(0)) {
      rmSync(dir, { recursive: true, force: true });
    }
    vi.restoreAllMocks();
  });

  function createTempDir(): string {
    const dir = mkdtempSync(path.join(os.tmpdir(), 'dev-config-js-cli-test-'));
    tempDirs.push(dir);
    return dir;
  }

  function createMockIo(): { io: CliIo; stdoutMessages: string[]; stderrMessages: string[] } {
    const stdoutMessages: string[] = [];
    const stderrMessages: string[] = [];
    return {
      io: {
        stdout: (message: string) => stdoutMessages.push(message),
        stderr: (message: string) => stderrMessages.push(message),
      },
      stdoutMessages,
      stderrMessages,
    };
  }

  it('should scaffold stack-specific templates for library, nestjs, and angular', () => {
    const libraryDir = createTempDir();
    const libraryIo = createMockIo();
    expect(runCli(['init', '--stack', 'library'], libraryIo.io, libraryDir)).toBe(0);
    expect(existsSync(path.join(libraryDir, 'vitest.config.ts'))).toBe(true);
    expect(readFileSync(path.join(libraryDir, 'tsconfig.json'), 'utf8')).toContain(
      'tsconfig/library.json',
    );
    expect(readFileSync(path.join(libraryDir, 'tsconfig.build.json'), 'utf8')).toContain(
      '"**/*.spec.ts"',
    );
    expect(readFileSync(path.join(libraryDir, 'tsconfig.eslint.json'), 'utf8')).toContain(
      '"vitest.config.ts"',
    );
    expect(readFileSync(path.join(libraryDir, 'eslint.config.js'), 'utf8')).toContain(
      'eslintPresets.library',
    );
    expect(readFileSync(path.join(libraryDir, 'vitest.config.ts'), 'utf8')).toContain(
      'vitestPresets.base',
    );
    const prettierIgnoreContent = readFileSync(path.join(libraryDir, '.prettierignore'), 'utf8');
    expect(prettierIgnoreContent).toContain('pnpm-lock.yaml');
    expect(prettierIgnoreContent).toContain('package-lock.json');
    expect(prettierIgnoreContent).toContain('yarn.lock');
    expect(readFileSync(path.join(libraryDir, '.editorconfig'), 'utf8')).toContain(
      'indent_size = 2',
    );
    expect(readFileSync(path.join(libraryDir, '.husky/pre-commit'), 'utf8')).toBe(
      'npx --no -- lint-staged\n',
    );
    expect(readFileSync(path.join(libraryDir, '.husky/commit-msg'), 'utf8')).toBe(
      'npx --no -- commitlint --edit "$1"\n',
    );
    expect(statSync(path.join(libraryDir, '.husky/pre-commit')).mode & 0o111).not.toBe(0);
    expect(statSync(path.join(libraryDir, '.husky/commit-msg')).mode & 0o111).not.toBe(0);
    expect(libraryIo.stdoutMessages[0]).toContain('Created (library):');

    const nestjsDir = createTempDir();
    const nestjsIo = createMockIo();
    expect(runCli(['init', '--stack=nestjs'], nestjsIo.io, nestjsDir)).toBe(0);
    expect(readFileSync(path.join(nestjsDir, 'tsconfig.json'), 'utf8')).toContain(
      'tsconfig/nestjs.json',
    );
    expect(existsSync(path.join(nestjsDir, 'tsconfig.build.json'))).toBe(true);
    expect(existsSync(path.join(nestjsDir, 'tsconfig.eslint.json'))).toBe(true);
    expect(readFileSync(path.join(nestjsDir, 'eslint.config.js'), 'utf8')).toContain(
      'eslintPresets.nestjs',
    );
    expect(readFileSync(path.join(nestjsDir, 'vitest.config.ts'), 'utf8')).toContain(
      'vitestPresets.nestjs',
    );
    expect(nestjsIo.stdoutMessages[0]).toContain('Created (nestjs):');

    const angularDir = createTempDir();
    const angularIo = createMockIo();
    expect(runCli(['init', '--stack', 'angular'], angularIo.io, angularDir)).toBe(0);
    expect(existsSync(path.join(angularDir, 'vitest.config.ts'))).toBe(true);
    expect(readFileSync(path.join(angularDir, 'vitest.config.ts'), 'utf8')).toContain(
      'vitestPresets.angular',
    );
    expect(existsSync(path.join(angularDir, 'tsconfig.build.json'))).toBe(false);
    expect(readFileSync(path.join(angularDir, 'tsconfig.json'), 'utf8')).toContain(
      'tsconfig/angular.json',
    );
    expect(readFileSync(path.join(angularDir, 'tsconfig.eslint.json'), 'utf8')).toContain(
      '"vitest.config.ts"',
    );
    expect(readFileSync(path.join(angularDir, 'eslint.config.js'), 'utf8')).toContain(
      'eslintPresets.angular',
    );
    expect(angularIo.stdoutMessages[0]).toContain('Created (angular):');
  });

  it('should skip existing files and overwrite when --force or -f is passed', () => {
    const dir = createTempDir();
    const { io, stdoutMessages } = createMockIo();

    expect(runCli(['init', '--stack', 'library'], io, dir)).toBe(0);
    expect(stdoutMessages[0]).toBe(
      'Created (library): tsconfig.json, tsconfig.build.json, tsconfig.eslint.json, eslint.config.js, prettier.config.mjs, .prettierignore, commitlint.config.js, .lintstagedrc.js, .markdownlint-cli2.jsonc, .editorconfig, .husky/pre-commit, .husky/commit-msg, vitest.config.ts',
    );

    writeFileSync(path.join(dir, 'prettier.config.mjs'), '// custom\n', 'utf8');

    stdoutMessages.length = 0;
    expect(runCli(['init', '--stack=library'], io, dir)).toBe(0);
    expect(stdoutMessages[0]).toBe(
      'Skipped (already exists): tsconfig.json, tsconfig.build.json, tsconfig.eslint.json, eslint.config.js, prettier.config.mjs, .prettierignore, commitlint.config.js, .lintstagedrc.js, .markdownlint-cli2.jsonc, .editorconfig, .husky/pre-commit, .husky/commit-msg, vitest.config.ts',
    );
    expect(readFileSync(path.join(dir, 'prettier.config.mjs'), 'utf8')).toBe('// custom\n');

    stdoutMessages.length = 0;
    expect(runCli(['init', '--stack', 'library', '-f'], io, dir)).toBe(0);
    expect(stdoutMessages[0]).toContain('Created (library):');
    expect(readFileSync(path.join(dir, 'prettier.config.mjs'), 'utf8')).toContain(
      '@djblackeagle/dev-config-js/prettier',
    );

    writeFileSync(path.join(dir, 'prettier.config.mjs'), '// custom-2\n', 'utf8');

    stdoutMessages.length = 0;
    expect(runCli(['init', '--stack=library', '--force'], io, dir)).toBe(0);
    expect(stdoutMessages[0]).toContain('Created (library):');
    expect(readFileSync(path.join(dir, 'prettier.config.mjs'), 'utf8')).toContain(
      '@djblackeagle/dev-config-js/prettier',
    );
  });

  it('should support --no-<tool> opt-out flags and handle skipping all files', () => {
    const partialDir = createTempDir();
    const partialIo = createMockIo();

    expect(
      runCli(
        [
          'init',
          '--stack',
          'library',
          '--no-prettier',
          '--no-commitlint',
          '--no-vitest',
          '--no-editorconfig',
        ],
        partialIo.io,
        partialDir,
      ),
    ).toBe(0);
    expect(existsSync(path.join(partialDir, 'tsconfig.json'))).toBe(true);
    expect(existsSync(path.join(partialDir, 'tsconfig.build.json'))).toBe(true);
    expect(existsSync(path.join(partialDir, 'tsconfig.eslint.json'))).toBe(true);
    expect(existsSync(path.join(partialDir, 'eslint.config.js'))).toBe(true);
    expect(existsSync(path.join(partialDir, '.lintstagedrc.js'))).toBe(true);
    expect(existsSync(path.join(partialDir, '.markdownlint-cli2.jsonc'))).toBe(true);
    expect(existsSync(path.join(partialDir, 'prettier.config.mjs'))).toBe(false);
    expect(existsSync(path.join(partialDir, '.prettierignore'))).toBe(false);
    expect(existsSync(path.join(partialDir, 'commitlint.config.js'))).toBe(false);
    expect(existsSync(path.join(partialDir, '.husky/commit-msg'))).toBe(false);
    expect(existsSync(path.join(partialDir, '.husky/pre-commit'))).toBe(true);
    expect(existsSync(path.join(partialDir, 'vitest.config.ts'))).toBe(false);
    expect(existsSync(path.join(partialDir, '.editorconfig'))).toBe(false);

    const noHuskyDir = createTempDir();
    const noHuskyIo = createMockIo();
    expect(runCli(['init', '--stack', 'library', '--no-husky'], noHuskyIo.io, noHuskyDir)).toBe(0);
    expect(existsSync(path.join(noHuskyDir, '.lintstagedrc.js'))).toBe(true);
    expect(existsSync(path.join(noHuskyDir, 'commitlint.config.js'))).toBe(true);
    expect(existsSync(path.join(noHuskyDir, '.husky/pre-commit'))).toBe(false);
    expect(existsSync(path.join(noHuskyDir, '.husky/commit-msg'))).toBe(false);

    const emptyDir = createTempDir();
    const emptyIo = createMockIo();

    expect(
      runCli(
        [
          'init',
          '--stack',
          'library',
          '--no-tsconfig',
          '--no-eslint',
          '--no-prettier',
          '--no-commitlint',
          '--no-lint-staged',
          '--no-markdownlint',
          '--no-vitest',
          '--no-editorconfig',
          '--no-husky',
        ],
        emptyIo.io,
        emptyDir,
      ),
    ).toBe(0);
    expect(emptyIo.stdoutMessages).toEqual(['No files selected to scaffold.']);
  });

  it('should add missing devDependencies to package.json without overwriting existing entries and respect --no-deps', () => {
    const dir = createTempDir();
    const { io, stdoutMessages } = createMockIo();

    writeFileSync(
      path.join(dir, 'package.json'),
      JSON.stringify(
        {
          name: 'consumer-app',
          dependencies: {
            prettier: '3.0.0',
          },
          devDependencies: {
            typescript: '5.9.0',
          },
        },
        null,
        2,
      ),
      'utf8',
    );

    expect(runCli(['init', '--stack', 'library', '--no-vitest'], io, dir)).toBe(0);
    expect(stdoutMessages[1]).toContain('Added devDependencies:');
    expect(stdoutMessages[2]).toContain('Run your package manager install command');

    const updatedPkg = JSON.parse(readFileSync(path.join(dir, 'package.json'), 'utf8')) as {
      dependencies: Record<string, string>;
      devDependencies: Record<string, string>;
    };
    expect(updatedPkg.dependencies.prettier).toBe('3.0.0');
    expect(updatedPkg.devDependencies.typescript).toBe('5.9.0');
    expect(updatedPkg.devDependencies.prettier).toBeUndefined();
    expect(updatedPkg.devDependencies['@djblackeagle/dev-config-js']).toMatch(/^\^/);
    expect(updatedPkg.devDependencies['@types/node']).toBeDefined();
    expect(updatedPkg.devDependencies.eslint).toBeDefined();
    expect(updatedPkg.devDependencies.vitest).toBeUndefined();
    expect(updatedPkg.devDependencies.husky).toBeDefined();

    // Second run should find no missing dependencies
    stdoutMessages.length = 0;
    expect(runCli(['init', '--stack', 'library', '--no-vitest'], io, dir)).toBe(0);
    expect(stdoutMessages.some((msg) => msg.includes('Added devDependencies:'))).toBe(false);

    // --no-deps and --no-scripts skip package.json updates completely
    const noDepsDir = createTempDir();
    const noDepsIo = createMockIo();
    writeFileSync(path.join(noDepsDir, 'package.json'), '{"name":"no-deps"}\n', 'utf8');
    expect(
      runCli(['init', '--stack', 'angular', '--no-deps', '--no-scripts'], noDepsIo.io, noDepsDir),
    ).toBe(0);
    expect(readFileSync(path.join(noDepsDir, 'package.json'), 'utf8')).toBe('{"name":"no-deps"}\n');

    // Non-object package.json is ignored gracefully
    const invalidPkgDir = createTempDir();
    const invalidPkgIo = createMockIo();
    writeFileSync(path.join(invalidPkgDir, 'package.json'), '[]\n', 'utf8');
    expect(runCli(['init', '--stack', 'angular'], invalidPkgIo.io, invalidPkgDir)).toBe(0);
    expect(readFileSync(path.join(invalidPkgDir, 'package.json'), 'utf8')).toBe('[]\n');

    // Minimal package.json without dependencies/devDependencies includes vitest for nestjs
    const minimalPkgDir = createTempDir();
    const minimalPkgIo = createMockIo();
    writeFileSync(path.join(minimalPkgDir, 'package.json'), '{"name":"minimal"}\n', 'utf8');
    expect(runCli(['init', '--stack', 'nestjs'], minimalPkgIo.io, minimalPkgDir)).toBe(0);
    const minimalPkg = JSON.parse(
      readFileSync(path.join(minimalPkgDir, 'package.json'), 'utf8'),
    ) as {
      devDependencies: Record<string, string>;
    };
    expect(minimalPkg.devDependencies.vitest).toBeDefined();
    expect(minimalPkg.devDependencies['@vitest/coverage-v8']).toBeDefined();
  });

  it('should add missing standard scripts to package.json without overwriting existing ones and respect --no-* flags', () => {
    const dir = createTempDir();
    const { io, stdoutMessages } = createMockIo();

    writeFileSync(
      path.join(dir, 'package.json'),
      JSON.stringify(
        {
          name: 'scripts-consumer',
          scripts: {
            test: 'custom-test',
          },
        },
        null,
        2,
      ),
      'utf8',
    );

    expect(runCli(['init', '--stack', 'library', '--no-deps'], io, dir)).toBe(0);
    expect(stdoutMessages.some((msg) => msg.startsWith('Added scripts:'))).toBe(true);

    const pkg = JSON.parse(readFileSync(path.join(dir, 'package.json'), 'utf8')) as {
      scripts: Record<string, string>;
    };
    expect(pkg.scripts.test).toBe('custom-test');
    expect(pkg.scripts['test:watch']).toBe('vitest');
    expect(pkg.scripts.build).toBe('tsc -p tsconfig.build.json');
    expect(pkg.scripts.typecheck).toBe('tsc --noEmit');
    expect(pkg.scripts.lint).toContain('eslint . && markdownlint-cli2');
    expect(pkg.scripts.format).toBe('prettier --check .');
    expect(pkg.scripts.prepare).toBe('husky');

    // --no-markdownlint keeps eslint-only lint scripts
    const eslintOnlyDir = createTempDir();
    const eslintOnlyIo = createMockIo();
    writeFileSync(path.join(eslintOnlyDir, 'package.json'), '{"name":"eslint-only"}\n', 'utf8');
    expect(
      runCli(
        ['init', '--stack', 'angular', '--no-deps', '--no-markdownlint'],
        eslintOnlyIo.io,
        eslintOnlyDir,
      ),
    ).toBe(0);
    const eslintOnlyPkg = JSON.parse(
      readFileSync(path.join(eslintOnlyDir, 'package.json'), 'utf8'),
    ) as { scripts: Record<string, string> };
    expect(eslintOnlyPkg.scripts.lint).toBe('eslint .');
    expect(eslintOnlyPkg.scripts['lint:fix']).toBe('eslint . --fix');

    // --no-eslint keeps markdownlint-only lint scripts
    const mdOnlyDir = createTempDir();
    const mdOnlyIo = createMockIo();
    writeFileSync(path.join(mdOnlyDir, 'package.json'), '{"name":"md-only"}\n', 'utf8');
    expect(
      runCli(['init', '--stack', 'angular', '--no-deps', '--no-eslint'], mdOnlyIo.io, mdOnlyDir),
    ).toBe(0);
    const mdOnlyPkg = JSON.parse(readFileSync(path.join(mdOnlyDir, 'package.json'), 'utf8')) as {
      scripts: Record<string, string>;
    };
    expect(mdOnlyPkg.scripts.lint).toContain('markdownlint-cli2 --config');
    expect(mdOnlyPkg.scripts['lint:fix']).toContain('markdownlint-cli2 --fix --config');
  });

  it('should handle help, unknown arguments, missing/unknown commands, and invalid stacks', () => {
    const { io, stdoutMessages, stderrMessages } = createMockIo();

    expect(runCli(['-h'], io)).toBe(0);
    expect(stdoutMessages).toEqual([EXPECTED_HELP_TEXT]);

    expect(runCli(['init', '--bogus'], io)).toBe(1);
    expect(stderrMessages).toEqual(['Unknown argument: --bogus', EXPECTED_HELP_TEXT]);

    stderrMessages.length = 0;
    expect(runCli(['init', '--unknown', 'extra'], io)).toBe(1);
    expect(stderrMessages).toEqual(['Unknown argument: --unknown', EXPECTED_HELP_TEXT]);

    stderrMessages.length = 0;
    expect(runCli([], io)).toBe(1);
    expect(stderrMessages).toEqual(['Missing command. Expected "init".', EXPECTED_HELP_TEXT]);

    stderrMessages.length = 0;
    expect(runCli(['unknown'], io)).toBe(1);
    expect(stderrMessages).toEqual([
      'Unknown command: unknown. Expected "init".',
      EXPECTED_HELP_TEXT,
    ]);

    stderrMessages.length = 0;
    expect(runCli(['init', '--stack'], io)).toBe(1);
    expect(stderrMessages).toEqual([
      'Invalid or missing --stack. Expected one of: library, nestjs, angular.',
      EXPECTED_HELP_TEXT,
    ]);

    stderrMessages.length = 0;
    expect(runCli(['init', '--stack', 'react'], io)).toBe(1);
    expect(stderrMessages).toEqual([
      'Invalid or missing --stack. Expected one of: library, nestjs, angular.',
      EXPECTED_HELP_TEXT,
    ]);
  });

  it('should generate .markdownlint-cli2.jsonc synchronized with src/markdownlint/index.jsonc', () => {
    const dir = createTempDir();
    const { io } = createMockIo();

    expect(runCli(['init', '--stack', 'library'], io, dir)).toBe(0);

    const generatedRaw = readFileSync(path.join(dir, '.markdownlint-cli2.jsonc'), 'utf8');
    const presetRaw = readFileSync(
      path.resolve(import.meta.dirname, '../markdownlint/index.jsonc'),
      'utf8',
    );
    const parseJsonc = (content: string): unknown =>
      JSON.parse(content.replace(/^\s*\/\/.*$/gm, ''));

    expect(parseJsonc(generatedRaw)).toEqual(parseJsonc(presetRaw));
  });

  it('should write to process.stdout and process.stderr using default IO', () => {
    const stdoutSpy = vi.spyOn(process.stdout, 'write').mockImplementation(() => true);
    const stderrSpy = vi.spyOn(process.stderr, 'write').mockImplementation(() => true);

    expect(runCli(['--help'])).toBe(0);
    expect(stdoutSpy).toHaveBeenCalledWith(`${EXPECTED_HELP_TEXT}\n`);

    expect(runCli([])).toBe(1);
    expect(stderrSpy).toHaveBeenCalled();
  });
});
