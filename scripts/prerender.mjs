import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, writeFileSync, rmSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath, pathToFileURL } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')
const distDir = resolve(root, 'dist')
const serverOutDir = resolve(distDir, 'server')

async function prerender() {
  console.log('🔍 Compilando bundle SSR...')

  await build({
    root,
    configFile: false,
    plugins: [react()],
    logLevel: 'error',
    build: {
      ssr: true,
      outDir: serverOutDir,
      emptyOutDir: true,
      rollupOptions: {
        input: resolve(root, 'src/entry-server.jsx'),
        output: { format: 'esm' },
      },
    },
  })

  console.log('⚛️  Renderizando app...')

  const entryUrl = pathToFileURL(resolve(serverOutDir, 'entry-server.js')).href
  const { render } = await import(entryUrl)
  const appHtml = render()

  const template = readFileSync(resolve(distDir, 'index.html'), 'utf-8')
  const html = template.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`
  )

  writeFileSync(resolve(distDir, 'index.html'), html)
  rmSync(serverOutDir, { recursive: true, force: true })

  console.log('✅ Prerender concluído — Google verá o HTML completo')
}

prerender().catch((err) => {
  console.warn('⚠️  Prerender falhou, build continua sem SSR:', err.message)
  process.exit(0)
})
