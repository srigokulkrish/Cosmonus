import type { SceneDef } from "./engine";

/**
 * Scenes of fine, unbroken light: thousands of points close enough to read as one line or one body. Nothing here is a drawing of
 * an object or a person; each shows what its page is about by how it moves. `wiki/design-system.md` has the list.
 */
const TAU = Math.PI * 2;
/** Evenly spaced points along `lines` threads: u and v both run 0…1. */
const threads = (lines: number, points: number, each: (u: number, v: number, line: number) => void) => {
  for (let l = 0; l < lines; l++) for (let i = 0; i < points; i++) each((i + 0.5) / points, lines > 1 ? l / (lines - 1) : 0.5, l);
};
const sway = (t: number, by: number) => Math.sin(t * 0.05) * by;

/** Products: two ribbons, one in each product's colour, wound round each other. */
const both: SceneDef = {
  // a_pos is how far along, how far across, and which ribbon
  glsl: /* glsl */ `
void place(){
  float x=(a_pos.x*2.0-1.0)*19.0, v=a_pos.y-0.5, r=a_pos.z*2.0-1.0;
  float ph=x*0.34-u_time*0.2;
  float amp=1.35+0.35*sin(x*0.17+u_time*0.11);
  float turn=x*0.3+u_time*0.16+r*1.2+sin(x*0.21-u_time*0.13+r)*0.9;
  float wide=2.5+0.7*sin(x*0.26+u_time*0.15+r*2.0);
  p=vec3(x,2.15+r*amp*sin(ph)+cos(turn)*v*wide,-7.0+r*amp*1.3*cos(ph)+sin(turn)*v*wide);
  float edge_=smoothstep(0.4,0.5,abs(v)), g=fract(x*0.035-u_time*0.05+EXT);
  light*=0.5+edge_*1.5+1.6*smoothstep(0.93,1.0,g);
  hue=mix(vec3(0.95,0.97,1.0),a_pos.z<0.5?vec3(0.2,0.92,0.62):vec3(1.0,0.4,0.12),0.82);
  grown=smoothstep(0.0,0.25,u_rise*1.3-a_pos.x);
}`,
  fine: true,
  wall: -7,
  wander: (t) => [Math.sin(t * 0.2) * 9, 2.2],
  fog: [22, 60],
  focus: [13, 2.6],
  camera: (t, s, tall) => ({ eye: [sway(t, 2.5), 2.6 + s * 3, tall ? 10 : 7], look: [0, tall ? -0.4 : 0.9, -7], fov: tall ? 54 : 42 }),
  plan(put, rnd) { for (const r of [0, 1]) { const own = Array.from({ length: 44 }, rnd); threads(44, 1900, (u, v, l) => put(u, v, r, 0, 0.27, 0, own[l])); } },
};

/** Happenous: lights wandering on their own, which find each other and turn together for a while. Each leaves the trail a slow shutter would see. */
const meet: SceneDef = {
  // a_pos: the middle of the group (x, z) and who (y). SPEED the place in the ring, EXT how long ago. Kind 1 is the glow in the middle.
  glsl: /* glsl */ `
float together(float tt){ float c=fract(tt*0.045+fract(a_pos.x*0.37+a_pos.z*0.53)); return smoothstep(0.06,0.34,c)*(1.0-smoothstep(0.8,0.98,c)); }
vec2 at(float tt){
  float k=together(tt), a=SPEED*6.28318+tt*0.42, who=a_pos.y*6.28318;
  float R=(0.35+0.95*fract(a_pos.y*13.7))*(0.9+0.35*fract(a_pos.x*1.7))+0.07*sin(tt*0.9+who*4.0);
  a+=who*0.9;
  vec2 ring=vec2(cos(a),sin(a))*R;
  vec2 home=vec2(cos(who*3.0),sin(who*3.0))*(2.6+2.4*fract(a_pos.y*7.3))+vec2(sin(tt*0.31+who*5.0),cos(tt*0.27+who*2.0))*1.5;
  return a_pos.xz+mix(home,ring,k);
}
void place(){
  float k=together(u_time);
  if(KIND>0.5){ p=vec3(a_pos.x+EXT,0.0,a_pos.z+SPEED); float d=length(vec2(EXT,SPEED)); light*=k*exp(-d*d*1.5)*1.5; size=1.3; hue=vec3(1.0,0.42,0.14); grown=grow(a_pos.xz); return; }
  vec2 q=at(u_time-EXT*4.2);
  p=vec3(q.x,0.02,q.y); grown=grow(q);
  float head=smoothstep(0.02,0.0,EXT);
  light*=pow(1.0-EXT,1.7)+head*1.6; size=0.75+head*1.7;
  hue=mix(vec3(0.95,0.97,1.0),vec3(1.0,0.52,0.24),k*0.75);
}`,
  fine: true,
  fog: [18, 46],
  focus: [13, 3],
  camera: (t, s, tall) => ({ eye: [sway(t, 3), (tall ? 7.4 : 5.4) + s * 5, (tall ? 10 : 7.5) - s], look: [sway(t, 1), tall ? -2.4 : -1, -8], fov: tall ? 54 : 44 }),
  plan(put, rnd) {
    const middles: [number, number][] = [];
    for (let tries = 0; middles.length < 46 && tries < 6000; tries++) {
      const c: [number, number] = [rnd() * 44 - 22, 2 - rnd() * 30];
      if (middles.every((o) => Math.hypot(o[0] - c[0], o[1] - c[1]) > 3.3)) middles.push(c);
    }
    for (const [x, z] of middles) {
      const n = 9 + Math.floor(rnd() * 9);
      for (let i = 0; i < n; i++) { const who = rnd(); for (let k = 0; k < 300; k++) put(x, who, z, 0, 0.42, i / n, k / 300); }
      for (let i = 0; i < 700; i++) { const a = rnd() * TAU, r = Math.sqrt(rnd()) * 1.7; put(x, 0, z, 1, 0.34, Math.sin(a) * r, Math.cos(a) * r); }
    }
  },
};

