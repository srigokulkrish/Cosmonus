/**
 * The home page's city: a point cloud, the way a sensor sees one. Every building is only light on its edges, streets are the
 * gaps, and traffic is the points that move. A probe sweeps over it (the visitor's pointer, or its own slow wander) and
 * whatever it passes lights up: software noticing the real world. Raw WebGL2, additive points, nothing solid.
 */

const VERT = /* glsl */ `#version 300 es
precision highp float;
layout(location=0) in vec3 a_pos;
layout(location=1) in vec4 a_meta; // random, kind (0 building, 1 ground, 2 traffic along x, 3 traffic along z), light, speed
uniform mat4 u_cam;
uniform float u_time, u_rise, u_px;
uniform vec3 u_probe; // x, z, strength
out float v_light;
void main(){
  vec3 p=a_pos;
  float far=length(p.xz-vec2(0.0,-7.0));
  // The city is scanned into being from the centre outward.
  float grown=smoothstep(0.0,1.0,(u_rise*52.0-far)/9.0);
  float light=a_meta.z;
  float size=1.0;
  if(a_meta.y<0.5) p.y*=grown;
  else if(a_meta.y>1.5){
    float run=mod(a_pos.x+u_time*a_meta.w+40.0,80.0)-40.0;
    p=a_meta.y<2.5 ? vec3(run,0.03,a_pos.z) : vec3(a_pos.z,0.03,run-12.0);
    size=1.5;
  }
  float d=distance(p.xz,u_probe.xy);
  float near=exp(-d*d/5.5)*u_probe.z;
  float ring=exp(-pow(d-mod(u_time*1.7,11.0),2.0)*5.0)*exp(-d*0.24)*u_probe.z;
  p.y+=near*0.05*sin(u_time*3.0+a_meta.x*40.0);
  gl_Position=u_cam*vec4(p,1.0);
  float depth=gl_Position.w;
  float fog=smoothstep(50.0,16.0,depth)*smoothstep(1.5,5.0,depth);
  float twinkle=0.8+0.2*sin(u_time*(0.5+a_meta.x)+a_meta.x*60.0);
  v_light=(light*twinkle*1.55+near*(0.35+light)*1.7+ring*0.7*(0.3+light))*fog*grown;
  gl_PointSize=clamp(u_px*size*(1.0+near*0.5)*27.0/depth,1.15,6.0*u_px);
}`;
const FRAG = /* glsl */ `#version 300 es
precision mediump float;
in float v_light; out vec4 o;
void main(){ vec2 q=gl_PointCoord*2.0-1.0; float r=dot(q,q); if(r>1.0) discard; float a=v_light*(1.0-r*0.75); o=vec4(vec3(0.95,0.97,1.0)*a,a); }`;

function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const riverAt = (x: number) => -3.4 + 2.3 * Math.sin(x * 0.19 + 0.6) + 0.06 * x;

/** The plan is the same every time, and the page shows it twice. */
let planned: Float32Array | undefined;

/** Builds the whole city as x, y, z, random, kind, light, speed, unused. */
function plan(): Float32Array {
  const rnd = seeded(11);
  const out: number[] = [];
  const point = (x: number, y: number, z: number, kind: number, light: number, speed = 0) => out.push(x, y, z, rnd(), kind, light, speed, 0);
  const edge = (a: number[], b: number[], step: number, light: number, kind = 0) => {
    const n = Math.max(1, Math.round(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) / step));
    for (let i = 0; i < n; i++) {
      const t = (i + rnd() * 0.7) / n;
      point(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, kind, light * (0.55 + 0.6 * rnd()));
    }
  };
  for (let bx = -27; bx <= 27; bx++) {
    for (let bz = -35; bz <= 9; bz++) {
      const inRiver = (z: number) => Math.abs(z - riverAt(bx)) < 1.15;
      if (inRiver(bz)) continue;
      // Parks: low scattered canopy.
      if (Math.sin(bx * 1.7 + bz * 2.3) * Math.sin(bx * 0.43 - bz * 0.31) > 0.72) {
        for (let i = 0; i < 26; i++) point(bx + rnd() * 0.76 - 0.38, rnd() * rnd() * 0.22, bz + rnd() * 0.76 - 0.38, 0, 0.22 + 0.2 * rnd());
        continue;
      }
      const near = bz > -10;
      const step = near ? 0.075 : 0.14;
      const centre = Math.exp(-((bx - 5) ** 2 + (bz + 11) ** 2) / 26) * 8.5 + Math.exp(-((bx + 10) ** 2 + (bz + 17) ** 2) / 20) * 5.6 + Math.exp(-((bx - 15) ** 2 + (bz + 22) ** 2) / 24) * 5;
      const split = rnd() > 0.45 ? 2 : 1;
      for (let i = 0; i < split; i++) {
        for (let k = 0; k < split; k++) {
          const w = 0.76 / split;
          const gap = split > 1 ? 0.06 : 0;
          const x0 = bx - 0.38 + i * w, x1 = x0 + w - gap, z0 = bz - 0.38 + k * w, z1 = z0 + w - gap;
          const h = 0.1 + rnd() * 0.42 + centre * Math.pow(rnd(), 1.7);
          const top = [[x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]];
          for (let e = 0; e < 4; e++) {
            edge(top[e], top[(e + 1) % 4], step, 0.95);
            edge([top[e][0], 0, top[e][2]], top[e], step * 1.25, 0.5);
          }
          // Floors, faintly, on anything tall.
          for (let y = 0.4; y < h - 0.2; y += 0.34) for (let e = 0; e < 4; e++) edge([top[e][0], y, top[e][2]], [top[(e + 1) % 4][0], y, top[(e + 1) % 4][2]], step * 2, 0.24);
        }
      }
    }
  }
  // Kerbs and the river's surface.
  for (let i = 0; i < 9000; i++) point(rnd() * 56 - 28, 0, rnd() * 46 - 36, 1, 0.1);
  for (let i = 0; i < 2600; i++) {
    const x = rnd() * 56 - 28;
    point(x, 0, riverAt(x) + (rnd() - 0.5) * 2, 1, 0.16);
  }
  // Traffic keeps to the streets, which run on the half-units.
  for (let i = 0; i < 1500; i++) {
    const along = rnd() > 0.5 ? 2 : 3;
    const street = Math.round(rnd() * 44 - (along === 2 ? 35 : 22)) + 0.5;
    const way = rnd() > 0.5 ? 1 : -1;
    point(rnd() * 80 - 40, 0, street + way * 0.035, along, 1.25, way * (0.35 + rnd() * 0.75));
  }
  // Random order, so drawing fewer points still covers the whole city.
  const n = out.length / 8;
  const data = new Float32Array(out.length);
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  order.forEach((from, to) => { for (let c = 0; c < 8; c++) data[to * 8 + c] = out[from * 8 + c]; });
  return data;
}

