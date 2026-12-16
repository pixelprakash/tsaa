import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App from './App.jsx'
import { makePages } from './seo.js'

export { langOf, languages, missing, to } from './i18n.js'
export { head } from './seo.js'
export const pagesIn = makePages

// React adds preload tags for images; the pages load correctly without them
export const render = (page) => {
  const toHtml = page.interactive ? renderToString : renderToStaticMarkup
  return toHtml(<App path={page.path} />).replace(/<link rel="preload" as="image"[^>]*>/g, '')
}
