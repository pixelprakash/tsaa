// Runs after the client and server builds. Writes one HTML file and one
// Markdown file per page, plus sitemap.xml, robots.txt and llms.txt.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const { head, llms, notFound, pages, render, robots, sitemap } = await import(
  pathToFileURL(join(root, 'dist-ssr/entry-server.js'))
)

async function write(file, text) {
  const target = join(dist, file)
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, text)
}

let template = await readFile(join(dist, 'index.html'), 'utf8')

// Inline the stylesheet: it is small, and this removes a blocking request.
const cssTag = template.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/)
const scriptTag = template.match(/<script type="module"[^>]*><\/script>/)
if (!cssTag || !scriptTag) throw new Error('Could not find the built CSS or script tag in dist/index.html')
const css = await readFile(join(dist, cssTag[1]), 'utf8')
template = template.replace(cssTag[0], () => `<style>${css.trim()}</style>`)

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

for (const page of [...pages, notFound]) {
  const body = render(page)
  const html = template
    .replace(/<!--head-->[\s\S]*<!--\/head-->/, () => head(page))
    .replace(scriptTag[0], () => (page.interactive ? scriptTag[0] : ''))
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
    .replace('</body>', () => `${speculation}\n  </body>`)
  if (page === notFound) {
    await write('404.html', html)
  } else {
    await write(`${page.path}index.html`, html)
    await write(`${page.path}index.md`, `${markdown(body)}\n`)
  }
}

await write('sitemap.xml', sitemap())
await write('robots.txt', robots())
await write('llms.txt', llms())
await rm(join(root, 'dist-ssr'), { recursive: true })
await rm(join(dist, cssTag[1]))
console.log(`Prerendered ${pages.length} pages`)
