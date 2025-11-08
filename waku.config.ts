import path from 'node:path'
import react from '@vitejs/plugin-react'
import { COLOR_MODE_STORAGE_KEY, getStorageScript } from '@yamada-ui/react'
import type { Plugin } from 'vite'
import { cjsInterop } from 'vite-plugin-cjs-interop'
import { defineConfig } from 'waku/config'

export default defineConfig({
  vite: {
    plugins: [
      react({
        babel: {
          plugins: ['babel-plugin-react-compiler'],
        },
      }),
      injectColorModeScript(),
      cjsInterop({
        dependencies: [
          'hoist-non-react-statics',
          'prop-types',
          'react-fast-compare',
        ],
      }),
    ],
    resolve: {
      alias: {
        '~': path.resolve(process.cwd(), 'src'),
      },
    },
    esbuild: {
      // CommonJSとESMの相互運用性を向上
      platform: 'node',
    },
    optimizeDeps: {
      include: [
        'hoist-non-react-statics',
        'prop-types',
        '@yamada-ui/react',
        '@yamada-ui/react/utils',
      ],
    },
    define: {
      global: 'globalThis',
    },
    server: {
      fs: {
        allow: ['..'],
      },
    },
    build: {
      commonjsOptions: {
        include: [/yamada-ui/, /node_modules/],
      },
    },
    ssr: {
      noExternal: ['@yamada-ui/react', '@emotion/react'],
    },
  },
})

function injectColorModeScript(): Plugin {
  return {
    name: 'inject-color-mode-script',
    transformIndexHtml(html) {
      const content = getStorageScript(
        'colorMode',
        COLOR_MODE_STORAGE_KEY
      )({ defaultValue: 'light' })

      return html.replace('<body>', `<body><script>${content}</script>`)
    },
  }
}
