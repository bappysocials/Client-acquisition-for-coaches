# bappysocials website

Done-for-you client acquisition for coaches. Built with Astro + Tailwind CSS v4, from the
"bappysocials Website: Structure + Full Copy" brief.

## Commands

```
npm install
npm run dev      # local dev at http://localhost:4321
npm run build    # static site in dist/ (upload this folder to your hosting)
npm run preview  # preview the build
```

## Pages

| URL | File |
|---|---|
| `/` | `src/pages/index.astro` (sections in `src/components/sections/`) |
| `/services/` | `src/pages/services.astro` |
| `/work/` | `src/pages/work.astro` |
| `/about/` | `src/pages/about.astro` |
| `/book/` | `src/pages/book.astro` (no menu, calendar only) |
| `/thanks/` | `src/pages/thanks.astro` (noindex) |
| `/privacy-policy/`, `/terms/` | starter legal text, have it reviewed |

## Where to edit

- **Shared content** (services, FAQ, stats, steps, fit, links, settings): `src/data/site.ts`
- **Brand colors and fonts:** `src/styles/global.css` (`@theme` block)
- **Reusable UI:** `src/components/ui/` (Button, Section, SectionHeading, Highlight, PageHero, CtaBlock, FaqList, StatsGrid, Portrait, Icon, LegalPage)

## Placeholders to replace (search the code for `TODO`)

1. `site` in `astro.config.mjs`: domain (`https://bappysocials.com`).
2. `calendarUrl` in `site.ts`: Calendly / Cal.com link. Then set your booking tool's redirect to `/thanks/`.
3. `bookFormAction` in `site.ts`: endpoint for the short form on `/book/` (empty = hidden).
4. `email`, `instagram`, `linkedin`, `reviewsUrl`, `photo`, `gaId` in `site.ts`.
5. `stats`: "7+ years" vs "since 2015". Pick one phrasing.
6. `weeklyHours`, the Content Engine weekly volume, and the `phases` week ranges
   (Foundation weeks 1 to 3, Launch weeks 3 to 6). Optional: public starting price on /services/.
7. `workSamples`: replace cropped images in `public/work/` with original exports; add the landing-page and email screenshots.
8. `caseStudies` and `testimonials`: real ones only, with written permission. Sections appear automatically.
9. About page origin paragraph (`src/pages/about.astro`): rewrite in your own words.
10. Legal pages: review payment, refund and governing-law terms.

## Quizzes

The quizzes are not part of this site. Host each on its own unlisted page (e.g. `/start/brand-type/index.html`)
with `<meta name="robots" content="noindex, nofollow">`, and keep it out of the menu, footer and sitemap.
