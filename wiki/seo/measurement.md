# Measuring it

The site sets no analytics cookies and its privacy page says so. Nothing was switched on. Any tool below marked "needs approval" also
needs the privacy page changed **before** it starts.

| What | Where | State |
| --- | --- | --- |
| Impressions, clicks, position, click rate, indexed pages | Google Search Console | Needs the owner. `GOOGLE_SITE_VERIFICATION` is ready |
| The same on Bing, which also feeds Copilot | Bing Webmaster Tools (can import from Search Console) | Needs the owner. `BING_SITE_VERIFICATION` is ready |
| Searches without our name | Search Console, query filter excluding cosmonus, stayonmap, happenous | Once verified |
| Happenous store visits and installs, by button | Play Console → Store listing acquisition | Working: `happenousOnPlay()` |
| StayOnMap visits, by button | StayOnMap's own analytics, `utm_source=cosmonus.com` | Links tagged with `stayOnMap()`. Whether StayOnMap reads them is unchecked |
| Enquiries, project or Studio | The inbox: each message carries what was asked for | Working |
| Visits, and referrals from chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com | Vercel Web Analytics or GA4 | **Needs approval.** Prefer a tool without cookies; GA4 would need a consent banner |

## Monthly sheet
Indexed pages out of 37 · impressions and clicks, with and without our name · position for each primary phrase in page-map.md · enquiries by kind, and how many were a real fit ·
installs from this site · the four questions in ai-search.md.

## Reading it
- Weeks 1–4: watch indexing only. Old URLs should fade as their new ones appear.
- Impressions but few clicks: rewrite the title or description. Position 8–20: improve the page and link to it.
- No impressions after 90 days: the phrase is too hard or wrong. Change it.
- **Enquiries that fit are the result.** Impressions are only a sign on the way.
