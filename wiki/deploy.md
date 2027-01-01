# Deploy

- **Host:** Vercel project `srigokulkrishnans-projects/cosmonus`, serving https://www.cosmonus.com (the bare domain
  redirects to www). Vercel builds from GitHub: **https://github.com/srigokulkrish/Cosmonus** (public).
- **Flow:** push to a branch → Vercel builds a preview URL (shown on the GitHub commit / Vercel dashboard); merge to
  `main` → Vercel deploys production.
- **Not published:** `raw/` (design handoff + third-party reference screenshots), `.claude/`, env files — see `.gitignore`.
- **Env (Vercel → Settings → Environment Variables):** optional `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` (see seo.md); `NEXT_PUBLIC_GA_ID` for Google Analytics (read at build: redeploy after setting it); `GEMINI_API_KEY` for the voice
  agent (see voice-agent.md; without it the agent opens but says it is not connected). The contact form needs
  `RESEND_API_KEY` and `CONTACT_TO_EMAIL`, the same names the old site used; optional `CONTACT_FROM_EMAIL` (an address on a domain
  verified in Resend; without it Resend's test sender delivers only to the Resend account's own address). Missing or failing, the
  form offers the visitor's own email instead.
- **This folder is not the git repo.** On 2026-09-19 the site was copied into a clone of the repo on branch `redesign`
  (commit 1b92232, on top of the old site's 65ff9a6) and pushed for a preview. To keep working with git, clone the repo
  and copy changes in, or turn this folder into a clone (`git init`, add the remote, fetch, and check out `redesign`).
- Media size: every video in `public/media` is now ≤ 4 MB (38 MB in all, re-encoded 2026-09-25; the 57 MB Careers
  banner is 3.4 MB). GitHub warns over 50 MB and refuses over 100 MB — encode new footage to the targets in
  `media-brief.md` before it is committed.
