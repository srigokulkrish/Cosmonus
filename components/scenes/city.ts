import type { SceneDef } from "./engine";

/** The home page's city. Every building is only light on its edges, streets are the gaps, and traffic is the points that move. */

const riverAt = (x: number) => -3.4 + 2.3 * Math.sin(x * 0.19 + 0.6) + 0.06 * x;

export const city: SceneDef = {
  // 0 building, 1 ground, 2 traffic along x, 3 traffic along z
  glsl: /* glsl */ `
void place(){
  grown=grow(p.xz);
  if(KIND<0.5) p.y*=grown;
  else if(KIND>1.5){
    float run=mod(a_pos.x+u_time*SPEED+40.0,80.0)-40.0;
    p=KIND<2.5 ? vec3(run,0.03,a_pos.z) : vec3(a_pos.z,0.03,run-12.0);
    size=1.5;
    grown=grow(a_pos.xz);
  }
}`,
  // A slow drift over the city; scrolling lifts the camera away.
  camera: (t, s, tall) => ({
    eye: [Math.sin(t * 0.045) * 3.2 - 1.5, (tall ? 7.4 : 4.9) + s * 5, (tall ? 11 : 9.5) - s * 2],
    look: [Math.sin(t * 0.045) * 1.2 + (tall ? 2.5 : 0), tall ? -1.8 : 0.5, -9],
    fov: tall ? 54 : 42,
  }),
  plan(put, rnd) {
    const edge = (a: number[], b: number[], step: number, light: number, kind = 0) => {
      const n = Math.max(1, Math.round(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) / step));
      for (let i = 0; i < n; i++) {
        const t = (i + rnd() * 0.7) / n;
        put(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, kind, light * (0.55 + 0.6 * rnd()));
      }
    };
    for (let bx = -27; bx <= 27; bx++) {
      for (let bz = -35; bz <= 9; bz++) {
        const inRiver = (z: number) => Math.abs(z - riverAt(bx)) < 1.15;
        if (inRiver(bz)) continue;
        // Parks: low scattered canopy.
        if (Math.sin(bx * 1.7 + bz * 2.3) * Math.sin(bx * 0.43 - bz * 0.31) > 0.72) {
          for (let i = 0; i < 26; i++) put(bx + rnd() * 0.76 - 0.38, rnd() * rnd() * 0.22, bz + rnd() * 0.76 - 0.38, 0, 0.22 + 0.2 * rnd());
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
    for (let i = 0; i < 9000; i++) put(rnd() * 56 - 28, 0, rnd() * 46 - 36, 1, 0.1);
    for (let i = 0; i < 2600; i++) {
      const x = rnd() * 56 - 28;
      put(x, 0, riverAt(x) + (rnd() - 0.5) * 2, 1, 0.16);
    }
    // Traffic keeps to the streets, which run on the half-units.
    for (let i = 0; i < 1500; i++) {
      const along = rnd() > 0.5 ? 2 : 3;
      const street = Math.round(rnd() * 44 - (along === 2 ? 35 : 22)) + 0.5;
      const way = rnd() > 0.5 ? 1 : -1;
      put(rnd() * 80 - 40, 0, street + way * 0.035, along, 1.25, way * (0.35 + rnd() * 0.75));
    }
  },
};
