/**
 * Scenes made of light: point clouds, the way a sensor sees the world. Nothing is solid, colour stays out of it, and a probe
 * (the visitor's pointer, or its own slow wander) lights up whatever it passes. This file draws; `scenes.ts`, `flow.ts`, `globe.ts` and `streets.ts`
 * say what to draw. Raw WebGL2, additive points.
 */

export type Vec3 = [number, number, number];
/** Adds one point. `kind` and `ext` mean whatever the scene's own GLSL says they mean. */
export type Put = (x: number, y: number, z: number, kind: number, light: number, speed?: number, ext?: number) => void;
/** Something drawn on top of the points, in the same space, by its own code. See craft.ts. */
export type Extra = (gl: WebGL2RenderingContext) => {
  draw: (now: { cam: Float32Array; eye: Vec3; t: number; tall: boolean; still: boolean }) => void;
  destroy: () => void;
};
export type SceneDef = {
  /** GLSL: helper functions, and `void place()`, which sets p, light, size, hue and grown from a_pos, KIND, SPEED, EXT and RND. */
  glsl: string;
  plan: (put: Put, rnd: () => number) => void;
  /** `s` is the scroll: 1 as the scene arrives, 0 once it fills the screen. `tall` is a phone held upright. */
  camera: (t: number, s: number, tall: boolean) => { eye: Vec3; look: Vec3; fov: number };
  /** The probe moves over the ground, or over an upright plane at this z. */
  wall?: number;
  /** Where the probe goes by itself. */
  wander?: (t: number) => [number, number];
  /** How far the scene is built out from its middle, in units. */
  reach?: number;
  /**
   * Things hide what is behind them. Each point with a `cover` (a radius, in units) and a `nrm` is first drawn as an unlit
   * disc just under its surface, into depth only; then the light goes on top, and only what faces the viewer shows.
   */
  solid?: boolean;
  /** Depths where the far haze begins and ends. */
  fog?: [number, number];
  /** Threads and clouds packed close enough to read as one: no twinkle, no ripple, every point drawn. */
  fine?: boolean;
  /** The depth that is sharp, and how quickly the rest goes soft, as through a lens. */
  focus?: [number, number];
  /** `u_mid`: where the subject sits, when a phone needs it somewhere else. */
  middle?: (tall: boolean) => [number, number];
  extra?: Extra;
};

