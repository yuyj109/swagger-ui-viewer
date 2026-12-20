import js from '@eslint/js';
import tseslint from '@typescript-eslint/eslint-plugin';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';

const files = ['**/*.{ts,tsx}'];

export default [
  { ignores: ['dist/**'] },
  { files, languageOptions: { globals: globals.browser } },
  { ...js.configs.recommended, files },
  ...tseslint.configs['flat/recommended'].map((config) => ({
    ...config,
    files,
  })),
  { ...reactHooks.configs.flat.recommended, files },
  {
    files,
    plugins: { 'react-refresh': reactRefresh },
    rules: {
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  },
];
