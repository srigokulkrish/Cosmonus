/** Plays Gemini's recorded-quality voice as it streams in, and measures it, so the orb moves to the sound itself. */

const RATE = 24_000;
/** Sound in hand before starting, and after running dry: a busy page or network must not be heard. */
const HEAD_START = 0.35;
/** Every ending is a short fade. Cutting a wave off mid-swing is heard as a click or a thump. */
const FADE = 0.04;
/** The voice arrives recorded to the very top of the scale; a little less leaves room so peaks do not crackle. */
const VOLUME = 0.75;

export class NaturalVoice {
  private ctx?: AudioContext;
  private gain?: GainNode;
  private analyser?: AnalyserNode;
  private wave = new Float32Array(1024);
  private sources = new Set<AudioBufferSourceNode>();
  private run = 0;
  private muted = false;

  /** Call inside a click: browsers only let sound start after one. */
  unlock() {
    if (typeof AudioContext === "undefined") return;
    if (!this.ctx) {
      // The voice's own rate, so its pieces join sample for sample. At any other rate the browser converts each piece on its
      // own, and every join crackles. "playback" asks for a deeper buffer, which the orb's drawing cannot starve.
      this.ctx = new AudioContext({ sampleRate: RATE, latencyHint: "playback" });
      this.gain = this.ctx.createGain();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 1024;
      // Measured before the volume, so a muted agent still visibly speaks.
      this.analyser.connect(this.gain).connect(this.ctx.destination);
      this.setMuted(this.muted);
    }
    void this.ctx.resume();
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.gain && this.ctx) this.gain.gain.setTargetAtTime(muted ? 0 : VOLUME, this.ctx.currentTime, 0.03);
  }

  /**
   * Plays a response: raw PCM as it arrives, or a whole audio file. `onProgress` reports seconds played and the length known
   * so far. Resolves true when it has been heard to the end, false if it could not play or was stopped.
   */
  async play(load: () => Promise<Response>, onProgress: (played: number, length: number, complete: boolean) => void): Promise<boolean> {
    const run = ++this.run;
    const ctx = this.ctx;
    if (!ctx || !this.analyser) return false;
    const live = () => run === this.run;
    /** Positions in whole samples: fractions would put a tiny seam at each join. */
    let begin = 0;
    let next = 0;
    let complete = false;
    const now = () => ctx.currentTime * RATE;
    const waiting: Float32Array[] = [];
    let held = 0;

    const start = (data: Float32Array) => {
      const buffer = ctx.createBuffer(1, data.length, RATE);
      buffer.getChannelData(0).set(data);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(this.analyser!);
      const soon = Math.ceil(now() + 0.06 * RATE);
      if (!begin) begin = next = soon;
      else if (next < now()) {
        begin += soon - next;
        next = soon;
      }
      source.start(next / RATE);
      next += data.length;
      this.sources.add(source);
      source.onended = () => this.sources.delete(source);
    };
    /** Joins what has arrived and plays it, keeping the last moment back until it is known whether more follows. */
    const flush = (last: boolean) => {
      const keep = last ? 0 : Math.round(FADE * RATE);
      const dry = !begin || next < now();
      if (!last && held < (dry ? HEAD_START * RATE : 0.1 * RATE) + keep) return;
      if (!held) return;
      const all = new Float32Array(held);
      let at = 0;
      for (const w of waiting) {
        all.set(w, at);
        at += w.length;
      }
      waiting.length = 0;
      held = 0;
      if (last) {
        const n = Math.min(all.length, Math.round(FADE * RATE));
        for (let k = 0; k < n; k++) all[all.length - 1 - k] *= k / n;
      } else {
        waiting.push(all.slice(all.length - keep));
        held = keep;
      }
      start(last ? all : all.subarray(0, all.length - keep));
    };
    const queue = (data: Float32Array) => {
      waiting.push(data);
      held += data.length;
      flush(false);
    };
    const report = () => begin && onProgress(Math.max(0, now() - begin) / RATE, (next - begin) / RATE, complete);
    const clock = window.setInterval(() => live() && report(), 60);

    try {
      const res = await load();
      if (!live()) return false;
      if (!res.ok || !res.body) return false;
      if (res.headers.get("content-type")?.startsWith("audio/l16")) {
        const reader = res.body.getReader();
        let rest = new Uint8Array(0);
        for (;;) {
          const { done, value } = await reader.read();
          if (!live()) {
            void reader.cancel();
            return false;
          }
          if (value) {
            const bytes = new Uint8Array(rest.length + value.length);
            bytes.set(rest);
            bytes.set(value, rest.length);
            // A sample is two bytes and can be split between two deliveries.
            const whole = bytes.length - (bytes.length % 2);
            rest = bytes.slice(whole);
            if (whole) queue(samples(bytes.subarray(0, whole)));
          }
          if (done) break;
        }
      } else {
        const buffer = await ctx.decodeAudioData(await res.arrayBuffer());
        if (!live()) return false;
        queue(buffer.getChannelData(0));
      }
      flush(true);
      if (!begin) return false;
      complete = true;
      while (live() && now() < next) await new Promise((r) => setTimeout(r, 40));
      return live();
    } catch {
      // Cut off part-way: let what has arrived finish rather than start the answer again in another voice.
      if (live()) flush(true);
      while (begin && live() && now() < next) await new Promise((r) => setTimeout(r, 40));
      return !!begin && live();
    } finally {
      clearInterval(clock);
    }
  }

  /** Stops with a quick fade, then gets ready to be heard again. */
  stop() {
    this.run++;
    if (!this.sources.size || !this.ctx || !this.gain) return;
    const { ctx } = this;
    const out = this.gain;
    const old = [...this.sources];
    this.sources.clear();
    const t = ctx.currentTime;
    out.gain.cancelScheduledValues(t);
    out.gain.setValueAtTime(out.gain.value, t);
    out.gain.linearRampToValueAtTime(0, t + FADE);
    out.gain.setValueAtTime(this.muted ? 0 : VOLUME, t + FADE + 0.02);
    old.forEach((source) => {
      source.onended = null;
      source.stop(t + FADE + 0.01);
    });
  }

  /** Loudness now, 0–1. */
  level(): number {
    if (!this.analyser || !this.sources.size) return 0;
    this.analyser.getFloatTimeDomainData(this.wave);
    let sum = 0;
    for (const v of this.wave) sum += v * v;
    return Math.min(1, Math.sqrt(sum / this.wave.length) * 5.5);
  }
}

/** 16-bit little-endian PCM → the numbers Web Audio plays. */
function samples(bytes: Uint8Array): Float32Array {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.length);
  const out = new Float32Array(bytes.length >> 1);
  for (let i = 0; i < out.length; i++) out[i] = view.getInt16(i * 2, true) / 32768;
  return out;
}
