import type { SceneDef } from "./engine";

/**
 * StayOnMap: Chennai at night, looking north with the sea on the right. Every line is a real street (© OpenStreetMap contributors,
 * ODbL; read 2027-01-01), so any page that shows this carries the credit. The green lights mark no particular home.
 * The file is Int16: class, count, then x and z in 1/400 of a unit, and a unit is 200 m.
 */
/** Moves the city toward the viewer, so the near ground is streets and not the airfield. */
const NEAR = 13;
const ROADS = "/media/maps/chennai-streets.bin";

export async function load(): Promise<SceneDef> {
  const answer = await fetch(ROADS);
  if (!answer.ok) throw new Error("streets");
  const data = new Int16Array(await answer.arrayBuffer());
  return {
    // 0 street (EXT how far along, SPEED its own rhythm), 1 a light standing on a street (EXT how high), 2 the glow at its foot
    glsl: /* glsl */ `
void place(){
  grown=grow(p.xz);
  if(KIND<0.5){
    float g=fract(EXT*0.16-u_time*0.14*sign(SPEED)+abs(SPEED)*9.0);
    light*=1.0+2.6*smoothstep(0.86,1.0,g)*step(0.1,abs(SPEED));
    return;
  }
  float up=smoothstep(0.0,1.0,u_rise*2.4-1.1-abs(SPEED)*0.5), breath=0.75+0.25*sin(u_time*0.7+SPEED*40.0);
  hue=vec3(0.24,0.95,0.64); grown=up;
  if(KIND<1.5){ p.y=EXT*a_pos.y*up; light*=pow(1.0-EXT,1.8)*breath; size=0.8; }
  else { float ring=fract(u_time*0.16+SPEED*5.0); float r=EXT<0.5?ring*1.5:sqrt(EXT-0.5)*0.55; float a=RND*6.28318; p.xz+=vec2(cos(a),sin(a))*r; light*=EXT<0.5?(1.0-ring)*0.9:0.8*breath; }
}`,
    fine: true,
    reach: 62,
    fog: [20, 58],
    focus: [14, 2.4],
    camera: (t, s, tall) => ({ eye: [Math.sin(t * 0.04) * 3 + 4, (tall ? 11 : 8.2) + s * 5, (tall ? 12 : 9) - s * 2], look: [Math.sin(t * 0.04) * 1.4 + (tall ? 5 : 4), tall ? -3 : -1.1, -12], fov: tall ? 54 : 44 }),
    plan(put, rnd) {
      const corners: [number, number][] = [];
      for (let i = 0; i < data.length;) {
        const kind = data[i], n = data[i + 1], at = i + 2;
        i = at + n * 2;
        const own = kind ? (rnd() < 0.5 ? -1 : 1) * (0.2 + rnd() * 0.8) : 0;
        let along = 0;
        for (let k = 1; k < n; k++) {
          const ax = data[at + k * 2 - 2] / 400, az = data[at + k * 2 - 1] / 400 + NEAR, bx = data[at + k * 2] / 400, bz = data[at + k * 2 + 1] / 400 + NEAR;
          const long = Math.hypot(bx - ax, bz - az);
          if (az < -46 || az > 7 || Math.abs(ax - 2) > 34) { along += long; continue; }
          const step = az > -8 ? 0.032 : az > -20 ? 0.05 : 0.085, count = Math.max(1, Math.round(long / step));
          for (let j = 0; j < count; j++) { const u = (j + 0.5) / count; put(ax + (bx - ax) * u, 0, az + (bz - az) * u, 0, [0.2, 0.42, 0.72][kind], own, along + long * u); }
          along += long;
          if (kind === 0 && az < 1 && az > -26 && ax > -15) corners.push([bx, bz]);
        }
      }
      const lit: [number, number][] = [];
      for (let tries = 0; lit.length < 34 && tries < 4000; tries++) {
        const c = corners[Math.floor(rnd() * corners.length)];
        if (lit.every((o) => Math.hypot(o[0] - c[0], o[1] - c[1]) > 2.6)) lit.push(c);
      }
      for (const [x, z] of lit) {
        const own = rnd(), high = 1 + rnd() * 1.5;
        for (let i = 0; i < 260; i++) put(x, high, z, 1, 0.8, own, i / 260);
        for (let i = 0; i < 130; i++) put(x, 0, z, 2, 0.5, own, rnd() * 0.49);
        for (let i = 0; i < 90; i++) put(x, 0, z, 2, 0.5, own, 0.5 + rnd() * 0.5);
      }
    },
  };
}
