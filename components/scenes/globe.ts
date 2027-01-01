import { craft } from "./craft";
import type { SceneDef } from "./engine";

/**
 * The home page opens on the real world: Earth at night, Asia, Africa and Europe toward us. Land (red) and towns (green) are
 * read from public/media/maps/earth.png, drawn from Natural Earth (public domain). No borders. One light pulses, at Chennai.
 */
const middle = (tall: boolean): [number, number] => (tall ? [1.1, 2.6] : [4.3, 1.9]);
const EARTH = "/media/maps/earth.png";

async function picture() {
  const image = new window.Image();
  image.src = EARTH;
  await image.decode();
  const c = document.createElement("canvas");
  c.width = image.width;
  c.height = image.height;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("canvas");
  ctx.drawImage(image, 0, 0);
  return ctx.getImageData(0, 0, c.width, c.height);
}

export async function load(): Promise<SceneDef> {
  const { data, width, height } = await picture();
  return {
    // a_pos is a direction from the middle. 0 sea and land, 1 a town, 2 the ring at Chennai (EXT round it)
    glsl: /* glsl */ `
const float R=5.6;
void place(){
  vec3 d=a_pos;
  float w=fract(u_time*0.22);
  if(KIND>1.5){
    vec3 e=normalize(cross(vec3(0.0,1.0,0.0),d)), n=cross(d,e); float a=EXT*6.28318;
    d=normalize(d+(e*cos(a)+n*sin(a))*w*0.07); light*=pow(1.0-w,1.5);
  }
  float y=sin(u_time*0.06)*0.55, x=0.16;
  d=vec3(cos(y)*d.x+sin(y)*d.z,d.y,cos(y)*d.z-sin(y)*d.x);
  d=vec3(d.x,cos(x)*d.y-sin(x)*d.z,sin(x)*d.y+cos(x)*d.z);
  p=vec3(u_mid,-13.0)+d*R;
  float face=dot(d,normalize(u_eye-p)), rim=1.0-max(face,0.0);
  float sun=0.35+0.65*smoothstep(-0.5,0.8,dot(d,normalize(vec3(-0.45,0.75,0.5))));
  light*=step(0.0,face)*smoothstep(0.0,0.16,face)*(KIND<0.5?sun+2.2*rim*rim*rim:0.8+0.4*sin(u_time*(0.3+RND)+RND*60.0)*0.5);
  if(KIND>0.5&&KIND<1.5) hue=vec3(1.0,0.95,0.86);
  size=KIND>0.5?0.95:0.8;
  grown=smoothstep(0.0,0.35,u_rise*1.5-RND*0.5-rim*0.3);
}`,
    fine: true,
    middle,
    extra: craft(middle, -13, 5.6),
    wall: -8,
    wander: (t) => [3 + Math.sin(t * 0.17) * 4, 3.4 + Math.sin(t * 0.23) * 2],
    fog: [30, 70],
    camera: (t, s, tall) => ({ eye: [Math.sin(t * 0.045) * 0.9, 2 + s * 3, tall ? 9.5 : 7.5], look: [0, tall ? -0.3 : 1.1, -13], fov: tall ? 50 : 42 }),
    plan(put) {
      // Evenly spread over the whole ball, then the far side left out: it never turns into view.
      const n = 420000, turn = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < n; i++) {
        const y = 1 - (2 * i + 1) / n, r = Math.sqrt(1 - y * y), a = i * turn, x = Math.sin(a) * r, z = Math.cos(a) * r;
        if (z < -0.62) continue;
        // z faces us at 78° east, so India begins in the middle.
        const lon = (((Math.atan2(x, z) * 180) / Math.PI + 78 + 540) % 360) - 180, lat = (Math.asin(y) * 180) / Math.PI;
        const at = (Math.min(height - 1, Math.floor(((90 - lat) / 180) * height)) * width + Math.min(width - 1, Math.floor(((lon + 180) / 360) * width))) * 4;
        if (data[at + 1] > 100) put(x, y, z, 1, 0.95);
        else if (data[at] > 100) { if (i % 3) put(x, y, z, 0, 0.2); }
        else if (i % 9 === 0) put(x, y, z, 0, 0.075);
      }
      const lon = ((80.27 - 78) * Math.PI) / 180, lat = (13.08 * Math.PI) / 180;
      for (let i = 0; i < 700; i++) put(Math.sin(lon) * Math.cos(lat), Math.sin(lat), Math.cos(lon) * Math.cos(lat), 2, 0.9, 0, i / 700);
    },
  };
}
