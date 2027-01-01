import type { Put } from "./engine";

/**
 * People made of points. Each point knows its figure (a_pos.x), how far along its limb it is (a_pos.y) and its angle around
 * it (a_pos.z); the shader works out where that limb is at this moment of the stride. Forward is +x, one unit is a metre.
 */
const LIMB = /* glsl */ `
vec3 tube(vec2 a, vec2 b, float ra, float rb, float za, float zb){
  vec2 d=normalize(b-a), n=vec2(-d.y,d.x);
  float r=mix(ra,rb,a_pos.y);
  return vec3(mix(a,b,a_pos.y)+n*cos(a_pos.z)*r, mix(za,zb,a_pos.y)+sin(a_pos.z)*r);
}
vec3 head(vec2 c){ float y=a_pos.y*2.0-1.0, r=sqrt(max(0.0,1.0-y*y)); return vec3(c.x+cos(a_pos.z)*r*0.1, c.y+y*0.135, sin(a_pos.z)*r*0.085); }
vec2 down(float a){ return vec2(sin(a),-cos(a)); }
`;

/** `gait`: thigh swing, knee bend standing, knee bend swinging, arm swing, elbow, lean, air under the feet. */
const gait = (name: string, [thigh, knee, lift, arm, elbow, lean, air]: number[]) => /* glsl */ `
vec3 ${name}(float ph){
  float fwd=${lean.toFixed(2)}*3.0;
  vec2 k[2], a[2];
  for(int i=0;i<2;i++){
    float q=ph+float(i)*3.14159, th=${thigh.toFixed(2)}*sin(q)+fwd*0.35;
    k[i]=down(th)*0.45;
    a[i]=k[i]+down(th-${knee.toFixed(2)}-${lift.toFixed(2)}*pow(max(0.0,cos(q-0.25)),1.5))*0.45;
  }
  vec2 hip=vec2(0.0,0.07-min(a[0].y,a[1].y)+${air.toFixed(2)}*abs(sin(ph)));
  vec2 neck=hip+vec2(${lean.toFixed(2)}*1.2,0.56);
  float limb=KIND-10.0;
  if(limb<0.5) return tube(hip-vec2(0.0,0.04),neck,0.11,0.15,0.0,0.0)*vec3(1.0,1.0,1.25);
  if(limb<1.5) return head(neck+vec2(0.05+${lean.toFixed(2)}*0.3,0.2));
  bool left=limb<6.5; int i=left?0:1; float z=left?0.1:-0.1;
  float part=left?limb-2.0:limb-7.0;
  if(part<0.5) return tube(hip,hip+k[i],0.085,0.06,z,z);
  if(part<1.5) return tube(hip+k[i],hip+a[i],0.06,0.035,z,z);
  if(part<2.5) return tube(hip+a[i]-vec2(0.05,0.03),hip+a[i]+vec2(0.19,-0.035),0.035,0.025,z,z);
  float aa=-${arm.toFixed(2)}*sin(ph+float(i)*3.14159)-0.1;
  vec2 sh=neck-vec2(0.0,0.05), el=sh+down(aa)*0.29;
  if(part<3.5) return tube(sh,el,0.05,0.04,z*2.0,z*2.3);
  return tube(el,el+down(aa+${elbow.toFixed(2)})*0.27,0.04,0.025,z*2.3,z*1.7);
}`;
export const RUNNER = LIMB + gait("figure", [0.72, 0.3, 1.25, 0.75, 1.55, 0.13, 0.07]);
export const WALKER = LIMB + gait("figure", [0.42, 0.08, 0.75, 0.4, 0.3, 0.02, 0]);

