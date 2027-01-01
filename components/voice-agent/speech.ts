/** Browser speech, wrapped: the microphone's spectrum, speech recognition, and a speaking voice with an envelope. */

import { spoken } from "@/lib/agent/spoken";
import { Utterance, type Heard } from "./utterance";

export type RecognitionResultEvent = { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> };

export type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((e: RecognitionResultEvent) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  onspeechstart: (() => void) | null;
  onspeechend: (() => void) | null;
};

type RecognitionClass = new () => Recognition;

export function recognitionClass(): RecognitionClass | undefined {
  if (typeof window === "undefined") return undefined;
  const w = window as unknown as { SpeechRecognition?: RecognitionClass; webkitSpeechRecognition?: RecognitionClass };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
}

/**
 * Phones let one thing hold the microphone: opening our own stream there leaves speech recognition deaf. So on a phone
 * recognition goes first, alone, and our own recording takes over if it returns nothing.
 */
export const sharesMicrophone = () => !window.matchMedia("(pointer: coarse)").matches;

/** The microphone's live frequencies, in 16 bands from 90 Hz to 7 kHz (the range of a voice). */
export class Microphone {
  private stream?: MediaStream;
  private ctx?: AudioContext;
  private analyser?: AnalyserNode;
  private source?: MediaStreamAudioSourceNode;
  private bins = new Uint8Array(0);

  /** Open and really delivering sound: a headset unplugged or a call taken ends the track without telling anyone. */
  get open() {
    return !!this.analyser && this.ctx?.state === "running" && this.stream?.getAudioTracks()[0]?.readyState === "live";
  }

  /** Asks for permission; throws the browser's own error when refused or missing. `keep` holds it open for the orb. */
  async start(stillWanted: () => boolean, keep: boolean) {
    if (this.open) return;
    this.stop();
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    if (!stillWanted() || !keep) {
      stream.getTracks().forEach((t) => t.stop());
      return;
    }
    this.stream = stream;
    this.ctx = new AudioContext();
    // Some browsers start it asleep, and a sleeping context hears nothing. Do not wait for ever for one that stays asleep.
    await Promise.race([this.ctx.resume(), new Promise((r) => setTimeout(r, 1500))]);
    if (!stillWanted() || !this.ctx) return this.stop();
    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 1024;
    this.analyser.smoothingTimeConstant = 0.55;
    this.bins = new Uint8Array(this.analyser.frequencyBinCount);
    this.source = this.ctx.createMediaStreamSource(stream);
    this.source.connect(this.analyser);
  }

  /** Waits for one thing to be said. Only while the microphone is open. */
  utterance(onDone: (heard: Heard) => void): Utterance | undefined {
    return this.ctx && this.source ? new Utterance(this.ctx, this.source, onDone) : undefined;
  }

  /** Fills `out` with the current bands and returns the loudness, 0–1. */
  read(out: Float32Array): number {
    if (!this.analyser || !this.ctx) return 0;
    this.analyser.getByteFrequencyData(this.bins as Uint8Array<ArrayBuffer>);
    const hz = this.ctx.sampleRate / this.analyser.fftSize;
    let sum = 0;
    for (let i = 0; i < out.length; i++) {
      const from = 90 * Math.pow(78, i / out.length);
      const to = 90 * Math.pow(78, (i + 1) / out.length);
      const a = Math.floor(from / hz);
      const b = Math.max(a + 1, Math.ceil(to / hz));
      let peak = 0;
      for (let k = a; k < b && k < this.bins.length; k++) peak = Math.max(peak, this.bins[k]);
      // Below ~70 is room noise. High bands carry less energy, so they are lifted.
      out[i] = Math.min(1, (Math.max(0, peak - 70) / 150) * (1 + i * 0.05));
      sum += out[i];
    }
    return Math.min(1, (sum / out.length) * 1.7);
  }

  stop() {
    this.stream?.getTracks().forEach((t) => t.stop());
    void this.ctx?.close().catch(() => {});
    this.stream = this.ctx = this.analyser = this.source = undefined;
  }
}

const WOMEN = /female|zira|samantha|ava\b|serena|sonia|libby|aria|jenny|emma|michelle|karen|moira|tessa|fiona|victoria|susan|hazel|heera|neerja|catherine|allison|joanna|kate\b/i;

/** The device's best English woman's voice, for when the natural voice is unavailable: neural ones first. */
function pickVoice(): SpeechSynthesisVoice | undefined {
  const score = (v: SpeechSynthesisVoice) =>
    (WOMEN.test(v.name) ? 20 : 0) +
    (/natural|neural|premium|enhanced/i.test(v.name) ? 8 : 0) +
    (/^en[-_](gb|us|in)/i.test(v.lang) ? 1 : 0) -
    (/compact|espeak|eloquence/i.test(v.name) ? 6 : 0);
  return speechSynthesis
    .getVoices()
    .filter((v) => /^en/i.test(v.lang))
    .sort((a, b) => score(b) - score(a))[0];
}

const syllables = (word: string) => Math.max(1, (word.toLowerCase().replace(/e\b/, "").match(/[aeiouy]+/g) ?? []).length);

/** Characters a second at our speaking rate: paces the orb when the browser reports no word timings, or when muted. */
const PACE = 14.5;

