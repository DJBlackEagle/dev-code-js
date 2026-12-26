import { describe, expect, it } from 'vitest';
import defaultAngular, {
  ANGULAR_COVERAGE_EXCLUDE,
  createAngularVitestConfig,
  vitestAngularConfig,
} from './angular.js';

describe('Vitest Angular Configuration (angular.ts)', () => {
  it('should export identical named and default vitestAngularConfig', () => {
    expect(defaultAngular).toBe(vitestAngularConfig);
  });

  it('should extend base config with jsdom environment and Angular coverage excludes', () => {
    expect(vitestAngularConfig.test?.environment).toBe('jsdom');
    expect(vitestAngularConfig.test?.coverage).toMatchObject({
      provider: 'v8',
      thresholds: {
        lines: 85,
        functions: 85,
        branches: 80,
        statements: 85,
      },
      exclude: [...ANGULAR_COVERAGE_EXCLUDE],
    });
    expect(ANGULAR_COVERAGE_EXCLUDE).toEqual([
      'src/**/*.spec.ts',
      'src/**/*.test.ts',
      'src/main.ts',
      'src/**/*.config.ts',
      'src/**/*.routes.ts',
      'src/environments/**',
    ]);
  });

  it('should merge custom overrides via createAngularVitestConfig', () => {
    const customConfig = createAngularVitestConfig({
      test: {
        setupFiles: ['src/test-setup.ts'],
      },
    });

    expect(customConfig.test?.setupFiles).toEqual(['src/test-setup.ts']);
    expect(customConfig.test?.environment).toBe('jsdom');
  });

  it('should return Angular config when createAngularVitestConfig is called without arguments', () => {
    const config = createAngularVitestConfig();
    expect(config.test).toEqual(vitestAngularConfig.test);
  });
});
