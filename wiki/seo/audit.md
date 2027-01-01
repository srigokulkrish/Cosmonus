# SEO audit and plan (2027-01-01)

Measured on the production build of this branch, 39 pages and 37 sitemap URLs, by script over the rendered HTML and over HTTP.
Search Console data was not available, so nothing here is based on impressions or rankings.

## Findings, by business impact

| # | Finding | Impact | State |
| --- | --- | --- | --- |
| 1 | The redesign was not live: `/solutions` and its pages returned 404 on cosmonus.com, so Google had no page for design, development or AI work | High | Fixed by this release |
| 2 | Commercial titles used our words ("Intelligence", "Development"), not the ones people search | High | Fixed: see page-map.md |
| 3 | Solution and Studio subpages answered no questions, and no page answered "What is Cosmonus?" | High | Fixed: questions on seven more pages |
| 4 | No structured data for what we offer, our apps, photographs or the launch film | Medium | Fixed: Service, WebApplication, MobileApplication, ImageObject, VideoObject |
| 5 | The sitemap gave every page the build time as its date, which teaches Google to ignore the dates | Medium | Fixed: real dates, or none |
| 6 | "Read next" always showed the first three posts, so two posts had one link each | Medium | Fixed: it goes round the list, and posts link to `/solutions/intelligence` |
| 7 | The trail (Solutions / Design) was in the data but not on the page | Medium | Fixed: `Breadcrumbs` shows and sends the same trail |
| 8 | `/studio/animation` had an h2 before its h1; drawn cards put h4s in the outline | Low | Fixed |
| 9 | The 404 page had the home page's title and one link | Low | Fixed |
| 10 | The home description was 228 characters and was cut off; three post titles were too long | Low | Fixed |
| 11 | `cosmonus.com` → `www` is a temporary redirect (307) | Low | Owner: Vercel → Settings → Domains → 308 |
| 12 | StayOnMap pin colours miss AA contrast | Low | Left: they are the app's own colours |

Already sound: canonicals, one h1 a page, unique descriptions, alt text, HTTPS, server-rendered text, AVIF/WebP, redirects.

## Checks after the work
- All 37 old live URLs and 18 older ones end on a 200 in at most one redirect. All 37 sitemap URLs return 200. A wrong address returns 404.
- No broken internal links or duplicate titles. Every image named in structured data exists.
- Lighthouse, phone profile, local production build:

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| /solutions/intelligence | 100 | 100 | 100 | 100 | 1.1 s | 0 |
| /studio/photography | 100 | 100 | 100 | 100 | 1.5 s | 0 |
| /product/stayonmap | 91 (88 before its drawing fonts stopped preloading) | 96 | 100 | 100 | 3.4 s (3.9 s) | 0 |
| /product/happenous | 97 | 96 | not run | 100 | 2.5 s | 0 |

These are laboratory figures. Real Core Web Vitals come from Search Console once there is traffic.

## What comes next, in order
1. Owner actions in owner-actions.md: Search Console first, because every later decision needs its data.
2. Case study pages for StayOnMap and Happenous as design and engineering work. We have no client work, so these are the proof.
3. The 90-day calendar (content-calendar.md).
4. Chennai is now on the commercial pages. Do not add a page per city: there is one real place.
