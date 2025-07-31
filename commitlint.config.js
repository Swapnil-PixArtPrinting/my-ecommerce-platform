module.exports = {
	extends: ['@commitlint/config-conventional'],
	plugins: [
		{
			rules: {
				'header-match-team-pattern': ({ header }) => {
					// Matches JIRA ticket pattern like "CM-1234:" etc.
					const pattern =
						/^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\([^)]+\))?: (CM-\d+): .+/;
					const matches = pattern.test(header);
					return [
						matches,
						'Commit message must start with type, followed by optional scope, then JIRA ticket (CM-XXXX), then description. Example: feat: CM-1234: Add shopping cart',
					];
				},
			},
		},
	],
	rules: {
		'header-match-team-pattern': [2, 'always'],
		'header-max-length': [2, 'always', 100],
		'type-enum': [
			2,
			'always',
			[
				'feat',
				'fix',
				'docs',
				'style',
				'refactor',
				'perf',
				'test',
				'build',
				'ci',
				'chore',
				'revert',
			],
		],
		'type-case': [2, 'always', ['lowercase']],
		'type-empty': [2, 'never'],
		'subject-case': [2, 'always', ['sentence-case']],
		'subject-empty': [2, 'never'],
		'subject-full-stop': [2, 'never', '.'],
		'body-max-line-length': [2, 'always', 100],
	},
};
