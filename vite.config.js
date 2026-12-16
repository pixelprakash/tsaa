import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Two versions of the site: A is index.html and src/, B is b/index.html and b/src/.
const versions = {
  name: 'versions',
  transformIndexHtml: (html) => html.replace('</body>', () => `${readFileSync('toggle.html', 'utf8')}  </body>`),
  // The dev server has no page files, so point every B page at B's index.html
  configureServer(server) {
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
