# How lofitheyeti.com is built

A short tour of https://lofitheyeti.com/, a site made with Next.js, jQuery and Webflow, as this folder has it: how the layout is put together, the type and colour, what moves and what makes it move. Every link opens the file it's about, so you can read along.

## At a glance

- **Made with** Next.js, jQuery and Webflow, with jQuery and Webflow in its scripts.
- **11 sections**, top to bottom, each a component in [`components/`](<components/>).
- **The layout changes at** 480px, 768px, 992px and 1440px.
- **Set in** Gluten, Arial and Baloo Thambi 2 (5 font files in [`public/`](<public/>)).
- **10 scripts of its own** drive what moves; [`inventory.md`](<.claude/skills/rewrite-site-js/inventory.md>) lists them.
- **It loads 150 files** (12.1 MB), 1 of which failed during the scan.

## The page, top to bottom

The page file is [`app/(home)/page.tsx`](<app/(home)/page.tsx>). It renders these sections in order:

1. **Navigation2** ([`components/layout/Navigation2.tsx`](<components/layout/Navigation2.tsx>)). Moved by `api.js` and `boot-3etUfk5i.js`.
2. **AboutScrollSection** ([`components/home/AboutScrollSection.tsx`](<components/home/AboutScrollSection.tsx>)).
3. **HeroSection** ([`components/home/HeroSection.tsx`](<components/home/HeroSection.tsx>)). Moved by `webflow.js`.
4. **HowToBuyScrollSection** ([`components/home/HowToBuyScrollSection.tsx`](<components/home/HowToBuyScrollSection.tsx>)): opens with “How to Buy”.
5. **HomeNavSection** ([`components/home/HomeNavSection.tsx`](<components/home/HomeNavSection.tsx>)). Moved by `webflow.js`.
6. **HomeNavSection2** ([`components/home/HomeNavSection2.tsx`](<components/home/HomeNavSection2.tsx>)).
7. **HomeNavSection3** ([`components/home/HomeNavSection3.tsx`](<components/home/HomeNavSection3.tsx>)).
8. **TokenomicsScrollSection** ([`components/home/TokenomicsScrollSection.tsx`](<components/home/TokenomicsScrollSection.tsx>)).
9. **MerchScrollToSection** ([`components/home/MerchScrollToSection.tsx`](<components/home/MerchScrollToSection.tsx>)): opens with “Lofi Merch Now Available”.
10. **Footer** ([`components/layout/Footer.tsx`](<components/layout/Footer.tsx>)). Moved by `api.js`.
11. **ModalSection15** ([`components/home/ModalSection15.tsx`](<components/home/ModalSection15.tsx>)). Moved by `api.js`.

## The layout

The page is laid out mostly with flexbox: 147 flex containers and 19 grids. Content sits in a column up to 767px wide.

The grids it uses most:

- `grid-template-columns: 1fr 1fr`
- `grid-template-columns: 1fr`
- `grid-template-columns: repeat(3, 1fr)`

It changes shape at 480px, 768px, 992px and 1440px: in the components these are the `min-[…]:` and `max-[…]:` prefixes (or `sm:`, `md:`, `lg:`), in the CSS the `@media` rules. Resize the browser across them to watch it happen.

## Type and colour

The type is **Gluten**, **Arial** and **Baloo Thambi 2**, declared in [`app/globals.css`](<app/globals.css>), with the font files themselves in [`public/`](<public/>).

The colours used most, in order: `#717370`, `#16221e`, `#000`, `#003e5b`, `#a8b8ed`, `#1a1b1f`.

## What moves, and what moves it

In CSS alone: 3 keyframe animations and 118 transitions (hover states, fades, the small things).

The rest is JavaScript. This folder has the markup and styles but not this code yet: the readable copies are reference, for rebuilding it.

