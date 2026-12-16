# TSAA website

Website of the Telangana Sculptors and Artists Association. React and Vite, prerendered to static HTML.

- `npm run dev` starts the dev server
- `npm run build` writes the finished site to `dist/`
- `npm run preview` serves `dist/` locally

## Versions A and B

There are two versions of the site, with an A/B switch at the edge of every page (`toggle.html`).

- Version A is in `a/`, served at `/`
- Version B is in `b/`, served at `/b/`. It has the rewritten text from "Tsaa website ver2"
- `archive/` holds the first design, which is no longer built

They share only `public/`, so a change to one never affects the other. Facts such as the email address have to be changed in both. Links are written without the `/b`; `to()` in `b/src/i18n.js` adds it. Search engines are told to skip version B. `versions.js` says how to hide it.

### Languages and read aloud

English is at `/`, Telugu at `/te/` and Hindi at `/hi/` (after `/b` in version B). Pages are written in English; `src/translations.js` in each version has the Telugu and Hindi for each phrase. If you add or change English text, update it there too. The build stops and lists any phrase without a translation.

The Listen button uses the voices on the visitor's own device, so the choice of male and female depends on the device. The player is in `src/Reader.jsx` and `index.html`.

## Editing

The paths below are inside `a/` or `b/`.

Founder profiles are in `src/founders.js`. Museum artworks are in `src/museum.js`, with images in `public/museum/`. Other content is in `src/site.js`: artists, exhibitions, programmes, contact details and the site address. Page titles, descriptions and structured data are in `src/seo.js`.

Only pages marked `interactive` in `src/seo.js` load React in the browser. If you add state or event handlers to a page, set that flag.

Headings use [Tiro Telugu](https://github.com/TiroTypeworks/Indigo) (SIL Open Font License, see `public/fonts/OFL.txt`). Everything else uses the device's own system font.
