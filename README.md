# lofitheyeti.com

A Next.js project with Tailwind, made from https://lofitheyeti.com/.

```
npm install
npm run dev
```

Then open http://localhost:3356. `npm run check` compares every page with https://lofitheyeti.com/ in Chrome at
390, 1024 and 1440px (what differs goes in `.check/`); `npm run check:motion` compares one section's
motion and hover and click states.

- `app/`: the pages and the root layout; `app/globals.css` holds the site's base styles.
- `components/`: the sections and repeated items.
- `public/`: images, fonts and media.
- `.livery-build/`: the original site for reference (its scripts, pages, files and measured motion). Nothing
  in the project loads it; delete it when the project no longer needs it.
- `TOUR.md`: how the site is built (layout, type, motion, the menu), with links into the files.
- `AGENTS.md`: how to finish the project (for Claude Code and other coding agents).
