# codeatechnologies.com

The rebuilt website for [Codea Technologies](https://www.codeatechnologies.com): Codea FR8 logistics ERP,
cybersecurity, software services and industry products. Built with [Astro](https://astro.build) 7 as a static
site, to be self-hosted on Codea's own server.

> **Status:** in development. Nothing is live yet; the current site stays up until every page is done.
> See [What's built](#whats-built) and [CONTENT-TODO.md](CONTENT-TODO.md) for what is still open.

- [Contributing guide](CONTRIBUTING.md): how the code is organized, how to add or edit a page, conventions
- [Accessibility guide](ACCESSIBILITY.md): what the site does for accessibility and the checklist for new work
- [Content checklist](CONTENT-TODO.md): facts, assets and decisions still needed from Codea, plus the redirect map
- [Testing](TESTING.md): accessibility, keyboard, speed and browser checks, results and how to re-run them

## Quick start

Needs **Node.js 22.23 or newer**.

```sh
npm install        # first time only
npm run dev        # dev server at http://localhost:4321
npm run check      # type-check every .astro and .ts file
npm run build      # static site in dist/
npm run preview    # serve the built site from dist/
```

The build output in `dist/` is plain HTML, CSS, a little JavaScript and optimized images. Any static web server
can host it.

## What's built

| URL | Built from |
|---|---|
| `/` | `src/pages/index.astro` and `src/components/home/` |
| `/solutions/logistics-erp/` (Codea FR8) | `src/pages/solutions/logistics-erp.astro`, `src/components/fr8/`, `src/data/fr8.ts` |
| `/solutions/freight-forwarding-software/`, `warehouse-management-system/`, `transportation-management-system/`, `container-freight-station-software/` | `src/pages/solutions/[module].astro` from `src/data/fr8-modules.ts` |
| `/services/` and 10 service pages (`custom-software-development/`, `enterprise-application-development/`, `ai-development/`, `mobile-app-development/`, `application-modernization/`, `cloud-consulting/`, `devops/`, `software-testing/`, `application-maintenance/`, `staff-augmentation/`) | `src/pages/services/index.astro` and `[service].astro` from `src/data/services.ts` |
| `/services/cybersecurity/` and 6 pages (`vapt/`, `assessment/`, `soc/`, `siem/`, `compliance/`, `cloud-security/`) | `src/pages/services/cybersecurity/` from `src/data/cyber.ts` |
| `/industries/` and 6 pages (`logistics/`, `manufacturing/`, `retail/`, `hospitality/`, `healthcare/`, `financial-services/`) | `src/pages/industries/` from `src/data/industries.ts` |
| `/case-studies/` (with filters) and 9 case studies | `src/pages/case-studies/` from `src/data/cases.ts` |
| `/contact/` | `src/pages/contact.astro`. Links can preselect a topic: `/contact/?topic=fr8` (`security`, `software`, `products`, `partnership`, `other`) |
| `/solutions/fleet-management-software/`, `port-management-system/`, `supply-chain-management-software/`, `hrms-software/`, `office-automation-software/`, `pharmacy-management-software/` | One small file each in `src/pages/solutions/`, rendering `components/product/ProductPage.astro` from `src/data/products.ts` |
| `/industries/automotive/` | `src/pages/industries/automotive.astro` |
| `/insights/blog/` and 18 posts | `src/pages/insights/blog/` from the Markdown files in `src/content/blog/` (schema in `src/content.config.ts`) |
| `/insights/news/` and 3 releases | `src/pages/insights/news/` from `src/data/news.ts` |
| `/company/about/`, `leadership/`, `csr-diversity/`, `partners/`, `/careers/` | `src/pages/company/` and `src/pages/careers.astro` from `src/data/company.ts` |
| `/privacy-policy/`, `/terms/`, `/cookie-policy/`, `404` | `src/pages/` with `components/LegalPage.astro` |

Every page in the menus is built. Pages still marked **TO CONFIRM** (leadership, careers openings, PMIS features,
automotive projects, legal drafts) are listed in `CONTENT-TODO.md`.

**Before launch:** a handler for the forms (they post to `/api/contact`, `/api/demo` and `/api/consultation` and
currently only show the thank-you message), 301 redirects from every old URL (map in `CONTENT-TODO.md`),
`robots.txt`, and removing every `TODO_CONFIRM` and `<Todo>` marker.

## Project layout

```
src/
  pages/            One file per URL; [param].astro files generate a page per data entry
  layouts/Base.astro  The HTML shell: <head>, SEO tags, header, footer, skip link, Organization JSON-LD
  data/             All page content as typed TypeScript (edit copy here, not in components)
  components/       Shared building blocks (header, footer, hero, FAQ, section menu, enquiry form…)
    home/ fr8/ module/ cyber/ services/ cases/ product/   Sections used by one area of the site
  content/blog/     Blog posts as Markdown, one file per post
  styles/           global.css (design system) plus one stylesheet per area
  scripts/site.ts   The only client-side script: progressive enhancements
  assets/images/    Images used by pages; Astro converts them to WebP at build time
public/             Files served as-is (favicon, logo, downloads)
tools/cutout.py     Cuts subjects out of photos for the homepage slideshow's animated layers
```

Two reference folders exist only on the maintainer's machine and are not in this repository:
`old-site-archive/` (every image from the old site, 127 MB, with a manifest of which page used each) and
`mocks/` (early design mock-ups). Ask the maintainer if you need an image from the old site.

See [CONTRIBUTING.md](CONTRIBUTING.md) for what each file does and how to add pages.

## Principles

- **Static first, little JavaScript.** All content, links and forms are plain HTML. `site.ts` adds the header
  menus and mobile drawer, search, tabs, filters, live clocks and form validation on top (without JavaScript,
  the footer still links to every section). Scroll reveals and page transitions are pure CSS.
- **Content lives in data files.** Pages and components render whatever is in `src/data/`. Most copy changes
  never touch a component.
- **No invented facts.** Copy comes from Codea, its old website or its brochure. Anything unconfirmed is marked
  `TODO_CONFIRM` in code and listed in `CONTENT-TODO.md`. Product screens are labelled "Illustrative example".
- **Accessible by default.** WCAG 2.2 AA is the target. See [ACCESSIBILITY.md](ACCESSIBILITY.md).
- **Clean, stable URLs** with trailing slashes (`/solutions/logistics-erp/`). Every old URL gets a 301 redirect.
