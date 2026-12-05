# Contributing

How the site is put together, and how to change it without breaking it. Read [README.md](README.md) first for
setup, and [ACCESSIBILITY.md](ACCESSIBILITY.md) before building anything new.

## How a page is made

Every page follows the same pattern:

```
src/data/<area>.ts      typed content (copy, lists, FAQs, illustration data)
        ↓
src/pages/<url>.astro   picks the data, lays out sections, adds structured data (JSON-LD)
        ↓
src/components/…        reusable sections that render that data
        ↓
src/styles/<area>.css   styles for that area, on top of global.css
```

Pages with many similar entries (service pages, case studies, industries, FR8 modules) use one
`[param].astro` file whose `getStaticPaths()` makes a page per entry in the data file. **To add another service,
case study or industry, add an entry to the data file.** No new page file is needed.

| Area | Data | Page file(s) | Components | Styles |
|---|---|---|---|---|
| Site-wide (menus, offices, logos, stats) | `site.ts` | `layouts/Base.astro` | `Header`, `Footer` | `global.css` |
| Homepage | `site.ts`, `cases.ts` | `pages/index.astro` | `home/*` | `home.css`, `home-hero.css` (slideshow) |
| Codea FR8 | `fr8.ts` | `pages/solutions/logistics-erp.astro` | `fr8/*` | `fr8.css` |
| FR8 modules | `fr8-modules.ts` | `pages/solutions/[module].astro` | `module/*` | `fr8.css` |
| Software services | `services.ts` | `pages/services/index.astro`, `[service].astro` | `services/*` | `services.css` |
| Cybersecurity | `cyber.ts` | `pages/services/cybersecurity/index.astro`, `[service].astro` | `cyber/*` | `cyber.css` |
| Industries | `industries.ts` | `pages/industries/index.astro`, `[slug].astro` | (inline) | `industries.css` |
| Case studies | `cases.ts` | `pages/case-studies/index.astro`, `[slug].astro` | `cases/*` | `cases.css` |
| Contact | `site.ts` | `pages/contact.astro` | (inline) | `contact.css` |
| Other products (iFleet, PMIS, Quiq…) | `products.ts` | `pages/solutions/<slug>.astro` | `product/ProductPage`, `module/*` | `products.css`, `fr8.css` |
| Blog | `content/blog/*.md`, `blog.ts` | `pages/insights/blog/` | `PageHero` | `insights.css` |
| News | `news.ts` | `pages/insights/news/` | `PageHero` | `insights.css` |
| Company and careers | `company.ts` | `pages/company/*`, `pages/careers.astro` | `PageHero` | `company.css` |
| Legal | (in the page) | `pages/privacy-policy.astro`, `terms.astro`, `cookie-policy.astro` | `LegalPage` | `insights.css` |

### Shared components (`src/components/`)

