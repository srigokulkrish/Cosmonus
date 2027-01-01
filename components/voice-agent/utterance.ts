/**
 * Listens to the open microphone for one thing said: notices when speech starts and stops, and hands back a small WAV of
 * it. Used when the browser's own speech recognition returns nothing (Firefox offers it but never answers).
 */

const RATE = 16_000;
const MAX_SECONDS = 20;
/** Quiet that ends a sentence, and quiet that means nobody is there. */
const PAUSE_MS = 1100;
const NOBODY_MS = 9000;

const WORKLET = `try{registerProcessor("utterance",class extends AudioWorkletProcessor{
constructor(){super();this.b=new Float32Array(2048);this.n=0}
process(i){const c=i[0][0];if(c){this.b.set(c,this.n);this.n+=c.length;if(this.n>=2048){this.port.postMessage(this.b.slice());this.n=0}}return true}})}catch{}`;

/** A microphone that sends nothing at all this long after opening is not working. */
const DEAF_MS = 2500;

/** The recording, null when nobody spoke, or "deaf" when no sound arrived from the microphone at all. */
export type Heard = { audio: string } | "deaf" | null;

export class Utterance {
  private node?: AudioWorkletNode;
  private chunks: Float32Array[] = [];
  private floor = 0.01;
  private voiced = 0;
  private quiet = 0;
  private waited = 0;
  private closed = false;
  private watchdog = 0;
  /** True once someone has clearly started to speak. */
  speaking = false;

  /** `onDone` fires once, when the sentence ends or it is clear that none is coming. */
  constructor(
    private ctx: AudioContext,
    private source: AudioNode,
    private onDone: (heard: Heard) => void,
  ) {
    this.watchdog = window.setTimeout(() => this.report("deaf"), DEAF_MS);
    void this.open();
  }

  private async open() {
    try {
      const url = URL.createObjectURL(new Blob([WORKLET], { type: "text/javascript" }));
      // Loaded again each turn; the try inside keeps the first registration.
      await this.ctx.audioWorklet.addModule(url);
      URL.revokeObjectURL(url);
      if (this.closed) return;
      this.node = new AudioWorkletNode(this.ctx, "utterance", { numberOfOutputs: 0, channelCount: 1, channelCountMode: "explicit" });
      this.node.port.onmessage = (e: MessageEvent<Float32Array>) => this.hear(e.data);
      this.source.connect(this.node);
    } catch {
      this.report("deaf");
    }
  }

  private hear(chunk: Float32Array) {
    if (this.closed) return;
    clearTimeout(this.watchdog);
    const ms = (chunk.length / this.ctx.sampleRate) * 1000;
    let sum = 0;
    for (const v of chunk) sum += v * v;
    const loud = Math.sqrt(sum / chunk.length);
    // The room's own noise: follows quiet down quickly and creeps up slowly, so a fan does not count as speech.
    this.floor = loud < this.floor ? loud * 0.3 + this.floor * 0.7 : Math.min(0.03, this.floor * 1.004);
    const voice = loud > Math.max(0.008, this.floor * 2.8);

    this.chunks.push(chunk);
    if (voice) {
      this.voiced += ms;
      this.quiet = 0;
      if (this.voiced > 160) this.speaking = true;
    } else {
      this.quiet += ms;
      if (!this.speaking && this.quiet > 300) this.voiced = 0;
    }
    if (!this.speaking) {
      this.waited += ms;
      // Keep half a second from before the first word, so its beginning is not cut off.
      while (this.chunks.length * ms > 500 + this.voiced) this.chunks.shift();
      if (this.waited > NOBODY_MS) this.finish();
    } else if (this.quiet > PAUSE_MS || this.chunks.length * ms > MAX_SECONDS * 1000) {
      this.finish();
    }
  }

  /** Ends now and reports what there is. */
  finish() {
    if (!this.closed) this.report(this.speaking ? { audio: this.wav() } : null);
  }

  private report(heard: Heard) {
    if (this.closed) return;
    this.cancel();
    this.onDone(heard);
  }

  cancel() {
    this.closed = true;
    clearTimeout(this.watchdog);
    if (this.node) {
      this.node.port.onmessage = null;
      this.source.disconnect(this.node);
    }
    this.node = undefined;
    this.chunks = [];
  }

  /** 16 kHz mono WAV, base64: about 43 KB a second, and all a voice needs. */
  private wav(): string {
    const total = this.chunks.reduce((n, c) => n + c.length, 0);
    const all = new Float32Array(total);
    let at = 0;
    for (const c of this.chunks) {
      all.set(c, at);
      at += c.length;
    }
    const step = this.ctx.sampleRate / RATE;
    const n = Math.min(Math.floor(total / step), RATE * MAX_SECONDS);
    const view = new DataView(new ArrayBuffer(44 + n * 2));
    const word = (o: number, s: string) => [...s].forEach((c, i) => view.setUint8(o + i, c.charCodeAt(0)));
    word(0, "RIFF");
    view.setUint32(4, 36 + n * 2, true);
    word(8, "WAVEfmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, RATE, true);
    view.setUint32(28, RATE * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    word(36, "data");
    view.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) {
      // Average the samples each output sample covers: a simple low-pass that avoids harsh aliasing.
      const from = Math.floor(i * step);
      const to = Math.max(from + 1, Math.floor((i + 1) * step));
      let v = 0;
      for (let k = from; k < to; k++) v += all[k];
      view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, v / (to - from))) * 32767, true);
    }
    const bytes = new Uint8Array(view.buffer);
    let s = "";
    for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return btoa(s);
  }
}
