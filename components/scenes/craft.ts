import type { Extra, Vec3 } from "./engine";

/**
 * Two craft that fly round the Earth on the home page: a crewed capsule with solar wings and a winged ship, at opposite ends of one loop. They come out from
 * behind the planet, cross the open side of the page, pass in front of it and go round. Solid, lit from the same side as the Earth,
 * and each trailing one thread of light. Our own shapes: nobody's real
 * vehicle, and never a plain finned rocket, which reads as a missile when it flies level over
 * real countries.
 */
const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: Vec3): Vec3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

/* ---------------------------------------------------------------- shapes: x right, y up, z forward. x y z, normal, paint */

class Shape {
  out: number[] = [];
  private put(p: Vec3, n: Vec3, paint: number) { this.out.push(...p, ...n, paint); }

  /** A body turned round its length: [z, radius, paint of the stretch that starts here]. `flat` squashes it; `under` paints the belly. */
  turned(profile: [number, number, number][], flat = 1, under?: number) {
    const N = 48;
    const slope = profile.map((_, i) => {
      const a = profile[Math.max(0, i - 1)], b = profile[Math.min(profile.length - 1, i + 1)];
      return Math.atan2(a[1] - b[1], b[0] - a[0]);
    });
    const at = (i: number, k: number): [Vec3, Vec3] => {
      const a = (k / N) * Math.PI * 2, [z, r] = profile[i], c = Math.cos(slope[i]);
      return [[Math.cos(a) * r, Math.sin(a) * r * flat, z], unit([Math.cos(a) * c, (Math.sin(a) * c) / flat, Math.sin(slope[i])])];
    };
    for (let i = 0; i + 1 < profile.length; i++) for (let k = 0; k < N; k++) {
      const belly = under !== undefined && Math.sin(((k + 0.5) / N) * Math.PI * 2) < -0.25;
      const paint = belly ? under : profile[i][2];
      const q = [at(i, k), at(i, k + 1), at(i + 1, k + 1), at(i, k), at(i + 1, k + 1), at(i + 1, k)];
      for (const [p, n] of q) this.put(p, n, paint);
    }
    return this;
  }

  /** A flat fin: four corners, and how thick it is. `under` paints the side that faces down. */
  fin(c: [Vec3, Vec3, Vec3, Vec3], thick: number, paint: number, under = paint) {
    const n = unit(cross(sub(c[1], c[0]), sub(c[3], c[0])));
    const up = (p: Vec3, s: number): Vec3 => [p[0] + n[0] * thick * s, p[1] + n[1] * thick * s, p[2] + n[2] * thick * s];
    for (const s of [1, -1]) {
      const face: Vec3 = [n[0] * s, n[1] * s, n[2] * s];
      for (const i of [0, 1, 2, 0, 2, 3]) this.put(up(c[i], s), face, face[1] < -0.3 ? under : paint);
    }
    for (let i = 0; i < 4; i++) {
      const a = c[i], b = c[(i + 1) % 4], side = unit(cross(sub(b, a), n));
      for (const [p, s] of [[a, 1], [b, 1], [b, -1], [a, 1], [b, -1], [a, -1]] as [Vec3, number][]) this.put(up(p, s), side, paint);
    }
    return this;
  }
}

const WHITE = 0.95, GREY = 0.5, DARK = 0.13, BELLY = 0.42;

function capsule() {
  const s = new Shape();
  s.turned([[-0.86, 0.13, DARK], [-0.74, 0.085, GREY], [-0.66, 0.05, GREY], [-0.64, 0.05, GREY], [-0.64, 0.2, GREY], [-0.58, 0.225, WHITE], [-0.2, 0.225, GREY], [-0.17, 0.225, WHITE], [0.08, 0.225, DARK], [0.12, 0.225, DARK], [0.13, 0.265, GREY], [0.17, 0.27, WHITE], [0.56, 0.12, GREY], [0.58, 0.1, GREY], [0.68, 0.1, DARK], [0.69, 0.001, DARK]]);
  // Two solar wings of three panels each, tilted to the sun.
  const lean = 0.62, at = (x: number, along: number): Vec3 => [x, along * Math.sin(lean), -0.3 + along * Math.cos(lean)];
  const plate = (x: number, a: number, b: number, h: number, thick: number, paint: number) => s.fin([at(x * a, -h), at(x * b, -h), at(x * b, h), at(x * a, h)], thick, paint);
  for (const x of [1, -1]) {
    plate(x, 0.2, 0.36, 0.02, 0.014, GREY);
    for (let i = 0; i < 3; i++) {
      const a = 0.36 + i * 0.36;
      plate(x, a, a + 0.34, 0.24, 0.008, WHITE);
      for (let k = 0; k < 2; k++) plate(x, a + 0.018 + k * 0.155, a + 0.165 + k * 0.155, 0.222, 0.012, 0.24);
    }
  }
  return s.out;
}

