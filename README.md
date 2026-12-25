# @inzumer/ui-library

Accessible React components for any project: WCAG AAA, light and dark, themed with CSS variables.

[Storybook](https://inzumer.github.io/inzumer-ui-library/) ·
[Changelog](./CHANGELOG.md)

## Install

```bash
pnpm add @inzumer/ui-library
```

With Tailwind 4:

```css
@import 'tailwindcss';
@import '@inzumer/ui-library/tailwind.css';
```

Without Tailwind:

```ts
import '@inzumer/ui-library/styles.css';
```

## Use

```tsx
import { Button } from '@inzumer/ui-library/button';

<Button onClick={save}>Save</Button>;
```

`import { Button } from '@inzumer/ui-library'` works too. More in
[Consuming the library](./docs/consuming-the-library.mdx).

## Develop

```bash
pnpm install
pnpm storybook
```

Rules and commands: [CLAUDE.md](./CLAUDE.md). Guides: [docs](./docs).
