import { defineConfig, type UserConfig } from 'vite-plus';

export default defineConfig({
  test: { testTimeout: 30000 },
} satisfies UserConfig);
