import { base, react, testing } from '@inzumer/eslint';

const pragma = /^(\/\s*<reference\b|\s*(eslint-|@ts-|@vitest-environment\b))/;

const noComments = {
  rules: {
    'no-comments': {
      meta: {
        type: 'suggestion',
        schema: [],
        messages: {
          comment:
            'No comments or JSDoc: use clear names, and describe props in the story argTypes.',
        },
      },
      create: (context) => ({
        Program: () => {
          context.sourceCode
            .getAllComments()
            .filter((comment) => !pragma.test(comment.value))
            .forEach((node) => context.report({ node, messageId: 'comment' }));
        },
      }),
    },
  },
};

export default [
  {
    ignores: ['**/dist/**', '**/node_modules/**', 'coverage/**'],
  },
  ...base,
  ...react,
  ...testing,
  {
    linterOptions: { noInlineConfig: true },
    plugins: { inzumer: noComments },
    rules: { 'inzumer/no-comments': 'error' },
  },
  {
    files: ['**/*.d.ts'],
    rules: {
      '@typescript-eslint/no-empty-object-type': [
        'error',
        { allowInterfaces: 'with-single-extends' },
      ],
    },
  },
];
