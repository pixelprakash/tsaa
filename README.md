# TSAA website

Website of the Telangana Sculptors and Artists Association. React and Vite, prerendered to static HTML.

- `npm run dev` starts the dev server
- `npm run build` writes the finished site to `dist/`
- `npm run preview` serves `dist/` locally

## Versions A and B

**Version A is switched off for now.** Visitors see only version B, at the main addresses (`/`, `/about/`), and the old `/b/` links lead there. `versions.js` says how to bring A back. The rest of this section describes both versions switched on.

There are two versions of the site, with an A/B switch in the corner of every page (`toggle.html`).

- Version A is `index.html` and `src/`, served at `/`
- Version B is `b/index.html` and `b/src/`, served at `/b/`. Its links are written without the `/b`; `to()` in `b/src/i18n.js` adds it

They share only `public/`, so a change to one never affects the other. Facts such as the email address have to be changed in both. Search engines are told to skip version B.

### Languages and read aloud (version B)

English is at `/`, Telugu at `/te/` and Hindi at `/hi/` (after `/b` while both versions are on). Pages are written in English; `b/src/translations.js` has the Telugu and Hindi for each phrase. If you add or change English text, update it there too. The build stops and lists any phrase without a translation.

The Listen button uses the voices on the visitor's own device, so the choice of male and female depends on the device. The player is in `b/src/Reader.jsx` and `b/index.html`.

## Editing

Founder profiles are in `src/founders.js`. Museum artworks are in `src/museum.js`, with images in `public/museum/`. Other content is in `src/site.js`: artists, exhibitions, programmes, contact details and the site address. Page titles, descriptions and structured data are in `src/seo.js`.

Only pages marked `interactive` in `src/seo.js` load React in the browser. If you add state or event handlers to a page, set that flag.

Headings use [Tiro Telugu](https://github.com/TiroTypeworks/Indigo) (SIL Open Font License, see `public/fonts/OFL.txt`). Everything else uses the device's own system font.
