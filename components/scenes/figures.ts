import type { Put } from "./engine";

/**
 * People made of points, with solid, lit bodies. Each point knows its figure (a_pos.x), how far along its part it is (a_pos.y)
 * and its angle around it (a_pos.z); the shader works out where that part is at this moment of the stride, and which way its
 * surface faces. Forward is +x, one unit is a metre. Every figure function returns the place and sets \`nrm\` and \`tone\`.
 */
const BODY = /* glsl */ `
float tone;  // how bright the cloth, skin or metal is
float thick; // the part's radius here: what hides things behind it has to stay thinner than it is
// A tube between two joints. \`w\` widens it from side to side.
vec3 limb(vec3 a, vec3 b, float r, float w){
  vec3 d=normalize(b-a), side=abs(d.z)>0.9?vec3(1.0,0.0,0.0):normalize(cross(d,vec3(d.y,-d.x,0.0))), fore=cross(side,d);
  float c=cos(a_pos.z), s=sin(a_pos.z);
  nrm=normalize(fore*c*w+side*s); thick=r;
  return mix(a,b,a_pos.y)+fore*c*r+side*s*r*w;
}
vec3 ball(vec3 c, vec3 r){ float y=a_pos.y*2.0-1.0, q=sqrt(max(0.0,1.0-y*y)); vec3 n=vec3(cos(a_pos.z)*q,y,sin(a_pos.z)*q); nrm=normalize(n/r); thick=min(r.x,min(r.y,r.z)); return c+n*r; }
float bump(float x, float at, float wide){ float d=(x-at)/wide; return exp(-d*d); }
vec2 down(float a){ return vec2(sin(a),-cos(a)); }
vec2 knee(vec2 hip, vec2 foot, float l){ vec2 d=foot-hip; float m=min(length(d),l*1.995); d=normalize(d); return hip+d*m*0.5+vec2(-d.y,d.x)*sqrt(max(0.0,l*l-m*m*0.25)); }
float thighR(float t){ return mix(0.088,0.055,t)+0.008*bump(t,0.3,0.25); }
float calfR(float t){ return mix(0.05,0.03,t)+0.015*bump(t,0.28,0.2); }
float armR(float t){ return mix(0.046,0.034,t)+0.006*bump(t,0.45,0.25); }
float foreR(float t){ return mix(0.036,0.022,t)+0.006*bump(t,0.2,0.2); }
// Hips, waist, chest, shoulders and neck in one piece: half depth and how much wider than deep.
vec2 trunk(float t){
  float r=mix(0.1,0.088,smoothstep(0.0,0.3,t)); r=mix(r,0.116,smoothstep(0.3,0.66,t)); r=mix(r,0.085,smoothstep(0.7,0.84,t)); r=mix(r,0.056,smoothstep(0.82,0.9,t));
  float w=mix(1.5,1.4,smoothstep(0.0,0.3,t)); w=mix(w,1.52,smoothstep(0.3,0.62,t)); w=mix(w,1.85,smoothstep(0.66,0.8,t)); w=mix(w,1.0,smoothstep(0.82,0.9,t));
  return vec2(r,w);
}
// A head with a jaw and a nose, and hair that is a little brighter.
vec3 head(vec3 c, float look, float cap){
  vec3 q=ball(vec3(0.0),vec3(0.098,0.122,0.078));
  float face=step(0.0,nrm.x);
  q.x-=smoothstep(0.0,-0.11,q.y)*0.016*(1.0-face); q.z*=1.0-0.28*smoothstep(0.0,-0.11,q.y);
  q.x+=0.018*bump(q.y,-0.015,0.02)*bump(q.z,0.0,0.014)*face;
  bool hair=q.y>0.035+q.x*0.35||(q.x<-0.015&&q.y>-0.05);
  tone=hair?cap:0.85; if(hair) q*=1.07;
  float s=sin(look), k=cos(look);
  q.xy=mat2(k,s,-s,k)*q.xy; nrm.xy=mat2(k,s,-s,k)*nrm.xy;
  return c+q;
}
`;

