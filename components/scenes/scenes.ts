import type { Put, SceneDef, Vec3 } from "./engine";
import { flow } from "./flow";
import { RUNNER, person } from "./figures";

/** What each page ends on. Every scene is about its page; `wiki/design-system.md` has the list. */

type Rnd = () => number;
const TAU = Math.PI * 2;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** A line of points from a to b. */
function line(put: Put, rnd: Rnd, a: Vec3, b: Vec3, step: number, kind: number, light: number, speed = 0, ext = 0) {
  const n = Math.max(1, Math.round(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) / step));
  for (let i = 0; i < n; i++) {
    const t = (i + rnd() * 0.7) / n;
    put(mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t), kind, light * (0.6 + 0.6 * rnd()), speed, ext);
  }
}

/** Smooth noise, 0…1, and hills made of it. */
const cell = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function noise(x: number, y: number) {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j;
  const a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return mix(mix(cell(i, j), cell(i + 1, j), a), mix(cell(i, j + 1), cell(i + 1, j + 1), a), b);
}
const hills = (x: number, y: number) => noise(x, y) * 0.55 + noise(x * 2.1 + 7, y * 2.1) * 0.27 + noise(x * 4.3, y * 4.3 + 3) * 0.12 + noise(x * 9, y * 9) * 0.06;

const drift = (t: number, by: number) => Math.sin(t * 0.05) * by;

/** About: the land itself, as a surveyor draws it. */
const terrain: SceneDef = {
  glsl: /* glsl */ `void place(){ grown=grow(p.xz); p.y*=grown; if(KIND>0.5){ float band=exp(-pow(a_pos.y-mod(u_time*0.8,9.0),2.0)*6.0); light*=1.0+band*1.3; } }`,
  reach: 60,
  fog: [20, 54],
  camera: (t, s, tall) => ({ eye: [drift(t, 4), (tall ? 9 : 7.4) + s * 5, tall ? 12 : 10], look: [drift(t, 1.4), tall ? -1.2 : 0.4, -12], fov: tall ? 54 : 42 }),
  plan(put, rnd) {
    const high = (x: number, z: number) => {
      const h = hills(x * 0.13 + 20, z * 0.13 + 40);
      const valley = Math.min(1, Math.abs(x - 2.5 * Math.sin(z * 0.16)) / 11);
      return Math.pow(h, 2.1) * (3.5 + 13 * valley) * Math.min(1, Math.max(0.15, (4 - z) / 20));
    };
    // Contours: points are kept only where the height is close to a round number.
    for (let i = 0; i < 620000; i++) {
      const x = rnd() * 64 - 32, z = 6 - rnd() * 46, h = high(x, z), level = h / 0.34, off = Math.abs(level - Math.round(level));
      const slope = Math.hypot(high(x + 0.1, z) - h, high(x, z + 0.1) - h) * 10;
      if (off * 0.34 < 0.018 * (0.4 + slope)) put(x, h, z, 1, Math.round(level) % 5 === 0 ? 1.7 : 0.8);
      else if (i % 40 === 0) put(x, h, z, 0, 0.18);
    }
  },
};

