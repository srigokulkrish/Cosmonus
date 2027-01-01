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
