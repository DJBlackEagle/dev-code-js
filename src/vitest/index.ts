import {
  ANGULAR_COVERAGE_EXCLUDE,
  createAngularVitestConfig,
  vitestAngularConfig,
} from './angular.js';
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
  angular: ViteUserConfig;
}

const vitestPresets: VitestPresets = {
  base: vitestBaseConfig,
  nestjs: vitestNestjsConfig,
  angular: vitestAngularConfig,
};

export {
  ANGULAR_COVERAGE_EXCLUDE,
  DEFAULT_VITEST_COVERAGE_EXCLUDE,
  createAngularVitestConfig,
  createNestjsVitestConfig,
  createVitestConfig,
  vitestAngularConfig,
  vitestBaseConfig,
  vitestNestjsConfig,
  vitestPresets,
  type ViteUserConfig,
  type VitestPresets,
};
export default vitestBaseConfig;