- [`webfont.js`](<.livery-build/handoff/original/external/ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js>) (950 lines, from a file from ajax.googleapis.com): uses timers; switches `.loaded`, `.loading` and `.active`.
- [`api.js`](<.livery-build/handoff/original/external/challenges.cloudflare.com/turnstile/v0/api.js>) (5106 lines, from a file from challenges.cloudflare.com): uses jQuery; listens for `click`, `keydown`, `resize` and `mousemove`; uses timers; switches `.hidden`, `.fixed` and `.visible`; touches [`page.tsx`](<app/(home)/page.tsx>), [`ModalSection10.tsx`](<components/home/ModalSection10.tsx>) and [`ModalSection15.tsx`](<components/home/ModalSection15.tsx>).
- [`init-lofi.js`](<.livery-build/handoff/original/assets/js/init-lofi.js>) (15 lines, from a file of the site).
- [`inline-scripts.js`](<.livery-build/handoff/original/assets/js/inline-scripts.js>) (14 lines, from a file of the site): listens for `DOMContentLoaded`; uses timers; touches [`page.tsx`](<app/(home)/page.tsx>).
- [`viewport-height-fix.js`](<.livery-build/handoff/original/assets/js/viewport-height-fix.js>) (42 lines, from a file of the site): listens for `resize` and `orientationchange`; uses timers; switches `.--vh`.
- [`webflow.js`](<.livery-build/handoff/original/js/webflow.js>) (14307 lines, from a file of the site): uses jQuery and Webflow; listens for `mousemove`, `mousedown`, `mouseup` and `pointermove`; switches `.wf-force-outline-none`, `.add` and `.w-form-loading`; touches [`page.tsx`](<app/(home)/page.tsx>), [`HeroSection.tsx`](<components/home/HeroSection.tsx>) and [`HomeNavSection.tsx`](<components/home/HomeNavSection.tsx>).
- [`SwapModal-sDHdTHuw.js`](<.livery-build/handoff/original/static/SwapModal-sDHdTHuw.js>) (16321 lines, from a file of the site): listens for `abort` and `keydown`; uses timers; switches `.active`, `.loading` and `.---`.
- [`boot-3etUfk5i.js`](<.livery-build/handoff/original/static/boot-3etUfk5i.js>) (16881 lines, from a file of the site): listens for `abort`, `test`, `load` and `error`; runs every frame (requestAnimationFrame); uses timers; switches `.show`, `.modal-open` and `.--`; touches [`page.tsx`](<app/(home)/page.tsx>), [`Navigation2.tsx`](<components/layout/Navigation2.tsx>) and [`NavigationItems2.tsx`](<components/layout/NavigationItems2.tsx>).
- …and 2 more in [`inventory.md`](<.claude/skills/rewrite-site-js/inventory.md>).

What those scripts actually do on the live page (durations, easings, start and end values) was measured in Chrome: [`.livery-build/recordings/`](<.livery-build/recordings/>).

## How the menu opens

[`api.js`](<.livery-build/handoff/original/external/challenges.cloudflare.com/turnstile/v0/api.js>) opens it on `click`, `keydown` and `resize`: it adds or removes `.hidden`, `.fixed` and `.visible` on the elements in [`app/(home)/page.tsx`](<app/(home)/page.tsx>) and [`components/home/ModalSection10.tsx`](<components/home/ModalSection10.tsx>), and the CSS does the rest.

## Read next

- [`.livery-build/handoff/`](<.livery-build/handoff/>): the site's own scripts made readable, and its HTML as the server sends it.
- [`.livery-build/site/assets.json`](<.livery-build/site/assets.json>): every file the page loads, with its size.
- [`AGENTS.md`](<AGENTS.md>): how to finish the project with Claude Code (or any coding agent).


## Motion and layout restoration

The original Webflow files remain reference material only. Their page-facing behavior is rebuilt in the app instead of loading the original runtime.

- `components/interactions/PageMotion.tsx` restores the hero exit fade/blur, car scroll path, rocket entrance, cliffside/yeti parallax, viewport-height handling, mobile navigation, disclaimers dialog, lazy exchange logos, and hosted swap fallback.
- `app/globals.css` restores the recorded logo, wordmark, social, rocket, and gallery motion. The gallery's two columns use the original opposing 25-second phases, and the exchange cards start as compact placeholders before loading their local logos on entry.
- Scroll-triggered rocket and gallery motion only runs while those sections are visible. Reduced-motion preferences are respected.
- Responsive layout fixes restore the exchange grid span, compact secondary exchange logos on mobile, tokenomics card width, and original section spacing.

Validation performed:
- `npm run build` passes.
- `npx tsc --noEmit` passes.
- Measured document height: 390px viewport, local 12,310px vs original 12,322px; 1024px viewport, local 12,340px vs original 12,327px.