/** Development: code running away to the horizon, one line lit at a time as it is read. */
const code: SceneDef = {
  glsl: /* glsl */ `
void place(){
  float z=mod(a_pos.z+u_time*0.9+34.0,42.0)-34.0;
  p=vec3(a_pos.x,0.0,z);
  grown=grow(vec2(a_pos.x*0.5,z));
  float row=EXT, head=mod(u_time*9.0,26.0)-13.0;
  float turn=step(0.5,1.0-abs(mod(floor(u_time*9.0/26.0)*5.0+3.0-row,42.0)));
  light*=1.0+turn*step(a_pos.x,head)*1.8+turn*3.0*exp(-pow(a_pos.x-head,2.0)*5.0);
}`,
  camera: (t, s, tall) => ({ eye: [drift(t, 2.5), (tall ? 6 : 4.2) + s * 5, tall ? 9 : 7.5], look: [drift(t, 0.6), tall ? -3 : -1, -9], fov: tall ? 56 : 44 }),
  plan(put, rnd) {
    const shape = [0, 1, 1, 2, 2, 1, 0, -1, 0, 1, 2, 3, 2, 1, 0, -1, 0, 1, 1, 0, -1];
    for (let row = 0; row < 42; row++) {
      const indent = shape[row % shape.length];
      if (indent < 0) continue;
      let x = -10 + indent * 1.5;
      const end = x + 3.5 + rnd() * 15;
      while (x < end) {
        const letters = 2 + Math.floor(rnd() * 8), bright = rnd() < 0.3 ? 0.95 : 0.45;
        for (let l = 0; l < letters; l++) {
          // A letter is a small grid with some of its squares on.
          for (let gx = 0; gx < 3; gx++) for (let gy = 0; gy < 5; gy++) if (rnd() < 0.56) for (let k = 0; k < 3; k++) put(x + gx * 0.085 + rnd() * 0.06, 0, -34 + row + gy * 0.12 + rnd() * 0.07, 0, bright, 0, row);
          x += 0.34;
        }
        x += 0.34;
      }
    }
  },
};

/** Solutions: something going up, floor by floor. */
const tower: SceneDef = {
  // 0 ground and neighbours, 1 tower (EXT its height, 0…1), 2 what is being lifted
  glsl: /* glsl */ `
void place(){
  if(KIND<0.5){ grown=grow(p.xz); p.y*=grown; return; }
  float built=min(1.0,u_rise*0.55+0.5*(1.0-exp(-max(0.0,u_time-3.0)*0.09)));
  if(KIND<1.5){ float d=EXT-built; light*=step(d,0.0)*(1.0+2.6*exp(d*26.0)); }
  else { float up=fract(u_time*0.13+EXT); p.y+=up*built*9.6; light*=smoothstep(0.0,0.08,up)*smoothstep(1.0,0.9,up); size=1.2; }
}`,
  wall: -8,
  wander: (t) => [3 + Math.sin(t * 0.4) * 3, 4 + Math.sin(t * 0.31) * 3.4],
  camera: (t, s, tall) => ({ eye: [Math.sin(t * 0.05) * 8 - (tall ? 0 : 1), 5 + s * 4, tall ? 12.5 : 9], look: [tall ? 3.1 : 1.6, tall ? 0.4 : 2.3, -8], fov: tall ? 56 : 46 }),
  plan(put, rnd) {
    const floors = 24, cx = 4, cz = -8;
    const ring = (f: number): Vec3[] => { const a = f * 0.045, w = 2.1 - f * 0.028; return [0, 1, 2, 3].map((k) => { const q = a + Math.PI / 4 + (k * Math.PI) / 2; return [cx + Math.cos(q) * w, f * 0.4, cz + Math.sin(q) * w]; }); };
    for (let f = 0; f <= floors; f++) {
      const here = ring(f), h = f / floors;
      for (let e = 0; e < 4; e++) {
        line(put, rnd, here[e], here[(e + 1) % 4], 0.028, 1, 0.75, 0, h);
        if (f === floors) continue;
        const over = ring(f + 1);
        for (let m = 0; m < 6; m++) { // mullions
          const u = m / 6, at = (r: Vec3[]): Vec3 => [mix(r[e][0], r[(e + 1) % 4][0], u), r[0][1], mix(r[e][2], r[(e + 1) % 4][2], u)];
          line(put, rnd, at(here), at(over), 0.045, 1, m === 0 ? 0.9 : 0.34, 0, h + 0.02);
        }
      }
      for (let i = 0; i < 90; i++) { const u = rnd(), v = rnd(); const a = ring(f); put(mix(mix(a[0][0], a[1][0], u), mix(a[3][0], a[2][0], u), v), f * 0.4, mix(mix(a[0][2], a[1][2], u), mix(a[3][2], a[2][2], u), v), 1, 0.18, 0, h); }
    }
    for (const [x, z] of [[cx - 2.9, cz + 1], [cx + 2.7, cz + 1.4]]) for (let n = 0; n < 4; n++) for (let i = 0; i < 130; i++) { const face = Math.floor(rnd() * 3), q = [rnd(), rnd(), rnd()]; q[face] = Math.round(q[face]); put(x + q[0] * 0.34, q[1] * 0.34, z + q[2] * 0.34, 2, 0.8, 0, n / 4 + (x > cx ? 0.12 : 0)); }
    for (let bx = -14; bx <= 14; bx++) for (let bz = -17; bz <= 2; bz++) {
      const x = bx * 1.6, z = bz * 1.6;
      if (Math.hypot(x - cx, z - cz) < 4 || rnd() < 0.2) continue;
      const h = 0.15 + rnd() * rnd() * 1.5, w = 0.55;
      const c: Vec3[] = [[x - w, h, z - w], [x + w, h, z - w], [x + w, h, z + w], [x - w, h, z + w]];
      for (let e = 0; e < 4; e++) { line(put, rnd, c[e], c[(e + 1) % 4], 0.11, 0, 0.4); line(put, rnd, [c[e][0], 0, c[e][2]], c[e], 0.13, 0, 0.22); }
    }
    for (let i = 0; i < 5000; i++) put(rnd() * 50 - 25, 0, rnd() * 38 - 32, 0, 0.09);
  },
};

