import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'waku/config'

export default defineConfig({
  vite: {
    plugins: [
      react({
        babel: {
          plugins: ['babel-plugin-react-compiler'],
        },
      }),
    ],
    resolve: {
      alias: {
        '~': path.resolve(process.cwd(), 'src'),
      },
    },
    optimizeDeps: {
      include: ['hoist-non-react-statics'],
    },
    ssr: {
      noExternal: ['@yamada-ui/react', '@emotion/react'],
    },
  },
})
