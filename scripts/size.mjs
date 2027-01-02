import { readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { build } from 'vite';

const DEFAULT_LIMIT_KB = 13;
const LIMITS_KB = {
  '.': 66,
  './bottom-sheet': 15,
  './calendar': 18,
  './carousel': 16,
  './contact-form': 20,
  './cookie-consent': 18,
  './date-input': 17,
  './drawer': 15,
  './dropdown': 15,
  './email-input': 15,
  './figure': 15,
  './filter': 15,
  './icon': 24,
  './input': 17,
  './line-chart': 15,
  './list-item': 25,
  './modal': 16,
  './navbar': 17,
  './pie-chart': 15,
  './search-dropdown': 15,
  './signature-input': 16,
  './stories': 17,
  './tab-bar': 25,
  './top-bar': 25,
};

const packageFile = new URL('../package.json', import.meta.url);
const { exports: entries } = JSON.parse(await readFile(packageFile, 'utf8'));

const measure = async (file) => {
  const [{ output }] = await build({
    configFile: false,
    logLevel: 'error',
    build: {
      write: false,
      lib: { entry: file, formats: ['es'] },
      rolldownOptions: { external: /^react(-dom)?(\/|$)/ },
    },
  });
  const entry = output.find(({ isEntry }) => isEntry);
  const loaded = output.filter(
    ({ fileName }) => fileName === entry.fileName || entry.imports.includes(fileName),
  );

  return loaded.reduce((total, { code }) => total + gzipSync(code).length, 0) / 1024;
};

const names = Object.keys(entries).filter((name) => entries[name].import);
const rows = [];

for (const name of names) {
  const size = await measure(entries[name].import);
  const limit = LIMITS_KB[name] ?? DEFAULT_LIMIT_KB;
  const ok = size <= limit;
  rows.push({ name, ok });
  process.stdout.write(`${ok ? '✓' : '✗'} ${name}: ${size.toFixed(1)} / ${limit} kB gzip\n`);
}

if (rows.some(({ ok }) => !ok)) {
  console.error('Over the weight limit: import less, or raise the limit in scripts/size.mjs.');
  process.exitCode = 1;
}
