# TSAA website

Website of the Telangana Sculptors and Artists Association. React and Vite, prerendered to static HTML.

- `npm run dev` starts the dev server
- `npm run build` writes the finished site to `dist/`
- `npm run preview` serves `dist/` locally

## Editing

Founder profiles are in `src/founders.js`. Museum artworks are in `src/museum.js`, with images in `public/museum/`. Other content is in `src/site.js`: artists, exhibitions, programmes, contact details and the site address. Page titles, descriptions and structured data are in `src/seo.js`.

Only pages marked `interactive` in `src/seo.js` load React in the browser. If you add state or event handlers to a page, set that flag.

Headings use [Tiro Telugu](https://github.com/TiroTypeworks/Indigo) (SIL Open Font License, see `public/fonts/OFL.txt`). Everything else uses the device's own system font.
