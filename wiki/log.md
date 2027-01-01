# Log

## [2026-09-19] build | Site built from the handoff
- Scaffolded Next.js 16 + Tailwind v4 + Framer Motion; tokens, nav + mega menu, footer, shared components.
- Built home, 12 capability pages, 2 product pages, About/Research/Careers from the boards.
- Old site (different design system) retired.

## [2026-09-19] build | Undesigned pages and owner changes
- Added section landing pages, Contact, Privacy, Terms, research notes + detail pages, sitemap/robots.
- Replaced most placeholders with written copy (see content.md); facts only the owner has stay bracketed.
- Switched to Schibsted Grotesk + JetBrains Mono, the old "C" logo, and a sticky glass navbar.

## [2026-09-19] cleanup | Karpathy-style layout
- Moved the handoff to `raw/handoff/` and reference screenshots to `raw/references/`; added `wiki/` and `CLAUDE.md`.
- Deleted the retired old app, duplicate handoff copy + zip, a duplicate screenshot and build artefacts.

## [2026-09-19] content | Deeper pages
- 12 capability pages gained Process/How it works steps, "Where it shows up" links, principles and a closing band (optional fields on `Capability`).
- StayOnMap/Happenous gained audience split, Reading a TrustScore / What you can do, "Built on" links and FAQs; About gained "The three parts" and latest research; Careers gained "What you would work on" and "How we hire"; Research gained a status key and a kind filter.

## [2026-09-19] test | Browser test pass
- 442 automated checks in real Chrome (Playwright + axe): every route at 1440 and 390px (status, console errors, overflow, one h1, axe serious/critical, 44px targets), all internal links, sticky glass header, mega menu (hover/click/keyboard/Escape/outside click/navigation), Studio tabs, mobile menu, contact form validation + mailto, research filter, FAQ, 404, skip link — all passing.
- Fixed: logo link was a 28px tap target (now 44px).

## [2026-09-19] design | Smaller white navbar, smoother motion, owner facts
- Navbar 60px, white, no border; unified easing; smoother mega menu, tabs, mobile menu, hovers, FAQ, page arrival.
- Contact email hello@cosmonus.com (lib/site.ts, also in footer); Visit buttons go to https://www.stayonmap.com and
  https://www.happenous.com in a new tab.
- Browser suite now 447 checks, all passing (caught and fixed a hover-open regression from the new timers).

## [2026-09-19] design | Wordmark-only logo
- Removed the "C" icon from header and footer; the COSMONUS wordmark is the logo. The icon stays as the favicon.
- Deleted the now-unused `public/logo.png`. Browser suite: 449/449.

## [2026-09-19] design | Clean heroes
- Removed the top label row from every hero (the "Section / Page" crumb and the "[ HERO — … ]" media note), including the home hero; dropped the now-unused crumb/asset data from content. Browser suite: 449/449.

## [2026-09-19] docs | Media brief
- Added `wiki/media-brief.md`: every media slot by page with type, specs, shoot-once reuse plan and priority.

## [2026-09-19] design | Product menu cards, 10px dropdown radius
- Product dropdown: three columns with large StayOnMap (#0D8A5F) and Happenous (provisional #E8421A) cards, line-art motif, hover lift.
- Dropdown panel and cards now 10px radius. Browser suite: 456/456, including an axe contrast scan with the menu open.

## [2026-09-19] fix | Hero slipping under the navbar
- Cause 1: global smooth scrolling made Next's route-change scroll animate; pages could land part-scrolled (e.g. y=574) with the hero under the bar, and Back animated.
  Removed it; same-page anchors use `SmoothAnchors` instead.
- Cause 2: the 6px fade-up slid every hero up against the bar on load. Page arrival is now opacity-only, and heroes have an 8px gap below the bar.
- Added regression tests (no overlap with the bar during load on every route, top landing after navigation, instant Back). Suite: 491/491.

## [2026-09-19] fix | Responsive pass at 1024–1279 and 320
- At 1024 the home Agents flow ran 40px off-screen and Intelligence card titles overflowed; contact form, status key,
  FAQ and intro right columns were squeezed to ~180–250px. `wrap` gutter is now 64px at lg (128px from xl), fixed left
  columns shrink at lg, Agents flow and 4-up Intelligence cards switch to a row at xl.
- Hero h1s were clipped inside the panel at 320px; now 36px under 400px.
- Home "Explore Agents" now goes to `/agents` (the overview) instead of `/agents/workflow`; removed an unused import.
  Swept all 30 sitemap routes at 6 widths (no overflow), all internal links (none broken), one h1 per page.

## [2026-09-19] design | Old "C" logo restored
- Owner asked for the old logo back: the "C" mark sits beside the wordmark again in header, mobile menu and footer.
- `public/logo.png` recreated from `app/icon.png` (the project has no git history to restore the deleted file from).

## [2026-09-19] fix | Footer bottom row alignment
- The tagline sat ~10px above the logo: the row aligned by text baseline, which the logo image skewed. The row now
  centres vertically, so the logo, tagline and right-hand links share one centre line at desktop.

## [2026-09-19] design | Back to wordmark only
- Owner decided against the "C" icon: `Logo` is the COSMONUS wordmark alone again; removed `public/logo.png`.
  The icon remains the favicon. Footer row keeps centre alignment.

## [2026-09-19] design | Every mega menu uses the Product panel layout
- Studio, Company, Intelligence and Agents panels now match Product: intro column on the left (label, title,
  description, overview link), pages on the right as quick-link rows (name, description, arrow) instead of a 3-up grid.
- Product keeps its brand cards. Shared pieces in `components/site/Header.tsx`: `PanelIntro`, `ProductCards`, `QuickLinks`.
- Revised the same day: owner wanted three columns like Product, not wide rows. Quick links now sit in two compact
  columns aligned with the product cards (name, description, small arrow, 1px rule above each).

## [2026-09-19] design | Original wordmark image
- Replaced the typed "COSMONUS" with the old site's wordmark (`public/logo-white.png`, from cosmonus.com, owner-approved),
  drawn as a currentColor mask: ink in the header and mobile menu, white in the footer.

## [2026-09-19] content | StayOnMap aligned with cosmonus.com
- Rewrote the StayOnMap page from https://www.cosmonus.com/work/stayonmap: intro, cards, tenant/owner split, steps,
  trust engine (twelve signals, risk score, fraud agent, decision trace) and FAQ.
- Removed the "listed straight from WhatsApp" claim from home, menu card, Product landing, capability rows and the
  `listing-from-a-message` note (title now "From a message to a listing someone can check").
- Happenous unchanged: cosmonus.com does not mention it.

## [2026-09-19] design | Runway-style pass
- Owner asked for a runway.com feel. Measured runway.com and applied: 20px full-width gutter, regular-weight headings,
  bottom-left hero copy, compact 40px/8px-radius buttons with a soft-grey secondary.
- Home rebuilt in Runway patterns: bordered Studio showcase (vertical tabs + media), product "platform" columns with
  two buttons each, dark Agents band with link list, left-aligned research head. See design-system.md "Runway direction".
- Source backed up to the session scratchpad first (no git in this project).

## [2026-09-19] design | One grid: content aligned to the banners
- Removed the 1680px content cap: body content now spans the same 20px-inset edges as the banners at every width.
- Every section now sits on one thirds grid with a 20px gap (`THIRDS`, `SideLayout`, `PAIRS`, `HALVES` in
  `components/ui/Section.tsx`). No more mixed 4/3/2-column rows: sets of four go 2×2 beside their heading, rows and
  two-column sections split first third / other two, headings left-aligned.

## [2026-09-19] design | Runway frame + content column
- Measured runway.com: everything sits in a 1600px frame with 20px padding; body content is inset one 16th (6.25%)
  each side, banners and dark bands use the full frame. Replicated with `frame` and `wrap` in globals.css.
- Header, banners, Agents band and mega menu on `frame`; all sections and the footer on `wrap`; banner copy inset 6.25%
  so it shares the content's left edge. Verified: h1, every h2 and the footer start on the same x at 1280/1512/1920.

## [2026-09-19] design | Image placeholders everywhere, one banner size
- All banners share the home banner's size (`BANNER`). Placeholders gained a picture glyph.
- Process/How-it-works steps, "Where it shows up" and company link lists, "More in …" and "Built on" were text-only;
  they are now image cards / image tiles with placeholders (see design-system.md).

## [2026-09-19] design | Closing band redesigned
- Owner flagged "See it on the map." as weak. `Band` is now a Runway-style panel (text + button left, image right)
  everywhere it closes a page. StayOnMap/Happenous bands got a real sentence and image labels instead of a bare URL.

## [2026-09-19] content | Removed Context Engineering and Loop Engineering
- Owner request. Deleted both capability pages and their menu, footer, home, Intelligence landing, "More in",
  "Where it shows up", Company and Research-area links. Intelligence is now two disciplines: Spatial Intelligence
  and Trust Score.
- Removed the two research notes filed under those areas ("Checking an answer against the street",
  "Context is a selection problem"); Happenous "Built on" now links Spatial Intelligence only. Copies of the
  removed content are in the session backup (`backup-before-runway/`).

## [2026-09-19] docs | Image & video brief doc
- Wrote the owner-facing image brief as a shared doc: https://claude.ai/code/artifact/691fe0c8-7c09-46e0-818c-c511e0f65f7a
  (every slot by page with a detailed description, sizes per slot type, six-shoot reuse plan). Supersedes the
  slot lists in media-brief.md where they differ (post-Runway layout, Context/Loop Engineering removed).

## [2026-09-19] design | "How an agent works" redesigned
- Replaced the five dark boxes + connectors with a grid section: heading in the first third; a pill flow
  (Signal → Context → Agent → Tools → Action, Agent in ink) and five ruled step rows across the other two.
- Revised again the same day (owner: "doesn't look good"): now an interactive stepper on a soft-grey panel — step
  rail with progress, the current step large beside a diagram placeholder, auto-advancing.

## [2026-09-19] design | Banners are videos
- Owner: every banner is a video. Added `BannerVideo` (muted loop, poster, reduced-motion pause) and a `video` prop on
  `InnerHero`; not wired to any page yet (no files). Prompts doc updated with a poster-then-motion workflow and a
  Motion prompt under each of the 22 banners.

## [2026-09-19] media | First real image
- Moved the owner's `home/studio-animation.png` (was in the project root) to `public/media/home/`. `MediaPanel` now
  shows a real image when given `src`/`alt`; the home Studio showcase Animation tab uses it.
- Also on the Studio landing (/studio) Animation index card, which has the same placeholder; `SectionIndexItem`
  gained optional `image`/`alt`.

## [2026-09-19] media | Home banner video
- Owner's `1.mov` (H.264, 1920×1080, 5 s, 10 MB) moved to `public/media/home/banner.mp4` and playing as the home
  banner (muted loop, bottom-left shade, paused under reduced motion). `BannerVideo` now takes the MP4 path, with
  optional `webm`/`poster`. To do: a poster still and a smaller file (target < 8 MB); the clip has an unused audio track.
- Replaced with the owner's `2.mp4` (true MP4, H.264 Main, 10 s, no audio, 22.9 MB) at the same path. The 1.mov
  version is in the session scratchpad (`replaced-media/`). Still to do: compress to < 8 MB and add a poster still.

## [2026-09-19] media | Video page: banner video, Sport and Product films
- `/studio/video` banner plays `public/media/video/banner.mp4` (owner's videography.mp4; `heroVideo` on the
  capability). New `showcase` sections (`components/capability/VideoShowcase.tsx`, clips via `LoopVideo`, which
  plays only while on screen): Sport — cycling, off-road cycling, skiing (4:5, thirds); Product — one 16:9 film.
- Caveats: the three sport clips are HEVC (plays in Chrome/Edge with hardware decode and Safari, not Firefox);
  banner.mp4 (41.9 MB) and product.mp4 (38.5 MB) need compressing and have their index at the end of the file.
  Left in the project root: the rally-coupe MP4 (identical to the home banner) and a train-station PNG.

## [2026-09-19] media | StayOnMap banner video
- Owner's first video (1.mov, H.264 1080p, 5 s, 10 MB, QuickTime brand) now plays on the /product/stayonmap banner
  from `public/media/stayonmap/banner.mp4` (product `hero.video`). Firefox may not play the QuickTime-branded file.
- Replaced with the owner's `stayonmap banner.mp4` (true MP4, H.264 1080p, 89 s, 66.7 MB, with audio track) at the
  same path. Needs trimming to ~10 s and compressing for the web.

## [2026-09-19] media | Animation page banner video
- Owner's `animation banner.mp4` (H.264 720p, 15 s, 8.9 MB) → `public/media/animation/banner.mp4`, set as the
  /studio/animation `heroVideo`.
- Explainers card on /studio/animation now plays the owner's `explainer.mp4` (→ `public/media/animation/card-explainer.mp4`,
  1080p, 60 s, 61.7 MB, has audio) as a muted on-screen loop. `MediaCardData` gained optional `video` / `image`.