type Vec3 = [number, number, number];
const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a: Vec3): Vec3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

export class CityEngine {
  private gl: WebGL2RenderingContext;
  private program!: WebGLProgram;
  private vao!: WebGLVertexArrayObject;
  private buffer!: WebGLBuffer;
  private at: Record<string, WebGLUniformLocation | null> = {};
  private count = 0;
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

  constructor(private canvas: HTMLCanvasElement, private opts: { share: number; maxDpr: number; still: boolean }) {
    const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, powerPreference: "low-power" });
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
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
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
    for (const u of ["u_cam", "u_time", "u_rise", "u_px", "u_probe"]) this.at[u] = gl.getUniformLocation(program, u);
    const data = (planned ??= plan());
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
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    // #080808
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

    // A slow drift over the city; scrolling lifts the camera away.
    const s = this.scroll;
    const eye: Vec3 = [Math.sin(t * 0.045) * 3.2 - 1.5, (tall ? 7.4 : 4.9) + s * 5, (tall ? 11 : 9.5) - s * 2];
    const look: Vec3 = [Math.sin(t * 0.045) * 1.2 + (tall ? 2.5 : 0), tall ? -1.8 : 0.5, -9];
    const f = unit(sub(look, eye));
    const r = unit(cross(f, [0, 1, 0]));
    const u = cross(r, f);
    const k = 1 / Math.tan((tall ? 54 : 42) * (Math.PI / 360));
    const n = 0.1, far = 90;
    const kx = k / aspect, a = (far + n) / (n - far), b = (2 * far * n) / (n - far);
    const ex = -dot(r, eye), ey = -dot(u, eye), ez = dot(f, eye);
    const cam = new Float32Array([
      r[0] * kx, u[0] * k, -f[0] * a, f[0],
      r[1] * kx, u[1] * k, -f[1] * a, f[1],
      r[2] * kx, u[2] * k, -f[2] * a, f[2],
      ex * kx, ey * k, ez * a + b, -ez,
    ]);

    // The probe: the pointer's place on the ground, or a wander between districts.
    let gx = 3.5 + Math.sin(t * 0.21) * 8, gz = -9 + Math.sin(t * 0.16 + 1) * 5;
    this.pointer.held += ((this.pointer.on ? 1 : 0) - this.pointer.held) * (1 - Math.exp(-dt * 4));
    if (this.pointer.held > 0.01) {
      const ray: Vec3 = [0, 1, 2].map((i) => f[i] + (r[i] * this.pointer.x) / kx + (u[i] * this.pointer.y) / k) as Vec3;
      const hit = ray[1] < -0.02 ? Math.min(-eye[1] / ray[1], 34) : 34;
      gx += (eye[0] + ray[0] * hit - gx) * this.pointer.held;
      gz += (eye[2] + ray[2] * hit - gz) * this.pointer.held;
    }
    const ease = dt ? 1 - Math.exp(-dt * 5) : 1;
    this.probe.x += (gx - this.probe.x) * ease;
    this.probe.z += (gz - this.probe.z) * ease;

    gl.viewport(0, 0, w, h);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(this.program);
    gl.bindVertexArray(this.vao);
    gl.uniformMatrix4fv(this.at.u_cam, false, cam);
    gl.uniform1f(this.at.u_time, t);
    gl.uniform1f(this.at.u_rise, 1 - Math.pow(1 - this.rise, 2));
    gl.uniform1f(this.at.u_px, this.dpr * Math.min(1.25, 0.8 + h / this.dpr / 2600) * Math.sqrt(Math.min(1.6, this.opts.share / this.share)));
    gl.uniform3f(this.at.u_probe, this.probe.x, this.probe.z, this.rise);
    gl.drawArrays(gl.POINTS, 0, Math.floor(this.count * this.share));
  }
}
