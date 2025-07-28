const { NxAppWebpackPlugin } = require('@nx/webpack/app-plugin');
const { join } = require('path');

module.exports = {
  output: {
    path: join(__dirname, '../dist/customer-service'),
  },
  resolve: {
    alias: {
      '@my-ecommerce-platform/config': '@my-ecommerce-platform/config/customer',
      '@my-ecommerce-platform/commerce-interface': '@my-ecommerce-platform/commerce-interface/customer'
    }
  },
  plugins: [
    new NxAppWebpackPlugin({
      target: 'node',
      compiler: 'tsc',
      main: './src/main.ts',
      tsConfig: './tsconfig.app.json',
      assets: ['./src/assets'],
      optimization: false,
      outputHashing: 'none',
      generatePackageJson: true,
      // Do not watch library changes for customer service
      watchPattern: ['!../libs/**/*']
    }),
  ],
};