## [2026-09-19] media | About banner video
- Owner's `about header.mp4` (H.264 1080p, 38 s, 102.3 MB, has audio) → `public/media/about/banner.mp4`, set as
  `about.hero.video`. Banner stays the light tone (ink title over a white shade). Urgently needs trimming/compressing.
- About banner switched to the dark tone (white title, dark shade) to suit the darker footage (owner request).

## [2026-09-19] media | Research banner video
- Owner's `research banner.mp4` (H.264 1080p, 6.7 s, 1.2 MB, no audio — right size) → `public/media/research/banner.mp4`,
  set as `research.hero.video`; banner switched to the dark tone (white title, dark shade), as on About.

## [2026-09-19] media | Careers banner video
- Owner's `careerbanner.mp4` (H.264 1080p, 9.5 s, 59.4 MB ≈ 50 Mbps, has audio) → `public/media/careers/banner.mp4`,
  set as `careers.hero.video`; banner switched to the dark tone. Needs re-encoding (~5 Mbps → ~6 MB).

## [2026-09-19] design | Glass product cards in the Product menu
- Removed the StayOnMap/Happenous line art (`CardPattern`); cards now use a glassmorphism look (`GlassBackdrop` +
  frosted copy panel) in `components/site/Header.tsx`.
- Replaced the glass style the same day: product cards now use an atmospheric mesh-gradient background (`MeshBackdrop`:
  blurred colour fields, light bloom, dark edge falloff, film grain) — greens for StayOnMap, reddish oranges for Happenous.

## [2026-09-19] design | Link lists: fewer, and a new index style
- `RowList` redesigned as a large numbered index (number + name | description | thumbnail + round arrow).
- Kept on About ("What Cosmonus is made of") and capability "Where it shows up" (minus rows repeating the "More in"
  strip; hidden if < 2 rows). Removed Careers "What you would work on" and Research "Areas" (and their data).

## [2026-09-19] media | Home banner video moved to Studio
- `public/media/home/banner.mp4` → `public/media/studio/banner.mp4`, now the /studio banner (`studio.hero.video`;
  `SectionContent.hero` gained `video`). Home banner is back to the dark panel with contour lines until it gets a video.

## [2026-09-19] media | New home banner video
- Owner's `homebanner.mp4` (H.264 1080p, 180 s, 161.4 MB, has audio) → `public/media/home/banner.mp4`, playing as the
  home banner again. Far too large to ship: trim to ~10–15 s and re-encode before going live.
- Home banner video zoomed 1.35× (`BannerVideo` gained `zoom`, a centred CSS scale) to crop the black letterbox bars
  recorded into the footage. Adjust the number in app/page.tsx if bars still show or the crop is too tight.

## [2026-09-19] media | Videos reshuffled on Animation
- The latest home banner video (180 s, letterboxed) is now the /studio/animation banner (`heroVideoZoom: 1.35`;
  `InnerHero` gained `videoZoom`). The previous Animation banner (15 s) now plays in the "Product films" card
  (`public/media/animation/card-product-film.mp4`). Home banner is back to the contour-line panel.

## [2026-09-19] media | Home banner + tidy names
- Owner's `home.mp4` (H.264 1080p, 10 s, 10 MB, no audio) → `public/media/home/banner.mp4`, the home banner.
- Renamed `video/product.mp4` → `video/product-film.mp4`. Moved the root rally-coupe MP4 (identical to
  `studio/banner.mp4`) to the session backup. Every `/media/...` path in the code resolves; no unused files.
- Media naming: `public/media/<page>/banner.mp4` for banners, `<page>/card-<name>.<ext>` for cards,
  `<page>/<section>-<name>.mp4` for showcase clips.
- The 15 s clip moved from the "Product films" card to "Motion identity" on /studio/animation (it fits motion, not a
  product film): file renamed `card-product-film.mp4` → `card-motion-identity.mp4`. Product films is a placeholder again.

## [2026-09-19] design | Violet mesh background on the Agents band
- `MeshBackdrop` moved to `components/ui/` and gained a `cosmonus` violet palette built on #635BFF (the original
  cosmonus.com button colour; no git history exists to check) plus a `dim` option. The home "From understanding to
  action." band now uses it instead of the dark panel with contour lines.
- Mesh backgrounds now move continuously (four fields on independent 18–32 s drift cycles; off under reduced motion),
  on the Agents band and the Product menu cards. Agents band palette changed to light blue, violet and dark blue.
- Owner: movement wasn't visible. Drift is now 3-point loops on 11–19 s cycles travelling up to ~⅓ of each field
  (scale 0.85–1.3); light field enlarged but kept on the right; Agents band dim raised to 35% and link descriptions
  to white/85 so text keeps its contrast while the colour moves.
- Agents band palette reduced to four colours at the owner's request: blue #2F6BFF, violet #635BFF, dark blue #1D3FA8,
  navy #070D2E (light blue removed).
- The Agents band also drops the white light bloom (`MeshBackdrop bloom={false}`) so only those four colours show.

## [2026-09-19] seo | Site made SEO-friendly
- Read the old cosmonus.com head tags (no git history here) and carried them over: canonical www domain, robots +
  googleBot, author/keywords/category, Open Graph + Twitter, Organization/WebSite JSON-LD. Added per-page
  `pageMetadata()` (lib/seo.ts), a generated 1200×630 share image, Article JSON-LD on research notes, sitemap dates and
  priorities. The old site had no Google verification tag; `GOOGLE_SITE_VERIFICATION` is ready if one is needed. See seo.md.

## [2026-09-19] design | Accent dots violet
- `--color-accent` changed from the handoff's orange #FF4A1C to Cosmonus violet #635BFF (owner: the theme is violet).
  Every marker dot (`Dot`, Studio tab dot, step numbers, mono labels, Agent step) follows the token.

## [2026-09-19] ux | Smoother navigation, loading skeleton, lighter video
- Added `app/loading.tsx` skeleton, `NavProgress` top bar, and menu hover prefetch; banner videos fade in when ready
  and pause off-screen; in-page clips lazy-load near the viewport. Fixed a React Compiler lint (closeMobile deps).
- Sweep: 26 sitemap pages (+ Privacy/Terms), 27 internal links, all media, one h1 each, 404 OK, no overflow at
  375/1024/1440, no console errors across a navigation run including Back. Remaining: video files are too large.

## [2026-09-19] media | All videos ≤ 20 s
- Owner: max 20 seconds per video. Trimmed the six longer files to their first 20 s with a portable ffmpeg
  (session scratchpad, not installed): About, Animation banner, Explainer card, StayOnMap, Video banner, Product film.
  Re-encoded H.264 CRF 23, same resolution, no audio (all play muted), index at the front for faster start.
  Sizes 461 MB → 71 MB for those six. Originals kept in the scratchpad (`originals-before-trim/`).

