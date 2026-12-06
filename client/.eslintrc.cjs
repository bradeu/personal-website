module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: { react: { version: '18.2' } },
  plugins: ['react-refresh'],
  rules: {
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
    // no PropTypes in this project
    'react/prop-types': 'off',
    // apostrophes in JSX text render fine
    'react/no-unescaped-entities': 'off',
    // classic `import React` lines are harmless with the JSX runtime
    'no-unused-vars': ['error', { varsIgnorePattern: '^React$' }],
  },
  overrides: [
    {
      // react-three-fiber scenes use three.js props (args, rotation, ...)
      files: ['src/components/fx/*Canvas.jsx'],
      rules: { 'react/no-unknown-property': 'off' },
    },
    {
      files: ['tailwind.config.js', 'postcss.config.js'],
      env: { node: true },
    },
  ],
}
