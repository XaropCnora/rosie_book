# Rosie's Food World: structural prototype, recipe story no. 1

A copy of `rosie_book` with the D3 visuals (map, midden timeline, shore cross-section,
seasonal wheel, Lent calendar and their cards) replaced by labelled placeholders in
`src/components/viz.jsx`. The book, its spreads, text, images, transcript and recipes are unchanged.

Limpets, Periwinkles & Dulse. React + D3, bundled with esbuild.

## Run it
```
npm init -y
npm install react react-dom d3 esbuild
node build.mjs --serve      # open http://localhost:8000 (rebuilds when you save)
node build.mjs              # just write dist/ for uploading
```

## Where things live
| File | What it holds |
|---|---|
| `src/data/limpets-dulse.js` | **All content**: transcript cues, audio clips, glossary, places, shore, seasons, Lent, recipes, image credits. Recipes 2–6 copy this shape. |
| `src/audio/narrator.js` | Playback. Uses a simulated clock now; the Howler version is in the comment at the top. Also has `useInView` (the Scrollama-style reveal). |
| `src/components/viz.jsx` | D3 pieces: IrelandMap, MiddenTimeline, ShoreSection, SeasonWheel, LentStrip |
| `src/components/common.jsx` | Archive images and lightbox, and the dialect glossary (`<Glossed text=… />`) |
| `src/App.jsx` | The book's spreads, in order (`SPREADS`), the chapters list, cover, contents and narration bar |
| `src/book/Book.jsx` | The book engine: spreads, 3D page turn, chapter tabs, keyboard and swipe, phone layout |
| `src/book/shared.js` | Shared state, so copies of a page drawn during a turn stay in sync |

## When the audio arrives
1. Put the file in `audio/` and set `recording.src` in the data file.
2. `npm install howler` and replace `SimulatedClock` with the `HowlerBackend` shown in `narrator.js`.
3. Replace the cues marked `approx: true` with Regina's time marks.

## Laying out a spread
Each spread is one component spread across both pages. Inside it, wrap blocks in
`<div className="L">` (left page), `<div className="R">` (right page) or
`<div className="X">` (across the spine, in a spread with `layout: 'with-figure'`).
Text sizes are in `em`, and the whole book scales to the window.
