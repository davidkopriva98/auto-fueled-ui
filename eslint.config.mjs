// @ts-check
import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import angular from 'angular-eslint';
import prettierRecommended from 'eslint-plugin-prettier/recommended';
import simpleImportSort from 'eslint-plugin-simple-import-sort';

export default tseslint.config([
	{
		ignores: [
			'package.json',
			'package-lock.json',
			'dist/**',
			'e2e/**',
			'karma.conf.js',
			'index.html',
			'**/*.spec.ts',
			'.husky',
		],
	},
	{
		files: ['**/*.ts'],
		extends: [
			...angular.configs.tsRecommended,
			eslint.configs.recommended,
			...tseslint.configs.recommended,
			...tseslint.configs.stylistic,
			...tseslint.configs.recommendedTypeChecked,
		],
		processor: angular.processInlineTemplates,
		plugins: {
			'simple-import-sort': simpleImportSort,
		},
		languageOptions: {
			ecmaVersion: 'latest',
			sourceType: 'module',
			parserOptions: {
				projectService: true,
				tsconfigRootDir: import.meta.dirname,
			},
		},
		rules: {
			'@angular-eslint/component-selector': [
				'error',
				{
					type: 'element',
					prefix: 'app',
					style: 'kebab-case',
				},
			],
			'@angular-eslint/directive-selector': [
				'error',
				{
					type: 'attribute',
					prefix: 'app',
					style: 'camelCase',
				},
			],
			'@typescript-eslint/unbound-method': [
				'error',
				{
					ignoreStatic: true,
				},
			],
			'simple-import-sort/imports': 'error',
			'@typescript-eslint/no-unnecessary-type-assertion': 'error',
			'@typescript-eslint/no-non-null-asserted-optional-chain': 'error',
		},
	},
	{
		files: ['**/*.html'],
		extends: [...angular.configs.templateRecommended, prettierRecommended],
		rules: {
			'@angular-eslint/template/button-has-type': 'error',
			'@angular-eslint/template/prefer-template-literal': 'error',
			'@angular-eslint/template/prefer-at-empty': 'error',
		},
	},
]);