## [2026-09-19] deploy | Pushed to a preview branch
- Found production on Vercel, built from github.com/srigokulkrish/Cosmonus (public). Added 308 redirects for the old
  site's URLs, a merged .gitignore (keeps `raw/`, `.claude/`, env files out), then pushed the site as branch `redesign`
  (1b92232) on top of the old `main`. `main` untouched until the owner merges. See deploy.md.

## [2026-09-20] design | Real images on the Image Generation page
- Owner: generated stills fill the image page, and a "Selected frames" row of three finished images now follows the
  cards — `VideoShowcase` is now `Showcase` and takes stills or clips (`shape: "landscape"` for stills).
- Ten `image-generation/*.jpg` stills are named and wired in `content/capabilities.ts` (3 cards, 3 steps, band,
  3 frames), with alt text; `Steps` and `Band` gained `image`/`alt`. Prompts added to the prompts doc.
- Banners stay video everywhere (owner restated it): a still banner was built and then reverted, so `InnerHero`,
  `BannerVideo.tsx` and `Capability.heroVideo` are unchanged, and this page keeps `banner.mp4`.
- New `lib/media.ts` (`inPublic`): a path whose file is not in `public/` keeps its placeholder, so naming files ahead
  of time never ships a broken image. typecheck, lint and build pass.

## [2026-09-20] media | Company banner video
- Owner supplied footage for `/company`: saved as `public/media/company/banner.mp4` and wired as
  `company.hero.video` in `content/sections.ts` (`SectionPage` passes it to `InnerHero`).
- Marked done in `media-brief.md`. 9 of 22 banners now have a file. typecheck, lint and build pass.
- Re-encoded to meet the rules: trimmed to the first 20 s, audio stripped (banners play muted), H.264 two-pass
  1500 kbps, 1920x1080 at 24 fps, faststart. 50 MB -> 3.58 MB, SSIM 0.903 against the source.

## [2026-09-20] design | Mega-menu rule moved below each quick link
- Owner: the line should close a menu item, not open it. `QuickLinks` in `components/site/Header.tsx` now uses
  `border-b ... pt-3 pb-4` instead of `border-t ... pt-4 pb-3`, so the rule sits under each row.
- Matches the mobile menu, which already used `border-b`. Noted in `design-system.md`. typecheck, lint and build pass.

## [2026-09-20] design | Menu overview links in accent violet, with a wiping rule
- Owner: the "<Section> overview" links should stand apart from the quick links. `PanelIntro`
  (`components/site/Header.tsx`) is now `text-accent` with a 1px rule that wipes in from the left on hover and
  focus (`origin-left scale-x-0` → `scale-x-100`, 300ms); `motion-reduce` drops the wipe, not the rule.
- The mobile menu's overview link took the same colour, keeping its shared `row`/`rowname` underline.
- This is the first use of accent as text — `design-system.md` updated, since the rule was "marker dots only".
  Violet on white is 4.7:1, so it passes AA at 15px. typecheck, lint and build pass.

## [2026-09-21] build | Blog section under Company
- Owner: Research is for what we learn about our own products and process, so explainers do not belong there. New
  `/company/blog` and `/company/blog/[slug]`, with posts in a new `content/blog.ts`. Research keeps its four notes.
- A `Post` carries a `tag` instead of `kind · area · status`; `Engineering` and `Fundamentals` are the two tags.
- Wired into the Company mega menu, mobile menu and footer (`lib/site.ts`), the `/company` index — now four cards, so
  `SectionPage` switches it to the 2×2 `PAIRS` layout on its own — the About rows, "More in" strips and the sitemap.

## [2026-09-21] design | The blog gets its own UI
- Owner: "Blog UI can be different, it should not replicate the research theme." `components/blog/*`: masthead
  instead of a banner, `FeaturedPost` lead story, `PostCard`s on the thirds; posts in one centred 860px column with
  the cover breaking out wider, a 23px standfirst, and the what/why/when/how rows in a soft callout panel.
- Meta is `tag · N min read` from `readingTime()`. No author or date anywhere — we have none, and they are not ours
  to invent. Research keeps `ui/ArticleBody` and its own template.
- Also: research-note body off the thirds (168px meta column, text to 960px) and `StatusKey`'s first row lost the
  rule above it — both owner requests about wasted space.

## [2026-09-21] content | Ten blog posts: four crafts, six fundamentals
- Four on the crafts (prompt, context, loop, harness engineering) and six fundamentals (AI models, embeddings,
  vector databases, RAG, MCP, System One models). Analogy first, an "In short" what/why/when/how block, a section per
  question, a "Where it stops" naming the honest limit, and a real "when not to use this".
- **Every post stands alone** (owner): no ordinals, no "the third of four", no references to a previous or next post.
  A reader landing from search gets the whole picture in the opening.
- `system-one-models-jev` covers TypeSafe AI's Jev — **not** Typeface, a different company; checked before writing.
  Handles "cannot hallucinate" honestly (it guarantees schema, not truth) and labels TypeSafe's benchmarks as their
  own. New `Post.sources` panel and inline `[text](href)` links in copy for attribution.

## [2026-09-21] seo | Per-post share cards, breadcrumbs, titles and internal links
- `app/company/blog/[slug]/opengraph-image.tsx` generates a share card per post (title + tag + reading time on the
  brand gradient); `pageMetadata` grew `image: "fromFile"` so Next uses it instead of the site-wide image.
- `breadcrumbJsonLd()` + `components/site/JsonLd.tsx`: BreadcrumbList on all 15 section/capability pages (both
  templates now take their route `path`), both index pages, and every note and post. `/company/blog` also emits
  `Blog` data listing its posts.
- Dropped the redundant " — Blog" / " — Research" from titles, tightened three descriptions that were over 160
  characters, made card titles real `h2`/`h3`, and added 18 internal links between posts.
- Sitemap is 37 URLs; 56 static pages build. Remaining gap: no `datePublished` (we show no dates) — open-questions.
- **Note for next time: do not run Prettier on this repo.** It has no config and was hand-formatted at ~140 columns;
  `npx prettier --write` reflowed 60+ untouched files to 80 and had to be reverted.

## [2026-09-21] design | Image Generation gets a still banner
- Owner supplied a 2:1 banner image and asked for it on that page only. `InnerHero` now takes an `image` as well as
  a `video`; new `components/ui/BannerImage.tsx` renders it as a `next/image` with `fill` and `priority`, wearing
  the same bottom-left shade as `BannerVideo` so the two look identical behind the title.
- `Capability` gained `heroImage`; `image-generation` swapped its never-delivered `heroVideo` for
  `heroImage: "/media/image-generation/banner.webp"`. A page sets one or the other; the film wins if both exist.
  Every other banner is unchanged and still a film — checked in the build output.
- Converted 2.60 MB PNG → 316 KB WebP with `sharp` at quality 84, kept at its native 1774×887. First real banner
  image on the site.
- Banner export specs written into `media-brief.md` (2:1, 2560×1280, subject in the central third — a phone shows
  only 31% of the width). typecheck, lint and build pass; 56 pages.

## [2026-09-21] design | Image Generation banner: top copy, no shade, frosted with a wandering window
- Owner: move the copy up and in, drop the dark shade, and frost the picture so it clears on hover.
  `heroAlign: "top"`, `heroScrim: false`, `heroGlass: true` on that entry alone; every other banner is untouched.
- With the shade gone the copy had to go dark, so Image Generation is the one Studio page on `heroTone: "light"`.
  Padding cut from `pt-32` / 6.25% to `pt-16 lg:pt-20` / 3.25% (`BANNER_PAD_TOP`). `BANNER` is now the box only and
  padding/alignment are composed at the use site, because Tailwind cannot reliably override a shared class string.
- `.glass-drift` (`app/globals.css`) masks a hole in the frost that starts on the face and wanders on a 32s loop;
  hover fades the frost out. Hover-only (`[@media(hover:hover)]`) so touch devices never see a blurred picture, and
  `prefers-reduced-motion` parks the window on the face.
- **Fixed the soft banner**: `sizes="100vw"` was wrong for a cover-cropped fixed-height box — at 390px the browser
  fetched ~828px for 2240 device pixels (≈3–6× upscale). Now declares the painted width,
  `(max-width: 1023px) 1120px, 1560px`. Added `images.qualities: [75, 90]` to `next.config.ts`, without which Next
  silently ignored `quality={90}`. typecheck, lint and build pass.

## [2026-09-21] fix | Banner frost reads as a moving box; now reveals from the middle out
- Owner: "the square box keeps moving". `.glass-drift` sized its mask at 62% × 115% with `no-repeat`, so
  everything outside that box was unmasked — the frost only existed inside a rectangle that slid around, which is
  what was visible. Replaced with `.glass-reveal`: `mask-size: 100% 100%` (frost everywhere) and only the hole's
  radius animates, opening on the face and growing past the edges before closing again, 16s.
- The radius animates through an `@property --reveal` registration; a percentage inside a gradient stop is not
  interpolable otherwise and the reveal would step between keyframes. Unsupported browsers keep `--reveal: 0%`,
  a plain frost that still clears on hover.
- Banner copy moved up again: `pt-16 lg:pt-20` → `pt-8 lg:pt-10`. typecheck, lint and build pass.

## [2026-09-21] design | Banner reveal slowed, hover removed
- Owner: the reveal was too fast and the picture should not clear on hover. `.glass-reveal` is now 40s (was 16s),
  and the hover behaviour is gone from `components/ui/BannerImage.tsx` — no `group-hover`, no transition.
- With hover gone the `[@media(hover:hover)]` guard went too: it existed only so a touch device would not be stuck
  with a blur it could never clear, and the reveal now does that job on every device. Dropped the `group` class
  from `InnerHero`, which had no other use.
- typecheck, lint and build pass.