/** Design: one form, drawn in sections, turning as it changes from a ball to a block to a stone and back. */
const form: SceneDef = {
  // a_pos.x round, a_pos.y from top to bottom
  glsl: /* glsl */ `
void place(){
  float a=a_pos.x*6.28318, b=(a_pos.y-0.5)*3.14159;
  vec3 d=vec3(cos(b)*cos(a),sin(b),cos(b)*sin(a));
  float c=u_time*0.17, n=2.0+3.4*smoothstep(-0.2,0.9,sin(c))-0.75*smoothstep(0.2,1.0,-sin(c));
  vec3 q=pow(abs(d)+1e-4,vec3(n));
  float R=pow(q.x+q.y+q.z,-1.0/n);
  vec3 m=normalize(sign(d)*pow(abs(d)+1e-4,vec3(n-1.0)));
  float wave=0.16*sin(d.y*4.0+a*2.0+u_time*0.5)*(1.0-smoothstep(-0.2,0.7,sin(c)));
  vec3 o=d*(R+wave)*2.75;
  float y=u_time*0.13, z=0.42+0.12*sin(u_time*0.11);
  mat3 T=mat3(cos(y),0.0,-sin(y),0.0,1.0,0.0,sin(y),0.0,cos(y)), Z=mat3(cos(z),sin(z),0.0,-sin(z),cos(z),0.0,0.0,0.0,1.0);
  p=Z*(T*o)+vec3(u_mid.x,u_mid.y,-8.0); m=Z*(T*m);
  float face=dot(m,normalize(u_eye-p)), lit=max(0.0,dot(m,normalize(vec3(-0.55,0.7,0.5))));
  light*=face<0.0?0.13:0.2+1.25*pow(lit,1.5)+1.1*pow(1.0-face,3.0);
  light*=1.0+1.3*exp(-pow((a_pos.y-fract(u_time*0.06)*1.3+0.15)*16.0,2.0));
  grown=smoothstep(0.0,0.2,u_rise*1.2-a_pos.y);
}`,
  fine: true,
  middle: (tall) => (tall ? [0, 2.9] : [2.6, 2.1]),
  wall: -5.5,
  wander: (t) => [2.6 + Math.sin(t * 0.3) * 3, 2.4 + Math.cos(t * 0.23) * 2],
  fog: [24, 60],
  focus: [15, 1.5],
  camera: (t, s, tall) => ({ eye: [sway(t, 1.6), 2.4 + s * 2.5, tall ? 13 : 7.5], look: [0, tall ? 0.4 : 0.8, -8], fov: tall ? 50 : 42 }),
  plan(put) { threads(96, 2200, (u, v) => put(u, v, 0, 0, 0.21)); },
};

