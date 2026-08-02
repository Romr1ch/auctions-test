import js from '@eslint/js'
import pluginTypescript from '@typescript-eslint/eslint-plugin'
import parserTypescript from '@typescript-eslint/parser'
import pluginImport from 'eslint-plugin-import'
import pluginPrettier from 'eslint-plugin-prettier'
import pluginReact from 'eslint-plugin-react'
import pluginReactHooks from 'eslint-plugin-react-hooks'
import pluginReactRefresh from 'eslint-plugin-react-refresh'
import pluginUnusedImports from 'eslint-plugin-unused-imports'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default defineConfig([
  globalIgnores(['dist', 'src/openapi']),
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    ignores: ['**/*.{mjs,cjs,js,d.ts,d.mts}', 'vite.config.ts'],
    languageOptions: {
      parser: parserTypescript,
      parserOptions: {
        project: './tsconfig.app.json',
        ecmaFeatures: {
          jsx: true,
        },
      },
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
    plugins: {
      'react-refresh': pluginReactRefresh,
      import: pluginImport,
      react: pluginReact,
      'react-hooks': pluginReactHooks,
      'unused-imports': pluginUnusedImports,
      '@typescript-eslint': pluginTypescript,
      prettier: pluginPrettier,
    },
    rules: {
      // Prettier — источник правды по стилю
      'prettier/prettier': 'error',

      // Базовое
      'react/no-unknown-property': 'off',
      'react-refresh/only-export-components': [
        'warn',
        {
          allowConstantExport: true,
        },
      ],

      // Чистота импортов и зависимости
      'unused-imports/no-unused-imports': 'error',
      'import/first': 'error',
      'import/newline-after-import': 'error',
      'import/no-duplicates': 'error',
      'import/no-unresolved': 'off',
      'import/order': 'off',
      'import/extensions': 'off',
      'import/no-amd': 'error',

      'import/no-extraneous-dependencies': [
        'error',
        {
          devDependencies: true,
          peerDependencies: true,
          optionalDependencies: false,
        },
      ],

      'import/no-mutable-exports': 'error',
      'import/no-named-default': 'error',
      'import/no-named-export': 'off',
      'import/no-self-import': 'error',
      'import/prefer-default-export': 'off',

      // TS-логика и строгие проверки
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/consistent-type-definitions': ['warn', 'interface'],
      '@typescript-eslint/return-await': ['error', 'in-try-catch'],
      '@typescript-eslint/no-unused-vars': 'warn',
      '@typescript-eslint/no-var-requires': 'error',
      '@typescript-eslint/no-use-before-define': ['error'],
      '@typescript-eslint/await-thenable': 'error',
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/restrict-template-expressions': 'error',
      '@typescript-eslint/no-empty-object-type': 'off',

      // React — логика, без форматирования
      'react/display-name': 'off',
      'react-hooks/exhaustive-deps': 'off',
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/immutability': 'off',
      'react/prop-types': 'off',

      // Общие правила качества кода (не форматирование)
      'no-console': 'off',
      'object-shorthand': 'error',
      'no-useless-rename': 'error',
      'dot-notation': 'error',
      'linebreak-style': 'off', // Не проверяем тип перевода строк — этим управляет Prettier с endOfLine: 'auto'
      'no-constant-condition': 'off',
    },
  },
])