## [2026-09-21] fix | Banner reveal stalled as a disc; now uncovers the whole picture and holds
- Owner: "the visibility stops after a circle". The gradient used `circle closest-side`, whose 100% radius is the
  distance to the *nearest* edge — 319px at desktop against a 896px farthest corner — so even at `--reveal: 135%`
  it covered only about half of what it needed and the corners stayed frosted. Now `farthest-corner`, where 100%
  means "everything covered".
- It also no longer loops back to frosted: one run, `14s ease-out both`, ending fully uncovered and holding there.
- `prefers-reduced-motion` now sets `--reveal: 118%` instead of just stopping the animation, otherwise the
  picture would be left permanently frosted. Same fallback applies where `@property` is unsupported.
- typecheck, lint and build pass.

## [2026-09-21] fix | Banner reveal: centred, no flash, and the lead removed
- Owner saw the reveal "for a moment in the middle" before it started. The soft edge was a fixed offset,
  `#000 calc(var(--reveal) + 16%)`, so at radius 0 the mask was already transparent at the centre and a clear blob
  was painted on the first frame. Now proportional — `calc(var(--reveal) * 1.35)` — so radius 0 is genuinely
  closed and the edge softens as the circle grows.
- Reveal re-centred on the picture (`at 50% 50%`, was `50% 42%`) and eased at both ends,
  `cubic-bezier(0.65, 0, 0.35, 1)`, so it neither jumps open nor snaps shut.
- New `heroLead: false` on the capability: the Image Generation banner drops "Generative imagery, held to an art
  director's standard." from under the h1. The sentence is unchanged as the page's meta description and in the
  "More in Studio" strip — checked both in the build output. typecheck, lint and build pass.

## [2026-09-21] design | Image Generation banner assembles from tiles
- Owner: the circular reveal "looks standard". Replaced with `.tile-grid`: 60 covers in the banner's panel colour
  that clear from the middle outwards over ~3.4s, so the picture arrives a piece at a time. Chosen over a
  resolve-from-noise and a contact-sheet-to-pick treatment because it uses the grid language `HeroLines` already
  draws and needs no second image.
- Covers sit **over** the picture rather than being slices of it, so the hero stays a single optimised
  `next/image` — the `sizes`, `quality` and `priority` work from earlier still applies.
- 60 tiles fit both arrangements (6×10 phone, 10×6 from `md`); delays come from the 10×6 one. Each cover scales
  to 1.06 while fading so neighbours overlap instead of leaving seams. `prefers-reduced-motion` hides the grid.
- `heroGlass` → `heroAssemble`; `.glass-reveal` and the `@property --reveal` registration are gone.
  typecheck, lint and build pass; 60 tiles and the keyframes confirmed in the build output.

## [2026-09-21] design | Handwriting title on the Image Generation banner
- Owner asked for the banner title in a cursive hand, then chose **Great Vibes**. Loaded as `--font-script` in
  `app/layout.tsx` and `globals.css` — the site's third face, after Schibsted Grotesk and JetBrains Mono.
- Used in one place only: `heroScript: true` on the `image-generation` capability, which swaps the h1's classes in
  `InnerHero`. Everything else keeps the grotesk — checked against the Animation page in the build output.
- The script h1 needs its own treatment: `tracking-normal` rather than `-0.025em`, `leading-[1.25]` so flourishes
  and descenders clear, `font-normal` (Great Vibes ships one weight), and 104px against the grotesk's 64px — its
  x-height is small enough that matched pixel values read far smaller.
- typecheck, lint and build pass.

## [2026-09-21] design | Banner title written on, and sized down
- Owner: smaller, and animate it like writing. Title down from 104px to 88px at `lg` (66/48 below), and new
  `.write-in` in `app/globals.css`: a left-to-right mask with a soft leading edge, 2.4s, 0.4s after the tiles
  start so the picture is on its way in first.
- On a joined cursive a left-to-right wipe reads as a pen crossing the line. A true stroke animation would need
  the letterforms as SVG paths, which a webfont cannot provide, so this gets the impression from the font itself.
- `--pen` starts at -8% so `calc(var(--pen) + 8%)` is 0% on the first frame and nothing shows. Starting at 0%
  would paint a sliver of the first letter before the animation ran — the same trap the banner reveal fell into.
- `prefers-reduced-motion` shows the words outright. typecheck, lint and build pass.

## [2026-09-21] design | Smoother writing, and frosted tiles in the banner assembly
- Owner: smoother, and blur some tiles before revealing. `.write-in` is now 3.2s (was 2.4s) on
  `cubic-bezier(0.22, 0.12, 0.32, 1)` — nearly even through the middle, softened at the ends — with the leading
  edge widened from 8% to 16%. `--pen`'s negative start moved to -16% to match the edge, or the first-frame
  sliver returns.
- A scattered third of the tiles (20 of 60, picked by a hash so they never stripe) now clear in two beats:
  the cover fades to leave that square frosted, then the frost clears. `.frosted` / `tile-frost` in
  `app/globals.css`.
- Those tiles hold `opacity: 1` and fade `background-color` instead, because an element faded to zero does not
  apply its `backdrop-filter` — animating opacity would take the frost with it. The transparent end is
  `color-mix`ed from the panel token rather than plain `transparent`, so the colour cannot drift.
- typecheck, lint and build pass; 20 frosted tiles and a scattered distribution confirmed in the build output.

## [2026-09-21] design | Banner tiles clear in a random order
- Owner: a scattered reveal has more life than middle-outwards. `tileDelay` in `components/ui/BannerImage.tsx`
  now reads a fixed shuffle instead of distance from the centre.
- Shuffled once from a fixed seed, never `Math.random()`: the delays are inline styles rendered on the server and
  again on the client, so anything non-deterministic would mismatch on hydration.
- Ranking the shuffle (slot 0..59) rather than using raw random delays keeps the tiles starting at an even rate
  instead of clumping. It also drops the dependency on the tile arrangement — the centre-out version was measured
  on the 10×6 desktop grid and only read correctly there; a shuffle looks the same on a phone's 6×10.
- typecheck, lint and build pass; 60 unique delays over 0–2.56s confirmed in the build output.

## [2026-09-21] content | Product film moved off the Video page
- Owner: removed the "Product / Product films." showcase group from `/studio/video`. Its showcase is now just
  "Sport, filmed where it happens.".
- `/media/video/product-film.mp4` stays in `public/`: it is now the clip on the Animation page's "Product films"
  card, which was a placeholder until 2026-09-21. The 32 MB `product film.mp4` in the repo root is untouched and
  still unwired — it needs compressing before it could be used (no ffmpeg on the machine).

## [2026-09-21] design | "More in …" cards can carry a real picture
- `StripLink` gained an optional `image`, rendered by `ImageLinkCard` through `MediaPanel`; the `[ NAME ]`
  placeholder stays as the fallback. Capability pages pass the strip through `inPublic`, so the rule that content
  may name a file before it exists still holds.
- First use: the Image Generation card in "More in Studio" shows that page's own banner, so the card shows the
  work instead of a label. It appears on the Web, Animation and Video pages; Image Generation's own strip excludes
  itself, as it always did. typecheck, lint and build pass.

## [2026-09-21] design | Banner script face is Tangerine
- Owner chose Tangerine over Great Vibes. Swapped in `app/layout.tsx` and the `--font-script` token; the face is
  still used in exactly one place, the Image Generation banner h1.
- Set at its real **700**, not 400: Tangerine's hairline weight disappears over a picture, and 700 is a shipped
  weight rather than a synthesised one.
- Size up from 88px to **128px** at `lg` (96/68 below). Tangerine's x-height is about a third of the grotesk's at
  the same pixel value, so the number had to grow for the title to read the same size on the page.
- typecheck, lint and build pass.

## [2026-09-21] design | Image Generation banner title removed from the picture
- Owner: the title disappears at small widths, so take it off the banner. New `heroTitleHidden` renders the h1
  `sr-only` — still in the document for the page outline and for search, just not drawn.
- The cause was the crop, not the type: a phone shows only the middle ~31% of the picture, which is dark hair,
  and the copy is `text-ink` because this banner drops its shade. A shade below `lg`, or light copy at small
  widths, would fix it if a visible title is wanted back.
- Removed with it: the Tangerine webfont, the `--font-script` token, the `heroScript`/`script` props and the
  `.write-in` animation with its `@property --pen`. They existed only for that title, and a font downloaded for
  invisible text is a request for nothing. The tile assembly stays.
- typecheck, lint and build pass.

## [2026-09-21] content | Happenous reframed as pre-launch; site-wide facts audit
- Owner: every page must carry real facts. Audited all copy for invented people, numbers, customers, partners,
  dates and superlatives — **none found**; the copy was already disciplined there. One product was not.
- **happenous.com serves "We're under construction"**, yet `/product/happenous` described activity chat, direct
  messaging, post-event photo memories and host limits as working, and its FAQ answered "Can I host my own
  activity?" with "Yes." Owner confirmed it is pre-launch. The page now states it is not open, describes the idea
  and how it is *meant* to work, and its launch date is a visible `[LAUNCH TIMING]` placeholder.
- Removed the "What you can do" section: it listed user capabilities for a product nobody can use and duplicated
  the steps above it. Also corrected "the working screens of StayOnMap and Happenous … shipped front end" on
  `/studio/web`, which claimed a front end that does not exist, and the menu blurb, home card, Product index and
  Studio "where it shows up" rows, which all now say "in build".
- **StayOnMap confirmed live by the owner**, copy unchanged. Recorded a trap in `content.md`: its documented
  source, cosmonus.com/work/stayonmap, now 308-redirects into this site, so checking it only reflects our own
  copy back. It can no longer verify anything.

## [2026-09-21] seo | Real descriptions on every page, FAQ structured data
- 13 pages had meta descriptions under 70 characters, falling back to a one-line lead and wasting most of the
  snippet. All now have written descriptions restating that page's own copy; `Capability` gained an optional
  `metaDescription`. Nothing is under 70 characters any more.
