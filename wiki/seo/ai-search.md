# Being found and quoted by AI search

Read from the official pages on 2027-01-01. Check them again before changing `app/robots.ts`.

## What actually matters
- **Google says AI Overviews and AI Mode need nothing special.** Ordinary indexing and useful pages are what count. Structured data is
  not required for them, and Google Search ignores llms.txt: it neither helps nor harms.
  ([Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide))
- So the work is: one clear company, facts that agree everywhere, and direct answers in the page's own HTML.

## Who visits, and why

| Crawler | Purpose | Follows robots.txt | Today |
| --- | --- | --- | --- |
| Googlebot | Search, AI Overviews, AI Mode | Yes | Allowed |
| Google-Extended | Setting for Gemini training and grounding, not a crawler | Yes | Allowed |
| Bingbot | Bing and Copilot | Yes | Allowed |
| OAI-SearchBot | ChatGPT search results | Yes | Allowed |
| ChatGPT-User | A person asked ChatGPT to open a page | May not | Allowed |
| GPTBot | OpenAI model training | Yes | Allowed |
| PerplexityBot | Perplexity results, not training | Yes | Allowed |
| Perplexity-User | A person asked Perplexity | Generally not | Allowed |
| Claude-SearchBot, Claude-User | Claude search, and a person asking | Yes | Allowed |
| ClaudeBot | Anthropic model training | Yes | Allowed |

Sources: [OpenAI](https://developers.openai.com/api/docs/bots.md), [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers.md),
[Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler).

**Training is the owner's choice.** It has always been allowed here, and that has not changed. To refuse it and stay in AI search, disallow `GPTBot`, `ClaudeBot` and
`Google-Extended` only. Never block `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot` or Googlebot, or `/_next/`, which the pages need to render.

## One company, stated the same way
- Use this sentence: "Cosmonus is an independent Indian technology company." Legal name Cosmonus Pvt Ltd; founder Sri Gokul Krishnan; www.cosmonus.com.
- In the data: `Organization` (`#organization`) has Cosmonus Studio (`#studio`) as a department and StayOnMap and Happenous under it. Services, apps, posts and films
  all point to those ids.
- Every outside profile should use the same name, sentence and link (owner-actions.md).

## Where the answers are
`/company/about` answers nine questions: what Cosmonus is, builds and offers, each product, the Studio, what is live, and how to work with us. Each commercial page answers
its own. They are plain HTML inside `<details>`, readable without script. `FAQPage` data stays, though Google stopped showing FAQ results in 2026: it is harmless.

`/llms.txt` is built from the same copy, so it cannot go out of date. It is a convenience for tools that look for one.

## Structured data rules
- Only what the page shows. No ratings, reviews, prices for work, areas served or awards: we have none to state.
- Google shows an app result only with a rating. We have none, so we do not expect one. Never invent it.
- `Article` data on research notes has no date because we do not know them.

## Check every month
Ask ChatGPT, Gemini, Perplexity and Copilot: "What is Cosmonus?", "What is StayOnMap?", "What is Happenous?", "Who made Happenous?". Note whether we are named, whether it is
right and which page is cited. Correct a wrong answer at its source page.
