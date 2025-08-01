const { NxAppWebpackPlugin } = require('@nx/webpack/app-plugin');
const { join } = require('path');

module.exports = {
	output: {
		path: join(__dirname, '../dist/order-service'),
	},
	resolve: {
		alias: {
			'@comcore/common': '@comcore/common',
			'@comcore/core-commerce': '@comcore/core-commerce',
		},
	},
	plugins: [
		new NxAppWebpackPlugin({
			target: 'node',
			compiler: 'tsc',
			main: './src/main.ts',
			tsConfig: './tsconfig.app.json',
			assets: [
				{
					input: './src/assets',
					output: './assets',
					glob: '**/*',
				},
			],
			optimization: false,
			outputHashing: 'none',
			generatePackageJson: true,
			watchPattern: ['../libs/**/*'], // Watch for changes in libs
		}),
	],
};
