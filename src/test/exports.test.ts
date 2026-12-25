import { existsSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import packageJson from '../../package.json';

const FOLDERS = ['components/atoms', 'components/molecules', 'components/organisms', 'hooks'];

const kebabCase = (name: string) => name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();

const modules = FOLDERS.flatMap((folder) =>
  readdirSync(`src/${folder}`, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(`src/${folder}/${entry.name}/index.ts`))
    .map((entry) => ({
      name: `./${kebabCase(entry.name)}`,
      path: `./dist/${folder}/${entry.name}`,
    })),
);

describe('package exports', () => {
  it.each(modules)('should publish $name', ({ name, path }) => {
    expect(packageJson.exports).toHaveProperty([name], {
      types: `${path}/index.d.ts`,
      import: `${path}/index.js`,
    });
  });
});