/** Limb numbers, shared by runners and walkers: 0 trunk, 1 head, 2 tied-back hair, then for each side 3 thigh, 4 knee, 5 calf, 6 shoe, 7 upper arm, 8 elbow, 9 forearm, 10 hand, 11 shoulder. */
const gait = (g: { mid: number; swing: number; stand: number; lift: number; arm: number; elbow: number; lean: number; air: number }) => BODY + /* glsl */ `
vec3 figure(float ph, float who){
  vec2 k[2], a[2]; float sh[2];
  for(int i=0;i<2;i++){
    float q=ph+float(i)*3.14159, th=${g.mid.toFixed(3)}+${g.swing.toFixed(3)}*sin(q);
    float bend=${g.stand.toFixed(3)}+0.16*bump(mod(q,6.28318),3.5,0.7)+${g.lift.toFixed(3)}*pow(max(0.0,cos(q+0.3)),1.4);
    k[i]=down(th)*0.44; sh[i]=th-bend; a[i]=k[i]+down(sh[i])*0.43;
  }
  float yaw=sin(ph), lean=${g.lean.toFixed(3)};
  vec2 hip=vec2(0.0,0.075-min(a[0].y,a[1].y)+${g.air.toFixed(3)}*abs(sin(ph+0.35)));
  vec3 base=vec3(hip+down(lean)*0.05,0.0), top=vec3(hip-down(-lean)*0.66,0.0);
  float t=a_pos.y, part=KIND-10.0;
  if(part<0.5){
    vec2 s=trunk(t); vec3 q=limb(base,top,s.x,s.y);
    float turn=yaw*mix(0.12,-0.2,smoothstep(0.1,0.75,t)); q.x+=q.z*turn; nrm=normalize(nrm-vec3(0.0,0.0,nrm.x*turn));
    nrm=normalize(nrm+vec3(0.0,1.1*smoothstep(0.66,0.74,t)*(1.0-smoothstep(0.84,0.9,t)),0.0)); tone=t<0.12?0.5:t<0.8?1.0:0.9; return q;
  }
  vec3 skull=top+vec3(0.035+lean*0.12,0.1,0.0);
  if(part<1.5) return head(skull,-lean*0.4,fract(who*0.37)<0.4?1.15:0.3);
  if(part<2.5){
    if(fract(who*0.618)<0.5){ light=0.0; cover=0.0; return skull; }
    vec3 e=skull+vec3(-0.25,-0.05+0.05*sin(ph*2.0+1.0),0.05*sin(ph)); tone=0.9; return limb(skull+vec3(-0.085,0.045,0.0),e,mix(0.03,0.008,t*t),1.0);
  }
  part-=3.0; int i=part<9.0?0:1; if(i==1) part-=9.0; float z=i==0?1.0:-1.0;
  vec3 H=vec3(hip,z*0.085), K=vec3(hip+k[i],z*0.088), A=vec3(hip+a[i],z*0.075); H.x+=z*yaw*0.012;
  if(part<0.5){ tone=t<0.5?0.5+0.9*bump(t,0.49,0.018):0.72; return limb(H,K,thighR(t)+(t<0.5?0.008:0.0),1.0); }
  if(part<1.5){ tone=0.84; edge=0.0; return ball(K,vec3(0.054)); }
  if(part<2.5){ tone=t>0.86?1.2:0.72; return limb(K,A,calfR(t),1.0); }
  if(part<3.5){
    // A shoe: flat on the ground in support, toe down as the heel comes up behind.
    float tip=sh[i]; tip=mix(tip,0.0,smoothstep(0.17,0.085,A.y)*step(tip,0.35)*0.8); tip=max(tip,-1.35);
    vec3 q=ball(vec3(0.0),vec3(0.145,0.05,0.046)); q.y=max(q.y,-0.03); q.y*=1.0-0.45*smoothstep(0.0,0.14,q.x); q+=vec3(0.06,-0.035,0.0);
    float s=sin(tip), c=cos(tip); mat2 m=mat2(c,s,-s,c); q.xy=m*q.xy; nrm.xy=m*nrm.xy; tone=1.5; return A+q;
  }
  float swing=-${g.arm.toFixed(3)}*sin(ph+float(i)*3.14159)-0.12, el=${g.elbow.toFixed(3)}+0.22*sin(ph+float(i)*3.14159+3.14159);
  vec3 S=top+vec3(-z*yaw*0.035-0.015,-0.15,z*0.168);
  vec3 E=S+vec3(down(swing)*0.285,z*0.045), W=E+vec3(down(swing+el)*0.25,-z*${(g.elbow > 1 ? 0.085 : 0.01).toFixed(3)});
  if(part<4.5){ tone=t<0.22?1.0:0.72; edge=smoothstep(0.0,0.3,t); return limb(S,E,armR(t),1.0); }
  if(part<5.5){ tone=0.84; edge=0.0; return ball(E,vec3(0.035)); }
  if(part<6.5){ tone=0.84; return limb(E,W,foreR(t),1.0); }
  if(part<7.5){ tone=0.8; return ball(W+normalize(W-E)*0.04,vec3(0.042,0.042,0.026)); }
  tone=1.0; edge=0.25; return ball(S,vec3(0.052,0.055,0.05));
}`;
export const RUNNER = gait({ mid: 0.3, swing: 0.58, stand: 0.28, lift: 1.5, arm: 0.72, elbow: 1.62, lean: 0.11, air: 0.06 });
export const WALKER = gait({ mid: 0.06, swing: 0.4, stand: 0.06, lift: 0.85, arm: 0.36, elbow: 0.32, lean: 0.015, air: 0 });