/** Studio: looking into a lens as the aperture opens and closes. */
const lens: SceneDef = {
  // 0 rings of glass and barrel, 1 aperture blades (a_pos.x along the blade, y across it, EXT which one), 2 dust in the light
  glsl: /* glsl */ `
void place(){
  const vec2 c=vec2(0.0,3.1);
  if(KIND<0.5){ float a=a_pos.x+u_time*SPEED; p=vec3(c+vec2(cos(a),sin(a))*a_pos.y,a_pos.z); light*=0.7+0.6*pow(0.5+0.5*sin(a*2.0+u_time*0.3),3.0); light*=smoothstep(0.0,0.3,u_rise*1.5-a_pos.y*0.1); }
  else if(KIND<1.5){
    float open=mix(0.75,2.5,0.5+0.5*sin(u_time*0.55-1.57));
    float a=EXT*0.8976+open*0.34; vec2 n=vec2(cos(a),sin(a)), d=vec2(-n.y,n.x);
    float r=open+a_pos.y; vec2 q=n*r+d*(a_pos.x-open*0.4816);
    // Each blade slides under the next, and all of them stop at the ring.
    light*=step(length(q),3.3)*smoothstep(0.2,0.6,u_rise);
    p=vec3(c+q,-8.0);
  } else { p.xy+=vec2(sin(u_time*0.2+RND*40.0),cos(u_time*0.17+RND*70.0))*0.5; }
}`,
  wall: -8,
  wander: (t) => [Math.cos(t * 0.5) * 2.6, 3.1 + Math.sin(t * 0.5) * 2.6],
  fog: [22, 50],
  camera: (t, s, tall) => ({ eye: [Math.sin(t * 0.12) * 3.4, 3.1 + Math.cos(t * 0.1) * 0.8 + s * 2, tall ? 9 : 4.6], look: [0, tall ? 0 : 1.9, -8], fov: tall ? 62 : 46 }),
  plan(put, rnd) {
    const ring = (r: number, z: number, n: number, light: number, turn: number, width = 0.03) => { for (let i = 0; i < n; i++) put(rnd() * TAU, r + (rnd() - 0.5) * width, z, 0, light * (0.5 + rnd() * 0.7), turn); };
    for (const [r, z, l] of [[3.35, -8, 1], [3.5, -8, 0.5], [3.9, -7.2, 0.5], [4.1, -6.5, 0.9], [4.5, -5.8, 0.4], [4.75, -5.2, 1], [4.9, -5.1, 0.5]]) ring(r, z, 3400, l, 0.03);
    // Ridges on the barrel, and a scale that turns.
    for (let k = 0; k < 150; k++) { const a = (k / 150) * TAU; for (let i = 0; i < 26; i++) put(a, mix(4.95, 5.3, rnd()), -5.1, 0, k % 5 === 0 ? 0.8 : 0.3, -0.05); }
    for (let k = 0; k < 72; k++) { const a = (k / 72) * TAU; for (let i = 0; i < 20; i++) put(a, mix(3.58, k % 6 === 0 ? 3.82 : 3.7, rnd()), -7.6, 0, 0.7, 0.08); }
    for (let b = 0; b < 7; b++) {
      for (let i = 0; i < 1500; i++) put(rnd() * 6.4 - 0.1, rnd() * 0.02, 0, 1, 1, 0, b);
      for (let row = 1; row < 15; row++) for (let i = 0; i < 260; i++) put(rnd() * 6.4 - 0.1, row * 0.17, 0, 1, 0.22, 0, b);
    }
    for (let i = 0; i < 2600; i++) put(rnd() * 30 - 15, rnd() * 11 - 2, -3 - rnd() * 16, 2, 0.16 + 0.5 * Math.pow(rnd(), 8));
  },
};