const vert = (s: SceneDef) => /* glsl */ `#version 300 es
precision highp float;
layout(location=0) in vec3 a_pos;
layout(location=1) in vec4 a_meta; // random, kind, light, speed
layout(location=2) in float a_ext;
#define RND a_meta.x
#define KIND a_meta.y
#define SPEED a_meta.w
#define EXT a_ext
uniform mat4 u_cam;
uniform float u_time, u_rise, u_px;
uniform vec3 u_probe; // x and z (or x and y on a wall), strength
uniform vec3 u_eye;
uniform vec2 u_mid;
uniform float u_mask, u_zoom; // 1 while only depth is drawn; pixels for one unit at a distance of one
out float v_light;
out vec3 v_tone;
vec3 p, nrm, hue; float light, size, grown, cover, edge;
// Light on a solid surface: the sun, a little sky, and a bright rim where the surface turns away. edge is how much rim.
float shade(vec3 q, vec3 n, vec3 sun){
  float facing=abs(dot(n,normalize(u_eye-q))), rim=1.0-facing;
  return 0.1+0.4*facing+0.9*pow(max(0.0,dot(n,normalize(sun))),1.3)+0.2*max(0.0,n.y)+1.1*edge*rim*rim*rim;
}
// Everything is scanned into being from the middle outward.
float grow(vec2 xz){ return smoothstep(0.0,1.0,(u_rise*${(s.reach ?? 52).toFixed(1)}-length(xz-vec2(0.0,-7.0)))/9.0); }
${s.glsl}
void main(){
  p=a_pos; light=a_meta.z; size=1.0; grown=1.0; cover=0.0; edge=1.0; nrm=vec3(0.0); hue=vec3(0.95,0.97,1.0);
  place();
  v_tone=hue;
  if(u_mask>0.5) p-=nrm*cover;
  float d=distance(${s.wall === undefined ? "p.xz" : "p.xy"},u_probe.xy);
  float near=exp(-d*d/5.5)*u_probe.z*${s.solid ? "0.07" : "1.0"};
  float ring=exp(-pow(d-mod(u_time*1.7,11.0),2.0)*5.0)*exp(-d*0.24)*u_probe.z;
  ${s.fine ? "" : "p.y+=near*0.05*sin(u_time*3.0+RND*40.0);"}
  gl_Position=u_cam*vec4(p,1.0);
  float depth=gl_Position.w;
  float fog=smoothstep(${(s.fog?.[1] ?? 50).toFixed(1)},${(s.fog?.[0] ?? 16).toFixed(1)},depth)*smoothstep(1.5,5.0,depth);
  float twinkle=0.8+0.2*sin(u_time*(0.5+RND)+RND*60.0);
  v_light=(light*twinkle*1.55+near*(0.35+light)*1.7*step(0.001,light)+ring*${s.solid ? "0.1" : "0.7"}*(0.3+light)*step(0.001,light))*fog*grown;
  ${s.fine ? `v_light=light*1.5*(1.0+near*0.9)*fog*grown;
  float blur=min(5.0,${s.focus ? `abs(1.0-${s.focus[0].toFixed(1)}/depth)*${s.focus[1].toFixed(1)}` : "0.0"});
  float wide=size*27.0/depth+blur, sharp=max(1.0,size*27.0/depth);
  v_light*=min(1.0,pow(sharp/max(wide,1.0),1.5));
  gl_PointSize=clamp(u_px*wide,1.1,9.0*u_px); if(v_light<0.002) gl_Position=vec4(2.0,2.0,2.0,1.0);
  return;` : ""}
  if(u_mask>0.5){
    gl_PointSize=cover*u_zoom*2.0/max(depth,0.1);
    if(cover<=0.0||grown<0.5) gl_Position=vec4(2.0,2.0,2.0,1.0);
    return;
  }
  gl_PointSize=clamp(u_px*size*(1.0+near*0.5)*27.0/depth,1.15,${s.solid ? "3.2" : "6.0"}*u_px);
}`;
const FRAG = /* glsl */ `#version 300 es
precision mediump float;
in float v_light; in vec3 v_tone; out vec4 o;
void main(){ vec2 q=gl_PointCoord*2.0-1.0; float r=dot(q,q); if(r>1.0) discard; float a=v_light*(1.0-r*0.75); o=vec4(v_tone*a,a); }`;

function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A plan is the same every time, so a page that shows a scene twice works it out once. */
const planned = new Map<SceneDef, Float32Array>();

/**
 * x, y, z, random, kind, light, speed, ext for every point, in random order, so drawing fewer still covers the whole scene.
 * `fine` threads go every other point first, so half of them is still an even line.
 */
function bake(scene: SceneDef): Float32Array {
  const rnd = seeded(11);
  const out: number[] = [];
  scene.plan((x, y, z, kind, light, speed = 0, ext = 0) => out.push(x, y, z, rnd(), kind, light, speed, ext), rnd);
  const n = out.length / 8;
  const data = new Float32Array(out.length);
  const order = Array.from({ length: n }, (_, i) => i);
  if (scene.fine) for (let i = 0, half = Math.ceil(n / 2); i < n; i++) order[i] = i < half ? i * 2 : (i - half) * 2 + 1;
  else for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  order.forEach((from, to) => { for (let c = 0; c < 8; c++) data[to * 8 + c] = out[from * 8 + c]; });
  return data;
}

const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a: Vec3): Vec3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