/** Points spread evenly over a surface: random ones clump, and a body made of clumps looks dirty. */
function spread(n: number, each: (along: number, round: number) => void, rnd: () => number) {
  const a = rnd(), b = rnd();
  for (let i = 0; i < n; i++) each((a + i * 0.7548776662) % 1, ((b + i * 0.569840291) % 1) * 6.2832);
}

/** One person, its points shared out by the area of each part. */
export function person(put: Put, rnd: () => number, id: number, points: number, light = 1) {
  const side = [0.085, 0.014, 0.06, 0.03, 0.033, 0.007, 0.025, 0.012, 0.014];
  [0.24, 0.085, 0.012, ...side, ...side].forEach((part, i) => {
    spread(points * part, (t, a) => put(id, t, a, 10 + i, light), rnd);
  });
}

/** A road bike and its rider. Parts from 10: trunk, helmet, face, then legs and arms by side; from 30, the bike. */
export const RIDER = BODY + /* glsl */ `
vec3 figure(float ph, float who){
  float part=KIND-10.0, t=a_pos.y, rock=0.012*sin(ph);
  vec2 hip=vec2(-0.215,0.985), neck=vec2(0.27,1.3), crank=vec2(-0.03,0.285);
  vec3 top=vec3(neck+normalize(neck-hip)*0.1,rock);
  if(part<0.5){
    vec2 s=trunk(t); vec3 q=limb(vec3(hip-vec2(0.03,0.05),0.0),top,s.x,s.y);
    q.y+=0.055*sin(t*2.9)*(1.0-t*0.4); // the curve of a back bent over the bars
    tone=t<0.2?0.45:t<0.82?1.0+0.5*bump(t,0.52,0.03):0.6; return q;
  }
  vec3 skull=top+vec3(0.085,0.075,0.0);
  if(part<1.5){ // helmet
    vec3 q=ball(vec3(0.0),vec3(0.145,0.088,0.088)); q.y=max(q.y,-0.018); q.x-=0.02;
    tone=abs(fract((q.z+0.088)/0.044)-0.5)<0.16&&q.y>0.02?0.15:1.35; float c=0.96,s=-0.28; q.xy=mat2(c,s,-s,c)*q.xy; return skull+q+vec3(0.0,0.058,0.0);
  }
  if(part<2.5) return head(skull,-0.12,0.3);
  if(part<19.5){
    part-=3.0; float z=1.0; if(part>7.5){ part-=8.0; z=-1.0; }
    float q=-ph+(z>0.0?0.0:3.14159);
    vec2 pedal=crank+vec2(cos(q),sin(q))*0.17, foot=pedal+vec2(-0.1,0.115+0.02*sin(q)), kn=knee(hip,foot,0.445);
    vec3 H=vec3(hip,z*0.085), K=vec3(kn,z*0.1), A=vec3(foot,z*0.1);
    if(part<0.5){ tone=t<0.72?0.45+0.9*bump(t,0.71,0.018):0.72; return limb(H,K,thighR(t)+(t<0.72?0.004:0.0),1.0); }
    if(part<1.5){ tone=0.84; edge=0.0; return ball(K,vec3(0.054)); }
    if(part<2.5){ tone=t>0.72?1.25:0.72; return limb(K,A,calfR(t),1.0); }
    if(part<3.5){ vec3 s=ball(vec3(0.0),vec3(0.14,0.045,0.042)); s.y=max(s.y,-0.028); vec2 d=normalize(pedal+vec2(0.03,0.03)-foot+vec2(0.1,0.0)); s.xy=mat2(d.x,d.y,-d.y,d.x)*s.xy; nrm.xy=mat2(d.x,d.y,-d.y,d.x)*nrm.xy; tone=1.5; return vec3(pedal+vec2(-0.03,0.04),z*0.1)+s; }
    vec3 S=vec3(neck+vec2(-0.01,-0.055),z*0.165), W=vec3(0.57,0.985,z*0.205), E=mix(S,W,0.5)+vec3(-0.035,-0.05,z*0.05);
    if(part<4.5){ tone=t<0.5?1.0+0.5*bump(t,0.49,0.03):0.72; return limb(S,E,armR(t)+0.003,1.0); }
    if(part<5.5){ tone=0.84; return limb(E,W,foreR(t),1.0); }
    if(part<6.5){ tone=0.8; return ball(W,vec3(0.05,0.034,0.03)); }
    tone=1.0; edge=0.2; return ball(S,vec3(0.055));
  }
  // The bike. a_pos.y goes round a wheel or along a tube; SPEED and EXT say which.
  float side=EXT, turn=-ph*2.6; vec2 hub=vec2(side*0.5-0.005,0.335);
  if(part<20.5){ // tyre
    float a=t*6.28318; vec3 o=vec3(cos(a),sin(a),0.0); float b=a_pos.z; nrm=normalize(o*cos(b)+vec3(0.0,0.0,1.0)*sin(b)); tone=1.25; thick=0.014; return vec3(hub,0.0)+o*0.325+nrm*0.014;
  }
  if(part<21.5){ float a=t*6.28318; tone=0.75; nrm=vec3(0.0,0.0,1.0); return vec3(hub+vec2(cos(a),sin(a))*0.292,sin(a_pos.z)*0.01); }
  if(part<22.5){ float a=floor(t*20.0)*0.314159+turn; tone=0.5; nrm=vec3(0.0,0.0,1.0); return vec3(hub+vec2(cos(a),sin(a))*0.29*RND,0.0); }
  if(part<23.5){ float a=t*6.28318; tone=1.0; nrm=vec3(0.0,0.0,1.0); return vec3(crank+vec2(cos(a),sin(a))*(RND<0.5?0.095:0.088),0.05); }
  if(part<24.5){ float z=side, q=-ph+(z>0.0?0.0:3.14159); tone=1.1; return limb(vec3(crank,z*0.06),vec3(crank+vec2(cos(q),sin(q))*0.17,z*0.07),0.012,1.0); }
  // Tubes: where each one starts and ends.
  vec3 s=vec3(-0.19,0.79,0.0), c=vec3(crank,0.0), hT=vec3(0.345,0.83,0.0), hB=vec3(0.375,0.69,0.0), rear=vec3(-0.505,0.335,0.0), fr=vec3(0.495,0.335,0.0);
  float n=SPEED; tone=1.3; float r=0.017;
  if(n<0.5) return limb(c,hB,0.024,1.0);
  if(n<1.5) return limb(c,s,r,1.0);
  if(n<2.5) return limb(s-vec3(0.0,0.02,0.0),hT,r,1.0);
  if(n<3.5) return limb(hB,hT+vec3(-0.01,0.05,0.0),0.022,1.0);
  if(n<4.5) return limb(c,rear,0.012,1.0);
  if(n<5.5) return limb(s,rear,0.01,1.0);
  if(n<6.5) return limb(hB,fr,0.014,1.0);
  if(n<7.5){ tone=0.8; return limb(s,s+vec3(-0.035,0.11,0.0),0.014,1.0); }
  if(n<8.5){ tone=1.1; return limb(s+vec3(-0.17,0.125,0.0),s+vec3(0.1,0.115,0.0),mix(0.03,0.014,t),mix(2.0,1.0,t)); }
  vec3 stem=vec3(0.43,0.9,0.0); if(n<9.5) return limb(hT+vec3(-0.01,0.05,0.0),stem,0.015,1.0);
  if(n<10.5) return limb(stem+vec3(0.0,0.0,-0.2),stem+vec3(0.0,0.0,0.2),0.014,1.0);
  // Drops, one on each side.
  float z=n<11.5?0.2:-0.2, b=mix(1.5,-1.6,t); vec3 m=stem+vec3(0.06,-0.065,z); nrm=vec3(cos(b),sin(b),0.0); return m+nrm*0.068+vec3(0.0,0.0,sin(a_pos.z)*0.012);
}`;
export function rider(put: Put, rnd: () => number, id: number, points: number, light = 1) {
  const add = (kind: number, part: number, speed = 0, ext = 0) => spread(points * part, (t, a) => put(id, t, a, 10 + kind, light, speed, ext), rnd);
  const side = [0.07, 0.012, 0.05, 0.022, 0.026, 0.02, 0.008, 0.012];
  [0.18, 0.06, 0.045, ...side, ...side].forEach((p, i) => add(i, p));
  for (const e of [-1, 1]) { add(20, 0.06, 0, e); add(21, 0.018, 0, e); add(22, 0.014, 0, e); add(24, 0.004, 0, e); }
  add(23, 0.012);
  [0.018, 0.012, 0.014, 0.006, 0.01, 0.011, 0.01, 0.003, 0.008, 0.003, 0.007, 0.004, 0.004].forEach((p, i) => add(25, p, i));
}
