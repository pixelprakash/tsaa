import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { extraVersions, mainVersion } from './versions.js'

// The redirects vercel.json makes on the live site, for the dev and preview servers
const redirects = JSON.parse(readFileSync('vercel.json', 'utf8')).redirects.map(({ source, destination }) => ({
  from: new RegExp(`^${source.replace(/:(\w+)(\([^)]*\))?/g, (_, name, pattern) => `(?<${name}>${pattern ?? '[^/]+'})`)}$`),
  destination,
}))
for (const v of ['b', 'c', 'd']) {
  if (redirects.some((r) => r.from.test(`/${v}/`)) === extraVersions.includes(v)) throw new Error(`versions.js and vercel.json disagree about version ${v.toUpperCase()}. See versions.js.`)
}

const redirect = (req, res, next) => {
  const path = req.url.split('?')[0]
  const match = redirects.find((r) => r.from.test(path))
  if (!match) return next()
  const { groups } = path.match(match.from)
  res.writeHead(307, { Location: match.destination.replace(/:(\w+)/g, (_, name) => groups[name]) }).end()
}

const isPage = /^\/(?!@)[^.?]*(\?.*)?$/
// The folder of the version an address belongs to
const folderOf = (url) => extraVersions.find((v) => new RegExp(`^/${v}(/|\\?|$)`).test(url)) ?? mainVersion

// The main version of the site and any extra ones, each in its own folder. See versions.js.
const versions = {
  name: 'versions',
  transformIndexHtml: (html) => extraVersions.length ? html.replace('</body>', () => `${readFileSync('toggle.html', 'utf8')}  </body>`) : html,
  configurePreviewServer(server) {
    server.middlewares.use(redirect)
  },
  // The dev server has no page files, so point every page at its version's index.html.
  // Addresses with a dot are source files, including the ones in a/, b/, c/ and d/
  configureServer(server) {
    server.middlewares.use((req, res, next) => (req.url.split('?')[0].includes('.') ? next() : redirect(req, res, next)))
    server.middlewares.use((req, res, next) => {
      if (isPage.test(req.url)) req.url = `/${folderOf(req.url)}/index.html`
      next()
    })
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), versions],
  build: { rollupOptions: { input: Object.fromEntries([mainVersion, ...extraVersions].map((v) => [v, `${v}/index.html`])) } },
})