/** One person. Limbs: 0 body, 1 head, then thigh, shin, foot, upper arm, forearm on each side. */
export function person(put: Put, rnd: () => number, id: number, points: number, light = 0.6) {
  const limbs = [0.24, 0.1, 0.11, 0.1, 0.035, 0.055, 0.045, 0.11, 0.1, 0.035, 0.055, 0.045];
  limbs.forEach((part, i) => {
    for (let n = 0; n < points * part; n++) put(id, rnd(), rnd() * 6.2832, 10 + i, light * (0.5 + 0.8 * rnd()));
  });
}

/** A bicycle and its rider. Kinds from 10: body, head, thighs, shins, arms, then frame, wheels, spokes, crank. */
export const RIDER = LIMB + /* glsl */ `
vec3 figure(float ph){
  float part=KIND-10.0;
  vec2 hip=vec2(-0.2,0.98), neck=vec2(0.27,1.33), bar=vec2(0.47,0.95), crank=vec2(-0.02,0.3);
  if(part<0.5) return tube(hip,neck,0.12,0.14,0.0,0.0);
  if(part<1.5) return head(neck+vec2(0.13,0.15));
  float s=mod(part,2.0)<0.5?1.0:-1.0, z=s*0.1;
  if(part<5.5){
    float q=-ph+(s>0.0?0.0:3.14159);
    vec2 foot=crank+vec2(cos(q),sin(q))*0.17+vec2(0.0,0.06), d=foot-hip;
    float l=min(length(d),0.89); d=normalize(d);
    vec2 knee=hip+d*l*0.5+vec2(-d.y,d.x)*sqrt(max(0.0,0.2025-l*l*0.25));
    return part<3.5 ? tube(hip,knee,0.085,0.06,z*0.8,z) : tube(knee,foot,0.06,0.035,z,z);
  }
  if(part<7.5) return tube(neck-vec2(0.0,0.05),bar,0.045,0.03,z*1.6,z*2.0);
  if(part<8.5) return vec3(a_pos.y,a_pos.z,(RND-0.5)*0.03);
  float side=a_pos.z<0.0?-1.0:1.0;
  vec2 hub=vec2(side*0.52,0.34);
  if(part<9.5){ float a=a_pos.y*6.2832-ph*2.4; return vec3(hub+vec2(cos(a),sin(a))*(0.34-0.02*RND),(RND-0.5)*0.03); }
  if(part<10.5){ float a=floor(a_pos.y*9.0)*0.698-ph*2.4; return vec3(hub+vec2(cos(a),sin(a))*0.33*RND,0.0); }
  float a=a_pos.y*6.2832; return vec3(crank+vec2(cos(a),sin(a))*0.1,0.05);
}`;
export function rider(put: Put, rnd: () => number, id: number, points: number, light = 0.6) {
  const limb = (kind: number, part: number, l = light) => { for (let n = 0; n < points * part; n++) put(id, rnd(), rnd() * 6.2832, 10 + kind, l * (0.5 + 0.8 * rnd())); };
  limb(0, 0.17); limb(1, 0.07);
  for (const k of [2, 3]) limb(k, 0.07);
  for (const k of [4, 5]) limb(k, 0.055);
  for (const k of [6, 7]) limb(k, 0.045);
  // The frame: saddle, head tube, crank, rear hub, front hub, bars.
  const seat = [-0.2, 0.9], head = [0.33, 0.86], crank = [-0.02, 0.3], rear = [-0.52, 0.34], front = [0.52, 0.34], bar = [0.5, 0.96];
  for (const [a, b] of [[seat, crank], [seat, head], [crank, head], [crank, rear], [seat, rear], [head, front], [head, bar]]) {
    for (let n = 0; n < points * 0.016; n++) { const t = rnd(); put(id, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 18, light * 1.3); }
  }
  for (const side of [-1, 1]) {
    for (let n = 0; n < points * 0.1; n++) put(id, rnd(), side, 19, light * 1.3);
    for (let n = 0; n < points * 0.035; n++) put(id, rnd(), side, 20, light * 0.5);
  }
  for (let n = 0; n < points * 0.02; n++) put(id, rnd(), 1, 21, light);
}
