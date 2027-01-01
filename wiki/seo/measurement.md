# Measuring it

**Google Analytics 4 is approved (owner, 2027-01-01) and built, waiting for its ID.** No account had ever been connected: there was no tag on this site, StayOnMap or Happenous.

- **To start it:** in Vercel set `NEXT_PUBLIC_GA_ID` to the measurement ID (G-…) and redeploy. The question, the "Cookie choices" link and the privacy text all appear with it.
- **Consent:** nothing from Google loads until someone presses Allow. So Analytics counts only those who agree; Search Console counts everyone who came from Google.
- **Code:** `lib/analytics.ts`, `components/site/Analytics.tsx`.
- **Events:** `generate_lead` (`kind`, `needs`), `product_click` (`product`, `placement`), `email_click`. In GA4, mark `generate_lead` as a key event and add those four details as custom dimensions.
- **Who is writing to us** is answered by the contact form. Analytics shows groups and sources, never a name, and sending it names or addresses breaks Google's rules and our privacy page.
- In GA4, set data retention to 14 months and keep Google signals off.

| What | Where | State |
| --- | --- | --- |
| Impressions, clicks, position, click rate, indexed pages | Google Search Console | Needs the owner. `GOOGLE_SITE_VERIFICATION` is ready |
| The same on Bing, which also feeds Copilot | Bing Webmaster Tools (can import from Search Console) | Needs the owner. `BING_SITE_VERIFICATION` is ready |
| Searches without our name | Search Console, query filter excluding cosmonus, stayonmap, happenous | Once verified |
| Happenous store visits and installs, by button | Play Console → Store listing acquisition | Working: `happenousOnPlay()` |
| StayOnMap visits, by button | StayOnMap's own analytics, `utm_source=cosmonus.com` | Links tagged with `stayOnMap()`. Whether StayOnMap reads them is unchecked |
| Enquiries, project or Studio | The inbox: each message carries what was asked for | Working |
| Visits, and referrals from chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com | GA4 → Traffic acquisition | Built. Needs the ID |

## Monthly sheet
Indexed pages out of 37 · impressions and clicks, with and without our name · position for each primary phrase in page-map.md · enquiries by kind, and how many were a real fit ·
installs from this site · the four questions in ai-search.md.

## Reading it
- Weeks 1–4: watch indexing only. Old URLs should fade as their new ones appear.
- Impressions but few clicks: rewrite the title or description. Position 8–20: improve the page and link to it.
- No impressions after 90 days: the phrase is too hard or wrong. Change it.
- **Enquiries that fit are the result.** Impressions are only a sign on the way.
