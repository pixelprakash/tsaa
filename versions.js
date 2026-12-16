// Two versions of the site are shown, with a switch between them on every page (toggle.html):
// A is a/, at the main addresses (/, /about/, /te/about/), and B is b/, at /b/, /b/about/ and so on.
// To show only A, set this to false and replace the contents of vercel.json with those of
// vercel.a-only.json, which sends /b/ links to A. The build stops if the two do not match.
export const showVersionB = true
