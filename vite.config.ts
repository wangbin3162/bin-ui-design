import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import dts from 'vite-plugin-dts'
import { declarationDirs, rewriteDeclarationImports } from './build/declaration-imports.ts'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

export default defineConfig({
  plugins: [
    vue(),
    vueJsx(),
    dts({
      outDirs: declarationDirs,
      tsconfigPath: resolve(__dirname, 'tsconfig.app.json'),
      // Include SFCs with plain JS scripts (ContextMenu, Submenu) in declaration emit.
      compilerOptions: { allowJs: true, allowImportingTsExtensions: true },
      beforeWriteFile: rewriteDeclarationImports
    })
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      'bin-ui-design': resolve(__dirname, 'src')
    }
  },
  build: {
    target: 'es2018',
    minify: 'esbuild',
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'bin-ui-design',
      formats: ['es', 'cjs']
    },
    rollupOptions: {
      external: ['vue', /\.css$/],
      input: resolve(__dirname, 'src/index.ts'),
      output: [
        {
          format: 'es',
          entryFileNames: '[name].mjs',
          preserveModules: true,
          exports: 'named',
          dir: 'es'
        },
        {
          format: 'cjs',
          entryFileNames: '[name].js',
          preserveModules: true,
          exports: 'named',
          dir: 'lib'
        }
      ]
    }
  }
})