/** Animation: the first moving pictures, a ring of still poses that turns until they run. */
const zoetrope: SceneDef = {
  // 0 the drum, 10 and up, one runner in each frame, one moment later than the last
  glsl: RUNNER + /* glsl */ `
const vec3 C=vec3(0.0,0.6,-8.5);
void place(){
  float turn=u_time*0.22;
  if(KIND<0.5){ float a=a_pos.x+turn; p=C+vec3(cos(a)*a_pos.z,a_pos.y,sin(a)*a_pos.z); light*=smoothstep(0.0,0.4,u_rise*1.3-0.3*RND); return; }
  float i=a_pos.x, a=i/14.0*6.28318+turn;
  vec3 f=figure(i/14.0*6.28318*2.0+u_time*3.2,1.0)*1.35;
  vec3 out_=vec3(cos(a),0.0,sin(a)), along=vec3(sin(a),0.0,-cos(a));
  p=C+out_*(6.6+f.z)+along*f.x+vec3(0.0,f.y+0.15,0.0);
  nrm=out_*nrm.z+along*nrm.x+vec3(0.0,nrm.y,0.0); cover=min(0.045,thick*0.6);
  light*=1.25*tone*shade(p,nrm,vec3(-0.5,0.5,0.6))*smoothstep(0.0,0.3,u_rise-i/20.0); size=0.55;
}`,
  solid: true,
  wander: (t) => [Math.cos(t * 0.4) * 6.6, -8.5 + Math.sin(t * 0.4) * 6.6],
  fog: [18, 40],
  camera: (t, s, tall) => ({ eye: [drift(t, 2), (tall ? 6.4 : 4.3) + s * 4, tall ? 13 : 7.5], look: [0, tall ? -1.4 : 0.1, -8.5], fov: tall ? 58 : 46 }),
  plan(put, rnd) {
    const R = 7.1;
    for (const [y, r, n, l] of [[0, R, 6000, 0.9], [0, 6, 3000, 0.35], [2.85, R, 6000, 0.9], [3.05, R, 4000, 0.5], [-0.25, R, 4000, 0.5]]) for (let i = 0; i < n; i++) put(rnd() * TAU, y, r + rnd() * 0.03, 0, l * (0.5 + rnd() * 0.6));
    for (let k = 0; k < 14; k++) for (const off of [-0.012, 0.012]) for (let i = 0; i < 190; i++) put(((k + 0.5) / 14) * TAU + off, rnd() * 2.85, R, 0, 0.5);
    for (let k = 0; k < 84; k++) for (let i = 0; i < 16; i++) put((k / 84) * TAU + (rnd() - 0.5) * 0.02, 2.88 + rnd() * 0.14, R, 0, 0.8);
    for (let i = 0; i < 2600; i++) put(rnd() * TAU, 0, Math.sqrt(rnd()) * 6.9, 0, 0.13);
    for (let i = 0; i < 14; i++) person(put, rnd, i, 6500);
  },
};