| Component | Use it for |
|---|---|
| `Breadcrumbs` | The breadcrumb trail plus BreadcrumbList JSON-LD. Pass every level; the last is the current page. |
| `ServiceHero` | Light two-column hero (text left, visual in the slot right), used by service pages. |
| `SubNav` | The sticky "on this page" menu. Each link's `href` must match a section `id`; `site.ts` highlights the one in view. |
| `Faq` | FAQ accordion (native `<details>`) plus FAQPage JSON-LD. Give each page a unique `name`. |
| `EnquiryForm` | Navy enquiry form. Use a wrapper: `cyber/SecurityContact` or `services/ServiceContact`. |
| `EngagementModels` | The "Ways to work with us" row. |
| `AppScreen` | Draws a product screen from data (`Screen` type in `data/fr8.ts`). Always caption it "Illustrative example". |
| `Icon` | Inline [Lucide](https://lucide.dev/icons/) icon by name, rendered at build time. An unknown name fails the build. |
| `Todo` | A visible "TO CONFIRM" marker for unconfirmed content. None may remain at launch. |
| `PageHero` | Light page header (breadcrumbs, eyebrow, h1, lead, buttons; slot for a photo on the right). |
| `LegalPage` | Layout for the legal pages: header, last-updated line and an "On this page" list. |

## Common tasks

**Change copy.** Edit the data file for that area. Keep the TypeScript types happy (`npm run check`).

**Add a service page.** Add an entry to `services` in `src/data/services.ts`: slug, texts, a `screen`
illustration, `offer` items, `steps`, optional `blocks` (`groups`, `cards` or `compare`), `cases` (slugs from
`cases.ts`), `related` and `faq`. Then add it to the Services menu in `src/data/site.ts`.

Only commit images a page actually uses; remove any that stop being used.

**Add a case study.** Add an entry to `cases` in `src/data/cases.ts` and its banner image to
`src/assets/images/case-studies/banners/<slug>.jpg`. It appears on the index, in the filters and on related pages.

**Add an image.** Put it in `src/assets/images/` (photographs go in `photos/`, resized to at most 2000px wide;
the maintainer can supply old-site images, which Codea holds the licence for) and render it
with Astro's `<Image>` so it is resized and converted to WebP. Write real `alt` text, or `alt=""` if it is
decorative.

**Change the homepage slideshow.** Slides are defined at the top of `src/components/home/Hero.astro`; their
photos and cut-out layers (the ship, the F1 car, the footballer's leg and body, and the ball) are in `src/assets/images/hero/`.
Layers are positioned in percent of the 1920 × 950 photo and animated in `src/styles/home-hero.css`; the comment at
the top of `Hero.astro` describes each scene. To cut a new layer out of a photo, use `tools/cutout.py` (instructions
inside). The slideshow and the testimonials both use `carousels()` in `site.ts` (`data-carousel`, `data-slide`,
`data-carousel-*` attributes).

**Write a blog post.** Add `src/content/blog/<slug>.md` with `title`, `description` (up to 170 characters),
`date`, `tag` (one of the tags in `src/content.config.ts`) and `cover` (a relative path to an image in
`src/assets/images/blog/`). Start the text at `##` headings; the "On this page" list is built from them. The post
appears on the blog, in the homepage's latest articles and in related posts automatically.

**Add a news release.** Add an entry at the top of `news` in `src/data/news.ts`, with its image in
`src/assets/images/news/`.

**Add a job opening.** Add it to `careers.openings` in `src/data/company.ts`.

**Add an icon.** Use any Lucide name in kebab case: `<Icon name="shield-check" />`.

**Add a new kind of page.** Create the data file, a page in `src/pages/`, components in a new folder and an
area stylesheet imported by the page. Use `Base` as the layout and `Breadcrumbs` at the top.

## Conventions

### Content
- **Never invent facts.** Figures, client names, certifications and claims must come from Codea, its old
  site or its brochure. If unsure, write `TODO_CONFIRM` in a code comment and add the question to `CONTENT-TODO.md`.
- Plain, specific language. Sentence case for headings. No lorem ipsum in committed code.
- Illustrations of software (`AppScreen`) are labelled "Illustrative example" and contain no real client data.

### Code
- **TypeScript** for data and scripts; every data file exports its types. Run `npm run check` before committing.
- **Astro components** are server-rendered. Do not add client frameworks; put small enhancements in
  `src/scripts/site.ts` as a function that does nothing if its elements are missing.
- **Data attributes** (`data-menu`, `data-tab`, `data-case-filter`…) are the hooks between HTML and `site.ts`.
  Use classes for styling only.
- **One `<h1>` per page**, headings in order (no jumping from `h2` to `h4`), and unique `id`s.
- Each component starts with a `/** … */` comment saying what it is and where it is used.

### CSS
- `global.css` declares the cascade layers: `reset, tokens, base, layout, components, sections, utilities`.
  Area stylesheets go in `@layer sections`, so there is no specificity fight with the design system.
- **Use the tokens** (`var(--navy)`, `var(--muted)`, `var(--radius-lg)`…) instead of raw values. Text colours are
  chosen to pass WCAG AA contrast; check any new colour pair (see ACCESSIBILITY.md).
- Class prefixes show where a style lives: `cy-` cyber.css, `sv-` services.css, `in-` industries.css,
  `cs-`/`cd-` cases.css, `ct-` contact.css, `fr8-` fr8.css. Service pages reuse some `cy-` and `fr8-` classes
  (hero, intro, navy bands, FAQ, form). That is intentional; do not duplicate them.
- **Hover and focus feedback is shared.** Any clickable card (`a.card`, `.conn-card`, `.svc`…) lifts, gains a cyan
  border and its icon fills in, on both hover and keyboard focus; buttons lift and gain a shadow. This lives in
  `global.css`. Do not add per-page `:hover` rules that change border, shadow or position, or the effect becomes
  inconsistent; add a new selector to the shared list instead.
- **Motion on scroll is shared.** Cards with `.reveal` fade up as they scroll in (CSS only). Section headings
  (`h2.h2`, `h2.h3`, and `h1.display` below the fold) reveal word by word, with their `.eyebrow` and `.lead`
  following (`wordReveal()` in `site.ts`). Add `data-no-reveal` to a container to opt out. Both are off with
  reduced motion.
- **No decorative grid or dot patterns** in backgrounds. Use plain surfaces, the soft colour glows already in the
  hero styles, or a real photograph.
- **Section spacing is automatic.** Wrap each band in `.section` (full) or `.section-tight`. When two white bands
  meet, `global.css` drops the second one's top padding so the gaps don't stack; a band with its own background
  needs a `bg-…` class (or to be added to that rule's exclusions) to keep both paddings.
- Mobile breakpoints are `max-width: 1080px` (tablet) and `max-width: 760px` (phone). Check 375px, 768px and
  1024px widths: nothing may scroll sideways, and a lone last card in a grid should span the row.

### Structured data and SEO
- `Base` adds Organization JSON-LD; `Breadcrumbs` adds BreadcrumbList; `Faq` adds FAQPage. Pages add their own
  (Service, SoftwareApplication, Article, CollectionPage, ContactPage) through `<script slot="head">`.
- Every page passes a unique `title` and `description` to `Base`.

## Before you commit

1. `npm run check`: no type errors.
2. `npm run build`: builds with no warnings about missing images or icons.
3. Look at the changed pages in `npm run dev` at phone, tablet and desktop widths.
4. Run through the checklist in [ACCESSIBILITY.md](ACCESSIBILITY.md).
5. If you used anything unconfirmed, add it to `CONTENT-TODO.md`.

Commit messages: a short imperative summary line ("Add DevOps service page"), then what changed and why.
