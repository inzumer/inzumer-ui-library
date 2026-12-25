# CLAUDE.md

`@inzumer/ui-library`: React components shared by every Inzumer project. One package, code in `src`.

## Commands

| Command              | What it does                                       |
| -------------------- | -------------------------------------------------- |
| `pnpm storybook`     | Storybook with live controls                       |
| `pnpm typecheck`     | TypeScript                                         |
| `pnpm lint`          | Oxlint                                             |
| `pnpm test:coverage` | Unit tests, 90% minimum                            |
| `pnpm test:a11y`     | Every story in a real browser: AAA, light and dark |
| `pnpm build`         | `dist` with JS, types and CSS                      |
| `pnpm size`          | Weight of each export. Fails over the limit        |

While you work, run only the tests you touched. Run everything once at the end.

## Rules

1. **Accessibility is WCAG AAA, always.** See [accessibility](./docs/accessibility.mdx).
2. **Focus goes to what we highlight**: a message, sheet or dialog takes it when it opens and gives
   it back when it closes. Only someone typing keeps it.
3. **Styles** are one flat `cn(...)`, like `Button`. No `cva`. Use the
   [grouped classes](./docs/theming.mdx) (`focus-ring`, `rounded-control`, `panel`) instead of
   repeating their utilities. A new one goes in `inzumer-tokens` and, if it can clash, in `cn`.
4. **No comments and no JSDoc.** Describe props in the `argTypes` of the story.
5. **Stories** react to every prop: `render` always uses its `args`.
6. **Light**: check `pnpm size` before adding anything.
7. **Imports**: inside `src/components`, import another component from its folder
   (`@components/atoms/Button`), never from `@components`.
8. **Any React project**: no app code, texts from props, colors from CSS variables, sizes from the
   spacing scale and never loose `rem` values.
9. **Ids and `data-track`** on every interactive element. See [ids](./docs/ids-and-test-ids.mdx).
10. **Works in the apps**, which are WebViews. See [WebView](./docs/webview-apps.mdx).

```ts
export const chipStyles = ({ size = 'md', disabled, className }: ChipStyleProps): string =>
  cn('inline-center rounded-full focus-ring', SIZES[size], disabled && DISABLED, className);
```

Steps for a new component: [components](./docs/components.mdx).

## Avoid

- **Circular dependencies**: a file never imports something that ends up importing it.
- **Repeated packages**: one version of each package. `pnpm dedupe --check` must pass.
- **Private copies**: what the project already installs (React, TypeScript, tokens) is a peer dependency. Only what nobody else uses is a normal dependency.
- **Loading more than you use**: import one by one, never a whole registry or package for one piece.
- **Own lint or format setup**: import `@inzumer/eslint` and `@inzumer/prettier` as they are. A missing rule goes in their repository.

## Pull requests

- Branch from `main`, [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) in
  commits and title, template filled in.
- Any change to the package needs `pnpm changeset`. Breaking changes are `major`, with a note on how
  to migrate.
- Merging to `main` opens the "Version Packages" PR. Merging that one publishes to npm.
- Tokens change in `inzumer-tokens`; lint, format and TypeScript rules, in their `inzumer-*` repo.