/** Research: what we have not worked out yet. */
const galaxy: SceneDef = {
  // a_pos is angle, radius, height
  glsl: /* glsl */ `
void place(){
  if(KIND>0.5){ grown=smoothstep(0.0,0.6,u_rise); return; }
  float a=a_pos.x+u_time*0.5/(1.0+a_pos.y*0.55);
  p=vec3(cos(a)*a_pos.y,a_pos.z+1.6,sin(a)*a_pos.y-9.0);
  light*=smoothstep(0.0,0.35,u_rise*1.5-a_pos.y/14.0); size=0.75+RND*0.5;
}`,
  fog: [20, 60],
  camera: (t, s, tall) => ({ eye: [drift(t, 3), (tall ? 9 : 6.6) + s * 5, tall ? 10 : 7], look: [0, tall ? -2 : -0.8, -9], fov: tall ? 58 : 46 }),
  plan(put, rnd) {
    const wide = () => (rnd() + rnd() + rnd() - 1.5) / 1.5;
    for (let i = 0; i < 62000; i++) {
      const r = 0.5 + Math.pow(rnd(), 0.75) * 13, arm = Math.floor(rnd() * 3);
      const on = rnd() < 0.72;
      // The turn is unwound over time by the shader, slowly enough that the arms hold for a long visit.
      put((arm / 3) * TAU + Math.log(r + 0.6) * 2.5 + (on ? wide() * 0.55 : rnd() * TAU), r, wide() * 0.28 * (1 + 2 / r), 0, (on ? 0.5 : 0.18) * (0.35 + 1.1 * rnd() * rnd()) + 0.5 / (r + 1.5));
    }
    for (let i = 0; i < 7000; i++) { const r = Math.abs(wide()) * 1.7; put(rnd() * TAU, r, wide() * 0.95 * Math.exp(-r * 0.7), 0, 0.4); }
    for (let i = 0; i < 2600; i++) put(rnd() * 90 - 45, rnd() * 34 - 8, -26 - rnd() * 14, 1, 0.15 + Math.pow(rnd(), 6));
  },
};

/** The blog: open water, one swell after another. */
const ocean: SceneDef = {
  // 0 water, 1 the moon
  glsl: /* glsl */ `
void place(){
  if(KIND>0.5){ p.y+=(u_rise-1.0)*5.0; light*=smoothstep(0.1,0.8,p.y); return; }
  vec2 q=a_pos.xz; float y=0.0;
  for(int i=0;i<5;i++){
    float k=0.32*pow(1.62,float(i)), w=sqrt(k)*1.5, am=0.5/pow(1.75,float(i)), an=0.5+float(i)*1.13;
    vec2 d=vec2(cos(an),sin(an)); float f=dot(q,d)*k+u_time*w;
    y+=sin(f)*am; p.xz-=d*cos(f)*am*0.75;
  }
  p.y=y; grown=grow(q);
  float crest=smoothstep(0.1,1.05,y);
  light*=0.5+crest*3.2;
  light+=0.75*exp(-pow((p.x+5.0)/(0.9+abs(p.z)*0.085),2.0))*smoothstep(-0.2,0.7,y)*step(p.z,2.0);
}`,
  fog: [26, 84],
  camera: (t, s, tall) => ({ eye: [drift(t, 2.5), (tall ? 4.6 : 3.3) + s * 5, tall ? 9 : 7.5], look: [drift(t, 1) - 0.6, tall ? -1.4 : 0.2, -10], fov: tall ? 54 : 44 }),
  plan(put, rnd) {
    for (let i = 0; i < 90000; i++) { const d = Math.pow(rnd(), 1.5); put((rnd() * 2 - 1) * (12 + d * 26), 0, 7 - d * 46, 0, 0.3); }
    for (let i = 0; i < 4600; i++) { const a = rnd() * TAU, r = Math.sqrt(rnd()) * 2.7, mark = hills(Math.cos(a) * r * 0.7 + 9, Math.sin(a) * r * 0.7 + 5); put(-7.5 + Math.cos(a) * r, 7.6 + Math.sin(a) * r, -44, 1, 0.3 + mark * 1.1); }
  },
};

export const scenes = { ...flow, terrain, code, tower, lens, zoetrope, galaxy, ocean };
