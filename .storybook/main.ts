import type { StorybookConfig } from '@storybook/react-vite';
import tailwindcss from '@tailwindcss/vite';
import { mergeConfig } from 'vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.tsx', '../docs/**/*.mdx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-vitest'],
  staticDirs: ['./public'],
  framework: '@storybook/react-vite',
  storySorts: [
    {
      order: [
        'Documentation',
        [
          'Introduction',
          'Consuming The Library',
          'Theming',
          'Components',
          'Hooks',
          'Accessibility',
          'Testing And Coverage',
          'Ids and Tracking',
          'WebView Apps',
        ],
        'Atoms',
        'Molecules',
        'Organisms',
        'Icons',
      ],
    },
  ],
  viteFinal: (viteConfig) =>
    mergeConfig(viteConfig, { plugins: [tailwindcss()], resolve: { tsconfigPaths: true } }),
};

export default config;
