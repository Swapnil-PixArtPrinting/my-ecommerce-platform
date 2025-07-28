const { NxAppWebpackPlugin } = require('@nx/webpack/app-plugin');
const { join } = require('path');

module.exports = {
  output: {
    path: join(__dirname, '../dist/order-service'),
  },
  resolve: {
    alias: {
      '@my-ecommerce-platform/config': '@my-ecommerce-platform/config/order',
      '@my-ecommerce-platform/commerce-interface': '@my-ecommerce-platform/commerce-interface/order'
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
      watchPattern: ['../libs/**/*'] // Watch for changes in libs
    }),
  ],
};