/** Round and blunt, with wings swept up: a ship that carries people home. A sharp nose and two tails would make it a fighter. */
function ship() {
  const s = new Shape();
  const body: [number, number, number][] = Array.from({ length: 30 }, (_, i) => {
    const q = i / 29;
    return [-0.66 + q * 1.36, 0.27 * Math.sqrt(Math.max(0, 1 - Math.pow(q, 4.2))) * (0.8 + 0.2 * Math.min(1, q * 3)), q > 0.79 && q < 0.87 ? DARK : q > 0.3 && q < 0.33 ? GREY : WHITE];
  });
  s.turned([[-0.66, 0.001, DARK], ...body], 0.82, BELLY);
  for (const x of [1, -1]) {
    s.fin([[x * 0.16, -0.1, 0.2], [x * 0.66, 0.2, -0.46], [x * 0.66, 0.2, -0.66], [x * 0.16, -0.1, -0.6]], 0.02, WHITE, BELLY);
    const bell = new Shape().turned([[-0.78, 0.08, DARK], [-0.62, 0.055, GREY]]).out;
    for (let i = 0; i < bell.length; i += 7) bell[i] += x * 0.1;
    s.out.push(...bell);
  }
  s.fin([[0, 0.16, -0.2], [0, 0.36, -0.52], [0, 0.36, -0.66], [0, 0.16, -0.62]], 0.014, GREY);
  return s.out;
}

/* ---------------------------------------------------------------- the loop, measured from the middle of the Earth */

const WIDE: Vec3[] = [[1, 4.6, -8], [-5.2, 5.5, -5.5], [-10.6, 5.4, -1.5], [-13, 3.9, 2.2], [-10.4, 2.2, 5.2], [-4.5, 1.6, 7], [3, 2.6, 7.6], [10, 4.8, 4.5], [12, 6.2, -2], [7.5, 5.2, -7]];
const TALL: Vec3[] = [[1, 4.4, -7.5], [-2, 6, -5], [-3.9, 5.6, -1.5], [-3.9, 3.4, 3], [-1.6, 1.6, 6.8], [2, 1.2, 7.6], [6, 2.6, 5], [7, 4.4, -1], [5, 4.6, -6]];

/** The loop as evenly spaced places, so a craft keeps its speed. */
function measure(k: Vec3[]): { at: Vec3[]; long: number } {
  const raw: Vec3[] = [], n = k.length, STEP = 40;
  for (let i = 0; i < n; i++) for (let j = 0; j < STEP; j++) {
    const [a, b, c, d] = [k[(i + n - 1) % n], k[i], k[(i + 1) % n], k[(i + 2) % n]], q = j / STEP;
    raw.push([0, 1, 2].map((x) => 0.5 * (2 * b[x] + (c[x] - a[x]) * q + (2 * a[x] - 5 * b[x] + 4 * c[x] - d[x]) * q * q + (3 * b[x] - a[x] - 3 * c[x] + d[x]) * q ** 3)) as Vec3);
  }
  const far = [0];
  for (let i = 1; i <= raw.length; i++) far.push(far[i - 1] + Math.hypot(...sub(raw[i % raw.length], raw[i - 1])));
  const out: Vec3[] = [];
  for (let i = 0, j = 0; i < 400; i++) {
    const want = (i / 400) * far[raw.length];
    while (far[j + 1] < want) j++;
    const q = (want - far[j]) / (far[j + 1] - far[j]), a = raw[j], b = raw[(j + 1) % raw.length];
    out.push([0, 1, 2].map((x) => a[x] + (b[x] - a[x]) * q) as Vec3);
  }
  return { at: out, long: far[raw.length] };
}
function on(loop: Vec3[], u: number): Vec3 {
  const x = (((u % 1) + 1) % 1) * loop.length, i = Math.floor(x), a = loop[i % loop.length], b = loop[(i + 1) % loop.length];
  return [0, 1, 2].map((c) => a[c] + (b[c] - a[c]) * (x - i)) as Vec3;
}

