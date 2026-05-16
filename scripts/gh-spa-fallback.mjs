import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const docs = join(root, 'docs')
const indexHtml = join(docs, 'index.html')
const notFoundHtml = join(docs, '404.html')

if (!existsSync(indexHtml)) {
  console.error('gh-pages: docs/index.html not found — run `vite build` first.')
  process.exit(1)
}

mkdirSync(docs, { recursive: true })
copyFileSync(indexHtml, notFoundHtml)
console.log('gh-pages: wrote docs/404.html (SPA fallback for GitHub Pages)')
