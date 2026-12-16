# TSAA website

Website of the Telangana Sculptors and Artists Association. React and Vite, prerendered to static HTML.

- `npm run dev` starts the dev server
- `npm run build` writes the finished site to `dist/`
- `npm run preview` serves `dist/` locally

## Versions A, B, C and D

There are four versions of the site, with a switch at the edge of every page (`toggle.html`).

- Version A is in `a/`, served at `/`
- Version B is in `b/`, served at `/b/`. It has the rewritten text from "Tsaa website ver2"
- Version C is in `c/`, served at `/c/`. It began as a copy of B, for combining the best of A and B
- Version D is in `d/`, served at `/d/`. It began as a copy of C, with much shorter text and a simpler, roomier design. English only
- `archive/` holds the first design, which is no longer built

They share only `public/`, so a change to one never affects the other. Facts such as the email address have to be changed in each. Links are written without the `/b`, `/c` or `/d`; `to()` in `src/i18n.js` adds it. Search engines are told to skip B, C and D. `versions.js` says how to hide them.

### Languages and read aloud

English is at `/`, Telugu at `/te/` and Hindi at `/hi/` (after `/b` or `/c` in those versions; D has no Telugu or Hindi). Pages are written in English; `src/translations.js` in each version has the Telugu and Hindi for each phrase. If you add or change English text, update it there too. The build stops and lists any phrase without a translation.

The Listen button uses the voices on the visitor's own device, so the choice of male and female depends on the device. The player is in `src/Reader.jsx` and `index.html`.

## Editing

The paths below are inside `a/`, `b/`, `c/` or `d/`.

Founder profiles are in `src/founders.js`. Museum artworks are in `src/museum.js`, with images in `public/museum/`. Other content is in `src/site.js`: artists, exhibitions, programmes, contact details and the site address. Page titles, descriptions and structured data are in `src/seo.js`.

Only pages marked `interactive` in `src/seo.js` load React in the browser. If you add state or event handlers to a page, set that flag.

Headings use [Tiro Telugu](https://github.com/TiroTypeworks/Indigo) (SIL Open Font License, see `public/fonts/OFL.txt`). Everything else uses the device's own system font.