/* ---------------------------------------------------------------- drawing */

/** How much of the line from the eye to `v_w` is clear of the Earth: 0 behind it. */
const CLEAR = /* glsl */ `
uniform vec3 u_eye, u_mid; uniform float u_r; in vec3 v_w;
float clear(){ vec3 d=v_w-u_eye; float l=length(d); d/=l; float m=dot(u_mid-u_eye,d); float off=length(u_eye+d*m-u_mid); return l<m?1.0:smoothstep(u_r,u_r+0.05,off); }`;

const BODY_V = /* glsl */ `#version 300 es
layout(location=0) in vec3 a_p; layout(location=1) in vec3 a_n; layout(location=2) in float a_paint;
uniform mat4 u_cam; uniform mat3 u_turn; uniform vec3 u_at; uniform float u_size;
out vec3 v_w, v_n; out float v_paint;
void main(){ v_w=u_at+u_turn*a_p*u_size; v_n=u_turn*a_n; v_paint=a_paint; gl_Position=u_cam*vec4(v_w,1.0); }`;
// In the light look the canvas is turned over by CSS (.turn in globals.css), so the craft is drawn turned over, to come out right.
const BODY_F = /* glsl */ `#version 300 es
precision highp float;
${CLEAR}
in vec3 v_n; in float v_paint; uniform float u_ink; out vec4 o;
void main(){
  if(clear()<0.5) discard;
  vec3 v=normalize(u_eye-v_w), n=normalize(v_n); if(dot(n,v)<0.0) n=-n;
  vec3 sun=normalize(vec3(-0.45,0.75,0.5));
  float day=max(0.0,dot(n,sun)), rim=pow(1.0-max(0.0,dot(n,v)),3.0), shine=pow(max(0.0,dot(n,normalize(sun+v))),40.0);
  float c=v_paint*(0.2+0.3*max(0.0,-n.y)+0.85*day)+0.28*shine+0.22*rim;
  float paper=clamp(v_paint*(0.3+0.5*day)+0.25*shine,0.0,0.93);
  o=vec4(mix(vec3(min(c,1.0))*vec3(0.97,0.985,1.0),vec3((1.0-paper/1.013)/1.4),u_ink),1.0);
}`;
const TRAIL_V = /* glsl */ `#version 300 es
layout(location=0) in vec3 a_p; layout(location=1) in vec2 a_q; uniform mat4 u_cam; out vec3 v_w; out vec2 v_q;
void main(){ v_w=a_p; v_q=a_q; gl_Position=u_cam*vec4(a_p,1.0); }`;
const TRAIL_F = /* glsl */ `#version 300 es
precision highp float;
${CLEAR}
in vec2 v_q; out vec4 o; // along (0 at the engine), across
void main(){
  float a=abs(v_q.y), core=exp(-a*a*26.0), halo=exp(-a*a*5.0)*(1.0-a);
  float fade=pow(1.0-v_q.x,2.2), flame=exp(-v_q.x*38.0);
  float l=(core*0.6*fade+halo*(0.1*fade+0.75*flame)+core*flame)*clear();
  o=vec4(mix(vec3(0.84,0.91,1.0),vec3(1.0,0.9,0.76),flame)*l,l);
}`;

const LAP = 44, TRAIL = 110;
const FLEET = [
  { make: capsule, lead: 0, size: 1.2, wide: 0.17, lean: 0.25, engine: 0.84 },
  { make: ship, lead: 0.5, size: 1.45, wide: 0.15, lean: 0, engine: 0.74 },
];