/** Intelligence: scattered readings come in, pass through one narrow place, and leave in order. */
const network: SceneDef = {
  // a_pos.x where along, y and z where in the cloud; SPEED and EXT its place once sorted
  glsl: /* glsl */ `
void place(){
  float x=mod(a_pos.x+u_time*1.15+21.0,42.0)-21.0;
  float sorted=smoothstep(-2.6,1.6,x), squeeze=1.0-0.9*exp(-pow((x+0.6)/(x<-0.6?4.2:3.4),2.0));
  vec2 loose=a_pos.yz+vec2(sin(x*0.7+a_pos.z*1.7+u_time*0.3),cos(x*0.6+a_pos.y*1.9-u_time*0.24))*0.55;
  vec2 lane=vec2(EXT,SPEED);
  p=vec3(x,2.1,-7.5)+vec3(0.0,mix(loose,lane,sorted)*squeeze);
  float pulse=smoothstep(0.9,1.0,sin(x*0.9-u_time*1.035+(EXT+SPEED)*3.0));
  light*=mix(0.85+RND*0.9,0.55+pulse*1.5,sorted)*(0.3+0.7*squeeze);
  light*=smoothstep(21.0,15.0,abs(x)); size=mix(0.8+RND*0.5,0.8,sorted);
  grown=smoothstep(0.0,0.2,u_rise*1.25-(x+21.0)/42.0);
}`,
  fine: true,
  wall: -7.5,
  wander: (t) => [Math.sin(t * 0.2) * 9, 2.2 + Math.sin(t * 0.31)],
  fog: [22, 60],
  focus: [13, 2.2],
  camera: (t, s, tall) => ({ eye: [sway(t, 2) + 2.5, 3.6 + s * 3, tall ? 10 : 6.5], look: [sway(t, 0.6), tall ? -0.3 : 0.9, -7.5], fov: tall ? 54 : 43 }),
  plan(put, rnd) {
    const wide = () => (rnd() + rnd() + rnd() - 1.5) * 2.1;
    for (let row = 0; row < 9; row++) for (let col = 0; col < 13; col++) for (let i = 0, own = rnd(); i < 1150; i++) put((i + own) * (42 / 1150), wide(), wide() * 1.4, 0, 0.36, (col - 6) * 0.5, (row - 4) * 0.42);
  },
};

/** Content: a beat, spreading through still water. Strong, light, light, and again. */
const rhythm: SceneDef = {
  glsl: /* glsl */ `
void place(){
  grown=grow(p.xz);
  vec2 c=vec2(2.0,-10.0); float r=length((p.xz-c)*vec2(1.0,1.15)), h=0.0;
  for(int i=0;i<6;i++){
    float at=mod(u_time*2.6+float(i)*4.5,27.0), loud=(i==0||i==3)?1.0:0.5, q=(r-at)/0.95;
    h+=loud*exp(-q*q)*smoothstep(0.0,2.2,at)*exp(-at*0.085);
  }
  p.y=h*2.3*grown; light*=0.42+h*3.0;
}`,
  fine: true,
  reach: 60,
  fog: [20, 50],
  focus: [15, 2.6],
  camera: (t, s, tall) => ({ eye: [sway(t, 3), (tall ? 7 : 5) + s * 5, (tall ? 11 : 8.5) - s], look: [sway(t, 1) + (tall ? 1.6 : 0.5), tall ? -2 : -0.3, -9], fov: tall ? 54 : 44 }),
  plan(put) { threads(112, 1500, (u, v) => put(u * 60 - 30, 0, 6 - Math.pow(v, 1.15) * 44, 0, 0.34)); },
};

/** Careers: a flock. Every one on its own way, and all of them together. */
const people: SceneDef = {
  glsl: /* glsl */ `
void place(){
  float t=u_time*0.33;
  vec3 q=vec3(a_pos.x*5.6,a_pos.y*1.5,a_pos.z*0.8);
  q.y+=1.15*sin(q.x*0.42+t*1.5)+0.45*sin(q.x*0.95-t*2.1+q.z);
  q.z+=2.3*sin(q.x*0.36-t*1.2+a_pos.y*1.5)+0.9*sin(a_pos.y*3.2+t*1.7);
  q.x+=1.25*sin(q.y*0.9+t*1.3)+0.5*sin(q.z*1.1-t*1.9);
  q.y+=0.5*sin(q.z*0.9+t*1.6+a_pos.x*2.0);
  q.y+=0.8*sin(a_pos.x*3.1+a_pos.y*2.6-t*1.4); q*=0.96+0.1*sin(t*0.9);
  q+=0.05*vec3(sin(u_time*1.9+RND*60.0),cos(u_time*2.3+RND*90.0),0.0);
  p=q*mix(1.9,1.0,smoothstep(0.0,1.0,u_rise))+vec3(1.6+1.6*sin(t*0.5),2.7+0.35*sin(t*0.8),-8.0);
  light*=(0.3+RND*1.1)*mix(1.0,0.45,smoothstep(1.3,0.0,length(a_pos.xy))); size=0.7+RND*0.6; grown=smoothstep(0.0,0.6,u_rise*1.3-RND*0.3);
}`,
  fine: true,
  wall: -8,
  wander: (t) => [Math.sin(t * 0.3) * 5, 2.6],
  fog: [22, 60],
  focus: [15, 1.6],
  camera: (t, s, tall) => ({ eye: [sway(t, 2), 2 + s * 3, tall ? 11.5 : 7.5], look: [tall ? 1.2 : 0.4, tall ? 0.2 : 1, -8], fov: tall ? 54 : 43 }),
  plan(put, rnd) {
    // Thick in the middle and thinning to single birds: no outline, or it turns into an animal.
    const bell = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(rnd() * TAU);
    for (let i = 0; i < 95000; i++) put(bell() * 0.72, bell() * 0.62, bell() * 0.7, 0, 0.2);
  },
};

