# Pakistan Climate Venture Map (Next.js + MapLibre + deck.gl)

This version is **Mapbox-free**: it uses **MapLibre** with **OpenFreeMap** tiles/styles (no API keys).

## Run locally
```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy on Vercel
1. Push this repo to GitHub.
2. Import into Vercel.
3. Deploy. No environment variables needed.

## Customize the story + pins
Edit:
- `data/story.ts` (years, narrative, ventures, coordinates)
- Replace images in `public/scenes/*.svg` with your own renders (keep same filenames or update paths in `data/story.ts`).

## Switch map style (optional)
In `components/ClimateMapExperience.tsx`:
- `https://tiles.openfreemap.org/styles/liberty`
- `https://tiles.openfreemap.org/styles/positron`
- `https://tiles.openfreemap.org/styles/bright`


## Build fix
If your build failed on Vercel due to importing a `.geojson` file, this repo uses `data/pakistan-rough.json` instead.

## Vercel TypeScript fix
If you see a TypeScript error about `attributionControl={true}`, remove that prop (MapLibre expects `false` or an options object).
