// Languages of version B. Page text is written in English in the components and data files;
// translations.js holds the Telugu and Hindi for each piece. The build stops if one is missing.
export const languages = [
  { code: 'en', html: 'en-IN', name: 'English' },
  { code: 'te', html: 'te-IN', name: 'తెలుగు' },
  { code: 'hi', html: 'hi-IN', name: 'हिन्दी' },
]

export let lang = 'en'
export const missing = new Set()
let words = {}

// `table` rows are [English, Telugu, Hindi]
export function setLang(code, table = []) {
  lang = code
  const column = languages.findIndex((l) => l.code === code)
  words = Object.fromEntries(table.map((row) => [row[0], row[column]]))
}

// Translates a phrase, then fills in {placeholders}
export function t(text, values) {
  if (!text) return text
  if (lang !== 'en' && !words[text]) missing.add(text)
  const found = words[text] ?? text
  return values ? found.replace(/\{(\w+)\}/g, (_, key) => values[key]) : found
}

// English pages are at /b/…, the others at /b/te/… and /b/hi/…
const prefix = (code) => (code === 'en' ? '/b/' : `/b/${code}/`)
export const to = (href, code = lang) => href.replace(/^\/b\//, prefix(code))
export const langOf = (path) => path.match(/^\/b\/(te|hi)\//)?.[1] ?? 'en'
export const plain = (path) => path.replace(/^\/b\/(te|hi)\//, '/b/')