/**
 * Speaks sentences in order. Browsers do not expose the sound of speechSynthesis, so the orb follows its timing: every
 * word the browser reports becomes one pulse per syllable, and where a voice reports none the words are paced instead.
 */
export class Speaker {
  private queue: string[] = [];
  private closed = true;
  private run = 0;
  private busy = false;
  private current?: SpeechSynthesisUtterance;
  private pulses: { at: number; size: number }[] = [];
  private timers = new Set<number>();
  muted = false;

  constructor(private events: { onSentence: (text: string) => void; onDrained: () => void }) {}

  private get audible() {
    return !this.muted && typeof speechSynthesis !== "undefined";
  }

  /** Call inside a click: iOS only allows speech later if some was requested during a gesture. */
  unlock() {
    if (typeof speechSynthesis === "undefined") return;
    speechSynthesis.getVoices();
    const u = new SpeechSynthesisUtterance(" ");
    u.volume = 0;
    speechSynthesis.speak(u);
  }

  begin() {
    this.cancel();
    this.closed = false;
  }

  say(text: string) {
    this.queue.push(text);
    this.next();
  }

  /** No more sentences are coming: `onDrained` fires once the last one ends. */
  finish() {
    this.closed = true;
    this.next();
  }

  cancel() {
    this.run++;
    this.queue = [];
    this.pulses = [];
    this.closed = true;
    this.busy = false;
    this.clearTimers();
    if (this.current) {
      this.current = undefined;
      speechSynthesis.cancel();
    }
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (muted && this.current) {
      // Drop the sentence being spoken and carry on silently with the rest.
      this.run++;
      this.current = undefined;
      speechSynthesis.cancel();
      this.done();
    }
  }

  private after(ms: number, fn: () => void) {
    const id = window.setTimeout(() => {
      this.timers.delete(id);
      fn();
    }, ms);
    this.timers.add(id);
  }

  private clearTimers() {
    this.timers.forEach((id) => clearTimeout(id));
    this.timers.clear();
  }

  private done() {
    this.clearTimers();
    this.pulses = [];
    this.busy = false;
    this.current = undefined;
    this.next();
  }

  private next() {
    if (this.busy) return;
    const text = this.queue.shift();
    if (text === undefined) {
      if (this.closed) {
        this.closed = false; // report the end only once
        this.events.onDrained();
      }
      return;
    }
    this.busy = true;
    this.events.onSentence(text);
    if (this.audible) this.speakAloud(text);
    else this.speakSilently(text);
  }

  private speakSilently(text: string) {
    const run = this.run;
    this.pace(text, performance.now());
    this.after((text.length / PACE) * 1000 + 250, () => run === this.run && this.done());
  }

  private speakAloud(text: string) {
    const run = this.run;
    const said = spoken(text);
    const u = new SpeechSynthesisUtterance(said);
    const voice = pickVoice();
    if (voice) u.voice = voice;
    u.lang = voice?.lang ?? "en-US";
    u.rate = 1;
    u.pitch = 1;
    let started = false;
    let timed = false;
    const end = () => {
      if (run === this.run && this.current === u) this.done();
    };
    // A voice that never starts, or never reports its end, must not leave the visitor waiting.
    const giveUp = () => {
      if (started || run !== this.run || this.current !== u) return;
      this.current = undefined;
      speechSynthesis.cancel();
      this.speakSilently(text);
    };
    u.onstart = () => {
      if (run !== this.run) return;
      started = true;
      const at = performance.now();
      this.after(350, () => {
        if (!timed && run === this.run && this.current === u) this.pace(text, at);
      });
      this.after((text.length / PACE) * 2500 + 6000, () => {
        if (run !== this.run || this.current !== u) return;
        this.current = undefined;
        speechSynthesis.cancel();
        this.done();
      });
    };
    u.onboundary = (e) => {
      if (run !== this.run || (e.name && e.name !== "word")) return;
      if (!timed) this.pulses = [];
      timed = true;
      const word = said.slice(e.charIndex).match(/^\S+/)?.[0] ?? "";
      this.pulseWord(word, performance.now());
    };
    u.onend = end;
    u.onerror = () => (started ? end() : giveUp());
    this.current = u;
    speechSynthesis.speak(u);
    this.after(4000, giveUp);
  }

  private pulseWord(word: string, at: number) {
    const n = syllables(word);
    for (let i = 0; i < n; i++) this.pulses.push({ at: at + i * 150, size: 0.6 + 0.4 * Math.abs(Math.sin(word.length * 3.7 + i * 2.1)) });
  }

  private pace(text: string, from: number) {
    for (const m of text.matchAll(/\S+/g)) this.pulseWord(m[0], from + (m.index / PACE) * 1000);
  }

  /** The voice's loudness now, 0–1: a fast rise and a softer fall for each syllable. */
  level(now: number): number {
    while (this.pulses.length && now - this.pulses[0].at > 400) this.pulses.shift();
    let v = 0;
    for (const p of this.pulses) {
      const t = now - p.at;
      if (t < 0) continue;
      v = Math.max(v, p.size * (t < 45 ? t / 45 : Math.exp(-(t - 45) / 110)));
    }
    return v;
  }
}