export class SceneEngine {
  private gl: WebGL2RenderingContext;
  private program!: WebGLProgram;
  private vao!: WebGLVertexArrayObject;
  private buffer!: WebGLBuffer;
  private at: Record<string, WebGLUniformLocation | null> = {};
  private count = 0;
  private extra?: ReturnType<Extra>;
  private share: number;
  private raf = 0;
  private running = false;
  private last = 0;
  private time = 0;
  private rise = 0;
  private slow = 0;
  private dpr = 1;
  /** Where the pointer is on the canvas, −1…1, and how much the probe follows it rather than its own path. */
  private pointer = { x: 0, y: 0, held: 0, on: false };
  private probe = { x: 2, z: -6 };
  private scroll = 0;

  constructor(private canvas: HTMLCanvasElement, private scene: SceneDef, private opts: { share: number; maxDpr: number; still: boolean }) {
    const gl = canvas.getContext("webgl2", { alpha: false, antialias: !!scene.extra, depth: !!scene.solid || !!scene.extra, powerPreference: "low-power" });
    if (!gl) throw new Error("WebGL2 unavailable");
    this.gl = gl;
    this.share = opts.share;
    if (opts.still) this.rise = 1;
    this.setup();
    canvas.addEventListener("webglcontextlost", this.onLost);
    canvas.addEventListener("webglcontextrestored", this.onRestored);
  }

  private onLost = (e: Event) => { e.preventDefault(); cancelAnimationFrame(this.raf); };
  private onRestored = () => { this.setup(); this.resize(); if (this.running) this.loop(); };

