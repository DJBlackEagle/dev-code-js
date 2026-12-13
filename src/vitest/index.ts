import {
  DEFAULT_VITEST_COVERAGE_EXCLUDE,
  createVitestConfig,
  vitestBaseConfig,
  type ViteUserConfig,
} from './base.js';
import { createNestjsVitestConfig, vitestNestjsConfig } from './nestjs.js';

interface VitestPresets {
  base: ViteUserConfig;
  nestjs: ViteUserConfig;
}

const vitestPresets: VitestPresets = {
  base: vitestBaseConfig,
  nestjs: vitestNestjsConfig,
};

export {
  DEFAULT_VITEST_COVERAGE_EXCLUDE,
  createNestjsVitestConfig,
  createVitestConfig,
  vitestBaseConfig,
  vitestNestjsConfig,
  vitestPresets,
  type ViteUserConfig,
  type VitestPresets,
};
export default vitestBaseConfig;
