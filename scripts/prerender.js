// Runs after the client and server builds. Writes one HTML file per page,
// plus sitemap.xml, robots.txt, llms.txt and a Markdown file for each English page. These
// come from the main version. Any extra versions (see versions.js) have HTML only and are
// hidden from search engines, since they cover the same ground.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { extraVersions, mainVersion } from '../versions.js'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const load = (file) => import(pathToFileURL(join(root, 'dist-ssr', file)))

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
// Version C also draws the page in the background, so it can slide in at once. Only addresses
// that end in a slash are pages; the rest are pictures. The home pages are only fetched, because
// their opening animation should start when someone sees it.
const speculation = (folder, homes) => `<script type="speculationrules">${JSON.stringify({
  prefetch: [{ where: { href_matches: '/*' }, eagerness: 'moderate' }],
  ...(folder === 'c' && {
    prerender: [{
      where: { and: [{ href_matches: '/*/' }, ...homes.map((home) => ({ not: { href_matches: home } }))] },
      eagerness: 'moderate',
    }],
  }),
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
      .replace(/<a class="enlarge" href="([^"]+)"><img[^>]*alt="([^"]*)"[\s\S]*?<\/a>/g, '\n\n![$2]($1)\n\n')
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

function html({ template, scripts, rules }, page, body, head) {
  // Only interactive pages load React
  if (!page.interactive) for (const tag of scripts) template = template.replace(tag, '')
  return template
    .replace(/<!--head-->[\s\S]*<!--\/head-->/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
    .replace('</body>', () => `${rules}\n  </body>`)
}

async function writeVersion(folder, isMain) {
  const site = await load(`${folder}/entry-server.js`)
  const blank = await loadTemplate(`${folder}/index.html`)
  // Vite leaves the empty template here. For the others, the home page then takes its place.
  await rm(join(dist, folder), { recursive: true })
  const all = []
  const rules = speculation(folder, site.languages.map(({ code }) => site.to('/', code)))
  for (const { code, html: tag } of site.languages) {
    const home = site.to('/', code)
    const template = { ...blank, rules, template: blank.template.replace('<html lang="en-IN">', `<html lang="${tag}">`) }
    for (const page of site.pagesIn(code)) {
      const body = site.render(page)
      // Links must stay in the same version and language. Only the language switcher crosses over.
      const stray = [...body.matchAll(/<a [^>]*?href="(\/[^"]*)"[^>]*>/g)]
        .filter(([tag, href]) => !tag.includes('hrefLang') && !tag.includes('hreflang') && /\/(#.*)?$/.test(href))
        .find(([, href]) => !href.startsWith(home) || site.langOf(href) !== code || (isMain && extraVersions.some((v) => href.startsWith(`/${v}/`))))
      if (stray) throw new Error(`${page.path} links to ${stray[1]}, which is in another version or language`)
      await write(`${page.path}index.html`, html(template, page, body, site.head({ ...page, noindex: !isMain })))
      if (isMain && code === 'en') await write(`${page.path}index.md`, `${markdown(body)}\n`)
      all.push(page)
    }
  }
  if (site.missing.size) {
    await writeFile(join(root, 'missing-translations.json'), JSON.stringify([...site.missing], null, 1))
    throw new Error(`${site.missing.size} phrases have no translation. See missing-translations.json, then add them to ${folder}/src/translations.js`)
  }
  if (isMain) {
    const english = site.pagesIn('en')
    await write('404.html', html({ ...blank, rules }, site.notFound, site.render(site.notFound), site.head(site.notFound)))
    await write('sitemap.xml', site.sitemap(all))
    await write('llms.txt', site.llms(english))
    await write('robots.txt', site.robots())
  }
  console.log(`Prerendered ${all.length} pages of version ${folder.toUpperCase()}`)
}

await writeVersion(mainVersion, true)
for (const folder of extraVersions) await writeVersion(folder, false)
await rm(join(root, 'dist-ssr'), { recursive: true })
for (const file of usedCss) await rm(join(dist, file), { force: true })
