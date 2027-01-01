import type { SceneDef } from "./engine";

/**
 * Every building, placed by hand: where its left side is, how wide and how tall. One peak, right of the headline, and a low
 * shoulder on the left.
 */
const ROWS: [number, number, [number, number, number][]][] = [
  [-12, 1, [[-19.5, 1.5, 1.5], [-17.3, 1, 2.1], [-15.6, 1.4, 1.6], [-13.4, 0.9, 2.3], [-11.8, 1.3, 2.9], [-9.9, 0.9, 2.2], [-8.3, 1.5, 1.8], [-6, 1, 1.4], [-4.3, 1.4, 1.7],
    [-2.2, 1, 2.5], [-0.6, 1.2, 3.5], [1.3, 0.9, 4.9], [2.9, 1.2, 7.1], [4.9, 0.8, 5.8], [6.4, 1.3, 4.2], [8.5, 0.9, 5], [10.1, 1.3, 3.1], [12.2, 1, 2.4], [14, 1.5, 2.7], [16.4, 1, 1.8], [18.2, 1.5, 1.5]]],
  [-20, 0.45, [[-15, 1.3, 3.4], [-6.7, 1.2, 3], [0.1, 1.2, 5.4], [5.9, 1.3, 7.2], [11.9, 1.2, 4.6], [20.5, 1.6, 3.2]]],
];

/**
 * The home page's city, and only its skyline: fine upright lines, bright at the roofs and gone before they reach the ground, so
 * the words below stand on black. No streets, floors or traffic (owner, 2027-01-01: "simplify").
 */
export const city: SceneDef = {
  // 0 an upright line, 1 a roof; EXT how far up, SPEED the building's own rhythm
  glsl: /* glsl */ `
void place(){
  float up=smoothstep(0.0,1.0,u_rise*1.9-0.35-SPEED*0.5);
  p.y*=up; grown=up;
  if(KIND<0.5){
    float g=fract(u_time*0.05+SPEED*7.0)*1.6-0.3, d=EXT-g;
    light*=0.03+0.97*pow(EXT,2.2)+0.55*exp(-d*d*90.0)*EXT;
  }
  size=0.8;
}`,
  fine: true,
  wall: -12,
  wander: (t) => [4 + Math.sin(t * 0.16) * 8, 3.5 + Math.sin(t * 0.23) * 1.5],
  fog: [20, 46],
  focus: [20, 1.6],
  // A slow drift past the city; scrolling lifts the camera away.
  camera: (t, s, tall) => ({
    eye: [Math.sin(t * 0.045) * 3.4, 2.2 + s * 4, tall ? 10 : 7.5],
    look: [Math.sin(t * 0.045) * 0.8 + (tall ? 3.4 : 0), tall ? 0.4 : 1.1, -12],
    fov: tall ? 50 : 42,
  }),
  plan(put) {
    for (const [z, dim, row] of ROWS) {
      row.forEach(([x, w, h], n) => {
        const own = (n * 0.618 + dim) % 1, at = z + ((n * 0.37) % 1) * 1.6, deep = Math.min(1.2, w);
        const c = [[x, at], [x + w, at], [x + w, at - deep], [x, at - deep]];
        for (let e = 0; e < 4; e++) {
          const [ax, az] = c[e], [bx, bz] = c[(e + 1) % 4], long = Math.hypot(bx - ax, bz - az);
          const roof = Math.round(long / 0.012);
          for (let i = 0; i < roof; i++) put(ax + ((bx - ax) * i) / roof, h, az + ((bz - az) * i) / roof, 1, 0.42 * dim, own, 1);
          if (e === 2) continue; // the back wall would only blur the front one
          const lines = Math.max(2, Math.round(long / 0.18)), tall = Math.round(h / 0.0165);
          for (let l = 0; l < lines; l++) for (let i = 0; i < tall; i++) {
            const u = l / lines, y = (i + 0.5) / tall;
            put(ax + (bx - ax) * u, y * h, az + (bz - az) * u, 0, (e ? 0.17 : 0.34) * dim, own, y);
          }
        }
      });
    }
  },
};
