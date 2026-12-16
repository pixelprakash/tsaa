// Version D is in English only for now. Page text still goes through t(), so other languages can be
// added the way versions A to C do it: more entries here, and a translations.js for the words.
export const languages = [{ code: 'en', html: 'en-IN', name: 'English' }]
export const lang = 'en'
export const missing = new Set()

// Fills in {placeholders}
export const t = (text, values) => (values ? text.replace(/\{(\w+)\}/g, (_, key) => values[key]) : text)

// Links are written as /about/ and served at /d/about/
export const to = (href) => href.replace(/^\//, '/d/')
export const langOf = () => 'en'
export const plain = (path) => path.replace(/^\/d\//, '/')
