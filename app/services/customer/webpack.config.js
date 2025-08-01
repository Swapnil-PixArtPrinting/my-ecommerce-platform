const { NxAppWebpackPlugin } = require('@nx/webpack/app-plugin');
const { join } = require('path');

module.exports = {
	output: {
		path: join(__dirname, '../dist/customer-service'),
	},
	resolve: {
		alias: {
			'@comcore/common': '@comcore/common/customer',
			'@comcore/corecommerce': '@comcore/corecommerce/customer',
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
			sourceRoot: 'services/customer/src',
			// Do not watch library changes for customer service
			watchPattern: ['!../libs/**/*'],
		}),
	],
};
