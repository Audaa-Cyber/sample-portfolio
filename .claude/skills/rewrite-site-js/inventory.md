# The site's scripts

Everything https://lofitheyeti.com/ runs that is the site's own code (libraries such as GSAP,
jQuery or Lenis and analytics are left out: use their npm packages, and don't
rebuild tracking). The readable copies are in `.livery-build/handoff/original/`; they are reference material, not loaded by the app. Required page behavior is reconstructed in `components/interactions/PageMotion.tsx` and `app/globals.css`; separate third-party and hosted-dapp bundles are intentionally not copied into the static page.

Classes and ids are read from each script's code and kept only when the page's
markup has them, so they are what the rebuilt version has to find. "Switches"
are state classes the script adds or removes (`is-open`, `active`…): the CSS
for those states is still in the project, so adding the same class gives the
same look.

Keep the **Status** column up to date as you work: `todo`, `rebuilt in <file>`,
`not needed (<why>)`, or `stuck (<what differs>)`.

| # | Script | From | Lines | Libraries | Draws with | Used in | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `assets/js/inline-scripts.js` | a file of the site | 14 | - | - | `page.tsx` | rebuilt in `components/interactions/PageMotion.tsx` |
| 2 | `assets/js/viewport-height-fix.js` | a file of the site | 42 | - | - | - | rebuilt in `components/interactions/PageMotion.tsx` |
| 3 | `external/ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js` | a file from ajax.googleapis.com | 950 | - | - | - | not needed (the original fonts are bundled locally; no runtime font loader) |
| 4 | `external/challenges.cloudflare.com/turnstile/v0/api.js` | a file from challenges.cloudflare.com | 5106 | jQuery | - | `page.tsx`, `ModalSection10.tsx`, `ModalSection15.tsx`, `Footer.tsx` +2 | not needed (third-party challenge runtime; no Turnstile widget exists in the exported page) |
| 5 | `js/webflow.js` | a file of the site | 14307 | jQuery, Webflow | - | `page.tsx`, `HeroSection.tsx`, `HomeNavSection.tsx`, `MerchSection.tsx` +8 | rebuilt in `components/interactions/PageMotion.tsx` and `app/globals.css` (hero exit, car, rocket, cutout parallax, gallery, lazy exchange images, modal, responsive nav) |
| 6 | `static/SwapModal-sDHdTHuw.js` | a file of the site | 16321 | - | - | - | not needed (the swap app is a separate hosted dapp, not an exported page section) |
| 7 | `static/boot-3etUfk5i.js` | a file of the site | 16881 | - | - | `page.tsx`, `Navigation2.tsx`, `NavigationItems2.tsx` | not needed (embedded wallet modal replaced by the existing hosted dapp link; mobile navigation rebuilt locally) |
| 8 | `inline-1.js` | inline script 1 on the page | 1 | - | - | - | not needed (Object.hasOwn is available in supported browsers) |
| 9 | `assets/js/init-lofi.js` | a file of the site | 15 | - | - | - | not needed (Webflow touch detection and runtime font bootstrap are not used) |
| 10 | `static/index-Bs7wne37.js` | a file of the site | 269 | - | - | - | not needed (module loader belonged to the removed embedded dapp bundle) |

## 1. assets/js/inline-scripts.js

- Code: `.livery-build/handoff/original/assets/js/inline-scripts.js` (a file of the site, 14 lines)
- Classes it looks up: `preloader`
- Classes it switches: none
- Ids: none
- Events and timing: `DOMContentLoaded`, `(timers)`
- Libraries: none
- Elements in: `app/(home)/page.tsx`
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 2. assets/js/viewport-height-fix.js

- Code: `.livery-build/handoff/original/assets/js/viewport-height-fix.js` (a file of the site, 42 lines)
- Classes it looks up: none
- Classes it switches: `--vh`
- Ids: none
- Events and timing: `resize`, `orientationchange`, `(timers)`
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 3. external/ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js

- Code: `.livery-build/handoff/original/external/ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js` (a file from ajax.googleapis.com, 950 lines)
- Classes it looks up: none
- Classes it switches: `loaded`, `loading`, `active`, `aria-hidden`
- Ids: none
- Events and timing: `(timers)`
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 4. external/challenges.cloudflare.com/turnstile/v0/api.js

