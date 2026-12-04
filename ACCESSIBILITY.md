# Accessibility

The target is **[WCAG 2.2](https://www.w3.org/TR/WCAG22/) level AA** on every page. This file lists what the site
already does, how it was checked, what is still open, and the checklist to follow for new work.

## What the site does

### Structure
- `<html lang="en">`, a unique `<title>` and description on every page.
- A **"Skip to content"** link is the first focusable element and jumps to `<main id="main">`.
- Landmarks: `<header>`, `<nav>` (each with its own `aria-label`: main menu, breadcrumb, "On this page"…),
  `<main>`, `<footer>`.
- Exactly **one `<h1>`** per page and headings in order. Sections are `<section aria-labelledby>` pointing at
  their heading.
- Lists are real `<ul>`/`<ol>`, comparison data is a real `<table>` with `<th scope>`, FAQs use native
  `<details>`/`<summary>`.

### Keyboard and focus
- Every control is a real `<a>` or `<button>`. A visible focus ring is shown with `:focus-visible`, and clickable
  cards show the same lift and highlight on keyboard focus as on mouse hover.
- Header mega menus: buttons with `aria-expanded` and `aria-controls`; **Escape** closes the menu and returns
  focus to its button.
- Search and the mobile menu use the native `<dialog>` element, so focus is trapped inside and **Escape** closes them.
- Tabs (homepage FR8 modules, product tour, module capabilities) follow the ARIA tabs pattern: `role="tablist"`,
  `aria-selected`, roving `tabindex`, **arrow keys** move between tabs.
- Filter buttons (case studies, FR8 roles) use `aria-pressed`; result counts are announced in a polite live region.
- The sticky "On this page" menu is plain links to section `id`s. The page's `scroll-padding-top` keeps the target
  heading clear of the sticky header.

### Carousels (homepage slideshow and testimonials)
- Built as a horizontal list of slides (`aria-roledescription="carousel"` / `"slide"`, each slide labelled "n of N").
  Without JavaScript it is a swipeable row.
- Auto-advance stops while keyboard focus is inside, while the pointer is over the slide buttons or dots, and when
  the tab is hidden. With `prefers-reduced-motion` it never auto-advances, nothing animates and videos don't play.
- Slide videos are muted, have no meaningful content of their own, and play only on the visible slide.
- Hidden slides are `inert`, so Tab only reaches the visible slide's links. Previous, next, pause and the slide
  dots are real buttons with labels.
- Slide photos are decorative (`alt=""`); every slide's message is in its heading and text.

### Forms
- Every field has a visible `<label>`. Optional fields say "(optional)".
- Required fields are validated on submit. Each invalid field gets `aria-invalid="true"`, its error message is
  linked with `aria-describedby`, and focus moves to the first invalid field.
- After sending, the thank-you message receives focus so screen readers announce it.
- `autocomplete` attributes (`name`, `email`, `organization`, `tel`, `country-name`) help users fill forms faster.

### Images, icons and illustrations
- Content images have real `alt` text; decorative images use `alt=""`.
- Icons are inline SVG with `aria-hidden="true"` unless given a `label`, in which case they get `role="img"`.
- Product screen illustrations (`AppScreen`) are a single `role="img"` with a descriptive `aria-label`, and are
  captioned "Illustrative example".

### Colour and motion
- Text colours pass WCAG AA contrast (4.5:1 for normal text):

  | Pair | Ratio |
  |---|---|
  | `--text` on white | 15.7:1 |
  | `--muted` on white / on `--surface` | 6.0:1 / 5.6:1 |
  | `--faint` on white / on `--surface` | 4.9:1 / 4.6:1 |
  | Links (`--accent`) on white | 4.6:1 |
  | White on coral buttons (`--coral-ink`) | 4.5:1 |
  | `--on-navy-muted` / `--on-navy-faint` on navy | 9.6:1 / 6.4:1 |
  | `--danger` (errors) on white | 6.5:1 |

  The bright `--coral` (3.3:1 with white) is for decoration only (dots, icon backgrounds), never behind text.
- Information is never given by colour alone (status pills have text; errors have a message).
- **`prefers-reduced-motion`** turns off smooth scrolling, scroll reveals, page transitions, the moving logo
  strip and the lift on hovered buttons and cards.
- Layouts reflow down to 320px wide with no sideways scrolling, so the site works at 400% zoom.

## How it was checked

- Automated scan of 12 representative pages (homepage, FR8, a module, services, a service, cybersecurity hub and
  VAPT, case studies and one case study, industries and one industry, contact): no links or buttons without an
  accessible name, no unlabelled fields, no images without `alt`, no duplicate `id`s, no broken
  `aria-labelledby` references, every page has `<main>` and a skip link, every `<nav>` is named.
- Structure check of every built page: one `<h1>`, no heading-level jumps, no broken in-page anchors.
- Contrast of every text colour token computed against its backgrounds (table above).
- All 42 pages checked at 320px wide (no sideways scrolling); service and industry pages also at 375px, 768px
  and 1024px.

## Known gaps and to-do

- [ ] **Screen reader pass** with NVDA (Windows) and VoiceOver (macOS and iOS) on the main templates.
- [ ] **Full automated audit** with [axe DevTools](https://www.deque.com/axe/devtools/) or Lighthouse on every page.
- [ ] **Header menus need JavaScript.** Without it the mega menus do not open; the footer links to every
      section as a fallback. A no-JavaScript menu (e.g. `<details>`-based) would close this gap.
- [ ] **Forms have no server handler yet**, so server-side errors (e.g. "message failed to send") are not designed.
      When the handler is built, show errors in a focusable, announced message.
- [ ] Check new brand assets (logo variants, product screenshots) for contrast and `alt` text when they arrive.
- [ ] Publish an accessibility statement page with a contact for reporting problems.
- [ ] **No pause button on the carousels** (removed at Codea's request, 2026-12-04). WCAG 2.2.2 asks for a way to
      pause content that moves for more than 5 seconds; pausing on focus and hover, and reduced-motion support, only
      partly cover it. A small pause control next to the slide dots would close the gap.

## Checklist for new work

Before you commit a new page or component:

- [ ] One `<h1>`; headings in order; each `<section>` labelled by its heading.
- [ ] Every image has meaningful `alt`, or `alt=""` if decorative. Icons without a `label` stay hidden.
- [ ] Every interactive element is a `<button>` or `<a href>`, reachable and usable with the keyboard alone,
      with a visible focus ring. No `div` with a click handler.
- [ ] Every form field has a `<label>`; required fields have an `.err` message; the form has `data-validate`.
- [ ] Text uses the colour tokens. Any new colour pair is at least 4.5:1 (3:1 for text 24px+ or 19px+ bold, and
      for icons and borders that convey meaning). Check with the [WebAIM contrast checker](https://webaim.org/resources/contrastchecker/).
- [ ] Animations respect `prefers-reduced-motion`.
- [ ] No sideways scrolling at 320px wide; text still readable at 200% zoom.
- [ ] Link text makes sense on its own ("Read the Nova case study", not "click here").
- [ ] Dynamic changes (filters, form results) are announced (`aria-live`) or move focus.
- [ ] Tab through the page once with the keyboard, and run an axe or Lighthouse check.
