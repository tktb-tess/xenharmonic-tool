import { defineConfig, type UserConfig } from 'vite-plus';
import type { PackUserConfig } from 'vite-plus/pack';

const names: readonly string[] = ['monzo', 'val', 'util', 'index'];

const getFormat = (): 'esm' | 'iife' => {
  const format = process.env['AKN_BUILD_FORMAT'];
  return format === 'iife' ? 'iife' : 'esm';
};

export default defineConfig((_env): UserConfig => {
  const format = getFormat();

  const common: PackUserConfig = {
    tsconfig: './tsconfig.app.json',
    dts: true,
    minify: true,
    format,
  };

  switch (format) {
    case 'esm': {
      return {
        server: { port: 8000 },
        pack: {
          ...common,
          platform: 'neutral',
          entry: names.map((name) => `lib/${name}.ts`),
          outDir: 'dist/esm',
        },
        fmt: {
          useTabs: false,
          tabWidth: 2,
          singleQuote: true,
          sortPackageJson: true,
          ignorePatterns: [],
        },
      };
    }
    case 'iife': {
      return {
        pack: {
          ...common,
          format: 'iife',
          platform: 'browser',
          entry: 'lib/index.ts',
          outDir: 'dist/iife',
          outputOptions: {
            codeSplitting: false,
            name: 'XenTool',
          },
        },
      };
    }
  }
});
