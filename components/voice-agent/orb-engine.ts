/**
 * The orb: thousands of additive light points on a WebGL2 canvas, with a small bloom pass. No library and no solid
 * geometry; every shape is particles moved in the vertex shader. Framework-free: give it a canvas and an OrbSignal.
 *
 * States are weights (listen, think, speak) that ease toward 0 or 1, and every speed is integrated over time, so a
 * change of state never makes a particle jump.
 */

export type OrbState = "idle" | "listening" | "thinking" | "speaking";

/** What the orb reacts to. `sample` is called once per frame, just before the fields are read. */
export type OrbSignal = {
  state: OrbState;
  /** Overall loudness, 0–1: the microphone while listening, the agent's voice while speaking. */
  level: number;
  /** 16 frequency bands, low to high, 0–1. */
  spectrum: Float32Array;
  /** The pointer is over it. */
  near?: boolean;
  sample?: (now: number) => void;
};

export type OrbOptions = {
  particles: number;
  /** Orb radius as a share of half the canvas's shorter side. */
  fit: number;
  /** Moves the orb up (positive) by a share of half the canvas height. */
  lift?: number;
  maxDpr: number;
  maxFps?: number;
  calm?: boolean;
};

const BANDS = 16;
const HISTORY = 24;

const NOISE = /* glsl */ `
vec4 permute(vec4 x){return mod((x*34.0+1.0)*x,289.0);}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g;
  vec3 i1=min(g,l.zxy); vec3 i2=max(g,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-0.5;
  i=mod(i,289.0);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  vec3 ns=vec3(2.0/7.0,-13.0/14.0,1.0/7.0);
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=1.79284291400159-0.85373472095314*vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const POINT_VERT = /* glsl */ `#version 300 es
precision highp float;
layout(location=0) in vec3 a_dir;
layout(location=1) in vec4 a_rnd;
layout(location=2) in float a_kind; // 0 shell, 1 inner light, 2 orbital trail, 3 dust
uniform float u_time, u_life, u_swirl, u_listen, u_think, u_speak, u_level, u_size, u_motion;
uniform vec2 u_scale, u_lift;
uniform float u_spec[${BANDS}];
uniform float u_env[${HISTORY}];
out vec4 v_color;
${NOISE}
float band(float x){ float f=clamp(x,0.0,1.0)*${BANDS - 1}.0; int i=int(f); return mix(u_spec[i],u_spec[min(i+1,${BANDS - 1})],fract(f)); }
float voice(float x){ float f=clamp(x,0.0,1.0)*${HISTORY - 1}.0; int i=int(f); return mix(u_env[i],u_env[min(i+1,${HISTORY - 1})],fract(f)); }
mat2 rot(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }

