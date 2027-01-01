# Site map

Navigation: Products, Solutions, Studio, Company, Contact (`lib/site.ts`). Copy is in `content/`.

| Route | Built by |
| --- | --- |
| `/` | `app/page.tsx`, `components/home/*`, `content/home.ts` |
| `/product`, `/product/{stayonmap,happenous}` | `app/product/*`, `components/{stayonmap,happenous}/*`, `content/products.ts` |
| `/solutions`, `/solutions/{design,development,intelligence}` | `app/solutions/*`, `components/solutions/*`, `content/solutions.ts`. Called Services until 2027-01-01; `/services` redirects |
| `/studio`, `/studio/{photography,animation,content}` | `app/studio/*`, `components/studio/*`, `content/studio.ts` |
| `/company/{about,careers}` | `app/company/*`, `content/company.ts` |
| `/company/research`, `/company/research/[slug]` | `content/research.ts` |
| `/intelligence/{spatial,trust-score}`, `/agents/{workflow,automation,experiments,systems}` | Research areas: `components/research/AreaPage.tsx`, `content/areas.ts`. Reached from Research, not the menus |
| `/company/blog`, `/company/blog/[slug]` | `components/blog/*`, `content/blog.ts` |
| `/contact` | `components/contact/*`. What they need, a message, then who they are; dates, budget and a link only for projects (`lib/contact.ts`); `/api/contact` sends it through Resend. `?topic=` sets the subject (`topics.ts`) |
| `/llms.txt`, `/robots.txt`, `/sitemap.xml` | `app/llms.txt/route.ts`, `app/robots.ts`, `app/sitemap.ts` |
| `/privacy`, `/terms` | `components/site/LegalPage.tsx` |

Products stay at `/product`: the live site permanently redirects `/products` there, and browsers remember that, so reversing
it would trap returning visitors in a loop. Retired addresses redirect in `next.config.ts` (list in seo.md).

**Research** is what we are finding out about our own products. **Blog** is what we can explain for someone else to learn from.