/** Contact: what people say comes in from all over and meets in one place, beside the headline and never behind it. */
const signal: SceneDef = {
  // a_pos.x along the thread, y and z where it sets out from; EXT its own rhythm.
  glsl: /* glsl */ `
void place(){
  vec3 to=vec3(-2.0,0.9,-7.0);
  float u=a_pos.x, e=u*u*(3.0-2.0*u), away=1.0-e;
  p=mix(vec3(17.0,a_pos.y*7.5+0.6,a_pos.z*7.0-7.0),to,vec3(u,e,e));
  p.y+=away*u*1.9*sin(u*5.0+a_pos.y*2.0+u_time*0.25);
  p.z+=away*u*2.2*cos(u*4.0+a_pos.z*3.0-u_time*0.2);
  float tail=smoothstep(0.86,1.0,fract(u-u_time*0.08+EXT));
  light*=(0.5+3.0*tail)*(0.45+0.55*smoothstep(0.0,0.6,u))*mix(1.0,0.12,smoothstep(0.72,0.97,u));
  grown=smoothstep(0.0,0.2,u_rise*1.2-u);
}`,
  fine: true,
  wall: -7,
  wander: (t) => [4 + Math.sin(t * 0.3) * 4, 0.9],
  fog: [26, 60],
  focus: [14, 2],
  camera: (t) => ({ eye: [Math.sin(t * 0.07) * 1.4, 1.6 + Math.sin(t * 0.05) * 0.5, 5], look: [0, 0.9, -7], fov: 32 }),
  plan(put, rnd) {
    for (let l = 0; l < 96; l++) { const a = rnd() * TAU, r = Math.sqrt(rnd()), own = rnd(); for (let i = 0; i < 1000; i++) put((i + 0.5) / 1000, Math.sin(a) * r, Math.cos(a) * r, 0, 0.3, 0, own); }
  },
};

/** The end of the home page: many threads that together make one thing, each passing through the same middle. */
const ring: SceneDef = {
  // a_pos.x along the thread, a_pos.y which thread
  glsl: /* glsl */ `
void place(){
  float a=a_pos.x*6.28318, b=a_pos.y*6.28318+a+u_time*0.06;
  float r=1.18+0.16*sin(b*2.0+u_time*0.3);
  float R=3.45;
  vec3 o=vec3(cos(b)*(R+r*cos(a)),r*sin(a)*0.92,sin(b)*(R+r*cos(a)));
  vec3 m=vec3(cos(b)*cos(a),sin(a),sin(b)*cos(a));
  float x=0.98+0.1*sin(u_time*0.13), z=-0.3+0.06*sin(u_time*0.1);
  mat3 X=mat3(1.0,0.0,0.0,0.0,cos(x),sin(x),0.0,-sin(x),cos(x)), Z=mat3(cos(z),sin(z),0.0,-sin(z),cos(z),0.0,0.0,0.0,1.0);
  p=Z*(X*o)+vec3(u_mid,-10.0); m=Z*(X*m);
  float face=dot(m,normalize(u_eye-p)), g=fract(a_pos.x-u_time*0.06+EXT);
  light*=(face<0.0?0.3:0.55+0.5*max(0.0,m.y))+0.9*pow(1.0-abs(face),4.0)+1.5*smoothstep(0.92,1.0,g);
  grown=smoothstep(0.0,0.25,u_rise*1.25-abs(a_pos.y*2.0-1.0));
}`,
  fine: true,
  middle: (tall) => (tall ? [0.5, 3.4] : [3.7, 2.9]),
  wall: -8,
  wander: (t) => [3 + Math.sin(t * 0.25) * 4, 2.4 + Math.cos(t * 0.2) * 2],
  fog: [24, 60],
  focus: [17, 2.4],
  camera: (t, s, tall) => ({ eye: [sway(t, 1.6), 2.4 + s * 3, tall ? 12 : 7.5], look: [0, tall ? 0 : 0.9, -10], fov: tall ? 50 : 42 }),
  plan(put) { threads(150, 1000, (u, v, l) => put(u, l / 150, 0, 0, 0.24, 0, (l * 0.618) % 1)); },
};

export const flow = { ring, both, meet, form, network, rhythm, people, signal };
