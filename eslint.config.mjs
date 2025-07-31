import nx from '@nx/eslint-plugin';
import typescript from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';

export default [
	{
		ignores: ['**/node_modules/**', '**/dist/**'],
	},
	// JavaScript files configuration
	{
		files: ['app/**/*.js', 'app/**/*.jsx', 'app/**/*.cjs', 'app/**/*.mjs'],
		plugins: {
			'@nx': nx,
		},
		languageOptions: {
			ecmaVersion: 'latest',
			sourceType: 'module',
		},
	},
	// TypeScript files configuration
	{
		files: ['app/**/*.ts', 'app/**/*.tsx', 'app/**/*.cts', 'app/**/*.mts'],
		plugins: {
			'@nx': nx,
			'@typescript-eslint': typescript,
		},
		languageOptions: {
			parser: tsParser,
			parserOptions: {
				project: ['./tsconfig.base.json', './app/**/tsconfig.json'],
				ecmaVersion: 'latest',
				sourceType: 'module',
			},
		},
		rules: {
			// Nx specific rules
			'@nx/enforce-module-boundaries': [
				'error',
				{
					enforceBuildableLibDependency: true,
					allow: ['^.*/eslint(\\.base)?\\.config\\.[cm]?[jt]s$'],
					depConstraints: [
						{
							sourceTag: '*',
							onlyDependOnLibsWithTags: ['*'],
						},
					],
				},
			],
			// Code style and formatting rules
			indent: ['error', 'tab'],
			'no-mixed-spaces-and-tabs': 'error',
			'max-len': ['error', { code: 100, tabWidth: 2 }],
			semi: ['error', 'always'],
			quotes: ['error', 'single'],
			'comma-dangle': ['error', 'always-multiline'],
			'no-trailing-spaces': 'error',
			'eol-last': ['error', 'always'],
			'object-curly-spacing': ['error', 'always'],
			'array-bracket-spacing': ['error', 'never'],
			'no-multiple-empty-lines': ['error', { max: 1, maxEOF: 0 }],
		},
	},
];