- Added `faqJsonLd` and FAQPage data to both product pages — six questions on StayOnMap, three on Happenous. It
  filters out answers still holding a `[BRACKETED]` placeholder, so an unfilled fact is never handed to Google.
- Keywords in `lib/site.ts` extended to what the blog publishes about. typecheck, lint and build pass.

## [2026-09-21] design | Page frosts behind an open mega menu
- Owner: the background should be glossy blur when a dropdown opens. Added a scrim in
  `components/site/Header.tsx` — `fixed`, starting at `top-[60px]` so the bar keeps its own frost,
  `bg-white/15 backdrop-blur-xs backdrop-saturate-150`, fading with the panel on the same easing.
- Started at `backdrop-blur-xl` (24px), which the owner said was too much, then 8px, and settled at **4px**
  (`backdrop-blur-xs`) with a light tint and some saturation. Heavy blur reads as fog and hides the page instead
  of setting it back; glass is a *little* blur. The bar keeps its own 24px — that is a different job, making text
  legible over scrolling content rather than pushing a layer back.
- `pointer-events-none` matters: the header wrapper closes the menu on `onMouseLeave`, so a scrim that took the
  pointer would count as "still inside the menu" and hold it open wherever the cursor went on the page.
- Sits before the panel in the DOM so the panel paints over it, and is `lg:` only — the mobile menu is already a
  full-screen sheet. Falls back to a flat white tint where `backdrop-filter` is unsupported, like the bar does.
- typecheck, lint and build pass.

## [2026-09-21] fix | Banner films no longer compete with the page load
- Owner: some pages' video takes time to load. Measured it: `public/media` is 173 MB, and `/company/careers`
  alone ships a **57 MB** banner — about 114 s on a 4 Mbps connection. `/studio/animation` is 32 MB across three
  clips, `/company/about` 25 MB, `/studio` 22 MB.
- `BannerVideo` had `preload="auto"`, which asks the browser to pull the whole file immediately, competing with
  the fonts, CSS and markup. It now requests nothing until `load` has fired **and** the browser is idle
  (`requestIdleCallback`, 2 s timeout), and renders no `<source>` until then — confirmed absent from the server
  HTML, so the first paint cannot be blocked by it.
- Skipped entirely under `navigator.connection.saveData` or a 2G `effectiveType`; the banner's flat tone is the
  fallback and is a perfectly good banner. A `<source>` added after mount needs an explicit `load()` call, which
  is why that effect exists.
- **This does not fix the real problem.** The files need re-encoding to ~2–4 MB each, which needs `ffmpeg` — not
  installed here. Sizes and targets recorded in `media-brief.md`. typecheck, lint and build pass.

## [2026-09-23] cleanup | Raw source footage stripped from the repo and its history
- The `videos` commit (`95e3753`) had put ~172 MB of OpenArt exports in the repo **root** — `0.mp4`,
  `openart-source.mp4`, `openart-source(1..3).mp4`. Nothing referenced them, and the repo is public. It held
  only those five files, so it was dropped with `git rebase --onto 329e6ce 95e3753 main` rather than reverted;
  a revert would have left the blobs in history. `.git`: **383 MB → 212 MB**.
- Every SHA after `329e6ce` changed and `main` was force-pushed, so any other clone must be re-cloned.
  `origin/redesign` never reached that commit and was left alone. Pre-rewrite backup:
  `~/Desktop/Cosmonus-prerewrite-backup.bundle` (381 MB, verified complete), old HEAD `844950f`.
- Originals moved to `raw/footage/` (already gitignored) and `CLAUDE.md` gained that row in the layout.
  `.gitignore` now ignores root-level `*.mp4`, `*.mov`, `*.webm`, `*.png`, `*.jpg`, `*.jpeg` so it cannot recur.
  **`public/media` is untouched and still 173 MB** — the ffmpeg re-encode in `media-brief.md` is still open.
  typecheck, lint and build pass.

## [2026-09-25] fix | "How an agent works" stepper waits until it is on screen
- Owner: the stepper was already on step 03 (Agent) by the time they scrolled to it. The 5 s auto-advance ran from
  page load. It now runs only while the panel is at least 40% in view (`useInView`), so visitors arrive at step 01.

## [2026-09-25] tooling | `web-optimizer` agent
- Added `.claude/agents/web-optimizer.md`: measures each route (media, JS, HTML), fixes the biggest wins first,
  re-measures, and logs before → after here. Leaves design and copy as they are; the owner commits.
- Notes that `ffmpeg`, `cwebp` and a headless browser are not installed, so re-encodes go to `media-brief.md`.

## [2026-09-25] fix | Every video re-encoded: `public/media` 173 MB → 38 MB
- 14 files re-encoded with ffmpeg (two-pass x264 veryslow, same size and frame rate, no audio, faststart); every
  banner is now ≤ 4 MB and every in-page clip ≤ 2 MB. Careers 59.4 → 3.4 MB, About 26.2 → 3.8, Studio 22.9 → 3.5,
  Animation banner 12.2 → 3.8, Explainer card 11.2 → 1.9 (now 1280×720), Home 10.0 → 3.5. Per page:
  `/company/careers` 59.4 → 3.4 MB, `/studio/animation` 41.2 → 9.8, `/company/about` 26.2 → 3.8, `/studio` 22.9 → 3.5
  (film only). File-by-file table and the exact recipe in `media-brief.md`. No path changed.
- Two playback bugs fixed on the way: `research/banner.mp4` was H.264 High 4:4:4 (most browsers cannot decode it)
  and the three `video/sport-*.mp4` clips were HEVC (Firefox cannot play them). All are H.264 yuv420p now.
- Checked by SSIM (0.92–0.996) and 1:1 crops. About is the one visibly softer file at 1:1 — see `open-questions.md`.
  Originals of every replaced file: session scratchpad, `media-before-optimize/`.

## [2026-09-25] fix | Lighter JS, fonts and banner still on every page
- Framer Motion as `m` + `LazyMotion` (`Header`, `AgentsFlow`: `domAnimation`; `StudioTabs`: `domMax`, loaded
  async from `components/home/motion-features.ts`). First-load JS, gzip: 190.4 → 183.6 KB on most pages,
  201.2 → 194.6 KB on home, 198.7 → 191.9 KB on the blog index. Same animations.
- Dropped the unused Schibsted Grotesk italic (`app/layout.tsx`): preloaded fonts 128 → 78 KB on every page.
- `images.formats` now AVIF then WebP: the Image Generation banner is 359 → 167 KB at 1920w (78 KB at 1200w),
  no visible difference. `BannerImage` uses `preload` instead of Next 16's deprecated `priority` (same behaviour).
- `BannerVideo` now waits for `load` **and** idle, as documented (it started at `load`); `LoopVideo` skips
  downloading under Save-Data / 2G like the banners. typecheck, lint and build pass; all routes still static.

## [2026-09-25] fix | Poster frames, cheaper mesh, and Lighthouse numbers that mean something
- **Posters.** Every banner film now shows its first frame at once: `poster.avif` beside each `banner.mp4`
  (nine files, 11–118 KB, 393 KB in all; recipe and table in `media-brief.md`), found by `posterFor` in
  `lib/media.ts`, passed by `InnerHero` and the home page, drawn by `BannerVideo` as a preloaded
  `fetchpriority="high"` `<img>` under the video (the video is invisible until it can play, so the `poster`
  attribute would have hidden it). The film fades in over the same frame — SSIM 0.88–0.998 against frame 1.
- **Numbers.** Lighthouse 13, mobile, 3 runs, median. With its default *simulated* throttling the site sits at
  91–98 before and after (LCP ~3.1–3.5 s either way) — on localhost every script finishes before the first paint,
  so the simulator counts the JS bundle as an LCP dependency whatever the banner does. With
  `--throttling-method=devtools` (real 1.6 Mbps / 4× CPU) the change shows: `/` 79 → 96 (LCP 4.43 → 1.91 s),
  `/company/careers` 79 → 96 (4.42 → 2.29 s), `/company/about` 75 → 90 (5.39 → 3.23 s), `/studio` 77 → 93
  (4.29 → 1.89 s); after-only: `/studio/animation` 97 (1.72 s), `/studio/video` 90 (1.75 s),
  `/product/stayonmap` 92 (1.70 s), `/company/blog` 99 (1.79 s). Before, the LCP element was the film's first
  frame, requested only after load + idle; now it is the poster, discoverable in the HTML. Reports in the
  session scratchpad, `lighthouse/`.
- **Mesh** (`MeshBackdrop`). Measured on the home Agents band with a Chrome trace (headless, software GPU): the
  main thread was idle (24 ms in 6 s) but the compositor was 99% busy and the page ran at 10 fps; with the fields
  paused, 60 fps. Each field is now an outer span that moves and an inner span that carries the blur, so Chrome
  reuses the blurred surface instead of re-blurring every frame: 45–55 fps, output pixel-identical (SSIM 0.9999 on
  the band and the Product cards; screenshots in the scratchpad, `mesh/`). Also paused while off screen
  (`.mesh-paused` via IntersectionObserver); reduced motion already switched it off. The drawing was not changed.
- **About banner at 6 MB** (encoded to the scratchpad, not swapped in): Lighthouse cannot tell it from the 3.8 MB
  file (score 91 vs 90, LCP 3.22 vs 3.23 s) because the film loads after the page settles — but at 2.4 Mbps it does
  not start on a 1.6 Mbps connection until 11.1 s (3.8 MB: 4.1 s); on 9 Mbps 4G, 1.1 s vs 1.0 s. See
  `open-questions.md`.
- Also measured and left alone: the `.page-in` arrival fade hides the page from Chrome's LCP until it ends
  (compositor-driven, so nothing repaints for 420 ms), but under real throttling switching it off moved LCP by
  only 0.02–0.2 s, so the design stays. `experimental.inlineCss` was mixed (FCP +0.1 s, TBT −30 ms) and stays
  off. typecheck, lint and build pass; all routes static.