- Code: `.livery-build/handoff/original/external/challenges.cloudflare.com/turnstile/v0/api.js` (a file from challenges.cloudflare.com, 5106 lines)
- Classes it looks up: `right`, `title`
- Classes it switches: `hidden`, `fixed`, `visible`, `aria-hidden`, `closed`
- Ids: none
- Events and timing: `click`, `keydown`, `resize`, `mousemove`, `touchstart`, `message`, `DOMContentLoaded`, `(timers)`
- Libraries: jQuery
- Elements in: `app/(home)/page.tsx`, `components/home/ModalSection10.tsx`, `components/home/ModalSection15.tsx`, `components/layout/Footer.tsx`, `components/layout/Navigation2.tsx`, `components/layout/NavigationItems2.tsx`
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 5. js/webflow.js

- Code: `.livery-build/handoff/original/js/webflow.js` (a file of the site, 14307 lines)
- Classes it looks up: `w-nav-menu`, `w-nav-button`, `modal-wrapper`, `spaceholder`, `overlay`, `div-block-15`, `preloader-logo-wrapper`, `waves-column-hero-1`, `modalwrapper`
- Classes it switches: `wf-force-outline-none`, `add`, `w-form-loading`, `hidden`, `show`, `focus-visible`, `data-wf-focus-visible`, `w--current`, `href-disabled`, `fixed`, `aria-hidden`, `disabled`, `w--redirected-checked`, `w--redirected-focus`, `w--redirected-focus-visible`, `w--open`, `w--nav-dropdown-open`, `w--nav-dropdown-toggle-open`, `w--nav-dropdown-list-open`, `w--nav-link-open`, `aria-expanded`, `data-nav-menu-open`, `--`, `ecommerce-cart-open`, `active`
- Ids: none
- Events and timing: `mousemove`, `mousedown`, `mouseup`, `pointermove`, `pointerdown`, `pointerup`, `touchmove`, `touchstart`, `touchend`, `keydown`, `visibilitychange`, `focus`, `blur`, `click`, `touchcancel`
- Libraries: jQuery, Webflow
- Elements in: `app/(home)/page.tsx`, `components/home/HeroSection.tsx`, `components/home/HomeNavSection.tsx`, `components/home/MerchSection.tsx`, `components/home/ModalSection.tsx`, `components/home/ModalSection10.tsx`, `components/home/ModalSection11.tsx`, `components/home/ModalSection12.tsx`, `components/home/ModalSection13.tsx`, `components/home/ModalSection14.tsx`, `components/home/ModalSection2.tsx`, `components/home/ModalSection3.tsx`
- Measured on the live site (`.livery-build/recordings/`): motion of `preloader-logo-wrapper`, `spaceholder`, `div-block-15`, `waves-column-hero-1`

## 6. static/SwapModal-sDHdTHuw.js

- Code: `.livery-build/handoff/original/static/SwapModal-sDHdTHuw.js` (a file of the site, 16321 lines)
- Classes it looks up: none
- Classes it switches: `active`, `loading`, `---`, `show`
- Ids: none
- Events and timing: `abort`, `keydown`, `(timers)`
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 7. static/boot-3etUfk5i.js

- Code: `.livery-build/handoff/original/static/boot-3etUfk5i.js` (a file of the site, 16881 lines)
- Classes it looks up: `buttontext`
- Classes it switches: `show`, `modal-open`, `--`, `hidden`, `visible`, `collapsed`, `disabled`, `open`, `selected`, `fixed`, `loaded`, `loading`, `active`, `current`, `closed`
- Ids: none
- Events and timing: `abort`, `test`, `load`, `error`, `DOMContentLoaded`, `focus`, `(animation frames)`, `(timers)`
- Libraries: none
- Elements in: `app/(home)/page.tsx`, `components/layout/Navigation2.tsx`, `components/layout/NavigationItems2.tsx`
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 8. inline-1.js

- Code: `.livery-build/handoff/original/inline-1.js` (inline script 1 on the page, 1 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 9. assets/js/init-lofi.js

- Code: `.livery-build/handoff/original/assets/js/init-lofi.js` (a file of the site, 15 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 10. static/index-Bs7wne37.js

- Code: `.livery-build/handoff/original/static/index-Bs7wne37.js` (a file of the site, 269 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: `load`, `error`, `click`, `(timers)`
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes
