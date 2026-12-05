# Testing

What was tested before launch, the results, what could not be tested, and how to run the checks again.
Last full run: 5 December 2026, on the production build (`npx astro build` + `npx astro preview`).

## Summary

| Area | Result |
|---|---|
| Accessibility (automated, all 81 pages) | 0 issues. 13,596 text elements checked for contrast |
| Text over photos (sampled from screenshots) | All measured spots at WCAG AA after fixes |
| Keyboard | Every focusable element shows a focus ring; menus, search, tabs, drawer and FAQs work by keyboard |
| Reduced motion | All content visible with no animation |
| Target size (WCAG 2.2) | Small list links enlarged to a 24px tap area |
| Speed | 18–290 KB per page at first load (except the homepage video, see below); layout shift 0 |
| Structure | One H1 per page, no broken internal links, no duplicate ids, no horizontal scrolling at 375/768/1024/1280px |
| Firefox / Safari | Feature review only (browsers not installed): supported from Safari 16.4+ / iOS 16.4+ and Firefox 121+ |

## Accessibility

**Automated audit** (`scripts/a11y-audit.js`, run on every page in the sitemap plus the 404): html `lang`, page
title, one `<main>`, one `<h1>`, no skipped heading levels, skip link, `alt` on every image, an accessible name on
every link, button and tab, a label on every form field, no duplicate ids, no ARIA references to missing ids, nothing
focusable inside `aria-hidden`, no positive `tabindex`, and WCAG AA text contrast (4.5:1, or 3:1 for large text).

Fixed during the run:
- Light grey labels in the illustrated app screens (`#8A95A5`, 3.0:1) now use `--faint` (4.6:1 or more).
- The accent teal `--cyan-ink` went from `#03809A` to `#02768D`: it was 4.33:1 on the light grey sections.
- The warning orange `--warn` went from `#B4590A` to `#A85309` (4.9:1 on its pale chip).
- The staircase step numbers on application maintenance use `--muted`.

**Text over photos** cannot be scored by the script, so it was measured from screenshots (pixels behind each
text element, ignoring the letters' anti-aliased edges). Fixed: the office photo cards' gradient is darker through the
middle and the role pill has a dark fill; step cards on navy bands with a photo get a darker glass and lighter text.
Measured after the fixes: office cards 5.5–13:1, hero slides 5.6–14:1, case study banners 5.2–10:1, band steps
5.3–6.2:1, CTA card 4.9–6.1:1.

**Keyboard** (real key presses on the homepage and a service page): 45 tab stops in a logical order starting with
"Skip to content", all with a visible focus ring and on screen. Mega menus open with Enter and close with Escape,
returning focus to their button. Search opens with Enter or Ctrl/Cmd+K, focuses the input, and closes with Escape
(the first Escape clears typed text, as search fields do). Tab widgets move with the arrow keys and keep a single tab
stop. The mobile menu and search are native `<dialog>`s, so focus stays inside while open. FAQs are native `<details>`.
Hidden hero slides are `inert`.

**Reduced motion** (Edge with `--force-prefers-reduced-motion`): headings and sections show immediately; word
reveals, scroll reveals, autoplay and the hero video are off.

**Target size**: text links in the top bar, breadcrumbs, footer, office cards and the brochure link get 4px of
padding cancelled by a negative margin, a 24px-tall tap area without moving the layout.

## Speed

Measured on the production build served locally (no network delay, so real-world times will be higher; sizes are
what matter): every page except the homepage loads 18–290 KB at first load; images are lazy-loaded and the site's
JavaScript is 12 KB in total. Layout shift (CLS) is 0 on every page measured. Largest Contentful Paint locally:
148 ms on the homepage (the hero poster), 220 ms on an inner page.

**Homepage video**: `public/video/f1.mp4` is 8.5 MB. It is now `preload="none"`, is never downloaded on phones or
with data saver on (the poster shows instead), and is laid out for streaming, so desktop playback starts after the
first few hundred KB. It should still be replaced by the compressed, watermark-free version before launch.

Other heavy files are not loaded with the pages: two 1.1 MB PNG blog covers are kept as originals for social-media
link previews only, and `public/downloads/codea-fr8-brochure.pdf` (10 MB) downloads only on click (to be replaced).

## Firefox and Safari

Firefox and Safari's engine (WebKit) are not installed here, and installing them was not approved, so these were
checked by reviewing every newer feature in the built CSS and JavaScript against those browsers' support:
`:has()`, `color-mix()`, `@layer`, individual transforms, `dvh`, `<dialog>`, `inert` and the rest are supported from
**Safari 16.4 / iOS 16.4 and Firefox 121**. Progressive features degrade safely: scroll-driven animations are inside
`@supports (animation-timeline: view())`, so browsers without them show content straight away;
`details[name]` (one FAQ open at a time), `text-wrap: balance` and `field-sizing` are simply skipped.
The CSS build targets Safari 16, iOS 16, Firefox 115 and Chrome/Edge 110 (`astro.config.mjs`), which adds the
`-webkit-` prefixes Safari 16/17 need (for example `-webkit-backdrop-filter`). The hero video has `muted playsinline`
for iPhone autoplay.

**Still worth doing before launch**: open the site once on a real iPhone (Safari) and in Firefox.

## How to run the checks again

1. `npx astro build` then `npx astro preview` (serves `dist/` at http://localhost:4321).
2. Accessibility: open the preview in Chrome or Edge, paste `scripts/a11y-audit.js` into the DevTools console, run
   `await runAudit()`. It prints a table of issues (expected: none).
3. Speed: Chrome DevTools > Lighthouse (or Performance), on the homepage and a few inner pages.
4. Type check: `npx astro check` (expected: 0 errors).
