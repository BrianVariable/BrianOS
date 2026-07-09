/* eslint-env node */
module.exports = {
  root: true,
  env: { browser: true, es2021: true },
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2021,
    sourceType: 'module',
    ecmaFeatures: { jsx: true },
  },
  plugins: ['@typescript-eslint', 'react-hooks', 'compat'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:compat/recommended',
  ],
  ignorePatterns: ['dist', 'dev-dist', 'scripts', 'vite.config.ts', '*.config.js', '*.config.ts'],
  settings: {
    // @vitejs/plugin-legacy transpiles + polyfills these language/runtime APIs
    // down to Safari 12 via core-js, so eslint-plugin-compat should not warn.
    polyfills: [
      'Promise',
      'URL',
      'Object.fromEntries',
      'Object.entries',
      'Array.prototype.flat',
      'Array.prototype.includes',
    ],
  },
  rules: {
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
  },
};
