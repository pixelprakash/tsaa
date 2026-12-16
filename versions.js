// The site was designed in four versions. Version C (c/) was chosen and is served at the main
// addresses: /, /about/, /te/about/ and so on.
export const mainVersion = 'c'

// The other versions are switched off. Their folders are kept, but they are not built, and
// vercel.json sends old /b/, /c/ and /d/ links to the same page of the main site.
export const extraVersions = [
  // 'a', // a/
  // 'b', // b/
  // 'd', // d/, English only
]
// To show one again for comparison, at /a/, /b/ or /d/:
// 1. uncomment it above
// 2. add its `vite build --ssr` step to "build" in package.json
// 3. remove its redirects from vercel.json (vercel.all-versions.json is the file from when all four were live)
// 4. for A only, set `base` in a/src/i18n.js to '/a', because A used to have the main addresses
// 5. check the switch in toggle.html, which still has A at / and C at /c/
// The build stops if this list and vercel.json do not match.
