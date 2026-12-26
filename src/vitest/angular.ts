import { mergeConfig, type ViteUserConfig } from 'vitest/config';
import { DEFAULT_VITEST_COVERAGE_EXCLUDE, vitestBaseConfig } from './base.js';

const ANGULAR_COVERAGE_EXCLUDE = [
  ...DEFAULT_VITEST_COVERAGE_EXCLUDE,
  'src/main.ts',
  'src/**/*.config.ts',
  'src/**/*.routes.ts',
  'src/environments/**',
] as const;

const vitestAngularConfig: ViteUserConfig = {
  ...vitestBaseConfig,
  test: {
    ...vitestBaseConfig.test,
    environment: 'jsdom',
    coverage: {
      ...vitestBaseConfig.test?.coverage,
      provider: 'v8',
      exclude: [...ANGULAR_COVERAGE_EXCLUDE],
    },
  },
};

function createAngularVitestConfig(overrides: ViteUserConfig = {}): ViteUserConfig {
  return mergeConfig(vitestAngularConfig, overrides);
}

export { ANGULAR_COVERAGE_EXCLUDE, createAngularVitestConfig, vitestAngularConfig };
export default vitestAngularConfig;
