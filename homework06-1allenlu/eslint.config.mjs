import js from "@eslint/js";
import globals from "globals";
import mochaPlugin from "eslint-plugin-mocha";

export default [
  js.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node
      }
    }
  },
  {
    files: ["**/*.test.js", "**/*.spec.js"],
    plugins: { mocha: mochaPlugin },
    rules: {
      ...mochaPlugin.configs.recommended.rules
    }
  },
  {
    rules: {
      'semi': ['error', 'always'],
      'no-var': ['error'],
      'prefer-const': ['error', { 'destructuring': 'any', 'ignoreReadBeforeAssign': false }],
      'curly': ['error'],
      'eqeqeq': ['error'],
      'no-multi-spaces': ['error'],
      'no-lone-blocks': ['error'],
      'no-self-compare': ['error'],
      'no-unused-expressions': ['error'],
      'no-useless-call': ['error'],
      'no-use-before-define': ['error'],
      'camelcase': ['error', { properties: 'never' }],
      'func-call-spacing': ['error'],
      'no-lonely-if': ['error'],
      'array-bracket-spacing': ['error'],
      'no-console': ['off']
    }
  }
];