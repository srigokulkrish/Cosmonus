import { voiceAgent } from "@/content/voice-agent";
import { menus } from "@/lib/site";
import type { OrbSignal } from "./orb-engine";
import { NaturalVoice } from "./natural-voice";
import { Microphone, recognitionClass, sharesMicrophone, Speaker, type Recognition } from "./speech";
import type { Utterance } from "./utterance";

/** The conversation itself: one instance per page, shared by the full-size stage and the floating assistant. */

export type Status = "idle" | "connecting" | "listening" | "thinking" | "speaking";
export type PageLink = { href: string; name: string };
export type Message = { id: number; role: "user" | "model"; text: string; links: PageLink[] };

export type Snapshot = {
  status: Status;
  messages: Message[];
  /** What the visitor is saying (while listening) or the sentence being spoken (while speaking). */
  caption: string;
  /** Something the visitor should know: no microphone, a limit, a lost connection. */
  notice: string;
  muted: boolean;
  /** False once speech input has proved unavailable, so the interface leads with typing. */
  canListen: boolean;
};

export const MAX_INPUT = 600;

const PAGES = new Map<string, string>([
  ...menus.flatMap((m) => [[m.href, m.label] as const, ...m.links.map((l) => [l.href, l.name] as const)]),
  // Research areas are not in the menus. Named here rather than imported: their copy would come with them.
  ["/intelligence/spatial", "Spatial Intelligence"],
  ["/intelligence/trust-score", "Trust Score"],
  ["/agents/workflow", "Workflow Agents"],
  ["/agents/automation", "Automation"],
  ["/agents/experiments", "Experiments"],
  ["/agents/systems", "Intelligent Systems"],
  ["/contact", "Contact"],
]);

/** Splits off the closing "LINKS: /a, /b" line; only pages that exist become buttons. */
export function splitLinks(raw: string): { text: string; links: PageLink[] } {
  const at = raw.search(/\bLINKS:/);
  // While streaming, the marker can arrive in pieces: keep a half-written one out of sight.
  if (at < 0) return { text: raw.replace(/\n\s*L(I(N(KS?)?)?)?$/, "").trim(), links: [] };
  const paths = [...new Set(raw.slice(at).match(/\/[a-z0-9/-]*[a-z0-9]/g) ?? [])];
  return {
    text: raw.slice(0, at).trim(),
    links: paths.flatMap((href) => (PAGES.has(href) ? [{ href, name: PAGES.get(href)! }] : [])).slice(0, 2),
  };
}

/** Takes the "HEARD: …" line off a reply to a recording. Null until the line is complete. Empty when no words were heard. */
function splitHeard(raw: string, done: boolean): { heard: string; rest: string } | null {
  const m = raw.match(done ? /^\s*HEARD:[ \t]*([^\n]*)/ : /^\s*HEARD:[ \t]*([^\n]*)\n/);
  if (!m) return null;
  const heard = m[1].trim().slice(0, MAX_INPUT);
  return { heard: /^\W*(nothing)?\W*$/i.test(heard) ? "" : heard, rest: raw.slice(m[0].length) };
}

const speakable = (s: string) => s.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*_#`]+/g, "").replace(/\s+/g, " ").trim();

