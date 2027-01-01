import type { Put, SceneDef, Vec3 } from "./engine";
import { RIDER, RUNNER, WALKER, person, rider } from "./figures";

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

/** Streets of houses and small blocks, each with a light on its edges. Used on its own and under the pins. */
function neighbourhood(put: Put, rnd: Rnd) {
  for (let bx = -17; bx <= 17; bx++) {
    for (let bz = -22; bz <= 4; bz++) {
      const x = bx * 1.5, z = bz * 1.5;
      if (bx % 4 === 0 || bz % 3 === 0) continue;
      if (rnd() < 0.13) { // a tree
        const h = 0.5 + rnd() * 0.4;
        for (let i = 0; i < 46; i++) { const a = rnd() * TAU, y = rnd() * 2 - 1, r = Math.sqrt(1 - y * y) * 0.32; put(x + Math.cos(a) * r, h + y * 0.3, z + Math.sin(a) * r, 0, 0.3); }
        continue;
      }
      const w = 0.42 + rnd() * 0.12, d = 0.42 + rnd() * 0.1, flat = rnd() < 0.3, h = flat ? 1 + rnd() * 1.5 : 0.5 + rnd() * 0.25;
      const step = z > -14 ? 0.07 : 0.12;
      const c: Vec3[] = [[x - w, h, z - d], [x + w, h, z - d], [x + w, h, z + d], [x - w, h, z + d]];
      for (let e = 0; e < 4; e++) {
        line(put, rnd, c[e], c[(e + 1) % 4], step, 0, 0.75);
        line(put, rnd, [c[e][0], 0, c[e][2]], c[e], step, 0, 0.45);
      }
      if (flat) for (let y = 0.4; y < h - 0.2; y += 0.4) for (let e = 0; e < 4; e++) line(put, rnd, [c[e][0], y, c[e][2]], [c[(e + 1) % 4][0], y, c[(e + 1) % 4][2]], step * 1.8, 0, 0.25);
      else {
        const top = h + 0.38, a: Vec3 = [x - w, top, z], b: Vec3 = [x + w, top, z];
        line(put, rnd, a, b, step, 0, 0.95);
        for (const [from, to] of [[c[0], a], [c[3], a], [c[1], b], [c[2], b]]) line(put, rnd, from, to, step, 0, 0.8);
      }
    }
  }
  for (let i = 0; i < 8000; i++) put(rnd() * 52 - 26, 0, rnd() * 42 - 34, 1, 0.09);
}

/** A map pin: a ring, drawn down to a point, over the home it marks. EXT is its own moment to drop. */
function pin(put: Put, rnd: Rnd, x: number, z: number, y: number, size: number) {
  const ext = rnd();
  for (let i = 0; i < 620; i++) {
    const a = rnd() * TAU, r = 1 - 0.13 * rnd() * rnd();
    const tip = Math.max(0, -Math.sin(a));
    const px = Math.cos(a) * r * (1 - Math.pow(tip, 2) * 0.35), py = Math.sin(a) * r * (1 + Math.pow(tip, 5) * 0.75);
    put(x + px * size, y + (1.75 + py) * size, z + (rnd() - 0.5) * 0.12, 5, 1.05, 0, ext);
  }
  for (let i = 0; i < 150; i++) { const a = rnd() * TAU; put(x + Math.cos(a) * 0.36 * size, y + (1.75 + Math.sin(a) * 0.36) * size, z, 5, 1, 0, ext); }
  for (let i = 0; i < 260; i++) { const a = rnd() * TAU; put(x, a, z, 6, 0.8, 0, ext); }
}
const PINS: [number, number, number, number][] = [[1.6, -4.4, 1.3, 0.95], [-6.4, -9, 1.3, 0.8], [7.6, -10.4, 1.5, 0.8], [-1.4, -15, 1.6, 0.8], [13.6, -17.8, 1.6, 0.8], [-12.4, -18, 1.6, 0.8], [4.5, -22, 1.6, 0.8]];
const TOWN_GLSL = /* glsl */ `
bool town(){
  if(KIND>6.5) return false;
  grown=grow(p.xz);
  if(KIND<0.5) p.y*=grown;
  else if(KIND>5.5){ float r=fract(u_time*0.28+EXT); p=vec3(a_pos.x+cos(a_pos.y)*r*1.3,0.02,a_pos.z+sin(a_pos.y)*r*1.3); light*=1.0-r; }
  else if(KIND>4.5){
    float fall=clamp((u_rise-0.45-EXT*0.3)*5.0,0.0,1.0);
    p.y+=(1.0-fall)*(1.0-fall)*5.0+0.12*sin(u_time*1.3+EXT*40.0);
    light*=fall; size=1.25; grown=1.0;
  }
  return true;
}`;