## [2026-09-25] content | Owner closed the open facts: dates, Happenous timing and colour
- Privacy and Terms "Last updated" is now 19 September 2026 — the day the text was written (commit 1b92232).
- Blog posts carry `published: "2026-09-21"` (the day they went live, commit 2de2a64), shown in the meta line as
  `Tag · 21 Sep 2026 · N min read` via `formatDate()` in a `<time>`, and sent as `datePublished` in both
  BlogPosting blocks. No `dateModified` — edits are not tracked. Author stays the organisation.
- Happenous FAQ: "Later in 2026. This page will say so when there is a date." (owner). The first draft promised a
  launch-notification list; the content reviewer caught that the contact form is a mailto and the privacy page
  says emails are used only to reply, so it was cut. `#E8421A` confirmed as the Happenous colour.
- Owner also confirmed: Conventional & Multi-tool Systems stays one page; About and Careers copy approved.
- typecheck, lint and build pass.

## [2026-09-26] media | Image Generation page: all ten stills in
- Generated in ChatGPT from the prompts doc (Style A), one chat so the cards, steps, band and three selected frames
  share one light and grade. Saved to `public/media/image-generation/` under the names content already used, so no
  code changed; `inPublic` swapped each placeholder for its picture.
- 1536×1024 JPG at q84 (210–405 KB each). PNG originals kept in `raw/footage/image-generation/` (gitignored).

## [2026-09-26] media | Generated stills on every page
- 117 stills generated in ChatGPT (one style line, one page at a time) and wired into cards, steps, bands, index
  and strip cards, blog covers and a research cover; diagram slots became real-world photographs (owner: "everything
  in this website is about the real world and real people"). See media-brief.md §0.
- Added `image` fields to section bands, product visit bands, research/blog covers, home product panels, the home
  careers band and AgentsFlow nodes; product "Built on" cards reuse capability stills and research covers.
- 7 left pending after the ChatGPT Plus image limit (listed in media-brief.md §0). Must-be-real slots (app UI,
  site captures, team) stay labelled. typecheck, lint and build pass.

## [2026-09-26] media | Every page carries images (banners excepted)
- Filled the remaining placeholders: real cosmonus.com captures for the website slots; real-world photographs for
  StayOnMap/Happenous UI slots (stayonmap.com had no live listings to capture; Happenous is unbuilt); stand-in
  reuses for the 7 generations blocked by the ChatGPT limit. Full mapping in media-brief.md §0.
- Row thumbnails now take `image`; `pageThumb(href)` in lib/media.ts supplies the linked page's picture.
- Scan of 29 routes: no `[ … ]` placeholder left, all 132 image URLs 200. typecheck, lint, build pass.

## [2026-09-27] media | Last 7 stills in; no stand-ins left
- Generated the 7 stills the ChatGPT limit had blocked (same style line, one chat): Systems step 3 and band, and
  the System One, Prompt, Context, Loop and Harness blog covers. Wired into `content/capabilities.ts` and
  `content/blog.ts` with alt text from the manifest; the stand-in reuses are gone. 1536×1024 JPG q84, 157–253 KB.
- Must-be-real slots (StayOnMap/Happenous UI, careers team photo) still carry photographs until real captures exist.

## [2026-09-27] media | Banner stills; premium, content-matched imagery (part 1)
- Owner: pages without a film get a still banner. Web, Product, Happenous, Intelligence, Spatial, Trust Score,
  Agents, Workflow, Automation, Experiments, Systems and Contact now carry `banner.jpg` (`hero.image` /
  `heroImage` / Contact page); a still behind the title takes the dark hero treatment.
- Owner: stills all looked alike and should match their own page. New minimal style line, light and palette set
  per image. Automation redone as machines only; Spatial as places and maps; StayOnMap visit band given its own
  still. Agents-section index card for Automation now shows the Automation page's own picture.

## [2026-09-27] media | Premium, content-matched imagery (part 2)
- Redid the look-alike "wooden desk at golden hour" stills: Agents section, Workflow, Experiments, Systems
  (3), Intelligence steps, Trust Score (4) and home "How an agent works" — one subject each, own light and palette.
- Ten slots that borrowed another page's photo got their own (Web, Trust Score, StayOnMap, Happenous, a research
  cover). Alt text rewritten to match every new picture. Blog, Studio, About and Careers stills are unchanged.

## [2026-09-27] media | Blog covers in the minimal style
- All ten blog covers regenerated with the same metaphors (typewriter, clustered objects, drawers, marked book,
  one socket, toggle switch, two cards, packed pouch, three bowls, prepped kitchen), each with its own light and
  palette; alt text rewritten to match.

## [2026-09-27] feature | Studio tabs auto-advance and read as switchable; Animation stills
- Home Studio tabs now advance every 6 s while on screen (pause on hover/focus, none under reduced motion), with a
  progress rule under each tab and a → hover cue. JS timer, not animationend (Chrome defers animation events in
  unpainted tabs).
- Animation page stills and band redone (card sequence, pendulum, cut film frame, a score ring on a screen); the
  home Animation tab and Studio index card show a night route of light (`home/studio-animation.jpg`, PNG removed).

## [2026-09-27] perf | Stills re-encoded from originals
- 148 JPGs re-encoded from their PNG originals at q78 progressive (was q84): 31.1 MB → 25.8 MB, same 1536×1024.
  SSIM drop ≈0.005 on samples, invisible after next/image's AVIF/WebP. Three stills without an original
  (two captures, one cover) left untouched to avoid a second JPEG pass.

## [2026-09-27] design | Brand-coloured product links; agent steps on the moving mesh
- Home "Open stayonmap.com" / "See happenous.com" buttons now fill with each product's colour (a shade deeper
  than the swatch for AA) and carry an arrow; new `stayonmap` / `happenous` ButtonLink variants.
- "How an agent works" moved off the grey panel onto the Agents band's Cosmonus mesh, on a livelier loop
  (`MeshBackdrop lively`), with white copy and step rail.

## [2026-09-28] design | Styled dropdown on the contact form; light mesh bands
- Contact Topic field: the native <select> (its open list is drawn by the OS, blue on Windows) replaced by
  `components/ui/Select.tsx`, an ARIA listbox styled like the site (white card, shadow-menu, soft hover row, the
  accent dot on the chosen topic). Keyboard: arrows, Home/End, type-ahead, Enter/Space, Escape, Tab; outside click
  closes. `?topic=` still pre-selects.
- "How an agent works" and every page's closing Band moved onto a pale drifting mesh (`MeshBackdrop pale lively`,
  palettes in `components/ui/mesh.ts`); the StayOnMap and Happenous bands use their own light green / orange and
  brand-coloured buttons (`Band brand=`).

## [2026-09-28] content | Product pages rewritten from the product repositories
- StayOnMap and Happenous copy now comes from ~/Desktop/StayOnMap and ~/Desktop/happenous (see content.md "Product
  sources"). New sections: StayOnMap "Why it exists" story and neighbourhood facts; Happenous joining/hosting split,
  "What stays with you", safety, and a fuller FAQ (7 questions; StayOnMap now 8).
- Corrected StayOnMap claims the code does not support: "twelve live signals" (twelve review ratings), opt-in fraud
  agent (AI off in production), decision trace (none), "admins can't read chats" (staff may review them).
- Parent story on home, menu, Product index and About: StayOnMap helps people find their home; Happenous helps people
  stay connected with the activities they love. Happenous remains pre-launch in every sentence.

## [2026-09-28] design | Happenous page drawn in Happenous's own UI
- Owner: bring the Happenous website's components onto the Happenous page instead of images. New
  `components/happenous/` ports the pieces from ~/Desktop/happenous/apps/web (hero world map + phone showing the
  Happening tab, Activity cards, check-in card, Host composer, safety tiles, closing statement) as React, with the
  Happenous tokens, Outfit/Inter and Lucide icons, all scoped under `.hx` so nothing leaks into the rest of the site.
- No photographs on the page any more, and none of the Happenous site's Unsplash/Pexels photos were copied (no stock
  imagery rule): covers are the category's colour and icon, as the app draws a card with no photo. Every drawn
  Activity and person is an example and the page says so.
- Happenous orange here is #FC4C02, the current value in happenous/design/tokens (owner changed it there on
  2026-09-27); the site-wide `--color-happenous` is still #e8421a and should be confirmed.

## [2026-09-28] design | StayOnMap page drawn in StayOnMap's own UI
- Same treatment as Happenous. New `components/stayonmap/` draws the app's pieces from ~/Desktop/StayOnMap/frontend:
  the map with type-coloured price pills and clusters (useMapPins.js), search bar and filter chips, PropertyCard,
  TrustBadge, the StayScore widget with a risk level, neighbourhood FactRows with Measured/Calculated/Estimated chips,
  the visit day/time picker, and the tenant–owner chat ending in a rental agreement to sign. Jade palette and Plus
  Jakarta Sans, scoped under `.sx`.
- Hero, "What makes it different", the three steps, neighbourhood, trust and the closing band are now drawings; no
  photographs remain on the page except the "More in Product" card. Every drawing carries an "Example" label —
  prices, the listing, "Ravi" and the facts are illustrative, not live data.
- `components/product/Explainer.tsx` and `Points.tsx` are no longer used by any page.

## [2026-09-30] feature | anime.js entrance motion
- Added `animejs` v4 and `components/ui/Anime.tsx` (`Reveal`, `RiseWords`): word-by-word hero titles, staggered
  section heads and home card rows, stroke-drawn Intelligence icons. Once per element, on scroll into view.
- Start states keyed on `html.anime`, set by `lib/anime-boot.ts` in the root layout; off under reduced motion.
- Details in design-system.md §Motion.

## [2026-09-30] fix | anime.js text vanishing after its fade-in
- `utils.cleanInlineStyles` restores the inline styles present when a tween starts; the `utils.set({opacity: 0})`
  before it meant faded-in text went back to invisible. The CSS start state now holds the hidden state and the
  element is marked done in `onComplete`, before the clean-up.

