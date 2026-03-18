import { defineConfig } from 'nitro';
import { baseConfig } from './base.config.ts';

export default defineConfig({
  extends: baseConfig,
  serverDir: './',
});
