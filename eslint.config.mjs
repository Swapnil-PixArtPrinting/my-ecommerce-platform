import nx from '@nx/eslint-plugin';

export default [
	...nx.configs['flat/base'],
	...nx.configs['flat/typescript'],
	...nx.configs['flat/javascript'],
	{
		ignores: ['**/dist'],
	},
	{
		files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
		rules: {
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
		},
	},
	{
		files: [
			'**/*.ts',
			'**/*.tsx',
			'**/*.cts',
			'**/*.mts',
			'**/*.js',
			'**/*.jsx',
			'**/*.cjs',
			'**/*.mjs',
		],
		// Code style and formatting rules
		rules: {
			indent: ['error', 'tab'],
			'no-mixed-spaces-and-tabs': 'error',
			'@typescript-eslint/type-annotation-spacing': 'error',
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
