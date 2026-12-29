import path from 'node:path';
import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginTailwindcss } from '@rsbuild/plugin-tailwindcss';
import { createImageApi } from './server/imageApi';
import { createRenderApi } from './server/renderApi';

export default defineConfig({
  html: {
    title: 'Junibot | Creative Kit',
    favicon: './public/favicon.svg',
  },
  server: {
    setup: ({ server }) => {
      server.middlewares.use(createImageApi(path.resolve('.')));
      server.middlewares.use(createRenderApi(path.resolve('.')));
    },
  },
  plugins: [pluginReact({ reactCompiler: true }), pluginTailwindcss()],
});