## [2026-09-30] feature | Happenous closing statement animated; "Let's go do something."
- Copy corrected (owner): "Go do something." → "Let's go do something." (`content/products.ts`, `close.loud`).
- `components/happenous/Statement.tsx`: anime.js timeline — quiet line rises word by word in ink, the call to act
  rises while the quiet line dims to grey, "something." springs in in the brand colour. Once, on view; static under
  reduced motion. Screen-reader sentence unchanged (sr-only copy in `Close`).

## [2026-09-30] fix | Word-rise masks shaved letter edges
- Masks clipped round letters (S, O) past cap height/baseline and edges pulled out by negative tracking. Shared
  `.anime-mask` (globals.css) is now padded on every side with cancelling margins, and stops clipping once the
  element settles (`data-anime-settled`). Words start at 140% so the deeper padding still hides them.

## [2026-11-19] content | Happenous is live
- Owner: Happenous has launched. The page, FAQ and closing section now say it is live on Google Play in twenty
  Indian cities (the list happenous.com gives), with iPhone coming soon. The hero's primary button and the closing
  action go to the Play listing (`content/products.ts`).
- "In build" / "not open yet" removed from the menu blurb (`lib/site.ts`), home card (`app/page.tsx`), Product index
  and About (`content/sections.ts`, `content/company.ts`). content.md and open-questions.md updated.

## [2026-11-19] seo | Descriptive titles, unique descriptions, the product family in JSON-LD
- 21 titles were 14–23 characters ("Web — Cosmonus"); each now says what the page is for, inside 60. New optional
  `metaTitle` on capabilities keeps the visible page name short (`components/capability/CapabilityPage.tsx`).
- Company had About's description; Happenous's was 182 characters. Both fixed.
- `lib/seo.ts`: StayOnMap and Happenous as `subOrganization` of Cosmonus. Details in seo.md.

## [2026-11-19] content | Product company, not a studio for hire
- Studio left the header and footer (pages kept, linked from Company); products follow the hero; hero CTAs Explore products / About Cosmonus.
- Status labels on products, Intelligence and Agents (Live, Live in StayOnMap, Research, Experiments); bands that asked for client briefs now point to products or research.
- Contact topics: General, Partnership, Press, Product help, Careers. Careers CTA says Introduce yourself. Line endings normalised (.gitattributes).

## [2026-11-20] content | Happenous buttons go straight to Google Play, tagged by placement
- Home card: "See happenous.com" → "Get it on Google Play". One tap to the store instead of two.
- Every Happenous Play link carries a UTM `referrer` (`utm_source=cosmonus.com`, campaign = placement) via
  `happenousOnPlay()` in `lib/site.ts`, so Play Console's store listing acquisition shows installs from this site.
- Verified: typecheck, lint, build; the built home and Happenous pages carry the three tagged links. Not checked in a browser.

## [2026-12-31] content | Studio offers services to brands
- /studio rebuilt (no longer `SectionPage`): three detailed services — product photography, AI animated video,
  content creation — each with "What you get" and "Good for", plus how a project runs, the practice pages, an FAQ and
  a band to `/contact?topic=studio`. Copy in `content/studio.ts`; `studio` removed from `content/sections.ts`.
- New contact topic "Studio: photography, video or content"; Company menu and studio menu blurbs updated.
- typecheck and lint pass; `next build --webpack` passes. Turbopack `next build` fails fetching Plus Jakarta Sans
  (StayOnMap) from Google Fonts here, unrelated to this change.

## [2026-12-31] design | Studio redesigned as a dark, cinematic page
- Owner: "give a whole new dimension … as a best creative studio with AI". /studio is now the one dark page:
  full-height film hero with a cycling services line, a two-row drifting reel of our own work, a scroll-lit
  manifesto, giant hover service list (pointer-following preview), sticky stacked service cards, a five-stage
  "AI for range, people for taste" pipeline, one film in 16:9 / 9:16 / 1:1, practice links, dark FAQ, mesh CTA.
- Components in `components/studio/`; copy in `content/studio.ts`; marquee/sweep keyframes + white focus ring
  (`.studio-dark`) in globals.css. Deliberate departure from the neutral palette: blue/violet mesh tones appear
  as gradients on this page only.
- Header goes dark on /studio (`dark` in `components/site/Header.tsx`): solid `bg-footer` bar, white logo and
  labels, white Contact button, so bar and page read as one surface. Every other page keeps the white bar.

## [2026-12-31] design | Studio: reel removed, content image changed
- Owner: the two-row image reel had unwanted images — removed (`components/studio/Reel.tsx`, its copy and CSS).
- "Content creation" card now uses `/media/video/poster.avif` (figure in a magenta coat, white studio) instead of
  the city-corners grid.

## [2026-12-31] media | Studio uses the owner's own photographs
- Six owner photos (corn on a clay stove, burger, three portraits, a lit restaurant sign) → web copies in
  `public/media/photography/` (2400px, ~200–300 KB); originals moved to `raw/footage/photography/`.
- Used in a new "Shot by us." bento gallery (`components/studio/Gallery.tsx`), the Product photography card (corn +
  burger) and the Content creation card (three-frame collage); also the hover previews in the service list.
- Third-party marks are visible (a Superdry hoodie, a "Bombay Talkies" sign); copy does not present them as clients.

## [2026-12-31] content | Studio: carousels, technical copy, one use per asset
- Owner: add image and video carousels; one lifestyle image; portraits stay portrait; replace "Good for" with
  technical craft (shutter speed, blur, golden hour); no image or video repeated anywhere on the page.
- `components/studio/Carousel.tsx` (scroll-snap track, prev/next, counter; slides keep their own aspect ratio).
  "Every frame has a setting." = 4 photos with real EXIF; "Moving pictures." = 4 generated clips with ffprobe specs.
- Exposure data read from the originals' EXIF (Sony α6700, Sigma 18–50 mm f/2.8, manual, no flash). Service
  cards: "Good for" → "Technique"; photography card = corn (1/4 s), content card = park sunbeam (17:52).
- Removed the bento gallery and the service-list hover previews (both repeated images). Formats now uses three
  different clips (skate 16:9, skier 9:16, cyclist 1:1). The Red Bull spec clip is left out (third-party brand).
- Owner: removed the "Motion blur" slide (street portrait) from the photo carousel; the photo is no longer used on /studio.
- Carousel: added scroll-padding matching the track padding (and arrow scrolling relative to the first slide), so the first slide keeps its left margin instead of snapping to the screen edge.

## [2026-12-31] media | Studio: glass product shot, photographer with camera
- Owner added photos: DSC02485 (glass on a café table) is now the Product photography card; corn moves to the photo
  carousel. DSC02685/02686 (owner photographing into a mirror) form a new "Behind the lens" section after the
  manifesto (`components/studio/BehindLens.tsx`). Web copies in `public/media/photography/`; originals (and unused
  02687/02688) in `raw/footage/photography/`. EXIF: glass 1/30 s f/2.8 ISO 4000 27 mm; mirror 1/100 s f/2.8 ISO 1250 75 mm.

## [2026-12-31] content | Studio theme: the studio of the future, with a human touch
- Owner: the theme is AI with a human touch, not "shot by a person only". "Behind the lens" now reads "The studio of
  the future. With a human touch."
- Content creation card retitled "Content creation." with content-focused technique; its media is the Happenous
  Android launch film (vertical, from Desktop/Happenous marketing assets → `public/media/happenous/launch-vertical.mp4`,
  720p 30 fps, silent, 1.7 MB), shown whole on white. The park sunbeam photo is no longer used on /studio.
- Owner: service cards had too much text. Each is now one sentence plus three short items per list (What you get / Technique).

## [2027-01-01] feature | Voice agent with a particle orb
- New `components/voice-agent/`, `lib/agent/`, `app/api/agent/route.ts`, `content/voice-agent.ts`: a full-size stage on
  home (`#speak`, after Products) and a floating assistant on every page, sharing one conversation. Details in voice-agent.md.
- Raw WebGL2, no new dependency. Gemini free tier behind a server endpoint; browser speech in and out; typing as fallback.
- Fixed the same day: Firefox listened but never answered; speech the browser cannot transcribe now goes to Gemini as audio.
- Owner: a woman's voice, right pronunciation, more human. Gemini speech (Sulafat) replaces the browser voice, with a pronunciation list
  and a friendlier prompt; `public/media/voice-agent/greeting.mp3` is recorded by `scripts/record-greeting.mts`.
- Owner: too much content and space. Stage cut from up to 860px to 580px, lead text removed, typing and transcript merged, shorter answers.
- Fixed a loud burst at the end of the greeting (WAV metadata recorded as sound). The player now runs at the voice's own rate and fades every ending.
- Owner: the voice kept changing. Free quotas ran out one by one and each model sounds different; a conversation now keeps one voice.
- Privacy page gained "The voice assistant" and a new date: the site now sends conversation text to Google.

## [2027-01-01] build | Website rebuild, first push for review (branch `monochrome-rebuild`)
- Owner's brief: three divisions (Products, Services, Studio), dark monochrome design, every page rebuilt. Home comes first for review; the other pages are in place but not yet reviewed in detail.
- New: `/services` and its three pages, `/studio/photography`, `/studio/content`, a WebGL2 point-cloud city as the home hero. Old section addresses redirect in `next.config.ts`.
- This supersedes the 2026-11-19 "never sell services" rule. The other wiki pages still describe the old design until the rebuild is finished.

## [2027-01-01] design | No white panels; every page reviewed
- Owner: StayOnMap and other elements looked white on the dark site. Both products' drawings are now dark; a light research cover and the white film on `/studio` were replaced.
- Less empty space between sections, one duplicate drawing and one duplicate photo removed. `framer-motion` and `animejs` uninstalled.
- Voice: phones now fall back to our own recording and answer; a silent microphone says so. Wiki pages rewritten for the new site.

