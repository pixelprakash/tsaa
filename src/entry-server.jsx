import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App from './App.jsx'

export * from './seo.js'

// React adds preload tags for images but ignores <picture> sources, so phones
// would fetch the desktop hero as well. The images load correctly without them.
export const render = (page) => {
  const toHtml = page.interactive ? renderToString : renderToStaticMarkup
  return toHtml(<App path={page.path} />).replace(/<link rel="preload" as="image"[^>]*>/g, '')
}