  private setup() {
    const gl = this.gl;
    const program = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, vert(this.scene)], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
      gl.attachShader(program, s);
      gl.deleteShader(s);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(program) ?? "link");
    this.program = program;
    for (const u of ["u_cam", "u_time", "u_rise", "u_px", "u_probe", "u_eye", "u_mask", "u_zoom", "u_mid"]) this.at[u] = gl.getUniformLocation(program, u);
    const data = planned.get(this.scene) ?? bake(this.scene);
    planned.set(this.scene, data);
    this.count = data.length / 8;
    this.vao = gl.createVertexArray()!;
    gl.bindVertexArray(this.vao);
    this.buffer = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 12);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 32, 28);
    this.extra = this.scene.extra?.(gl);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    // #080808
    if (this.scene.solid) { gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); }
    gl.clearColor(8 / 255, 8 / 255, 8 / 255, 1);
  }

  resize() {
    this.dpr = Math.min(window.devicePixelRatio || 1, this.opts.maxDpr);
    const w = Math.max(2, Math.round(this.canvas.clientWidth * this.dpr));
    const h = Math.max(2, Math.round(this.canvas.clientHeight * this.dpr));
    if (w !== this.canvas.width || h !== this.canvas.height) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    if (!this.running) this.draw();
  }

  /** Canvas position, −1…1 on both axes, or null when the pointer leaves. */
  point(at: { x: number; y: number } | null) {
    this.pointer.on = !!at;
    if (at) Object.assign(this.pointer, at);
  }
  /** 0 is the usual view, 1 is high above it, and a little below 0 is nearer the street. */
  scrolled(v: number) { this.scroll = v; }

  start() {
    if (this.running || this.opts.still) { if (this.opts.still) this.draw(); return; }
    this.running = true;
    this.last = performance.now();
    this.loop();
  }
  stop() { this.running = false; cancelAnimationFrame(this.raf); }
  destroy() {
    this.stop();
    this.canvas.removeEventListener("webglcontextlost", this.onLost);
    this.canvas.removeEventListener("webglcontextrestored", this.onRestored);
    this.extra?.destroy();
    this.gl.deleteBuffer(this.buffer);
    this.gl.deleteVertexArray(this.vao);
    this.gl.deleteProgram(this.program);
  }

  private loop = () => {
    this.raf = requestAnimationFrame(this.loop);
    const now = performance.now();
    const ms = now - this.last;
    this.last = now;
    // Long frames: draw fewer points. It never climbs back, because hunting for the limit is itself visible.
    if (ms < 250) this.slow = ms > 27 ? this.slow + 1 : Math.max(0, this.slow - 0.5);
    if (this.slow > 40 && this.share > 0.2) { this.share *= 0.75; this.slow = 0; }
    const dt = Math.min(ms / 1000, 0.05);
    this.time += dt;
    this.rise = Math.min(1, this.rise + dt / 3.2);
    this.draw(dt);
  };

  private draw(dt = 0) {
    const gl = this.gl;
    if (gl.isContextLost()) return;
    const { width: w, height: h } = this.canvas;
    const aspect = w / h;
    const t = this.time;
    const tall = aspect < 1;

    const { eye, look, fov } = this.scene.camera(t, this.scroll, tall);
    const f = unit(sub(look, eye));
    const r = unit(cross(f, [0, 1, 0]));
    const u = cross(r, f);
    const k = 1 / Math.tan(fov * (Math.PI / 360));
    const n = 0.5, far = 240;
    const kx = k / aspect, a = (far + n) / (n - far), b = (2 * far * n) / (n - far);
    const ex = -dot(r, eye), ey = -dot(u, eye), ez = dot(f, eye);
    const cam = new Float32Array([
      r[0] * kx, u[0] * k, -f[0] * a, f[0],
      r[1] * kx, u[1] * k, -f[1] * a, f[1],
      r[2] * kx, u[2] * k, -f[2] * a, f[2],
      ex * kx, ey * k, ez * a + b, -ez,
    ]);

    // The probe: the pointer's place in the scene, or a wander of its own.
    const { wall, wander } = this.scene;
    let [gx, gz] = wander ? wander(t) : [3.5 + Math.sin(t * 0.21) * 8, -9 + Math.sin(t * 0.16 + 1) * 5];
    this.pointer.held += ((this.pointer.on ? 1 : 0) - this.pointer.held) * (1 - Math.exp(-dt * 4));
    if (this.pointer.held > 0.01) {
      const ray: Vec3 = [0, 1, 2].map((i) => f[i] + (r[i] * this.pointer.x) / kx + (u[i] * this.pointer.y) / k) as Vec3;
      const hit = wall !== undefined ? (wall - eye[2]) / Math.min(ray[2], -0.05) : ray[1] < -0.02 ? Math.min(-eye[1] / ray[1], 34) : 34;
      gx += (eye[0] + ray[0] * hit - gx) * this.pointer.held;
      gz += ((wall !== undefined ? eye[1] + ray[1] * hit : eye[2] + ray[2] * hit) - gz) * this.pointer.held;
    }
    const ease = dt ? 1 - Math.exp(-dt * 5) : 1;
    this.probe.x += (gx - this.probe.x) * ease;
    this.probe.z += (gz - this.probe.z) * ease;

    gl.viewport(0, 0, w, h);
    if (this.scene.solid) gl.depthMask(true);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(this.program);
    gl.bindVertexArray(this.vao);
    gl.uniformMatrix4fv(this.at.u_cam, false, cam);
    gl.uniform1f(this.at.u_time, t);
    gl.uniform1f(this.at.u_rise, 1 - Math.pow(1 - this.rise, 2));
    gl.uniform1f(this.at.u_px, this.dpr * Math.min(1.25, 0.8 + h / this.dpr / 2600) * Math.sqrt(Math.min(1.6, this.opts.share / this.share)));
    gl.uniform3f(this.at.u_probe, this.probe.x, this.probe.z, this.rise);
    gl.uniform3f(this.at.u_eye, ...eye);
    gl.uniform2f(this.at.u_mid, ...(this.scene.middle?.(tall) ?? [0, 0]));
    const count = Math.floor(this.count * this.share);
    if (this.scene.solid) {
      // Fewer points have to cover the same surface, so each covers more.
      gl.uniform1f(this.at.u_zoom, (k * h * 0.5) / Math.sqrt(this.share));
      gl.uniform1f(this.at.u_mask, 1);
      gl.colorMask(false, false, false, false);
      gl.drawArrays(gl.POINTS, 0, count);
      gl.colorMask(true, true, true, true);
      gl.depthMask(false);
    }
    gl.uniform1f(this.at.u_mask, 0);
    gl.drawArrays(gl.POINTS, 0, count);
    this.extra?.draw({ cam, eye, t, tall, still: this.opts.still });
  }
}
