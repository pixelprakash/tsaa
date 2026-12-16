// The site is shown in several versions, with a switch between them on every page (toggle.html).
// A is a/, at the main addresses (/, /about/, /te/about/). The ones listed here are extra: B is b/,
// at /b/, /b/about/ and so on, C is c/, at /c/, and D is d/, at /d/. D is in English only.
// To show only A, empty this list and replace the contents of vercel.json with those of
// vercel.a-only.json, which sends /b/, /c/ and /d/ links to A. The build stops if the two do not match.
export const extraVersions = ['b', 'c', 'd']
