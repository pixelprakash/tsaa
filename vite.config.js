import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// B's join page is now part of its contact page. vercel.json does this on the live site.
const oldJoin = (req, res, next) => {
  const [, home] = req.url.match(/^(\/b\/(?:te\/|hi\/)?)join\/?(?:\?.*)?$/) ?? []
  if (!home) return next()
  res.writeHead(307, { Location: `${home}contact/#join` }).end()
}

// Two versions of the site: A is index.html and src/, B is b/index.html and b/src/.
const versions = {
  name: 'versions',
  transformIndexHtml: (html) => html.replace('</body>', () => `${readFileSync('toggle.html', 'utf8')}  </body>`),
  configurePreviewServer(server) {
    server.middlewares.use(oldJoin)
  },
  // The dev server has no page files, so point every B page at B's index.html
  configureServer(server) {
    server.middlewares.use(oldJoin)
    server.middlewares.use((req, res, next) => {
      if (/^\/b(\/[^.]*)?(\?.*)?$/.test(req.url)) req.url = '/b/index.html'
      next()
    })
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), versions],
  build: { rollupOptions: { input: { a: 'index.html', b: 'b/index.html' } } },
})
