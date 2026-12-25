import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['src/index.ts', 'src/{components,hooks,utils}/**/index.ts'],
  format: 'esm',
  target: 'es2022',
  platform: 'neutral',
  unbundle: true,
  dts: true,
  sourcemap: false,
  clean: true,
  failOnWarn: true,
  inputOptions: { checks: { circularDependency: true } },
  copy: [
    { from: 'src/assets/badges', to: 'dist' },
    { from: 'src/styles/tailwind.css', to: 'dist' },
  ],
});