## [2027-01-01] design | Three home cards and one grid for every page
- Home: StayOnMap, Happenous and the assistant are three equal cards; the separate "Speak with Cosmonus" section is removed.
- "What we are still working out" moved from home to `/product/stayonmap`.
- Every page moved onto three shared lines (see design-system.md, Alignment). New blocks: `Side`, `LinkRows`; new utilities: `thirds`, `pairs`, `t-side`.
- The drawn phone's floating labels (`HappenousWorld`) were removed with the old layouts.

## [2027-01-01] design | Product cards show the products
- `/product`: the two generated photographs are replaced by the drawn StayOnMap map with its StayScore and the Happenous phone with its check-in.

## [2027-01-01] design | No generated photographs on home, Happenous or Services
- Replaced by drawn products, real code from this site and the live orb (`components/services/Art.tsx`, `OrbPicture`); the careers picture on home and the robot arm on Intelligence are now type only.
- Kept: the Studio's work, and the owner's own film on `/services/development`.

## [2027-01-01] design | Solutions, brand-coloured buttons, and intelligence in both products
- Services is now Solutions everywhere, at `/solutions`; `/services` redirects. Each offering says what it covers and when it suits.
- Buttons: Cosmonus violet, StayOnMap green, Happenous orange.
- New: "For You, and why" on Happenous, "At work in both our products" and "A rule, a model or a person?" on Intelligence, a Happenous example on Design and Development.
- StayOnMap page has no photographs left.

## [2027-01-01] design | Studio pages rebuilt around the work; Happenous map header and city strip
- Studio: showreel, edge-to-edge photographs and films, shot-by-shot breakdown, a calendar of pictures. "Interior, practical light" was really an animated haircut: renamed.
- Happenous: dark map behind the header, and the twenty cities on a moving orange strip in place of the old list.

## [2027-01-01] design | One motion system, lighter buttons, and a whole AI card
- Motion across the site from one script and CSS: see design-system, Motion. New: LiveMap, PhoneDemo, Decide, Flow, People.
- All buttons 16px medium. The AI card is one ground, with the orb's light fading into its words. Solutions' offerings open and close.
- Selected work on the home page is photographs only.

## [2027-01-01] feature | A simple contact form that sends, and a black ground for the orb
- /contact is four fields: name, email, phone (optional), message. The seven topic buttons are gone; the link's `?topic=` sets the subject.
- `/api/contact` sends through Resend (the old site's settings). Limits, a hidden field for scripts, same-site only. Privacy page updated.
- The orb sits on black everywhere.
- Home: Products, Solutions and Studio moved below the product cards as three large names with a picture that follows the pointer (`components/home/Divisions.tsx`).
- Happenous header: the earlier photograph is back in place of the drawn map, at the owner's request.

## [2027-01-01] design | Ask Cosmonus AI, reworked
- The orb lights the whole card; the description is replaced by two questions to tap and one field for typing or talking.

## [2027-01-01] design | Photography: "What you receive" shows one photograph cut four ways
- The burger photograph as a banner, shop listing, post and story, with the three kinds of picture under it.
- The park portrait replaces the street one (`portrait-street.jpg` is no longer used), with its own camera settings.
- The glass takes the burger's place in the roll. "When the place does not exist" and its three generated pictures are gone; one real
  photograph, the sea at dusk (`sea-dusk-wide.jpg`, from DSC03559), fills the width instead (owner: real image). The camera's clock had the wrong year: never show dates.

## [2027-01-01] design | Home ends in the city it began with
- "Let's build something meaningful": the city of light (`City arrive`) comes down to street level and is built as it is reached. Four topic
  links became two buttons and the email address. The city's plan is worked out once and used twice.

## [2027-01-01] feature | The contact form asks what someone needs; Photography ends with the camera on you
- /contact: ten choices (as many as apply), a message, and for projects when, budget and a link; company joins phone as optional. Budget is
  written in, not picked: no price levels have been given. Only message, name and email are required.
- "Show people the real thing": `FocusPull` with the photographer (`photographer.jpg`, from DSC02687).

## [2027-01-01] design | Content creation rebuilt around the work; clearer contact fields
- /studio/content: a wall of tall films and photographs, the launch film on a phone with chapters (`LaunchFilm`), and the example month as one
  row of large pictures under its 28 days (`MonthReel`). The old calendar loaded 130px thumbnails into taller boxes, and its empty days read
  as broken images. `sport-cycling-offroad.mp4` shows a real drink can: never use it.
- /contact: label and an example inside each box, a star on what is needed.

## [2027-01-01] feature | Search and AI search
- Titles and descriptions on the commercial pages use the words people search; questions and answers on About, Solutions and Studio pages; visible breadcrumbs.
- Structured data for services, both apps, photographs and the launch film. `/llms.txt`, an honest sitemap, a useful 404, and tagged StayOnMap links.
- Research and plans in `wiki/seo/`. No analytics were added. "Solutions" keeps its name; the brief called it Services.

## [2027-01-01] feature | Chennai, no AI training, and Google Analytics with consent
- The site says Cosmonus is based in Chennai and works with companies anywhere (owner), in copy, titles and data.
- `robots.txt` and the Terms refuse AI training; AI search stays open. Google Analytics is built, loads only after Allow, and waits for `NEXT_PUBLIC_GA_ID`.

## [2027-01-01] design | Every page ends in its own scene; sharper films; hover pictures; logo
- `Closing` takes a `scene`: fourteen point-cloud scenes on one engine, from runners and cyclists to contour hills. Content creation's dancer photograph gave way to the ride.
- Films rebuilt from masters found in git history, AV1 with an H.264 fallback. See `media-brief.md`.
- Home, Products / Solutions / Studio: each picture now shows what its name means, and Studio shows our photographer.
- The logo goes back to the top when you are already on the home page (`HomeLink`).

## [2027-01-01] design | Solid runners and riders in real places; 4K films and pictures
- Owner: the running and cycling scenes did not look good. Bodies rebuilt with proper anatomy, light and occlusion; the run is on Chennai's beach, the ride on a mountain road.
- Photographs exported again at 4K from the originals; films and generated stills enhanced to 4K. See `media-brief.md`.

## [2027-01-01] design | Products, StayOnMap, Happenous and the founder, from the owner's brief
- Products: two full-width chapters, no comparison table. StayOnMap: a real map of Chennai to drag, five steps on real screens, fraud checks drawn, 47 cities plotted. Happenous: people doing things together, no running; Hosts, Crews and Buddies on real screens; twenty cities plotted.
- About: a section on the founder with their own portrait. Profiles are the ones linked from srigokulkrishnan.com, except LinkedIn, whose address the owner gave; also in the Organization data.
- The Happenous scene is now people walking on the beach (`meet`), and every drawn map is real Chennai. Unused drawings and copy removed.

## [2027-01-01] fix | StayOnMap's neighbourhood and map screens
- Both were browser captures cut off mid-page under the phone's corners. Captured again from the live app, starting on a whole card, with the phone's status bar and home bar drawn round them.

## [2027-01-01] design | A real map under the cities
- Owner: "add maps here, a small dot is enough". StayOnMap's 47 cities and Happenous's twenty now sit on a map of India as small dots.

## [2027-01-01] design | A new Happenous header
- Owner: "happenous header doesn't look nice". The beach shack, brown slab and cropped phone gave way to friends at a card game fading out of the black page, two-line headline, and the whole app beside them. The phone follows the photograph's width so it never covers a face.
- `CityStrip` is slimmer. In "doing", the beach photograph takes the card game's place, so no picture repeats on the page.

## [2027-01-01] design | New scenes: flow instead of figures
- Owner: "i still dont like the clumsy particle animation", and Contact had none. Seven scenes replaced: StayOnMap (real Chennai streets at night, `public/media/maps/chennai-streets.bin`), Products (two ribbons), Happenous (lights that find each other), Design (one changing form), Intelligence (scattered to sorted), Content (a beat in water), Careers (a flock). Contact opens with threads meeting beside its headline.
- Engine: `fine`, `focus`, `hue` and `middle`. The walker and rider are gone from `figures.ts`.

## [2027-01-01] design | A simpler home skyline
- Owner: "homepage particle can you simplify". The city lost its street grid, floors, trees, river and traffic. What is left is a skyline, at the top and the end of the page.

## [2027-01-01] design | Two scenes on the home page
- Owner: "top give me a different particle, bottom give me a different one". The skyline is gone: the page opens on Earth at night and ends on a ring of threads.
- Then: "below particle can be related to space". The ring of threads became Saturn.

## [2027-01-01] design | A light look
- Owner: "add a light variation too for the site". Every page now has a light version behind a button in the header, the phone menu and the footer. Dark stays the default and is unchanged.
- Scenes and maps are inverted in light; films and photographs with words on them stay dark; the product drawings use the apps' real light colours. The privacy page says the browser remembers the choice.

## [2027-01-01] design | Two spacecraft on the home page
- Owner: "left side of the globe is kinda empty, I would like to add rockets or space ship flying over". A crewed capsule and a rounded spaceplane fly one loop: out from behind the Earth, across the open left side, in front of it and round.
- `components/scenes/craft.ts`: solid, lit shapes, not points, through the engine's new `extra`. A plain rocket was tried first and read as a missile over real countries.

## [2027-01-01] design | The light look removed
- Owner: "remove the light mode, it doesn't look good at all". The button, the second set of colours and the privacy line are gone; it never went live. The spacecraft stay.

## [2027-01-01] design | New typefaces: Bricolage Grotesque and Instrument Sans
- Owner picked this pair ("option one", for Cosmonus). Headlines are Bricolage Grotesque 700, everything else Instrument Sans; Host Grotesk is gone. Logo and the products' own interfaces unchanged.
- `--font-display` / `--font-sans` in `app/globals.css`, loaded in `app/layout.tsx`. Small headings are spaced a little wider than before, because bold sets tighter.