/** StayOnMap: a neighbourhood, and homes being marked on it. */
const homes: SceneDef = {
  glsl: TOWN_GLSL + `void place(){ town(); }`,
  camera: (t, s, tall) => ({ eye: [drift(t, 2.6), (tall ? 7.6 : 5.2) + s * 5, (tall ? 11 : 8.4) - s * 2], look: [drift(t, 1) + (tall ? 0.8 : 1), tall ? -2 : -0.2, -8], fov: tall ? 54 : 42 }),
  plan(put, rnd) { neighbourhood(put, rnd); for (const [x, z, y, s] of PINS) pin(put, rnd, x, z, y, s); },
};

/** The two outdoor scenes look along the way the figures are going, from in front of them and to one side. */
const SLOPE = { meet: 0.62, ride: 0.72 };

/** Happenous: people out together on the beach at the end of the day. Chennai's: the lighthouse, and the fishing boats pulled up on the sand. */
const meet: SceneDef = {
  // 1 sand and boats, going past; 2 sea; 3 the sun; 4 lighthouse and breakwater; 5 its beam; 10 and up, people walking
  glsl: WALKER + /* glsl */ `
void place(){
  if(KIND<1.5){ p.x=mod(a_pos.x-u_time*1.15+48.0,64.0)-48.0; grown=grow(p.xz); return; }
  if(KIND<2.5){
    float away=-10.0-p.z, roll=p.z*0.85+u_time*1.15+1.3*sin(p.x*0.11+u_time*0.1)+0.5*sin(p.x*0.31);
    float crest=pow(0.5+0.5*sin(roll),5.0)*(0.6+0.4*sin(p.x*0.23+p.z*0.4+u_time*0.3));
    p.y=-0.12+crest*0.34;
    float shore=-9.6-0.7*sin(u_time*0.45)-0.5*sin(p.x*0.3+1.0)-0.3*sin(p.x*0.83);
    light*=step(p.z,shore)*(0.4+crest*2.3)+2.4*exp(-pow((p.z-shore)*3.2,2.0))*step(p.z,shore+0.3);
    // The sun's path on the water.
    float off=((p.x-5.0)/(7.0-p.z)+0.47)/0.045;
    light+=1.5*exp(-off*off)*step(0.45,fract(RND*37.0+u_time*0.35))*step(p.z,shore)*(0.35+crest);
    grown=grow(p.xz); return;
  }
  if(KIND<3.5){ p.y+=(u_rise-1.0)*8.0; light*=smoothstep(-0.1,0.5,p.y)*(0.75+0.25*step(0.5,fract(p.y*0.9+0.2))); return; }
  if(KIND<4.5){ grown=smoothstep(0.3,0.7,u_rise); return; }
  if(KIND<5.5){ float a=u_time*0.5+EXT; vec3 l=a_pos; float r=SPEED; p=vec3(l.x+cos(a)*r,l.y+(RND-0.5)*r*0.09,l.z+sin(a)*r); light*=smoothstep(0.5,1.0,u_rise)*(1.0-r/22.0); return; }
  float i=a_pos.x;
  vec2 at[7]=vec2[7](vec2(1.3,0.5),vec2(0.62,-0.15),vec2(-1.5,-0.5),vec2(-2.15,-1.15),vec2(-1.0,-1.7),vec2(3.1,-2.6),vec2(2.5,-3.2));
  vec2 o=at[int(i+0.5)]; o.x+=0.35*sin(u_time*0.13+i*2.1)-(1.0-smoothstep(0.0,0.9,u_rise))*3.0;
  vec3 q=figure(u_time*(4.9+fract(i*0.377)*0.5)+i*2.3,i+1.0)*(0.95+0.09*fract(i*0.71));
  p=q+vec3(o.x,0.0,o.y); cover=min(0.03,thick*0.45);
  light*=1.15*tone*shade(p,nrm,vec3(0.9,0.4,0.25))*smoothstep(0.05,0.4,u_rise);
  size=0.46;
  // Wet sand gives a little of them back.
  if(RND<0.2){ cover=0.0; p.y=-p.y*0.92; p.x+=0.03*sin(p.y*17.0+u_time*3.0); light*=0.34*smoothstep(-1.9,0.0,p.y); size=0.6; }
}`,
  solid: true,
  reach: 120,
  fog: [80, 210],
  camera: (t, s, tall) => ({ eye: [5 + drift(t, 0.7), 1.25 + s * 2.4, tall ? 7.6 : 7], look: [drift(t, 0.2) - (tall ? 0.1 : 0.35), tall ? 0.15 : 0.3, -1], fov: tall ? 39 : 32 }),
  wander: (t) => [-4 + Math.sin(t * 0.3) * 7, -7],
  plan(put, rnd) {
    const across = (z: number) => 5 - SLOPE.meet * (7 - z) + (rnd() * 2.1 - 1.15) * (7 - z);
    // Sand, with the low light catching its ripples.
    for (let i = 0; i < 17000; i++) { const x = rnd() * 64, z = 4.5 - rnd() * 14, r = Math.sin(z * 9 + Math.sin(x * 0.8) * 1.6 + x * 0.4); put(x, 0, z, 1, 0.08 + 0.3 * Math.max(0, r) * rnd()); }
    // Boats: a long open hull, high at the bow, ribbed along its planks.
    for (const [x0, z0, turn] of [[9, -6.6, 0.25], [30, -7.4, -0.18], [47, -6.3, 0.1]]) {
      const hull = (u: number, v: number, sd: number): Vec3 => {
        const w = 0.85 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u * 2 - 0.9) / 1.1, 2.6)), 0.7), rim = 0.75 + 0.75 * Math.pow(Math.max(0, u - 0.45) / 0.55, 2), x = (u - 0.5) * 6.4, z = sd * w * Math.sqrt(v);
        return [x0 + x * Math.cos(turn) - z * Math.sin(turn), 0.05 + rim * v, z0 + x * Math.sin(turn) + z * Math.cos(turn)];
      };
      for (const sd of [-1, 1]) {
        for (const [v, n, l] of [[1, 900, 1.3], [0.93, 500, 0.8], [0.7, 340, 0.5], [0.45, 340, 0.45], [0.22, 340, 0.35]]) for (let i = 0; i < n; i++) put(...hull(rnd(), v, sd), 1, l);
        for (let i = 0; i < 1100; i++) put(...hull(rnd(), rnd(), sd), 1, 0.2);
      }
      for (const u of [0.25, 0.45, 0.65]) for (let i = 0; i < 110; i++) { const p = hull(u, 0.85, 1), q = hull(u, 0.85, -1), k = rnd(); put(mix(p[0], q[0], k), p[1], mix(p[2], q[2], k), 1, 0.9); }
    }
    for (let i = 0; i < 76000; i++) { const z = -8.6 - Math.pow(rnd(), 1.9) * 78; put(across(z), 0, z, 2, 0.42); }
    const sun: Vec3 = [5 - 0.47 * 92, 3.4, -85];
    for (let i = 0; i < 7000; i++) { const a = rnd() * TAU, r = Math.sqrt(rnd()) * 6.2; put(sun[0] + Math.cos(a) * r, sun[1] + Math.sin(a) * r, sun[2], 3, 0.75); }
    for (let i = 0; i < 1300; i++) { const a = rnd() * TAU; put(sun[0] + Math.cos(a) * 6.25, sun[1] + Math.sin(a) * 6.25, sun[2], 3, 1.5); }
    // The lighthouse is three-sided, with two galleries and a lantern, on the end of a breakwater.
    const L: Vec3 = [-82, 0, -85], tri = (y: number, r: number): Vec3[] => [0, 1, 2].map((k) => [L[0] + Math.cos(k * 2.0944 + 0.5) * r, y, L[2] + Math.sin(k * 2.0944 + 0.5) * r]);
    for (let y = 0.8; y < 12.4; y += 0.2) { const t = tri(y, 1.25), band = Math.floor(y / 2.3) % 2 ? 0.9 : 0.35; for (let e = 0; e < 3; e++) line(put, rnd, t[e], t[(e + 1) % 3], 0.13, 4, band); }
    for (let k = 0; k < 3; k++) line(put, rnd, tri(0.8, 1.27)[k], tri(12.4, 1.27)[k], 0.05, 4, 1.3);
    for (const [y, r] of [[12.4, 1.95], [12.9, 1.95], [13.5, 1.6], [13.9, 1.6]]) { const t = tri(y, r); for (let e = 0; e < 3; e++) line(put, rnd, t[e], t[(e + 1) % 3], 0.05, 4, 1.3); }
    for (let i = 0; i < 420; i++) { const a = rnd() * TAU, y = rnd(); put(L[0] + Math.cos(a) * 0.55 * (y > 0.7 ? (1 - y) / 0.3 : 1), 13.9 + y * 1.7, L[2] + Math.sin(a) * 0.55, 4, 1.7); }
    for (let i = 0; i < 5200; i++) { const x = L[0] + 3 - rnd() * 62; put(x, 1.1 * (0.15 + 0.85 * noise(x * 1.3, 2)) * rnd(), L[2] + (rnd() - 0.5) * 2.4, 4, 0.5); }
    for (const way of [0, Math.PI]) for (let i = 0; i < 2600; i++) put(L[0], 14.6, L[2], 5, 0.34, 0.6 + 21 * Math.sqrt(rnd()), way);
    for (let i = 0; i < 7; i++) person(put, rnd, i, i < 3 ? 17000 : 11000);
  },
};