export function craft(middle: (tall: boolean) => [number, number], z: number, radius: number): Extra {
  return (gl) => {
    const link = (v: string, f: string) => {
      const p = gl.createProgram()!;
      for (const [type, src] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]] as const) {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
        gl.attachShader(p, s);
        gl.deleteShader(s);
      }
      gl.linkProgram(p);
      const at = (n: string) => gl.getUniformLocation(p, n);
      return { p, cam: at("u_cam"), eye: at("u_eye"), mid: at("u_mid"), r: at("u_r"), turn: at("u_turn"), at: at("u_at"), size: at("u_size"), ink: at("u_ink") };
    };
    const body = link(BODY_V, BODY_F), trail = link(TRAIL_V, TRAIL_F);
    const model = (data: Float32Array | number, parts: number[]) => {
      const vao = gl.createVertexArray()!, buffer = gl.createBuffer()!, stride = parts.reduce((a, b) => a + b) * 4;
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      if (typeof data === "number") gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
      else gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      parts.reduce((from, n, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, stride, from); return from + n * 4; }, 0);
      return { vao, buffer };
    };
    const fleet = FLEET.map((f) => { const d = new Float32Array(f.make()); return { ...f, count: d.length / 7, ...model(d, [3, 3, 1]) }; });
    const ribbon = new Float32Array(TRAIL * 2 * 5), line = model(ribbon.byteLength, [3, 2]);
    const loops = { wide: measure(WIDE), tall: measure(TALL) };

    return {
      draw({ cam, eye, t, tall, still }) {
        const { at: loop, long } = tall ? loops.tall : loops.wide, [mx, my] = middle(tall), mid: Vec3 = [mx, my, z];
        const place = (u: number): Vec3 => { const p = on(loop, u); return [p[0] + mx, p[1] + my, p[2] + z]; };
        const ink = document.documentElement.dataset.theme === "light" ? 1 : 0;
        // Held still, the capsule is over the open side of the page.
        const lap = still ? 0.27 : t / LAP;
        for (const c of fleet) {
          const u = lap + c.lead, size = c.size * (tall ? 0.95 : 1);
          const here = place(u), ahead = unit(sub(place(u + 0.006), place(u - 0.006)));
          // It leans into the turn, as anything with wings does.
          const next = unit(sub(place(u + 0.03), place(u + 0.018))), bend = cross(ahead, next)[1];
          const right0 = unit(cross(ahead, [0, 1, 0])), up0 = cross(right0, ahead), roll = bend * 2.2 + c.lean;
          const cs = Math.cos(roll), sn = Math.sin(roll);
          const right = [0, 1, 2].map((i) => right0[i] * cs + up0[i] * sn) as Vec3, up = [0, 1, 2].map((i) => up0[i] * cs - right0[i] * sn) as Vec3;

          const tail = (c.engine * size) / long;
          for (let i = 0; i < TRAIL; i++) {
            const q = i / (TRAIL - 1), back = u - tail - Math.pow(q, 1.5) * 0.17;
            const p = place(back), way = sub(place(back + 0.004), p), side = unit(cross(way, sub(eye, p)));
            const w = c.wide * size * (0.55 + 0.45 * Math.exp(-q * 30) + q * 0.5);
            ribbon.set([p[0] + side[0] * w, p[1] + side[1] * w, p[2] + side[2] * w, q, 1, p[0] - side[0] * w, p[1] - side[1] * w, p[2] - side[2] * w, q, -1], i * 10);
          }
          const common = (s: typeof body) => {
            gl.useProgram(s.p);
            gl.uniformMatrix4fv(s.cam, false, cam);
            gl.uniform3f(s.eye, ...eye);
            gl.uniform3f(s.mid, ...mid);
            gl.uniform1f(s.r, radius);
          };
          common(trail);
          gl.bindVertexArray(line.vao);
          gl.bindBuffer(gl.ARRAY_BUFFER, line.buffer);
          gl.bufferSubData(gl.ARRAY_BUFFER, 0, ribbon);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, TRAIL * 2);

          common(body);
          gl.uniformMatrix3fv(body.turn, false, [...right, ...up, ...ahead]);
          gl.uniform3f(body.at, ...here);
          gl.uniform1f(body.size, size);
          gl.uniform1f(body.ink, ink);
          gl.disable(gl.BLEND);
          gl.enable(gl.DEPTH_TEST);
          gl.bindVertexArray(c.vao);
          gl.drawArrays(gl.TRIANGLES, 0, c.count);
          gl.disable(gl.DEPTH_TEST);
          gl.enable(gl.BLEND);
        }
      },
      destroy() {
        for (const m of [...fleet, line]) { gl.deleteBuffer(m.buffer); gl.deleteVertexArray(m.vao); }
        gl.deleteProgram(body.p);
        gl.deleteProgram(trail.p);
      },
    };
  };
}
