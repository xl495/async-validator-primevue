/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import { resolve } from 'path'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    dts({
      include: ['src/components/**/*'],
      exclude: ['src/components/**/__tests__/**'],
      outDir: 'dist/types',
      tsconfigPath: './tsconfig.app.json',
    })
  ],
  build: {
    target: 'es2015',
    outDir: 'dist',
    minify: true,
    rollupOptions: {
      // 忽略打包 vue 和 primevue
      external: ['vue', /^primevue\/.*/],
      input: ['./src/components/index.ts'],
      output: [
        {
          format: 'es',
          entryFileNames: '[name].mjs',
          preserveModules: true,
          exports: 'named',
          dir: resolve(__dirname, './dist/es'),
        },
        {
          format: 'cjs',
          entryFileNames: '[name].cjs',
          preserveModules: true,
          exports: 'named',
          dir: resolve(__dirname, './dist/lib'),
        },
      ],
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['src/**/*.{test,spec}.{js,ts,jsx,tsx}'],
  },
})