/** Noise that repeats every `wide` cells across, so a range of hills can go past for ever. */
function wrapped(x: number, y: number, wide: number) {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, w = (n: number) => ((n % wide) + wide) % wide;
  const a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return mix(mix(cell(w(i), j), cell(w(i + 1), j), a), mix(cell(w(i), j + 1), cell(w(i + 1), j + 1), a), b);
}

/** Content creation: a road across the mountains, and a group riding it together. */
const ride: SceneDef = {
  // 1 road and barrier, 2 mountains, 3 the sun, 10 and up, riders
  glsl: RIDER + /* glsl */ `
void place(){
  if(KIND<1.5){ p.x=mod(a_pos.x-u_time*8.5+48.0,64.0)-48.0; grown=grow(p.xz); if(p.y<0.01){ nrm=vec3(0.0,1.9,0.0); cover=0.24; } return; }
  if(KIND<2.5){
    float c=6.0-0.72*(8.0-p.z); p.x=mod(a_pos.x-u_time*8.5-c+96.0,192.0)-96.0+c;
    grown=smoothstep(0.0,0.5,u_rise*1.5-(8.0-p.z)/110.0); p.y=mix(-9.0,p.y,grown);
    nrm=normalize(u_eye-p)*0.8+vec3(0.0,1.0,0.0); cover=EXT*0.62; size=1.0; return;
  }
  if(KIND<3.5){ p.y+=(u_rise-1.0)*16.0; return; }
  float i=a_pos.x;
  vec2 at[6]=vec2[6](vec2(1.0,0.35),vec2(-1.35,-0.35),vec2(2.6,-1.5),vec2(-3.6,0.1),vec2(-0.5,-2.1),vec2(-5.7,-1.3));
  vec2 o=at[int(i+0.5)]; o.x+=0.3*sin(u_time*0.17+i*2.1)-(1.0-smoothstep(0.0,0.9,u_rise))*4.0; o.y+=0.08*sin(u_time*0.31+i);
  vec3 q=figure(u_time*(8.2+fract(i*0.377)*0.6)+i*1.7,i+1.0);
  // The bike leans a little against each push.
  float tilt=0.035*sin(u_time*8.2+i*1.7); q.z+=q.y*tilt;
  p=q+vec3(o.x,0.0,o.y); cover=KIND>30.5&&KIND<33.5?0.0:min(0.028,thick*0.45);
  light*=1.15*tone*shade(p,nrm,vec3(0.9,0.45,0.25))*smoothstep(0.05,0.4,u_rise);
  if(KIND>29.5) light=max(light,a_meta.z*tone*0.55*smoothstep(0.05,0.4,u_rise));
  size=0.5;
}`,
  solid: true,
  reach: 120,
  fog: [80, 230],
  camera: (t, s, tall) => ({ eye: [6 + drift(t, 0.7), 1.45 + s * 2.6, tall ? 8.8 : 7.6], look: [drift(t, 0.2) - 0.2, tall ? 0.1 : 0.3, -0.8], fov: tall ? 39 : 32 }),
  wander: (t) => [-3 + Math.sin(t * 0.3) * 7, -5],
  plan(put, rnd) {
    for (let i = 0; i < 15000; i++) put(rnd() * 64, 0, 2.3 - rnd() * 6, 1, 0.07 + 0.16 * rnd() * rnd());
    for (const z of [2.2, -3.55]) for (let i = 0; i < 5200; i++) put(rnd() * 64, 0, z + rnd() * 0.1, 1, 0.75);
    for (let k = 0; k < 10; k++) for (let i = 0; i < 330; i++) put(k * 6.4 + rnd() * 2.6, 0, -0.95 + rnd() * 0.1, 1, 0.75);
    // The barrier: a beam with a fold in it, on posts.
    for (const [y, n, l] of [[0.78, 5200, 1], [0.66, 3000, 0.4], [0.6, 4200, 0.8], [0.47, 5200, 0.9]]) for (let i = 0; i < n; i++) put(rnd() * 64, y, -4.2, 1, l);
    for (let k = 0; k < 32; k++) for (let i = 0; i < 110; i++) put(k * 2 + (rnd() < 0.5 ? 0 : 0.09), rnd() * 0.86, -4.25, 1, 0.8);
    // Mountains, lit from the left, rising with distance.
    const high = (x: number, z: number) => {
      const u = x / 192, d = (-z - 7) / 85;
      const fold = (n: number, row: number) => 1 - Math.abs(wrapped(u * n, (z / 192) * n + row, n) * 2 - 1);
      const r = Math.pow(fold(8, 3), 1.7) * 0.58 + Math.pow(fold(17, 11), 1.4) * 0.27 * (0.4 + fold(8, 3)) + fold(41, 5) * 0.09 + wrapped(u * 120, (z / 192) * 120, 120) * 0.05;
      return -5.2 + (4.5 + 13.5 * Math.pow(d, 0.9)) * r * Math.min(1, 0.25 + d * 2.2);
    };
    // Drawn as a surveyor's sections, one behind another, each hiding what it stands in front of.
    const rows = 62;
    for (let k = 0; k < rows; k++) {
      const z = -8 - Math.pow(k / rows, 1.35) * 84, apart = 1.15 + (k / rows) * 1.0, n = k < 12 ? 1500 : 2100;
      for (let i = 0; i < n; i++) {
        const x = ((i + rnd() * 0.3) / n) * 192, h = high(x, z), e = 0.5;
        const nx = h - high(x + e, z), nz = high(x, z - e) - h, l = Math.hypot(nx, e, nz);
        const lit = Math.pow(Math.max(0, (nx * 0.8 + e * 0.35 + nz * 0.1) / l), 1.3);
        put(x, h, z, 2, 0.14 + lit * 1.35, 0, apart);
      }
    }
    const sun: Vec3 = [6 - 0.5 * 118, 10.5, -110];
    for (let i = 0; i < 5200; i++) { const a = rnd() * TAU, r = Math.sqrt(rnd()) * 6.5; put(sun[0] + Math.cos(a) * r, sun[1] + Math.sin(a) * r, sun[2], 3, r > 6.3 ? 1.5 : 0.6); }
    for (let i = 0; i < 6; i++) rider(put, rnd, i, i < 3 ? 21000 : 14000);
  },
};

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