/** Sentences, for captions and for the browser's voice. Short utterances also avoid Chrome cutting long ones off at 15 seconds. */
const sentences = (text: string) =>
  text
    .replace(/([.!?…]["')]?)\s+/g, "$1\n")
    .split("\n")
    .map(speakable)
    .filter((s) => /[\p{L}\p{N}]/u.test(s));

const NOTICES: Record<string, string> = voiceAgent.notices;

export class VoiceAgent {
  private snap: Snapshot = { status: "idle", messages: [], caption: "", notice: "", muted: false, canListen: true };
  private listeners = new Set<() => void>();
  private mic = new Microphone();
  /** Gemini's voice, and the browser's own for when that is unavailable (or muted: then it only keeps time). */
  private voice = new NaturalVoice();
  private speaker: Speaker;
  /** Which natural voice this conversation has. Voices differ, so it never changes to another part-way. */
  private voiceName?: string;
  /** The natural voice ran out: stay with the device's own until the conversation is cleared. */
  private deviceVoice = false;
  private recognition?: Recognition;
  private utterance?: Utterance;
  /** False once the browser's recognition has let speech go by without a word. */
  private browserHears = true;
  /** True once it has returned words, so a slow result is worth a short wait. */
  private browserAnswers = false;
  private request?: AbortController;
  /** Goes up whenever the conversation changes course; late callbacks from the old course are ignored. */
  private turn = 0;
  /** The visitor is in a spoken conversation: listen again after each answer. */
  private handsFree = false;
  private silences = 0;
  private ids = 0;
  private hearing = 0;
  /** The answer being spoken: the part already said is what an interruption leaves in the transcript. */
  private reply?: { id: number; said: string[] };

  /** Read by the orb on every frame. Mutable on purpose: it never goes through React. */
  readonly signal: OrbSignal = {
    state: "idle",
    level: 0,
    spectrum: new Float32Array(16),
    sample: (now) => this.sample(now),
  };

  /** The pointer is over the orb: it opens a little, to say it can be pressed. */
  near = (on: boolean) => {
    this.signal.near = on;
  };

  constructor() {
    this.speaker = new Speaker({
      onSentence: (text) => {
        this.reply?.said.push(text);
        this.set({ status: "speaking", caption: text });
      },
      onDrained: () => this.afterSpeaking(),
    });
  }

  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => void this.listeners.delete(fn);
  };
  getSnapshot = () => this.snap;

  private set(patch: Partial<Snapshot>) {
    this.snap = { ...this.snap, ...patch };
    this.signal.state = this.snap.status === "connecting" ? "idle" : this.snap.status;
    this.listeners.forEach((fn) => fn());
  }

  private sample(now: number) {
    const s = this.signal;
    if (this.snap.status === "listening" && this.mic.open) {
      s.level = this.mic.read(s.spectrum);
    } else if (this.snap.status === "listening") {
      // Phones: recognition holds the microphone, so follow when it hears speech rather than the sound itself.
      const v = Math.max(0, 1 - (now - this.hearing) / 700);
      s.level = v * (0.45 + 0.2 * Math.sin(now / 90));
      for (let i = 0; i < 16; i++) s.spectrum[i] = v * (0.35 + 0.3 * Math.sin(now / (70 + i * 13) + i * 1.9));
    } else {
      s.level = this.snap.status === "speaking" ? Math.max(this.voice.level(), this.speaker.level(now)) : 0;
      s.spectrum.fill(0);
    }
  }

  private add(role: Message["role"], text: string, links: PageLink[] = []): number {
    const id = ++this.ids;
    this.set({ messages: [...this.snap.messages, { id, role, text, links }] });
    return id;
  }

  /** Stops whatever is happening, without deciding what comes next. */
  private halt() {
    this.turn++;
    this.request?.abort();
    this.request = undefined;
    const rec = this.recognition;
    this.recognition = undefined;
    rec?.abort();
    this.utterance?.cancel();
    this.utterance = undefined;
    this.voice.stop();
    this.speaker.cancel();
    this.keepOnlySaid();
  }

  /** After an interruption the transcript, and Gemini's memory, hold only what was actually spoken. */
  private keepOnlySaid() {
    const reply = this.reply;
    this.reply = undefined;
    if (!reply) return;
    const text = reply.said.join(" ");
    this.set({ messages: this.snap.messages.flatMap((m) => (m.id !== reply.id ? [m] : text ? [{ ...m, text }] : [])) });
  }

  /** The orb and the microphone button. What it does depends on the moment; `press` in content/voice-agent.ts names it. */
  press = () => {
    switch (this.snap.status) {
      case "idle":
        return void this.start();
      case "connecting":
        return this.end();
      case "listening":
        // "I'm done talking": recognition ends and sends what it heard, or the conversation closes if it heard nothing.
        this.silences = 99;
        // Our own recording first: it settles with the browser's words when there are any.
        return this.utterance ? this.utterance.finish() : this.recognition?.stop();
      default:
        return this.interrupt();
    }
  };

  private async start() {
    this.halt();
    const turn = this.turn;
    this.unlock();
    this.silences = 0;
    this.set({ status: "connecting", caption: "", notice: "" });
    let canListen = !!navigator.mediaDevices?.getUserMedia;
    let notice = canListen ? "" : NOTICES.unsupported;
    if (canListen) {
      try {
        await this.mic.start(() => turn === this.turn, sharesMicrophone() || !this.browserHears || !recognitionClass());
      } catch (e) {
        canListen = false;
        notice = e instanceof DOMException && e.name === "NotFoundError" ? NOTICES.missing : NOTICES.denied;
      }
    }
    if (turn !== this.turn) return;
    this.handsFree = canListen;
    this.set({ canListen, notice });
    if (this.snap.messages.length) return canListen ? this.listen() : this.set({ status: "idle" });
    const id = this.add("model", voiceAgent.greeting);
    this.reply = { id, said: [] };
    void this.speak(voiceAgent.greeting, () => fetch(voiceAgent.greetingAudio));
  }

  private unlock() {
    this.voice.unlock();
    this.speaker.unlock();
  }

  /** Says a whole reply in the natural voice, moving the caption along with it; falls back to the browser's voice. */
  private async speak(text: string, load: () => Promise<Response>) {
    const turn = this.turn;
    const lines = sentences(text);
    const total = lines.reduce((n, s) => n + s.length, 0);
    let shown = 0;
    const show = () => {
      this.reply?.said.push(lines[shown]);
      this.set({ status: "speaking", caption: lines[shown++] });
    };
    if (!this.snap.muted && !this.deviceVoice) {
      const heard = await this.voice.play(load, (played, length, complete) => {
        // Until all of it has arrived, guess the length from the words.
        const at = (played / Math.max(length, complete ? 0 : total / 15)) * total;
        let start = lines.slice(0, shown).reduce((n, s) => n + s.length, 0);
        while (shown < lines.length && at >= start) {
          start += lines[shown].length;
          show();
        }
      });
      if (turn !== this.turn) return;
      if (heard) {
        while (shown < lines.length) show();
        return this.afterSpeaking();
      }
      this.deviceVoice = true;
    }
    this.speaker.begin();
    lines.slice(shown).forEach((s) => this.speaker.say(s));
    this.speaker.finish();
  }

  /** Stop talking or thinking, and listen (or wait for typing). */
  interrupt = () => {
    this.halt();
    if (this.handsFree) this.listen();
    else this.set({ status: "idle", caption: "" });
  };

  end = () => {
    this.halt();
    this.handsFree = false;
    this.mic.stop();
    this.set({ status: "idle", caption: "" });
  };

  clear = () => {
    this.end();
    this.voiceName = undefined;
    this.deviceVoice = false;
    this.set({ messages: [], notice: "" });
  };

  setMuted = (muted: boolean) => {
    this.set({ muted });
    this.voice.setMuted(muted);
    this.speaker.setMuted(muted);
  };

  /** A typed message. Works at any time, and interrupts whatever is being said. */
  send = (text: string) => {
    const clean = text.trim().slice(0, MAX_INPUT);
    if (!clean) return;
    this.halt();
    this.unlock();
    void this.ask({ text: clean });
  };

  private afterSpeaking() {
    this.reply = undefined;
    if (this.handsFree) this.listen();
    else this.set({ status: "idle", caption: "" });
  }

  /**
   * One turn of listening. The browser's recognition is quickest and shows words as they come, so it goes first; the
   * microphone is followed alongside, and if the browser returns no words Gemini is given the recording instead.
   */
  private listen() {
    const turn = this.turn;
    const Rec = this.browserHears ? recognitionClass() : undefined;
    let heard = "";
    let interim = "";
    let failed = "";
    let settled = false;

    const settle = (input: { text: string } | { audio: string } | null) => {
      if (settled || turn !== this.turn) return;
      settled = true;
      this.utterance?.cancel();
      this.utterance = undefined;
      const rec = this.recognition;
      this.recognition = undefined;
      rec?.abort();
      if (input) return void this.ask(input);
      this.quietTurn();
    };
    const words = () => `${heard} ${interim}`.replace(/\s+/g, " ").trim().slice(0, MAX_INPUT);

    this.set({ status: "listening", caption: "" });
    this.utterance = this.mic.utterance((recording) => {
      this.utterance = undefined;
      if (turn !== this.turn || settled) return;
      if (recording === "deaf") {
        // Our side of the microphone is silent. The browser may still be hearing it; if it is not there, say so.
        this.mic.stop();
        if (!this.recognition) this.fail(NOTICES.silent);
        return;
      }
      if (heard.trim() && !interim.trim()) return settle({ text: words() });
      if (!recording && !words()) return settle(null);
      // The sentence is over, but the browser's final words may be a moment behind. If it has shown no sign of life, do not
      // wait for it, now or next time.
      const wait = Rec && this.browserAnswers ? 700 : 0;
      if (wait) this.recognition?.stop();
      window.setTimeout(() => {
        if (settled || turn !== this.turn) return;
        if (!words()) this.browserHears = false;
        settle(words() ? { text: words() } : recording);
      }, wait);
    });

    if (!Rec) {
      if (!this.utterance) this.fail(NOTICES.unsupported);
      return;
    }
    const rec = new Rec();
    rec.lang = /^en/i.test(navigator.language) ? navigator.language : "en-US";
    // While we are timing the pauses ourselves, the browser must not end the turn at the first short one.
    rec.continuous = !!this.utterance;
    rec.interimResults = true;
    rec.onspeechstart = () => void (this.hearing = performance.now());
    rec.onresult = (e) => {
      if (turn !== this.turn || settled) return;
      this.hearing = performance.now();
      interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript;
        if (e.results[i].isFinal) heard += t;
        else interim += t;
      }
      if (words()) this.browserAnswers = true;
      this.set({ caption: words() });
    };
    rec.onerror = (e) => {
      if (e.error !== "no-speech" && e.error !== "aborted") failed = e.error;
    };
    rec.onend = () => {
      if (turn !== this.turn || settled) return;
      this.recognition = undefined;
      if (words()) return settle({ text: words() });
      // Nothing from the browser, but we can still hear for ourselves: carry on until the visitor stops.
      if (this.utterance) return;
      const refused = failed === "not-allowed" || failed === "audio-capture";
      // A phone that gave us no words: take the microphone ourselves and listen again. The visitor ending their turn is not that.
      if (!refused && !this.mic.open && this.silences < 99) return void this.takeOver(turn);
      if (failed) {
        const denied = failed === "not-allowed" || failed === "service-not-allowed";
        return this.fail(failed === "audio-capture" ? NOTICES.missing : denied ? NOTICES.denied : NOTICES.speech);
      }
      settle(null);
    };
    this.recognition = rec;
    try {
      rec.start();
    } catch {
      this.recognition = undefined;
      this.browserHears = false;
      if (!this.utterance) void this.takeOver(turn);
    }
  }

  /** The browser's recognition is not hearing anyone: open the microphone for ourselves, and let Gemini do the hearing. */
  private async takeOver(turn: number) {
    this.browserHears = false;
    try {
      await this.mic.start(() => turn === this.turn, true);
    } catch {
      if (turn === this.turn) this.fail(NOTICES.speech);
      return;
    }
    if (turn !== this.turn) return;
    if (this.mic.open) this.listen();
    else this.fail(NOTICES.silent);
  }

  /** Nobody spoke. After two quiet stretches the visitor has gone, so close the microphone. */
  private quietTurn() {
    // Pressed "finish", or two quiet stretches in a row: stop, and say why rather than closing without a word.
    if (++this.silences >= 2) {
      this.end();
      return this.set({ notice: NOTICES.unheard });
    }
    this.listen();
  }

  /** Listening is not possible: say why, and lead with typing from here on. */
  private fail(notice: string) {
    this.end();
    this.set({ canListen: false, notice });
  }

  private async ask(input: { text: string } | { audio: string }) {
    const turn = ++this.turn;
    const audio = "audio" in input ? input.audio : undefined;
    /** With a recording, the visitor's words come back on the first line of the reply. */
    let known = !audio;
    if ("text" in input) {
      this.silences = 0;
      this.add("user", input.text);
    }
    this.set({ status: "thinking", caption: "", notice: "" });
    const request = (this.request = new AbortController());
    let raw = "";
    let id = 0;

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: request.signal,
        body: JSON.stringify({
          ...(audio ? { audio } : {}),
          messages: this.snap.messages.slice(-16).map(({ role, text: t }) => ({ role, text: t.slice(0, role === "user" ? 600 : 2000) })),
        }),
      });
      if (!res.ok || !res.body) {
        const { error } = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(error ?? "unavailable");
      }
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      let signature = "";
      let signing = false;
      let reply = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (turn !== this.turn) return void reader.cancel();
        if (done) break;
        // The words, then a zero character and the signature the voice endpoint asks for.
        const cut = signing ? 0 : value.indexOf("\u0000");
        const words = cut < 0 ? value : value.slice(0, cut);
        if (cut >= 0) {
          signature += value.slice(signing ? 0 : cut + 1);
          signing = true;
        }
        reply += words;
        raw += words;
        if (!known) {
          const line = splitHeard(raw, false);
          if (!line) continue;
          known = true;
          if (!line.heard) {
            void reader.cancel();
            return this.quietTurn();
          }
          this.silences = 0;
          this.add("user", line.heard);
          raw = line.rest;
        }
        const { text: body } = splitLinks(raw);
        if (!body) continue;
        if (!id) {
          id = this.add("model", speakable(body));
          this.reply = { id, said: [] };
        } else this.edit(id, speakable(body));
      }
      if (!known) {
        const line = splitHeard(raw, true);
        if (!line?.heard) return this.quietTurn();
        this.add("user", line.heard);
        raw = line.rest;
      }
      const { text: body, links } = splitLinks(raw);
      if (!body) throw new Error("unavailable");
      this.edit(id, speakable(body), links);
      await this.speak(body, async () => {
        const res = await fetch("/api/agent/voice", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: request.signal,
          body: JSON.stringify({ text: reply, signature, voice: this.voiceName }),
        });
        this.voiceName = res.headers.get("X-Voice") ?? this.voiceName;
        return res;
      });
    } catch (e) {
      if (turn !== this.turn) return;
      this.halt();
      const code = !navigator.onLine || e instanceof TypeError ? "offline" : e instanceof Error && e.message in NOTICES ? e.message : "unavailable";
      this.end();
      this.set({ notice: NOTICES[code] });
    }
  }

  private edit(id: number, text: string, links: PageLink[] = []) {
    this.set({ messages: this.snap.messages.map((m) => (m.id === id ? { ...m, text, links } : m)) });
  }
}

