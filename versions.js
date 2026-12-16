// Version A (index.html and src/) is switched off for now: its pages are not built, the
// A/B switch is hidden, and version B has the main addresses (/, /about/, /te/about/).
// To bring it back, set this to true and replace the contents of vercel.json with those of
// vercel.both.json. A then returns to / and B moves to /b/. The build stops if the two do
// not match.
export const showVersionA = false
