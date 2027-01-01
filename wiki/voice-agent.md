# Voice agent

An AI assistant visitors can talk or type to, shown as an orb of light particles. On home as a card (`AgentCard`,
`#speak`), compact in the corner of every page (`AgentDock`). Both show the same conversation; the dock steps aside while
the card is on screen.

## Set up
1. Sign in at https://aistudio.google.com/apikey, choose **Create API key** and copy it. No card is needed for the free tier.
2. Locally: add `GEMINI_API_KEY=...` to `.env.local` and restart `npm run dev`.
3. Live: Vercel → project `cosmonus` → Settings → Environment Variables → add `GEMINI_API_KEY` for Production and Preview,
   mark it Sensitive, then redeploy. Never prefix it with `NEXT_PUBLIC_`.
4. Recommended: Vercel → Firewall → add a rate-limit rule for paths starting with `/api/agent`, e.g. 20 requests a minute per IP. The
   limits in the code are per server instance; this rule counts across all of them.

The microphone needs HTTPS or `localhost`. Your quota for each model: https://aistudio.google.com/rate-limit.
**Leave billing off** on the key's Google project to stay on the free tier, where running out means "try again" and never a bill.

| Variable | Default | |
| --- | --- | --- |
| `GEMINI_API_KEY` | none | Required. Without it the agent says it is not connected and points to Contact |
| `GEMINI_MODEL` | `gemini-3.5-flash-lite,gemini-3.8-flash` | Tried in order; the second covers the first when it is out of quota |
| `AGENT_LIMIT_PER_MINUTE` / `_PER_DAY` | 10 / 80 | Per visitor |
| `AGENT_LIMIT_SITE_PER_DAY` | 450 | Everyone together |

## How it works
- `lib/agent/knowledge.ts` builds what the agent knows from `content/*.ts`, so editing a page's copy teaches the agent on
  the next deploy. `lib/agent/prompt.ts` holds personality and rules. Interface words: `content/voice-agent.ts`.
- `app/api/agent/route.ts`: same-origin only, size and length caps, rate limits, model fallback, streamed plain text.
- `agent.ts`: the conversation (idle → listening → thinking → speaking), with no React in it. `speech.ts`: microphone,
  recognition, voice. `orb-engine.ts`: WebGL2 particles and bloom. `Orb.tsx` works alone: `<Orb signal={…} size="full|compact|mini" />`
  on something dark.
- The answer is spoken sentence by sentence as it streams. Interrupting cuts the transcript, and what Gemini
  remembers, to what was actually said.
- The orb draws only on screen, uses fewer particles on phones, lowers its own quality if frames run long, and calms down
  under reduced motion.

## Look (owner, 2027-01-01: less content, less space, more appealing)
- The orb leads. Before a conversation: one line, one button, a quiet "Type". During it: mute, main action, chat, end. No lead
  paragraph and a one-line note; the full explanation lives on the Privacy page.
- The home card (2027-01-01): the orb's light fills the whole card; two questions to tap (`card.questions`), and `AskBar`, one field whose
  round button talks, or sends once something is typed. The dock keeps the two buttons.
- The card takes the height of the two product cards beside it. Typing and transcript open as one "Chat" panel over the card.
- Page buttons appear only after a sentence has been said, so words never sit on the orb. Spoken answers aim for about 25 words.

## Voice and pronunciation
- Answers are spoken by Gemini's **Sulafat**, a warm woman's voice (`app/api/agent/voice/route.ts`), streamed as real audio, so the orb
  moves to the sound itself. Change it with `GEMINI_VOICE`. Backup: the best woman's voice on the device (`pickVoice` in `speech.ts`).
- **A word said wrong?** Add a line to `pronunciation` in `content/voice-agent.ts`: how it is written, then how it should sound. It
  affects speech only. "StayOnMap" was being said "Stayon, map" and "Happenous" came out as "happiness" before this list.
- The greeting is a recording (instant, no quota). After changing the greeting, the list or the voice, run
  `node --env-file=.env.local scripts/record-greeting.mts` (needs ffmpeg).
- Never play a WAV from Gemini by skipping 44 bytes: it carries extra blocks after the sound, heard as a loud burst at the end. That was the
  "crash" in the first greeting. Live answers are raw PCM and only `audio/l16` parts are passed on.
- One conversation, one voice: it keeps the model it started with (`X-Voice`). If that runs out it changes once, to the device's voice.
- **Cost with billing on** (Google's prices from 2027-01-01): voice $0.0045 per 10 s with `gemini-3.8-flash-tts` ($0.003 with Lite); text
  $0.30 in and $2.50 out per million tokens with `gemini-3.5-flash-lite`. About $0.008 an answer. Then set `GEMINI_VOICE_MODEL=gemini-3.8-flash-tts`
  so every visitor hears the same voice, and update the Privacy page (paid content is not used to improve Google's products).
- Replies are signed, and the voice endpoint speaks only signed text, so nobody can spend the quota on their own words.
- How it talks (contractions, everyday words, short turns) is set at the top of `lib/agent/prompt.ts`, with sample exchanges at the end.

## Where it lives (owner, 2027-01-01)
The third card beside StayOnMap and Happenous on the home page (`components/voice-agent/AgentCard.tsx`, still `#speak`), and the
floating orb on every page, which steps aside while the card is on screen. The full-width "Speak with Cosmonus" section is gone.

## Hearing (2027-01-01)
- Computers: the browser's recognition and our own recording run together; whichever has words answers.
- Phones let one thing use the microphone, so recognition goes first, alone. If it returns nothing, `takeOver()` opens our own
  recording and Gemini does the hearing. Before this, phones closed without a word.
- No sound at all from the microphone for 2.5 s, or two quiet stretches, now ends with a message instead of silence.
- Tested in Edge with recorded speech on phone and desktop profiles. Not yet tried on a real iPhone or Android phone.

## Limits worth knowing
- **With the backup voice, the orb follows word timing, not sound.** Browsers do not expose the audio of their built-in voices, so each word the
  browser reports becomes one pulse per syllable (paced from the text when a voice reports none).
- **Listening uses real frequencies on computers only.** On phones speech recognition needs the microphone to itself, so the orb
  follows when speech is heard instead.
- **Firefox (162) offers speech recognition but never answers**, and Edge sometimes returns empty words. So `utterance.ts` also
  follows the microphone, notices when the visitor stops, and if the browser gave no words sends Gemini the recording (WAV, up
  to 20 s). Gemini returns what it heard and the answer in one reply (`HEARD:` line), so it still costs one request.
- **The natural voice is free for very few answers.** Google's own errors (2027-01-01) say 10 a day for `gemini-3.8-flash-tts` and 10 a day
  for `gemini-3.8-flash-lite-tts` (3 a minute); `gemini-3.1-flash-tts-preview` has its own allowance, size not seen. Each spoken answer uses one request; when
  all three speech models run out, answers switch to the device's own woman's voice, which sounds more robotic.
- **Gemini Live was considered and left out** (2027-01-01): `gemini-live-1` allows 20 free requests a day, too few for a public site.
- On the free tier Google may use conversations to improve its products. The interface and the Privacy page both say so;
  if billing is turned on, revisit that wording.

## What it may say
It follows content.md: no invented facts, prices or timelines, and research is called research. "Intelligence engineering",
"reasoning engines", "knowledge systems", "distributed systems", "forecasting" and "data integration" are not on the site, so
it explains the idea and says the site does not list it as something we offer. To change that, publish the page first.