/** Intelligence: many small parts passing signals on. */
const network: SceneDef = {
  // 0 node, 1 link (EXT how far along, SPEED its own rhythm)
  glsl: /* glsl */ `
void place(){
  grown=grow(vec2(p.x,p.z));
  p.y+=sin(u_time*0.35+a_pos.x*0.4)*0.22+sin(u_time*0.27+a_pos.z*0.5)*0.18;
  if(KIND>0.5){ float r=fract(u_time*0.16*(0.7+SPEED*0.6)+SPEED*7.0)*1.5-0.25; float d=EXT-r; light*=0.5+5.0*exp(-d*d*500.0)+1.4*exp(-max(0.0,-d)*14.0)*step(d,0.0); }
  else { light*=0.75+0.5*sin(u_time*(0.8+SPEED)+SPEED*50.0); }
}`,
  fog: [14, 42],
  camera: (t, s, tall) => ({ eye: [Math.sin(t * 0.06) * 5, 3.4 + s * 4, tall ? 9 : 7], look: [0, tall ? -0.6 : 0.7, -9], fov: tall ? 56 : 44 }),
  plan(put, rnd) {
    const nodes: Vec3[] = [];
    for (let tries = 0; nodes.length < 230 && tries < 9000; tries++) {
      const n: Vec3 = [rnd() * 38 - 19, rnd() * 5.6 - 0.6, 1 - rnd() * 26];
      if (nodes.every((o) => Math.hypot(o[0] - n[0], (o[1] - n[1]) * 1.3, o[2] - n[2]) > 1.55)) nodes.push(n);
    }
    nodes.forEach((n, i) => {
      const own = rnd(), big = rnd() < 0.16 ? 0.24 : 0.12;
      for (let k = 0; k < (big > 0.2 ? 230 : 80); k++) {
        const y = rnd() * 2 - 1, a = rnd() * TAU, r = Math.sqrt(1 - y * y);
        put(n[0] + Math.cos(a) * r * big, n[1] + y * big, n[2] + Math.sin(a) * r * big, 0, 0.8, own);
      }
      const near = nodes.map((o, j) => ({ j, d: Math.hypot(o[0] - n[0], o[1] - n[1], o[2] - n[2]) })).filter((o) => o.j > i && o.d < 5).sort((a, b) => a.d - b.d).slice(0, 4);
      for (const { j, d } of near) {
        const o = nodes[j], beat = rnd(), count = Math.round(d / 0.03), way = rnd() < 0.5;
        for (let k = 0; k < count; k++) { const u = k / count; put(mix(n[0], o[0], u), mix(n[1], o[1], u), mix(n[2], o[2], u), 1, 0.24, beat, way ? u : 1 - u); }
      }
    });
  },
};

