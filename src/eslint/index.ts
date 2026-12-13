import type { ConfigArray } from 'typescript-eslint';
import { angularConfig, createAngularConfig, type AngularConfigOptions } from './angular.js';
import {
  DEFAULT_ESLINT_IGNORES,
  baseConfig,
  createBaseConfig,
  type BaseConfigOptions,
} from './base.js';
import { createCssConfig, cssConfig, type CssConfigOptions } from './css.js';
import {
  DEFAULT_ESLINT_JSONC_FILES,
  createJsonConfig,
  jsonConfig,
  type JsonConfigOptions,
} from './json.js';
import {
  createMarkdownEslintConfig,
  markdownEslintConfig,
  type MarkdownEslintConfigOptions,
} from './markdown.js';
import { nestjsConfig } from './nestjs.js';
import {
  createPackageJsonConfig,
  packageJsonConfig,
  type PackageJsonConfigOptions,
} from './package-json.js';
import { prettierEslintConfig } from './prettier.js';
import { vitestConfig } from './vitest.js';
import { createYamlConfig, yamlConfig, type YamlConfigOptions } from './yaml.js';

interface EslintPresets {
  library: ConfigArray;
  nestjs: ConfigArray;
  angular: ConfigArray;
}

const eslintPresets: EslintPresets = {
  library: [
    ...baseConfig,
    ...jsonConfig,
    ...packageJsonConfig,
    ...yamlConfig,
    ...markdownEslintConfig,
    ...vitestConfig,
    ...prettierEslintConfig,
  ],
  nestjs: [
    ...baseConfig,
    ...jsonConfig,
    ...packageJsonConfig,
    ...yamlConfig,
    ...markdownEslintConfig,
    ...nestjsConfig,
    ...vitestConfig,
    ...prettierEslintConfig,
  ],
  angular: [
    ...baseConfig,
    ...jsonConfig,
    ...packageJsonConfig,
    ...yamlConfig,
    ...markdownEslintConfig,
    ...cssConfig,
    ...angularConfig,
    ...vitestConfig,
    ...prettierEslintConfig,
  ],
};

export {
  DEFAULT_ESLINT_IGNORES,
  DEFAULT_ESLINT_JSONC_FILES,
  angularConfig,
  baseConfig,
  createAngularConfig,
  createBaseConfig,
  createCssConfig,
  createJsonConfig,
  createMarkdownEslintConfig,
  createPackageJsonConfig,
  createYamlConfig,
  cssConfig,
  eslintPresets,
  jsonConfig,
  markdownEslintConfig,
  nestjsConfig,
  packageJsonConfig,
  prettierEslintConfig,
  vitestConfig,
  yamlConfig,
  type AngularConfigOptions,
  type BaseConfigOptions,
  type CssConfigOptions,
  type EslintPresets,
  type JsonConfigOptions,
  type MarkdownEslintConfigOptions,
  type PackageJsonConfigOptions,
  type YamlConfigOptions,
};
export default eslintPresets;
