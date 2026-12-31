# bbandbarnfire-website

Website for the band [Know Ones](https://knowones.com), built with [Astro](https://astro.build). Needs Node 22.23.4 or newer.

```sh
npm install
npm start          # dev server with live reload
npm run build      # production build in dist/
npm run preview    # serve the production build
npm run prettier   # format everything
```

Pushing to `master` builds the site and publishes it to GitHub Pages.

## Updating content

- **Shows:** `src/data/shows.json`. Use `YYYY-MM-DD` dates, in any order. Past shows disappear on their own the day after.
- **Merch:** `src/data/merch.json`, with product photos in `src/images/merch/` (square, transparent background, since they sit on lime). `note` is optional.
- **Streaming, social and booking links:** `src/data/links.ts`.
- **Bio and band members:** `src/pages/index.astro`.
- **Videos:** `src/components/Videos.astro`, with thumbnails in `src/images/videos/`.
