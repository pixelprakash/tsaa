// Runs after the client and server builds. Writes one HTML file and one
// Markdown file per page, plus sitemap.xml, robots.txt and llms.txt. While both versions
// are shown, version B (b/) gets HTML only and is hidden from search engines, since it
// repeats version A. While A is switched off (versions.js), B takes over all of this.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { showVersionA } from '../versions.js'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const load = (file) => import(pathToFileURL(join(root, 'dist-ssr', file)))
const a = await load('entry-server.js')
const b = await load('b/entry-server.js')

async function write(file, text) {
  const target = join(dist, file)
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, text)
}

const usedCss = new Set()

async function loadTemplate(file) {
  const template = await readFile(join(dist, file), 'utf8')
  // Inline the stylesheet: it is small, and this removes a blocking request.
  const cssTag = template.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/)
  const scripts = template.match(/<script type="module"[^>]*><\/script>|<link rel="modulepreload"[^>]*>/g)
  if (!cssTag || !scripts) throw new Error(`Could not find the built CSS or script tag in dist/${file}`)
  usedCss.add(cssTag[1])
  const css = await readFile(join(dist, cssTag[1]), 'utf8')
  return { scripts, template: template.replace(cssTag[0], () => `<style>${css.trim()}</style>`) }
}

// Lets supporting browsers load a page as the pointer reaches its link.
const speculation = `<script type="speculationrules">${JSON.stringify({
  prefetch: [{ where: { href_matches: '/*' }, eagerness: 'moderate' }],
})}</script>`

const decode = (s) =>
  s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')

function markdown(html) {
  const main = html.match(/<main[^>]*>([\s\S]*)<\/main>/)[1]
  return decode(
    main
      .replace(/<(form|script|button|fieldset|dialog)[\s\S]*?<\/\1>/g, '')
      .replace(/<div class="guide">[\s\S]*?<\/p>/g, '')
      .replace(/<a class="work-image"[^>]*href="([^"]+)"[^>]*>\s*<img[^>]*alt="([^"]*)"[^>]*>\s*<\/a>/g, '\n\n![$2]($1)\n\n')
      .replace(/<!--.*?-->/g, '')
      .replace(/<li><img src="\/partners\/[^>]*alt="([^"]*)"[^>]*>/g, '<li><span>$1</span>')
      .replace(/<img[^>]*>/g, '')
      .replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (_, href, text) => `[${text.replace(/<[^>]+>/g, '')}](${href}) `)
      .replace(/<h([1-4])[^>]*>/g, (_, n) => `\n\n${'#'.repeat(n)} `)
      .replace(/<dt>([\s\S]*?)<\/dt>/g, '\n\n$1: ')
      .replace(/<span class="telugu"[^>]*>([\s\S]*?)<\/span>/g, ' ($1)')
      .replace(/<span class="year">([^<]*)<\/span>/g, '$1')
      .replace(/<li[^>]*>(?=<span|\d)/g, '\n- ')
      .replace(/<br\/?>/g, '\n')
      .replace(/<\/?(p|div|li|ul|section|h[1-4]|dl)\b[^>]*>/g, '\n\n')
      .replace(/<[^>]+>/g, ''),
  )
    .replace(/[ \t]+$/gm, '')
    .replace(/ ([.,])/g, '$1')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function html({ template, scripts }, page, body, head) {
  // Only interactive pages load React
  if (!page.interactive) for (const tag of scripts) template = template.replace(tag, '')
  return template
    .replace(/<!--head-->[\s\S]*<!--\/head-->/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
    .replace('</body>', () => `${speculation}\n  </body>`)
}

const templateB = await loadTemplate('b/index.html')

if (showVersionA) {
  const templateA = await loadTemplate('index.html')
  for (const page of a.pages) {
    const body = a.render(page)
    await write(`${page.path}index.html`, html(templateA, page, body, a.head(page)))
    await write(`${page.path}index.md`, `${markdown(body)}\n`)
  }
  await write('404.html', html(templateA, a.notFound, a.render(a.notFound), a.head(a.notFound)))
}

const pagesInB = []
for (const { code, html: tag } of b.languages) {
  const home = b.to('/', code)
  const template = { ...templateB, template: templateB.template.replace('<html lang="en-IN">', `<html lang="${tag}">`) }
  for (const page of b.pagesIn(code)) {
    const body = b.render(page)
    // Links must stay in version B and in the same language. Only the language switcher crosses over.
    const stray = [...body.matchAll(/<a [^>]*?href="(\/[^"]*)"[^>]*>/g)]
      .filter(([tag, href]) => !tag.includes('hrefLang') && !tag.includes('hreflang') && /\/(#.*)?$/.test(href))
      .find(([, href]) => !href.startsWith(home) || b.langOf(href) !== code)
    if (stray) throw new Error(`${page.path} links to ${stray[1]}, which is outside ${home} or in another language`)
    await write(`${page.path}index.html`, html(template, page, body, b.head({ ...page, noindex: showVersionA })))
    if (!showVersionA && code === 'en') await write(`${page.path}index.md`, `${markdown(body)}\n`)
    pagesInB.push(page)
  }
}
if (b.missing.size) {
  await writeFile(join(root, 'missing-translations.json'), JSON.stringify([...b.missing], null, 1))
  throw new Error(`${b.missing.size} phrases have no translation. See missing-translations.json, then add them to b/src/translations.js`)
}

if (showVersionA) {
  await write('sitemap.xml', a.sitemap())
  await write('llms.txt', a.llms())
  await write('robots.txt', a.robots())
} else {
  // Vite leaves B's empty template here; its pages are at the top level
  await rm(join(dist, 'b'), { recursive: true })
  const english = b.pagesIn('en')
  await write('404.html', html(templateB, b.notFound, b.render(b.notFound), b.head(b.notFound)))
  await write('sitemap.xml', b.sitemap(pagesInB))
  await write('llms.txt', b.llms(english))
  await write('robots.txt', b.robots())
}
await rm(join(root, 'dist-ssr'), { recursive: true })
for (const file of usedCss) await rm(join(dist, file))
console.log(`Prerendered ${showVersionA ? a.pages.length : 'no'} pages of version A and ${pagesInB.length} of version B`)
