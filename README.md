# TSAA website

Website of the Telangana Sculptors and Artists Association. React and Vite, prerendered to static HTML.

- `npm run dev` starts the dev server
- `npm run build` writes the finished site to `dist/`
- `npm run preview` serves `dist/` locally

## Versions

The site is in `c/`, served at the main addresses. It was version C of four designs, and the one that was chosen.

`a/`, `b/` and `d/` hold the other versions. They are switched off: kept for reference, but not built or served. Old `/b/`, `/c/` and `/d/` links go to the same page of the main site (`vercel.json`). `versions.js` says how to show one again. `archive/` holds the first design.

All of them use `public/`, so check the other folders before deleting a file from it.

### Languages and read aloud

English is at `/`, Telugu at `/te/` and Hindi at `/hi/`. Pages are written in English; `c/src/translations.js` has the Telugu and Hindi for each phrase. If you add or change English text, update it there too. The build stops and lists any phrase without a translation.

The Listen button uses the voices on the visitor's own device, so the choice of male and female depends on the device. The player is in `c/src/Reader.jsx` and `c/index.html`.

## Editing

The paths below are inside `c/`.

Founder profiles are in `src/founders.js`. Museum artworks are in `src/museum.js`, with images in `public/museum/`. Other content is in `src/site.js`: artists, exhibitions, programmes, contact details and the site address. Page titles, descriptions and structured data are in `src/seo.js`.

Only pages marked `interactive` in `src/seo.js` load React in the browser. If you add state or event handlers to a page, set that flag.

Headings use [Tiro Telugu](https://github.com/TiroTypeworks/Indigo) (SIL Open Font License, see `public/fonts/OFL.txt`). Everything else uses the device's own system font.