/** Design: screens as rough sketches, drawn straight as the light passes. */
const screens: SceneDef = {
  glsl: /* glsl */ `
void place(){
  grown=grow(vec2(p.x,-7.0));
  float pass=mod(u_time*3.2+6.0,44.0)-22.0;
  float done=smoothstep(3.5,-1.0,a_pos.x-pass)*smoothstep(-26.0,-17.0,a_pos.x-pass);
  float loose=1.0-done;
  p.xy+=loose*(vec2(sin(a_pos.y*3.1+a_pos.x*1.3+EXT*9.0),sin(a_pos.x*2.7+a_pos.y*1.1+EXT*5.0))*0.07+(vec2(RND,fract(RND*57.0))-0.5)*0.09);
  light*=mix(0.5,1.0,done)*(1.0+1.6*exp(-pow(a_pos.x-pass,2.0)*1.2));
  p.y+=0.14*sin(u_time*0.5+EXT*20.0);
}`,
  wall: -8,
  fog: [18, 46],
  wander: (t) => [Math.sin(t * 0.25) * 9, 2.2 + Math.sin(t * 0.4) * 1.5],
  camera: (t, s, tall) => ({ eye: [Math.sin(t * 0.07) * 4, 2 + s * 3, tall ? 11 : 9], look: [0, tall ? -0.6 : 0.5, -8], fov: tall ? 54 : 42 }),
  plan(put, rnd) {
    const box = (x: number, y: number, w: number, h: number, z: number, l: number, id: number, r = 0.12) => {
      for (const sx of [0, 1]) line(put, rnd, [x + sx * w, y + r, z], [x + sx * w, y + h - r, z], 0.022, 0, l, 0, id);
      for (const sy of [0, 1]) line(put, rnd, [x + r, y + sy * h, z], [x + w - r, y + sy * h, z], 0.022, 0, l, 0, id);
      for (const [cx, cy, a] of [[x + w - r, y + h - r, 0], [x + r, y + h - r, 1], [x + r, y + r, 2], [x + w - r, y + r, 3]]) for (let i = 0; i < 10; i++) { const q = (a + i / 10) * (Math.PI / 2); put(cx + Math.cos(q) * r, cy + Math.sin(q) * r, z, 0, l, 0, id); }
    };
    const words = (x: number, y: number, w: number, z: number, l: number, id: number, thick = 0.03) => { for (let i = 0; i < w * 70; i++) put(x + rnd() * w, y + (rnd() - 0.5) * thick, z, 0, l, 0, id); };
    const picture = (x: number, y: number, w: number, h: number, z: number, id: number) => {
      box(x, y, w, h, z, 0.55, id, 0.06);
      for (let i = 0; i < w * 90; i++) { const u = rnd(); put(x + u * w, y + h * (0.28 + 0.4 * Math.max(0, 1 - Math.abs(u - 0.35) * 3.2) + 0.26 * Math.max(0, 1 - Math.abs(u - 0.74) * 4)), z, 0, 0.6, 0, id); }
      for (let i = 0; i < 50; i++) { const a = rnd() * TAU; put(x + w * 0.6 + Math.cos(a) * 0.1, y + h * 0.8 + Math.sin(a) * 0.1, z, 0, 0.7, 0, id); }
    };
    const phone = (x: number, y: number, z: number, id: number) => {
      box(x, y, 2, 4.1, z, 1, id, 0.28);
      words(x + 0.25, y + 3.62, 0.9, z, 0.9, id, 0.1);
      picture(x + 0.22, y + 2, 1.56, 1.3, z, id);
      words(x + 0.25, y + 1.72, 1.1, z, 0.7, id, 0.06); words(x + 0.25, y + 1.5, 1.4, z, 0.4, id); words(x + 0.25, y + 1.34, 1.2, z, 0.4, id);
      box(x + 0.22, y + 0.72, 1.56, 0.38, z, 0.9, id, 0.18); words(x + 0.72, y + 0.91, 0.56, z, 0.9, id, 0.05);
      for (let k = 0; k < 4; k++) box(x + 0.3 + k * 0.4, y + 0.22, 0.2, 0.2, z, 0.5, id, 0.06);
    };
    const desk = (x: number, y: number, z: number, id: number) => {
      box(x, y, 6.4, 3.9, z, 1, id, 0.14);
      line(put, rnd, [x, y + 3.5, z], [x + 6.4, y + 3.5, z], 0.03, 0, 0.6, 0, id);
      for (let k = 0; k < 3; k++) for (let i = 0; i < 24; i++) { const a = rnd() * TAU; put(x + 0.25 + k * 0.2 + Math.cos(a) * 0.05, y + 3.7 + Math.sin(a) * 0.05, z, 0, 0.8, 0, id); }
      words(x + 0.35, y + 2.95, 2.6, z, 1, id, 0.2); words(x + 0.35, y + 2.55, 1.9, z, 1, id, 0.2); words(x + 0.35, y + 2.2, 2.3, z, 0.4, id); box(x + 0.35, y + 1.6, 1, 0.34, z, 0.9, id, 0.16);
      picture(x + 3.5, y + 1.6, 2.55, 1.6, z, id);
      for (let k = 0; k < 3; k++) { box(x + 0.35 + k * 1.95, y + 0.25, 1.8, 1.05, z, 0.55, id, 0.08); words(x + 0.5 + k * 1.95, y + 1.02, 0.8, z, 0.7, id, 0.05); words(x + 0.5 + k * 1.95, y + 0.8, 1.3, z, 0.35, id); words(x + 0.5 + k * 1.95, y + 0.64, 1.1, z, 0.35, id); }
    };
    desk(-3.1, 0.6, -8, 0.1); phone(4.4, 0.2, -6.6, 0.35); phone(-6.3, 0.1, -6.8, 0.6);
    desk(-14, 1.6, -14, 0.2); desk(7.4, 1.8, -14, 0.8); phone(-9.9, -0.2, -9, 0.45); phone(8.6, 0, -9.4, 0.7);
    desk(-3.6, 4.1, -19, 0.55); phone(14, 0.6, -12.5, 0.15); phone(-16.4, 0.6, -12, 0.95);
    for (let i = 0; i < 3600; i++) put(rnd() * 44 - 22, -0.7, 2 - rnd() * 24, 0, 0.08);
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

/** Careers: people on their way somewhere, some of them together. */
const people: SceneDef = {
  glsl: WALKER + /* glsl */ `
void place(){
  if(KIND<1.5){ grown=grow(p.xz); return; }
  float i=a_pos.x, h=fract(sin(i*12.9)*437.5), pair=floor(i/2.0), hp=fract(sin(pair*78.2+1.0)*937.1);
  float way=hp<0.5?1.0:-1.0, pace=0.82+hp*0.35, s=1.5;
  vec3 f=figure(u_time*pace*5.4+h*6.0,i)*s*(0.94+h*0.1);
  float x=mod(pair*5.3+way*u_time*pace*1.55+(mod(i,2.0)-0.5)*0.35+16.0,32.0)-16.0;
  float z=2.2-mod(pair*3.7,11.0)-mod(i,2.0)*1.05;
  p=vec3(x+f.x*way,f.y,z+f.z);
  nrm.x*=way; cover=min(0.05,thick*0.68);
  light*=1.3*tone*shade(p,nrm,vec3(0.6,0.5,0.4))*smoothstep(0.0,0.25,u_rise-length(vec2(x,z+7.0))/46.0); size=0.6;
}`,
  solid: true,
  camera: (t, s, tall) => ({ eye: [drift(t, 3) - 2, (tall ? 4.4 : 3.3) + s * 4, tall ? 12.5 : 10], look: [drift(t, 1), tall ? -1.6 : -0.3, -7], fov: tall ? 50 : 42 }),
  plan(put, rnd) {
    for (let i = 0; i < 28; i++) person(put, rnd, i, 7000);
    // Paving.
    for (let x = -24; x <= 24; x += 2) line(put, rnd, [x, 0, 5], [x, 0, -26], 0.16, 1, 0.2);
    for (let z = 4; z >= -26; z -= 2) line(put, rnd, [-25, 0, z], [25, 0, z], 0.16, 1, 0.2);
    for (let i = 0; i < 5000; i++) put(rnd() * 52 - 26, 0, 5 - rnd() * 32, 1, 0.08);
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

/** Products: both at once. Homes marked on their streets, and people out on them. */
const both: SceneDef = {
  glsl: WALKER + TOWN_GLSL + /* glsl */ `
void place(){
  if(town()) return;
  float i=a_pos.x, h=fract(sin(i*12.9)*437.5), s=0.62;
  float lane=floor(i/4.0);
  vec3 f=figure(u_time*(5.0+h*0.5)+i*2.3,i)*s;
  float x=mod(mod(i,4.0)*(0.85+h*0.3)+lane*9.0+u_time*0.5+17.0,34.0)-17.0;
  p=vec3(x+f.x,f.y,(lane<1.5?0.05:lane<2.5?4.45:-4.5)+(h-0.5)*0.5+f.z);
  cover=min(0.025,thick*0.28);
  light*=1.8*tone*shade(p,nrm,vec3(0.5,0.5,0.3))*smoothstep(0.0,0.25,u_rise-length(vec2(x,p.z+7.0))/46.0); size=0.5;
}`,
  solid: true,
  camera: (t, s, tall) => ({ eye: [drift(t, 2) - 1, (tall ? 4.6 : 3.1) + s * 5, (tall ? 10 : 8) - s], look: [drift(t, 1) + 0.6, tall ? -1.2 : 0.1, -6], fov: tall ? 54 : 42 }),
  plan(put, rnd) { neighbourhood(put, rnd); for (const [x, z, y, s] of PINS) pin(put, rnd, x, z, y, s); for (let i = 0; i < 16; i++) person(put, rnd, i, 2600); },
};

export const scenes = { homes, meet, ride, terrain, network, screens, code, tower, lens, zoetrope, people, galaxy, ocean, both };
