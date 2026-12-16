import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App from './App.jsx'
import { setLang } from './i18n.js'
import { makePages } from './seo.js'
import translations from './translations.js'

export { langOf, languages, missing, to } from './i18n.js'
export { head, llms, robots, notFound, sitemap } from './seo.js'

// Switches language, then lists that language's pages
export function pagesIn(code) {
  setLang(code, translations)
  return makePages()
}

// React adds preload tags for images but ignores <picture> sources, so phones
// would fetch the desktop hero as well. The images load correctly without them.
export const render = (page) => {
  const toHtml = page.interactive ? renderToString : renderToStaticMarkup
  return toHtml(<App path={page.path} />).replace(/<link rel="preload" as="image"[^>]*>/g, '')
}