void main(){
  vec3 d=a_dir;
  float t=u_time;
  float breath=sin(t*0.85)*0.5+sin(t*0.53+1.3)*0.5;
  float alpha=1.0, size=1.0;
  vec3 p;

  if(a_kind<1.5){
    // Every particle turns at its own pace, so the shell slides over itself like slow weather.
    d.xz=rot(u_swirl*(0.75+a_rnd.x*0.5))*d.xz;
    float n1=snoise(d*1.35+vec3(0.0,t*0.13,t*0.05));
    float n2=snoise(d*3.1-vec3(t*0.17,0.0,t*0.11));
    vec3 drift=vec3(n2,snoise(d*2.0+vec3(19.1,t*0.12,3.7)),n1);

    float inner=step(0.5,a_kind);
    float r=mix(1.0+(a_rnd.x-0.5)*0.05,0.25+0.7*pow(a_rnd.x,0.6),inner);
    r+=(n1*0.055+n2*0.025)*(1.0-inner*0.5);
    r*=1.0+0.028*breath;

    // Listening: open up; each band of latitude answers to its own part of the voice, low at the equator.
    float s=band(abs(d.y)*0.9+n1*0.08);
    r+=u_listen*u_motion*(0.10+s*(0.10+0.34*a_rnd.y*a_rnd.y)+n1*u_level*0.16);

    // Speaking: each syllable leaves the centre as a wave; the loosest particles are thrown and fall back.
    float e=voice(0.5+0.5*n1);
    r+=u_speak*u_motion*(e*(0.09+0.10*n2)+pow(a_rnd.z,5.0)*voice(a_rnd.w)*0.75);

    // Thinking: gather toward the centre, each particle setting off at a slightly different moment.
    float g=smoothstep(a_rnd.y*0.45,0.55+a_rnd.y*0.45,u_think);
    r=mix(r,0.12+0.52*pow(a_rnd.x,1.4)+0.05*sin(u_swirl*3.0+a_rnd.w*6.28),g*0.92);

    // A share of the shell is always letting go, drifting off and forming again.
    float ph=fract(u_life*(0.6+a_rnd.w*0.8)+a_rnd.y*7.0);
    float loose=smoothstep(0.0,0.12,0.26+0.34*u_speak-a_rnd.z)*(1.0-g);
    float away=smoothstep(0.45,1.0,ph)*loose;
    p=d*r+(d*0.45+drift*0.42)*away*(0.6+0.7*u_speak*u_motion);
    alpha*=(1.0-away)*mix(1.0,smoothstep(0.0,0.14,ph),loose);

    // Energy waves: thin fronts of light that cross the surface.
    float wave=pow(0.5+0.5*sin(n1*5.0+d.y*3.5-t*0.8),10.0);
    alpha*=0.30+0.32*a_rnd.w+wave*0.85+u_listen*s*0.6+u_speak*e*0.75;
    alpha*=mix(1.0,0.55,inner)*mix(1.0,0.62,g);
    size=0.6+0.9*pow(a_rnd.w,3.0)+wave*0.35;
  } else if(a_kind<2.5){
    // Orbital trails: five tilted rings, each a comet of particles that thins toward its tail.
    float k=floor(a_rnd.x*5.0);
    float tail=a_rnd.y*a_rnd.y;
    float a=u_swirl*(1.5+k*0.22)+k*2.4-tail*2.7;
    float rad=(1.20+k*0.075)*(1.0+0.08*u_listen+0.10*u_speak*u_level)*mix(1.0,0.58,u_think);
    p=vec3(cos(a),0.0,sin(a))*rad;
    p+=(a_dir*0.012+vec3(0.0,sin(a*3.0+t)*0.014,0.0))*(1.0+tail*4.0);
    p.yz=rot(0.45+k*0.62)*p.yz; p.xy=rot(k*1.13)*p.xy;
    alpha=(1.0-tail)*(0.24+0.30*u_think+0.2*u_level);
    size=0.45+0.5*(1.0-tail);
  } else {
    // Dust: the air around the orb.
    float r=1.15+1.5*a_rnd.x*a_rnd.x;
    d.xz=rot(u_swirl*0.22/r)*d.xz;
    p=d*r*mix(1.0,0.82,u_think);
    p+=0.10*vec3(sin(t*0.21+a_rnd.y*40.0),sin(t*0.17+a_rnd.z*40.0),sin(t*0.19+a_rnd.w*40.0));
    alpha=(0.10+0.24*a_rnd.w)*(0.6+0.4*sin(t*(0.4+a_rnd.y)+a_rnd.z*30.0));
    size=0.5+1.1*a_rnd.z*a_rnd.z;
  }

  p.xy=rot(0.18)*p.xy; p.yz=rot(-0.28+0.05*sin(t*0.2))*p.yz;
  p.y+=0.025*sin(t*0.6)*u_motion;

  const float CAM=4.4;
  float persp=CAM/(CAM-p.z);
  gl_Position=vec4(p.xy*persp*u_scale+u_lift,0.0,1.0);

  // Depth: the far side falls into shadow; points off the focal plane grow soft and faint.
  float blur=abs(p.z-0.55);
  float coc=1.0+blur*blur*0.55;
  alpha*=mix(0.22,1.0,smoothstep(-1.1,0.95,p.z))/(coc*coc);
  gl_PointSize=clamp(u_size*size*persp*coc,1.0,40.0);

  vec3 white=vec3(1.0,0.985,0.96), ivory=vec3(1.0,0.93,0.82), gold=vec3(1.0,0.76,0.42);
  vec3 col=mix(white,ivory,smoothstep(0.35,0.7,a_rnd.z));
  col=mix(col,gold,smoothstep(0.70,0.86,fract(a_rnd.z*7.0+a_rnd.x))*0.95);
  // Metallic glint: a few grains catch the light for an instant.
  float glint=pow(max(0.0,sin(t*(0.7+a_rnd.x*1.6)+a_rnd.w*80.0)),40.0)*step(0.8,a_rnd.y);
  v_color=vec4(col*alpha*(1.0+glint*4.0),1.0);
}`;

const POINT_FRAG = /* glsl */ `#version 300 es
precision mediump float;
in vec4 v_color; out vec4 o;
void main(){ vec2 q=gl_PointCoord*2.0-1.0; float r=dot(q,q); if(r>1.0) discard; float f=1.0-r; o=vec4(v_color.rgb*f*f,1.0); }`;

const QUAD_VERT = /* glsl */ `#version 300 es
out vec2 v_uv;
void main(){ v_uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(v_uv*2.0-1.0,0.0,1.0); }`;

const BLUR_FRAG = /* glsl */ `#version 300 es
precision highp float;
in vec2 v_uv; out vec4 o; uniform sampler2D u_tex; uniform vec2 u_step;
void main(){
  vec3 c=texture(u_tex,v_uv).rgb*0.227;
  c+=(texture(u_tex,v_uv+u_step*1.385).rgb+texture(u_tex,v_uv-u_step*1.385).rgb)*0.316;
  c+=(texture(u_tex,v_uv+u_step*3.231).rgb+texture(u_tex,v_uv-u_step*3.231).rgb)*0.070;
  o=vec4(c,1.0);
}`;

const FINAL_FRAG = /* glsl */ `#version 300 es
precision highp float;
in vec2 v_uv; out vec4 o; uniform sampler2D u_scene, u_near, u_far; uniform float u_glow;
float hash(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
void main(){
  vec3 c=texture(u_scene,v_uv).rgb+texture(u_near,v_uv).rgb*0.55*u_glow+texture(u_far,v_uv).rgb*0.6*u_glow;
  c=1.0-exp(-c*1.35);
  vec2 e=smoothstep(vec2(0.0),vec2(0.06),v_uv)*smoothstep(vec2(0.0),vec2(0.06),1.0-v_uv);
  c*=e.x*e.y;
  c=max(c+(hash(gl_FragCoord.xy)-0.5)/255.0,0.0);
  o=vec4(c,max(c.r,max(c.g,c.b)));
}`;

type Target = { tex: WebGLTexture; fbo: WebGLFramebuffer; w: number; h: number };
type Program = { program: WebGLProgram; at: (name: string) => WebGLUniformLocation | null };

/** Small seeded generator: the same orb on every visit. */
function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class OrbEngine {
  private gl: WebGL2RenderingContext;
  private points!: Program;
  private blur!: Program;
  private final!: Program;
  private scene!: Target;
  private near!: [Target, Target];
  private far!: [Target, Target];
  private vao!: WebGLVertexArrayObject;
  private half = false;
  private raf = 0;
  private running = false;
  private last = 0;
  private time = 20;
  private life = 0;
  private swirl = 0;
  private w = { listen: 0, think: 0, speak: 0 };
  private level = 0;
  private env = new Float32Array(HISTORY);
  private envClock = 0;
  private spec = new Float32Array(BANDS);
  /** Adaptive quality: 1 is everything; falls when frames run long. */
  private quality = 1;
  private slow = 0;
  private dpr = 1;

  constructor(
    private canvas: HTMLCanvasElement,
    private signal: OrbSignal,
    private opts: OrbOptions,
  ) {
    const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, depth: false, premultipliedAlpha: true, powerPreference: "low-power" });
    if (!gl) throw new Error("WebGL2 unavailable");
    this.gl = gl;
    this.setup();
    canvas.addEventListener("webglcontextlost", this.onLost);
    canvas.addEventListener("webglcontextrestored", this.onRestored);
  }

  private onLost = (e: Event) => {
    e.preventDefault();
    cancelAnimationFrame(this.raf);
  };
  private onRestored = () => {
    this.setup();
    if (this.running) this.loop();
  };

  private setup() {
    const gl = this.gl;
    this.half = !!gl.getExtension("EXT_color_buffer_float") || !!gl.getExtension("EXT_color_buffer_half_float");
    this.points = this.link(POINT_VERT, POINT_FRAG);
    this.blur = this.link(QUAD_VERT, BLUR_FRAG);
    this.final = this.link(QUAD_VERT, FINAL_FRAG);
    this.vao = this.particles();
    gl.disable(gl.DEPTH_TEST);
    this.canvas.width = 0;
    this.resize();
  }

  private link(vert: string, frag: string): Program {
    const gl = this.gl;
    const program = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(shader) ?? "shader");
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(program) ?? "link");
    const cache = new Map<string, WebGLUniformLocation | null>();
    return {
      program,
      at: (name) => {
        if (!cache.has(name)) cache.set(name, gl.getUniformLocation(program, name));
        return cache.get(name)!;
      },
    };
  }

  private particles(): WebGLVertexArrayObject {
    const gl = this.gl;
    const n = this.opts.particles;
    const rnd = seeded(7);
    const data = new Float32Array(n * 8);
    for (let i = 0; i < n; i++) {
      // Even points on a sphere, taken in random order so drawing fewer still covers all of it.
      const y = 1 - 2 * rnd();
      const a = rnd() * Math.PI * 2;
      const r = Math.sqrt(1 - y * y);
      const k = rnd();
      data.set([Math.cos(a) * r, y, Math.sin(a) * r, rnd(), rnd(), rnd(), rnd(), k < 0.74 ? 0 : k < 0.84 ? 1 : k < 0.94 ? 2 : 3], i * 8);
    }
    const vao = gl.createVertexArray()!;
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    ([[0, 3, 0], [1, 4, 12], [2, 1, 28]] as const).forEach(([loc, size, offset]) => {
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 32, offset);
    });
    gl.bindVertexArray(null);
    return vao;
  }

  private target(w: number, h: number): Target {
    const gl = this.gl;
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    if (this.half) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    for (const [k, v] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    const fbo = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    return { tex, fbo, w, h };
  }

  resize() {
    const gl = this.gl;
    if (gl.isContextLost()) return;
    this.dpr = Math.min(window.devicePixelRatio || 1, this.opts.maxDpr) * (this.quality < 0.7 ? 0.75 : 1);
    const w = Math.max(2, Math.round(this.canvas.clientWidth * this.dpr));
    const h = Math.max(2, Math.round(this.canvas.clientHeight * this.dpr));
    if (w === this.canvas.width && h === this.canvas.height) return;
    this.canvas.width = w;
    this.canvas.height = h;
    if (this.scene) {
      for (const t of [this.scene, ...this.near, ...this.far]) {
        gl.deleteTexture(t.tex);
        gl.deleteFramebuffer(t.fbo);
      }
    }
    const part = (k: number) => this.target(Math.max(1, Math.round(w / k)), Math.max(1, Math.round(h / k)));
    this.scene = part(1);
    this.near = [part(4), part(4)];
    this.far = [part(12), part(12)];
    if (!this.running) this.draw();
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    this.loop();
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  destroy() {
    this.stop();
    this.canvas.removeEventListener("webglcontextlost", this.onLost);
    this.canvas.removeEventListener("webglcontextrestored", this.onRestored);
    // Free GPU memory without losing the context: React may mount again on this same canvas.
    const gl = this.gl;
    for (const t of [this.scene, ...this.near, ...this.far]) {
      gl.deleteTexture(t.tex);
      gl.deleteFramebuffer(t.fbo);
    }
    for (const p of [this.points, this.blur, this.final]) gl.deleteProgram(p.program);
    gl.deleteVertexArray(this.vao);
  }

  private loop = () => {
    this.raf = requestAnimationFrame(this.loop);
    const now = performance.now();
    const ms = now - this.last;
    if (this.opts.maxFps && ms < 1000 / this.opts.maxFps - 3) return;
    this.last = now;
    this.adapt(ms);
    this.advance(Math.min(ms / 1000, 0.05), now);
    this.draw();
  };

  /** Steps quality down when frames stay long. It never steps back up: hunting for the limit is itself visible. */
  private adapt(ms: number) {
    if (ms > 250) return; // a paused tab, not a slow one
    const budget = this.opts.maxFps ? 1000 / this.opts.maxFps + 14 : 27;
    this.slow = ms > budget ? this.slow + 1 : Math.max(0, this.slow - 0.5);
    if (this.slow > 40 && this.quality > 0.35) {
      this.quality -= 0.18;
      this.slow = 0;
      this.resize();
    }
  }

  private advance(dt: number, now: number) {
    const s = this.signal;
    s.sample?.(now);
    const ease = (rate: number) => 1 - Math.exp(-dt * rate);
    const toward = (k: keyof OrbEngine["w"], on: boolean, up: number, down: number, rest = 0) => {
      this.w[k] += ((on ? 1 : rest) - this.w[k]) * ease(on ? up : down);
    };
    toward("listen", s.state === "listening", 2.6, 1.7, s.near && s.state === "idle" ? 0.3 : 0);
    toward("think", s.state === "thinking", 1.9, 2.2);
    toward("speak", s.state === "speaking", 3.4, 1.5);

    this.level += (s.level - this.level) * ease(s.level > this.level ? 18 : 6);
    for (let i = 0; i < BANDS; i++) this.spec[i] += (s.spectrum[i] - this.spec[i]) * ease(s.spectrum[i] > this.spec[i] ? 20 : 7);
    // The voice's recent past, 25 ms a step, so each syllable can travel through the orb.
    this.envClock += dt;
    while (this.envClock > 0.025) {
      this.envClock -= 0.025;
      this.env.copyWithin(1, 0);
      this.env[0] = this.level;
    }

    const pace = this.opts.calm ? 0.3 : 1;
    this.time += dt * pace;
    this.life += dt * pace * (0.075 + 0.12 * this.w.speak + 0.03 * this.w.listen);
    this.swirl += dt * pace * (0.13 + 0.06 * this.w.listen + 1.5 * this.w.think * this.w.think + 0.1 * this.w.speak);
  }

  private quad(p: Program, to: Target | null) {
    const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, to?.fbo ?? null);
    gl.viewport(0, 0, to?.w ?? this.canvas.width, to?.h ?? this.canvas.height);
    gl.useProgram(p.program);
  }

  private blurTo(from: Target, [a, b]: [Target, Target]) {
    const gl = this.gl;
    const pass = (src: Target, dst: Target, x: number, y: number) => {
      this.quad(this.blur, dst);
      gl.bindTexture(gl.TEXTURE_2D, src.tex);
      gl.uniform1i(this.blur.at("u_tex"), 0);
      gl.uniform2f(this.blur.at("u_step"), x / dst.w, y / dst.h);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    pass(from, a, 1, 0);
    pass(a, b, 0, 1);
    pass(b, a, 1.6, 0);
    pass(a, b, 0, 1.6);
  }

  private draw() {
    const gl = this.gl;
    if (gl.isContextLost()) return;
    const { width: w, height: h } = this.canvas;
    const radius = (Math.min(w, h) / 2) * this.opts.fit;
    const count = Math.floor(this.opts.particles * this.quality);
    const u = this.points.at;

    gl.bindFramebuffer(gl.FRAMEBUFFER, this.scene.fbo);
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(this.points.program);
    gl.bindVertexArray(this.vao);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.uniform1f(u("u_time"), this.time);
    gl.uniform1f(u("u_life"), this.life);
    gl.uniform1f(u("u_swirl"), this.swirl);
    gl.uniform1f(u("u_listen"), this.w.listen);
    gl.uniform1f(u("u_think"), this.w.think);
    gl.uniform1f(u("u_speak"), this.w.speak);
    gl.uniform1f(u("u_level"), this.level);
    gl.uniform1f(u("u_motion"), this.opts.calm ? 0.35 : 1);
    // Fewer particles are drawn larger, so the orb keeps the same amount of light at every size.
    gl.uniform1f(u("u_size"), Math.max(1.3 * this.dpr, (radius * 2.7) / Math.sqrt(count)));
    gl.uniform2f(u("u_scale"), (radius * 2) / w, (radius * 2) / h);
    gl.uniform2f(u("u_lift"), 0, this.opts.lift ?? 0);
    gl.uniform1fv(u("u_spec"), this.spec);
    gl.uniform1fv(u("u_env"), this.env);
    gl.drawArrays(gl.POINTS, 0, count);
    gl.disable(gl.BLEND);

    gl.activeTexture(gl.TEXTURE0);
    this.blurTo(this.scene, this.near);
    this.blurTo(this.near[1], this.far);

    this.quad(this.final, null);
    [this.scene, this.near[1], this.far[1]].forEach((t, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, t.tex);
    });
    gl.uniform1i(this.final.at("u_scene"), 0);
    gl.uniform1i(this.final.at("u_near"), 1);
    gl.uniform1i(this.final.at("u_far"), 2);
    gl.uniform1f(this.final.at("u_glow"), 1 + 0.35 * this.w.think + 0.5 * this.w.speak * this.level);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindVertexArray(null);
  }
}

/** For browsers without WebGL2: the same idea, held still. A sphere of points, no solid shape. */
export function drawStillOrb(canvas: HTMLCanvasElement, fit: number, lift = 0) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = (canvas.width = canvas.clientWidth * dpr);
  const h = (canvas.height = canvas.clientHeight * dpr);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const rnd = seeded(7);
  const R = (Math.min(w, h) / 2) * fit;
  for (let i = 0; i < 2600; i++) {
    const y = 1 - 2 * rnd();
    const a = rnd() * Math.PI * 2;
    const r = Math.sqrt(1 - y * y);
    const z = Math.sin(a) * r;
    ctx.fillStyle = `rgba(255,${rnd() > 0.75 ? "214,150" : "248,236"},${0.15 + 0.3 * (z + 1)})`;
    const s = dpr * (0.5 + rnd());
    ctx.fillRect(w / 2 + Math.cos(a) * r * R, h / 2 - (lift * h) / 2 + y * R, s, s);
  }
}
