/* Vector Space Lab: the live picture on the home page.
   One field of points follows the reader: a task becomes a company, the company becomes one unit of an
   institution, the work inside a company circulates, and everything settles into the method loop. */
(() => {
  const D = document.documentElement;
  const $ = (s) => document.querySelector(s);
  const main = $('#main');
  const heroFig = $('.hero-fig');
  const frameEl = $('.frame[data-frame=belief]');
  const loopEl = $('.loop');
  const loopStage = $('.loop-stage');
  const methodEl = $('#method');
  const writingEl = $('#writing');
  const lcEl = $('.loop .lc');
  if (!main || !heroFig || !frameEl || !loopEl || !methodEl || !writingEl) return;
  const beats = {};
  document.querySelectorAll('[data-beat]').forEach((e) => (beats[e.dataset.beat] = e));

  const cv = document.createElement('canvas');
  cv.id = 'world';
  cv.setAttribute('aria-hidden', 'true');
  const labels = document.createElement('div');
  labels.className = 'world-labels';
  labels.setAttribute('aria-hidden', 'true');
  main.prepend(labels);
  main.prepend(cv);

  let dead = false, raf = 0, idle = 0, wakeUp = null;
  const lose = () => {
    if (dead) return;
    dead = true;
    D.classList.remove('film');
    D.classList.add('film-lost');
    cv.style.display = 'none';
    labels.style.display = 'none';
    methodEl.classList.remove('open');
    window.__vslAp = undefined;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (lcEl) lcEl.style.removeProperty('--p');
    loopEl.querySelectorAll('.st.hit').forEach((e) => e.classList.remove('hit'));
    loopEl.querySelectorAll('.lt.on').forEach((e) => e.classList.remove('on'));
    document.dispatchEvent(new Event('vsl-film'));
  };

  let gl = null;
  try {
    gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, failIfMajorPerformanceCaveat: true, powerPreference: 'high-performance' });
  } catch (e) {}
  if (!gl) return lose();

  // ---------- tier ----------
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const T2 = fine && (navigator.hardwareConcurrency || 4) > 4 && !(navigator.deviceMemory && navigator.deviceMemory <= 4);
  const NMAX = T2 ? 40000 : 15000;
  let N = NMAX;
  const DPR = Math.min(window.devicePixelRatio || 1, T2 ? 1.5 : 1.25);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const paused = () => D.dataset.motion === 'off';

  // ---------- seeds ----------
  const rand = ((a) => () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  })(7);
  const gs = () => Math.sqrt(-2 * Math.log(Math.max(rand(), 1e-6))) * Math.cos(2 * Math.PI * rand());
  const data = new Float32Array(NMAX * 8);
  for (let i = 0; i < NMAX; i++) {
    const r0 = rand();
    const role = r0 < 0.54 ? Math.floor(r0 / 0.09) : r0 < 0.62 ? 6 : r0 < 0.8 ? 7 : 8;
    data.set([i / NMAX, rand(), rand(), rand(), gs(), gs(), gs(), role], i * 8);
  }

  // ---------- institution graph ----------
  const nodes = [[0, 0]];
  for (let k = 1; k < 30; k++) {
    const r = 5.6 * Math.sqrt(k / 29) * (1 + 0.06 * Math.sin(12.9898 * k));
    const a = 2.39996 * k;
    nodes.push([r * Math.cos(a), 0.8 * r * Math.sin(a)]);
  }
  const eset = new Set();
  const edges = [];
  const adj = nodes.map(() => []);
  nodes.forEach((p, i) => {
    nodes.map((q, k) => [Math.hypot(p[0] - q[0], p[1] - q[1]), k]).filter((o) => o[1] !== i).sort((a, b) => a[0] - b[0]).slice(0, 3).forEach(([, k]) => {
      const key = Math.min(i, k) + '-' + Math.max(i, k);
      if (!eset.has(key) && edges.length < 64) {
        eset.add(key);
        edges.push([i, k]);
        adj[i].push(k);
        adj[k].push(i);
      }
    });
  });
  const hop = nodes.map(() => Infinity);
  hop[0] = 0;
  const bfs = [0];
  while (bfs.length) {
    const i = bfs.shift();
    for (const k of adj[i]) if (hop[k] === Infinity) { hop[k] = hop[i] + 1; bfs.push(k); }
  }
  const hmax = Math.max(...hop.filter(isFinite)) || 1;
  const nodeU = new Float32Array(30 * 4);
  nodes.forEach((p, i) => nodeU.set([p[0], p[1], (isFinite(hop[i]) ? hop[i] : hmax) / hmax, 0], i * 4));
  const edgeU = new Float32Array(64 * 4);
  const edgeD = new Float32Array(64);
  edges.forEach(([a, b], i) => {
    edgeU.set([nodes[a][0], nodes[a][1], nodes[b][0], nodes[b][1]], i * 4);
    edgeD[i] = Math.min(nodeU[a * 4 + 2], nodeU[b * 4 + 2]);
  });

  // ---------- shaders ----------
  const COMMON = `
const float PI=3.14159265;
const float TH[6]=float[6](-158.,-100.,-38.,18.,92.,152.);
vec2 CC(int i){float a=radians(TH[i]);return vec2(cos(a),-.72*sin(a));}
float win(float x,float r){return smoothstep(r*.35,r*.35+.65,x);}
float wrapA(float a){return atan(sin(a),cos(a));}
uniform vec2 uRes;uniform vec3 uAp;uniform vec2 uApY;uniform vec4 uSafe;
float apIn(vec2 px){return smoothstep(uAp.z+1.,uAp.z-1.,length(px-uAp.xy))*smoothstep(uApY.x-1.,uApY.x+1.,px.y)*smoothstep(uApY.y+1.,uApY.y-1.,px.y);}
float safeK(vec2 px){vec2 d=max(uSafe.xy-px,px-uSafe.zw);return mix(.2,1.,smoothstep(-28.,0.,max(d.x,d.y)));}
`;
  const VS = `#version 300 es
precision highp float;
layout(location=0) in vec4 aS;
layout(location=1) in vec4 aG;
${COMMON}
uniform float uDpr,uT,uMix,uScale,uDist,uSize,uInkA,uLightA,uFocus;
uniform vec2 uCen,uWc,uMouse;uniform float uMouseOn;
uniform mat3 uRot;
uniform int uFrom,uTo;
uniform vec4 uCl[6];
uniform float uTool,uRing,uTether,uPulse,uHull,uData,uRehome,uWait,uPromise,uFlash,uIntro;
uniform vec4 uNode[30];uniform vec4 uEdge[64];uniform vec4 uEdgeD[16];uniform float uE;
uniform float uGrow,uEdgeGrow,uSpeed,uWave,uPhd;
uniform float uRL,uHead,uInflow,uSnap,uRWave,uPO,uPE,uPR;uniform vec4 uGap;
uniform vec3 uInk,uAcc,uGlow,uGlow2;
out vec4 vC;
vec3 dir3(vec3 g){return normalize(g+vec3(1e-4));}
vec3 drift(vec3 p,float amp,float r){return amp*vec3(sin(p.y*1.7+uT*.31+r*6.28),sin(p.x*1.9-uT*.27+r*4.1),.5*sin((p.x+p.y)*1.3+uT*.2+r*2.));}
vec2 bez(vec2 a,vec2 c,vec2 b,float t){return mix(mix(a,c,t),mix(c,b,t),t);}
void company(out vec3 p,out float a,out float acc,out float sz){
  float role=aG.w;vec3 g=aG.xyz;float r1=aS.y,r2=aS.z,r3=aS.w;
  float wm=0.,sm=0.;for(int i=0;i<6;i++){wm+=uCl[i].x*(1.-uCl[i].y);sm+=uCl[i].z;}wm/=6.;sm/=6.;
  a=1.;acc=0.;sz=1.;
  if(role<5.5){
    int i=int(role+.5);vec4 cl=uCl[i];vec2 c=CC(i);float wa=atan(c.y,c.x);
    float rho=1.8*pow(fract(r1-.045*uT),1.6);float an=wa+2.4*rho;
    vec3 inflow=vec3(rho*cos(an),rho*sin(an)*.8,g.z*.04);
    float fa=smoothstep(0.,.25,rho)*smoothstep(1.8,1.3,rho);
    float sp=.15*(1.+.3*cl.z)*(1.+.7*uTool);
    vec3 formed=vec3(c+sp*g.xy,g.z*.06);
    float k=win(cl.x*(1.-cl.y),r1);
    p=mix(inflow,formed,k);
    a=mix(fa*.75,1.,k)*(1.-.55*uTool);
    acc=(cl.w+(abs(uFocus-float(i))<.5?.7:0.))*k;
  }else if(role<6.5){
    vec3 cp=vec3(.07*g.xy*(1.-.35*sm),g.z*.03);
    float rh=step(r3,.35*sm*uRehome);int j=int(r2*5.99);
    vec3 dest=vec3(CC(j)+.15*(1.+.3*uCl[j].z)*g.yx,0.);
    p=mix(cp,dest,rh*win(sm,r1));
    acc=mix(1.+uFlash,.1,rh);sz=1.35;
  }else if(role<7.5){
    float ang=6.2831853*r2-uPO;
    vec3 orbit=vec3(cos(ang),.72*sin(ang),0.)*(1.+.12*g.x);
    float kr=win(uRing,r1);
    if(r3<.5){
      vec3 rg=vec3(cos(ang),.8*sin(ang),0.)*(2.+.02*g.x);
      p=mix(orbit,rg,kr);a=mix(wm*.55,.7,kr);
    }else{
      int j=int(r2*5.99);vec2 c=CC(j);float wa=atan(c.y,c.x);
      vec3 rp=vec3(cos(wa),.8*sin(wa),0.)*2.;
      float u=fract(r1+.12*uT);
      vec3 tp=mix(rp,vec3(c,0.),u);
      p=mix(orbit,tp,kr);
      a=mix(wm*.55,.75*step(u,uTether),kr);
      float ph=mod(uT+.37*float(j),2.2);float pu=smoothstep(0.,1.,ph);
      float k=exp(-pow((u-pu)/.045,2.))*step(ph,1.)*uPulse*step(u,uTether);
      acc=k*3.;a=max(a,k*kr);
    }
    float rr=.3+.9*r1;float th=6.2831853*r2+.15*uT/(.4+rr);
    vec3 dp=vec3(cos(th)*rr,sin(th)*rr*.76,g.z*.05);
    float kd=win(uData,r3);
    p=mix(p,dp,kd);a=mix(a,.85,kd);acc=mix(acc,.6,kd);
  }else{
    vec3 du=dir3(g)*pow(r1,.33)*4.;du.z*=.6;
    float ah=win(uHull,r2);float ha=6.2831853*r3;
    vec3 hull=vec3(cos(ha)*1.45,sin(ha)*1.1,0.)*(1.+.015*g.x);
    p=mix(du,hull,ah);a=mix(.2,.75,ah);
    if(r2>.965){
      vec2 c1=CC(1),c4=CC(4);float t=mod(uT,5.);
      float u=t<.9?t/.9:t<2.5?1.:t<3.4?1.-(t-2.5)/.9:0.;
      u=u*u*(3.-2.*u);
      vec2 q=bez(c1,vec2(.9,0.),c4,u)+.02*g.xy;
      float hold=step(.9,t)*step(t,2.5);
      float br=.12*(1.+.25*sin(6.2831853*t/1.2));
      vec2 qr=c4+br*vec2(cos(6.2831853*r1),sin(6.2831853*r1));
      q=mix(q,qr,hold*step(.5,r3));
      p=mix(p,vec3(q,0.),uWait);a=mix(a,1.,uWait);acc=mix(acc,1.4,uWait);
    }else if(r2>.93){
      vec2 c0=CC(0);float a0=atan(c0.y,c0.x);float t=mod(uT,6.);float prog=min(1.,t/4.);
      float flash=exp(-pow((t-4.1)/.15,2.));
      float an=a0-6.2831853*r1;
      vec3 q=vec3(cos(an)*1.35,sin(an)*1.35*.8,0.);
      float vis=step(r1,prog)*(t<4.?1.:1.-smoothstep(4.,5.2,t));
      p=mix(p,q,uPromise);a=mix(a,(.5+.5*flash)*vis,uPromise);acc=mix(acc,1.2,uPromise);
    }
  }
}
void inst(out vec3 p,out float a,out float acc,out float sz){
  float role=aG.w;vec3 g=aG.xyz;float r1=aS.y,r2=aS.z,r3=aS.w;
  a=1.;acc=0.;sz=1.;
  if(role<6.5){
    if(role>5.5&&r3<.4){
      vec3 phd=vec3(-8.+.22*g.x,.22*g.y,g.z*.05);
      vec3 far=vec3(-8.,0.,0.)+dir3(g)*3.;
      p=mix(far,phd,win(uPhd,r1));acc=1.2;sz=1.4;return;
    }
    int k=int(r3*29.99);vec4 nk=uNode[k];
    vec2 loc=role<5.5?CC(int(role+.5))*.22+.035*g.xy:.025*g.xy;
    float wk=k==0?1.:smoothstep(.15+.35*nk.z,.3+.35*nk.z,uGrow);
    p=vec3(mix(uNode[0].xy,nk.xy,wk)+loc,g.z*.04);
    float tau=mod(uT,2.4);
    acc=(role>5.5?.8:0.)+.9*exp(-pow((length(nk.xy)-2.6*tau)/.6,2.))*uWave;
  }else if(role<7.5){
    int e=min(int(r2*uE),63);vec4 E=uEdge[e];float dE=uEdgeD[e/4][e%4];
    float t=fract(r1+uPE);
    float lim=smoothstep(.6*dE,.6*dE+.4,uEdgeGrow);
    p=vec3(mix(E.xy,E.zw,t),0.);a=.6*step(t,lim);
  }else{
    if(r3<.1){float rad=r2<.5?.55:.95;float an=6.2831853*r1;p=vec3(-8.+cos(an)*rad,sin(an)*rad,0.);a=.35*uPhd;acc=1.;}
    else{p=dir3(g)*pow(r1,.33)*14.;p.z*=.4;a=.12;}
  }
}
void ring(out vec3 p,out float a,out float acc,out float sz){
  float role=aG.w;vec3 g=aG.xyz;float r1=aS.y,r2=aS.z,r3=aS.w;
  a=1.;acc=0.;sz=1.;
  if(role<7.5){
    float th=6.2831853*r1-uPR;
    float r=uRL+.035*g.x;float sg=sign(r3-.5);
    float d1=wrapA(th-uGap.x),d2=wrapA(th-uGap.z);
    float gk=uGap.y*max(0.,1.-pow(d1/radians(20.),2.))+uGap.w*max(0.,1.-pow(d2/radians(20.),2.));
    r+=sg*.1*uRL*gk;
    p=vec3(cos(th)*r,sin(th)*r,.02*g.z);
    float gone=gk*(1.-.15*step(.5,r3));
    float dh=wrapA(th-uHead);
    float cw=dh>=0.&&dh<radians(28.)?pow(1.-dh/radians(28.),2.):0.;
    float wv=exp(-pow(wrapA(th-uRWave)/radians(12.),2.))*step(-50.,uRWave);
    acc=cw*1.6+wv;sz=1.+.6*cw;a=.9*(1.-.92*clamp(gone,0.,1.));
  }else{
    vec3 du=dir3(g)*pow(r1,.4)*3.2;du.z*=.3;a=.12;p=du;
    if(r2<.35){
      vec2 rn=vec2(cos(uGap.x),sin(uGap.x)),tn=vec2(-rn.y,rn.x);vec2 gp=rn*uRL;
      float k=smoothstep(.6*r1,.6*r1+.4,uInflow);
      vec3 q=mix(du,vec3(gp+.075*g.xy,0.),k);
      vec2 lo=vec2(dot(q.xy-gp,tn),dot(q.xy-gp,rn));
      float ks=smoothstep(.5*r1,.5*r1+.5,uSnap);
      lo=mix(lo,round(lo/.045)*.045,ks);
      q.xy=gp+tn*lo.x+rn*lo.y;
      p=q;a=mix(.12,.85,k);acc=ks*1.3;
    }
  }
}
void shape(int s,out vec3 p,out float a,out float acc,out float sz){
  if(s==0)company(p,a,acc,sz);else if(s==1)inst(p,a,acc,sz);else ring(p,a,acc,sz);
}
void main(){
  vec3 P;float A,C,S;
  shape(uFrom,P,A,C,S);
  if(uMix>0.){
    vec3 P2;float A2,C2,S2;shape(uTo,P2,A2,C2,S2);
    float ti=win(uMix,aS.y);float b=sin(PI*ti);
    P=mix(P,P2,ti)+drift(P*.8,.25,aS.w)*b;A=mix(A,A2,ti)*(1.-.45*b);C=mix(C,C2,ti);S=mix(S,S2,ti);
  }
  P+=drift(P,.012+.03*step(7.5,aG.w),aS.z);
  if(uIntro<1.){vec3 sc=dir3(aG.xyz)*(2.2+2.*aS.y);float k=win(uIntro,aS.w);P=mix(sc,P,k);A*=.15+.85*k;}
  vec3 q=uRot*vec3(P.xy-uWc,P.z);
  float f=uDist/max(uDist-q.z,.2);
  vec2 px=uCen+vec2(q.x,-q.y)*uScale*f;
  vec2 dm=px-uMouse;float dl=length(dm);
  px+=dm/(dl+1e-3)*22.*exp(-dl*dl/8100.)*uMouseOn;
  gl_Position=vec4(px.x/uRes.x*2.-1.,1.-px.y/uRes.y*2.,0.,1.);
  float rs=aG.w>7.5?.8:1.;
  gl_PointSize=uSize*S*rs*clamp(f,.6,1.6)*uDpr;
  float ia=apIn(px);float sk=safeK(px);
  C=clamp(C,0.,1.6);
  vec3 col=mix(mix(uInk,uAcc,min(C,1.)),mix(uGlow,uGlow2,min(C,1.)),ia);
  float al=A*mix(uInkA*(1.+2.4*C),uLightA*(1.+1.6*C),ia)*sk;
  al=clamp(al,0.,1.);
  vC=vec4(col*al,al);
  if(al<.003)gl_Position=vec4(2.,2.,2.,1.);
}`;
  const FS = `#version 300 es
precision mediump float;
in vec4 vC;out vec4 o;
void main(){float d=length(gl_PointCoord-.5);o=vC*(1.-smoothstep(.2,.5,d));}`;
  const BG_VS = `#version 300 es
void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(p*2.-1.,0.,1.);}`;
  const BG_FS = `#version 300 es
precision highp float;
${COMMON}
uniform float uDpr,uT,uG,uRim,uSpot;uniform vec3 uDeep,uGlow;uniform vec2 uMouse;
out vec4 o;
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  vec2 px=vec2(gl_FragCoord.x,uRes.y*uDpr-gl_FragCoord.y)/uDpr;
  float ia=apIn(px);
  if(ia<=0.){o=vec4(0.);return;}
  float vm=min(uRes.x,uRes.y);
  vec2 c1=uAp.xy+.04*vm*vec2(sin(.31*uT),cos(.23*uT)),c2=uAp.xy-.06*vm*vec2(cos(.17*uT),sin(.21*uT));
  vec2 d1=px-c1,d2=px-c2;
  float g=uG*(exp(-dot(d1,d1)/(2.*pow(.35*vm,2.)))+.6*exp(-dot(d2,d2)/(2.*pow(.55*vm,2.))));
  vec3 col=uDeep+uGlow*g;
  vec2 dm=px-uMouse;col+=uGlow*uSpot*exp(-dot(dm,dm)/(2.*300.*300.));
  col+=(hash(floor(px))-.5)*.03;
  float vd=length((px-uRes*.5)/uRes)*1.414;col*=1.-.35*smoothstep(.6,1.25,vd);
  float rim=exp(-pow((length(px-uAp.xy)-uAp.z)/1.5,2.))*uRim;
  col=mix(col,uGlow,rim*.6);
  o=vec4(col*ia,ia);
}`;
  const Q_VS = `#version 300 es
precision highp float;
${COMMON}
uniform vec4 uQR;uniform float uSp;uniform int uCols;
uniform vec2 uCen,uWc,uMouse;uniform float uScale,uVort,uQ,uGrowT;
uniform vec4 uAnc[8];uniform int uNA;uniform int uLoop;uniform float uRL,uSnap;uniform vec4 uGap;
uniform vec3 uInk,uQDark;
out vec4 vC;
vec2 F(vec2 w){
  vec2 f=vec2(0.);
  if(uLoop==1){
    float r=length(w)+1e-4;vec2 rh=w/r;vec2 th=vec2(rh.y,-rh.x);
    f=2.2*(uRL-r)*rh+th;
    float a=atan(w.y,w.x);float rr=exp(-pow((r-uRL)/(.4*uRL),2.));
    float m1=uGap.y*(1.-uSnap)*exp(-pow(wrapA(a-uGap.x)/radians(18.),2.))*rr;
    float m2=uGap.w*exp(-pow(wrapA(a-uGap.z)/radians(18.),2.))*rr;
    f*=(1.-m1)*(1.-m2);
  }else{
    for(int i=0;i<8;i++){if(i>=uNA)break;vec4 A=uAnc[i];vec2 d=A.xy-w;float q=dot(d,d)+.0144;float c=cos(A.w),s=sin(A.w);f+=A.z*vec2(c*d.x-s*d.y,s*d.x+c*d.y)/q;}
  }
  vec2 mw=uWc+vec2(uMouse.x-uCen.x,-(uMouse.y-uCen.y))/uScale;vec2 dm=w-mw;float rho=120./uScale;
  f+=uVort*vec2(-dm.y,dm.x)/rho*exp(-dot(dm,dm)/(rho*rho))*2.5;
  return f;
}
void main(){
  int id=gl_InstanceID;int cx=id%uCols,cy=id/uCols;
  vec2 c=uQR.xy+(vec2(float(cx),float(cy))+.5)*uSp;
  vec2 w=uWc+vec2(c.x-uCen.x,-(c.y-uCen.y))/uScale;
  vec2 f=F(w);float m=length(f);
  vec2 dir=m>1e-5?normalize(vec2(f.x,-f.y)):vec2(1.,0.);
  float L=.6*uSp*clamp(.25+.75*log(1.+m/.5)/log(9.),.25,1.);
  float dc=length(c-(uQR.xy+uQR.zw*.5))/max(1.,length(uQR.zw*.5));
  float gr=clamp((uGrowT-dc*.6)/.6,0.,1.);
  L*=gr;
  int v=gl_VertexID;vec2 tip=c+dir*L*.5;float h=4.*gr;
  float ca=.819,sa=.574;
  vec2 l=vec2(dir.x*ca-dir.y*sa,dir.x*sa+dir.y*ca),r=vec2(dir.x*ca+dir.y*sa,-dir.x*sa+dir.y*ca);
  vec2 p=v==0?c-dir*L*.5:v==3?tip-l*h:v==5?tip-r*h:tip;
  gl_Position=vec4(p.x/uRes.x*2.-1.,1.-p.y/uRes.y*2.,0.,1.);
  vec2 e=min(c-uQR.xy,uQR.xy+uQR.zw-c);float ef=smoothstep(0.,48.,min(e.x,e.y));
  float ia=apIn(c);
  float al=uQ*ef*safeK(c)*mix(.3,.32,ia)*step(1e-4,m);
  vC=vec4(mix(uInk,uQDark,ia)*al,al);
}`;
  const Q_FS = `#version 300 es
precision mediump float;
in vec4 vC;out vec4 o;void main(){o=vC;}`;

  const compile = (vs, fs) => {
    const p = gl.createProgram();
    for (const [t, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(t);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {};
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) {
      const info = gl.getActiveUniform(p, i);
      const name = info.name.replace(/\[0\]$/, '');
      u[name] = gl.getUniformLocation(p, info.name);
    }
    return { p, u };
  };
  let PT, BG, QV, vao, qvao;
  const build = () => {
    PT = compile(VS, FS);
    BG = compile(BG_VS, BG_FS);
    QV = compile(Q_VS, Q_FS);
    vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 32, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 16);
    qvao = gl.createVertexArray();
    gl.bindVertexArray(null);
  };
  try {
    build();
  } catch (e) {
    console.warn(e);
    return lose();
  }

  // ---------- colours from CSS ----------
  const probe = (v) => {
    const s = document.createElement('span');
    s.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;color:var(' + v + ')';
    labels.appendChild(s);
    return s;
  };
  const probes = { ink: probe('--ink'), acc: probe('--accent'), glow: probe('--glow'), deep: probe('--deep'), dm: probe('--deep-mute') };
  const C = {};
  const rgb = (el) => (getComputedStyle(el).color.match(/[\d.]+/g) || [0, 0, 0]).slice(0, 3).map((x) => x / 255);
  const colours = () => {
    for (const k in probes) C[k] = rgb(probes[k]);
    C.glow2 = [0.79, 0.82, 1];
    C.darkTheme = C.ink[0] > 0.5;
  };
  colours();
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', colours);
  new MutationObserver(colours).observe(D, { attributes: true, attributeFilter: ['data-theme'] });

  // ---------- labels ----------
  const GL = '/\\|-_=+<>:·';
  const mk = (txt, cls) => {
    const s = document.createElement('span');
    s.className = 'tag ' + cls;
    s.textContent = txt;
    labels.appendChild(s);
    return { el: s, txt, shown: false, w: 0, h: 0 };
  };
  const DUTY = [['ordering', -158], ['scheduling', -100], ['hiring', -38], ['paying', 18], ['answering the phone', 92], ['keeping its word', 152]];
  const cc = DUTY.map(([, a]) => [Math.cos((a * Math.PI) / 180), -0.72 * Math.sin((a * Math.PI) / 180)]);
  const dutyL = DUTY.map(([t, a], i) => {
    const c = Math.cos((a * Math.PI) / 180);
    const side = c < -0.3 ? 'l' : c > 0.3 ? 'r' : cc[i][1] < 0 ? 'b' : 't';
    const L = mk(t, 'w-' + side);
    L.side = side;
    L.el.addEventListener('pointerenter', () => (focusT = i));
    L.el.addEventListener('pointerleave', () => (focusT = -1));
    return L;
  });
  const coreL = mk('the task', 'core w-c');
  const phdL = mk('a PhD', 'big w-c');
  const uniL = mk('a university', 'big w-c');
  const allL = [...dutyL, coreL, phdL, uniL];
  const measure = () => allL.forEach((L) => { L.w = L.el.offsetWidth; L.h = L.el.offsetHeight; });
  const decode = (L, txt) => {
    L.txt = txt;
    if (paused()) { L.el.textContent = txt; return; }
    const t0 = performance.now();
    const step = () => {
      const t = performance.now() - t0;
      let s = '';
      for (let i = 0; i < txt.length; i++) s += txt[i] === ' ' || t > 120 + 30 * i ? txt[i] : GL[(Math.random() * GL.length) | 0];
      L.el.textContent = s;
      if (s !== txt) requestAnimationFrame(step);
    };
    step();
  };
  let focusT = -1;
  document.querySelectorAll('.term[data-i]').forEach((el) => {
    el.addEventListener('pointerenter', () => (focusT = +el.dataset.i));
    el.addEventListener('pointerleave', () => (focusT = -1));
  });

  // ---------- layout ----------
  let vw = 0, vh = 0;
  const tops = {};
  const layout = () => {
    vw = window.innerWidth;
    const h = window.innerHeight;
    if (!vh || fine || Math.abs(h - vh) > 120 || cv.width !== Math.round(vw * DPR)) vh = h;
    const sy = window.scrollY;
    for (const k in beats) {
      const r = beats[k].getBoundingClientRect();
      tops[k] = [r.top + sy, r.height];
    }
    const W = Math.round(vw * DPR), H = Math.round(cv.clientHeight * DPR);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    measure();
    idle = 0;
    if (wakeUp) wakeUp();
  };
  let lt = 0;
  new ResizeObserver(() => { clearTimeout(lt); lt = setTimeout(layout, 150); }).observe(document.body);
  window.addEventListener('load', layout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();

  // ---------- helpers ----------
  const cl01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
  const ss = (a, b, x) => { const t = cl01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const lerp = (a, b, t) => a + (b - a) * t;
  const eio = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const beat = (k, y) => { const b = tops[k]; return b ? cl01((y + 0.5 * vh - b[0]) / b[1]) : 0; };
  const rect = (el) => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; };
  const key = (r, wc, Rw, k, yaw, pitch) => ({ r, wc, s: (k * Math.min(r.w, r.h)) / 2 / Rw, yaw, pitch });
  const lerpR = (a, b, t) => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t), h: lerp(a.h, b.h, t) });
  const lerpK = (a, b, t) => ({ r: lerpR(a.r, b.r, t), wc: [lerp(a.wc[0], b.wc[0], t), lerp(a.wc[1], b.wc[1], t)], s: Math.exp(lerp(Math.log(a.s), Math.log(b.s), t)), yaw: lerp(a.yaw, b.yaw, t), pitch: lerp(a.pitch, b.pitch, t) });
  const D2R = Math.PI / 180;
  // eased switches that follow a target over time
  const sw = {};
  const ease = (name, target, rate, dt) => {
    const v = sw[name] || 0;
    sw[name] = v + (target - v) * (1 - Math.exp(-dt * rate));
    return sw[name];
  };

  // ---------- pointer ----------
  let mt = [-1e4, -1e4], m = [-1e4, -1e4], mOn = 0, vort = 0, mActive = false;
  if (fine) {
    window.addEventListener('pointermove', (e) => { mt = [e.clientX, e.clientY]; if (!mActive) m = mt.slice(); mActive = true; }, { passive: true });
    document.addEventListener('pointerleave', () => (mActive = false));
  }

  // ---------- frame ----------
  let judged = false, t0 = 0, lastY = -1, phO = 0, phE = 0, phR = 0;
  const NOSMOOTH = /[?&]watch=off/.test(location.search);
  let ys = window.scrollY, T = 0, last = 0, boot = 0, frames = 0, on = true, filmOn = false;
  const ft = [];
  let phiT = null, apOpen = false;
  const stations = [...loopEl.querySelectorAll('.st')];
  const lts = [...loopEl.querySelectorAll('.lt')];
  const stHit = [0, 0, 0];
  const anc = new Float32Array(32);
  const cl = new Float32Array(24);
  const focusA = [0, 0, 0, 0, 0, 0];
  const SAFE_NONE = [-1e5, -1e5, -1e5 + 1, -1e5 + 1];

  const frame = (now) => {
    raf = 0;
    if (dead) return;
    const raw = last ? now - last : 16;
    const dt = Math.min(0.05, raw / 1000);
    last = now;
    // only intervals of a page that is really on screen count towards the watchdog
    if (!judged && raw < 100 && !document.hidden) ft.push(raw);
    const still_ = paused() || still.matches;
    if (!still_) T += dt;
    if (!t0) t0 = now;
    boot = (now - t0) / 1000;
    const y = window.scrollY;
    const k = Math.abs(y - ys) > 1.5 * vh ? 18 : 10;
    ys += (y - ys) * (1 - Math.exp(-dt * k));
    if (Math.abs(y - ys) < 0.1 || NOSMOOTH) ys = y;
    m[0] += (mt[0] - m[0]) * (1 - Math.exp(-dt * 12));
    m[1] += (mt[1] - m[1]) * (1 - Math.exp(-dt * 12));

    // sleep once the writing sheet covers the screen
    const wr = writingEl.getBoundingClientRect();
    const covered = wr.top <= 0;
    if (covered) {
      if (on) { on = false; cv.style.visibility = 'hidden'; labels.style.visibility = 'hidden'; }
      schedule(250);
      return;
    } else if (!on) { on = true; cv.style.visibility = ''; labels.style.visibility = ''; }

    const desk = vw > 860;
    const hero = tops.hero ? tops.hero[1] : vh;
    const h = cl01(desk ? ys / Math.max(1, hero - vh) : ys / (0.6 * vh));
    const fS = beat('b-statement', ys), fR = beat('b-rest', ys), fT = beat('b-tool', ys), fU = beat('b-uni', ys), fH = beat('b-hard', ys);
    const rw = tops['b-exit'];
    const ringMix = rw ? cl01((ys + 0.45 * vh - rw[0]) / (rw[1] + 0.45 * vh)) : 0;

    // company parameters
    const intro = cl01(boot / 2.2);
    const iE = 1 - Math.pow(1 - intro, 3);
    let wsum = 0;
    for (let i = 0; i < 6; i++) {
      const w = still_ && boot > 0.1 ? 1 : ss(0, 1, (boot - 0.9 - 0.22 * i) / 1.1);
      const fold = ss(0.05, 0.4, fS) * (1 - ss(0.5 + 0.05 * i, 0.62 + 0.05 * i, fS));
      const swell = ss(0.25 + 0.09 * i, 0.35 + 0.09 * i, fR) * (fH > 0 ? 0 : 1);
      focusA[i] += ((focusT === i ? 1 : 0) - focusA[i]) * (1 - Math.exp(-dt * 10));
      const bump = 0.5 * Math.exp(-Math.pow((fS - (0.58 + 0.05 * i)) / 0.035, 2));
      cl.set([w, fold, swell, bump + 0.9 * focusA[i]], i * 4);
      wsum += w * (1 - fold);
    }
    const wm = wsum / 6;
    if (NOSMOOTH) window.__vslDbg = { y, ys, fS, fR, fT, fU, fH, ringMix, h, boot, cl: Array.from(cl).map((x) => +x.toFixed(2)) };
    const tool = fH > 0 ? 0 : ss(0, 0.4, fT);
    const ringP = fH > 0 ? 0 : ss(0.3, 0.7, fT);
    const tether = fH > 0 ? 0 : ss(0.35, 0.75, fT);
    const pulse = ease('pulse', fT > 0.7 && fU <= 0 && !still_ ? 1 : 0, 4, dt);
    const flash = Math.exp(-Math.pow((fS - 0.3) / 0.05, 2));
    const thr = (n, t) => ease(n, fH > t ? 1 : 0, 2.5, dt);
    const wait = still_ ? 0 : thr('wait', 0.08);
    const promise = still_ ? 0 : thr('promise', 0.24);
    const hull = ease('hull', fH > 0.4 ? 1 : 0, 2, dt);
    const dataP = ease('data', fH > 0.7 ? 1 : 0, 1.6, dt);

    // which shapes
    let from = 0, to = 0, mix = 0;
    if (ringMix > 0) { from = 0; to = 2; mix = eio(ringMix); }
    else if (fH > 0) { from = 1; to = 0; mix = ss(0, 0.3, fH); }
    else if (fU > 0) { from = 0; to = 1; mix = ss(0, 0.3, fU); }

    // camera
    const hr = rect(heroFig), fr = rect(frameEl), lr = rect(loopEl);
    // The belief frame is sticky. The camera parks both figures where that frame sticks:
    // the hero picture rises with the page only until it reaches that spot, and the frame
    // is held there before it arrives. Without this the picture follows the hero figure
    // off the top and swings back to the frame coming up from below.
    const pin = parseFloat(getComputedStyle(frameEl).top) || 0;
    if (fr.y > pin) fr.y = pin;
    const park = pin + fr.h / 2;
    if (hr.y + hr.h / 2 < park) hr.y = park - hr.h / 2;
    let K = key(hr, [0, 0], 1.35, lerp(0.8, 0.72, h), lerp(0, 6, h), lerp(0, 4, h));
    K = lerpK(K, key(fr, [0, 0], 1.35, 0.66, 6, 8), eio(ss(0, 0.35, fS)));
    K = lerpK(K, key(fr, [0, 0], 1.35, 0.6, -4, 8), eio(ss(0.75, 1, fR)));
    K = lerpK(K, key(fr, [0, 0], 2.15, 0.62, -4, 8), eio(ss(0, 0.6, fT)));
    K = lerpK(K, key(fr, [-1.3, 0], 7.2, desk ? 0.92 : 0.96, 0, 2), eio(ss(0, 0.4, fU)));
    K = lerpK(K, key(fr, [0, 0], 1.6, 0.62, 3, 5), eio(ss(0, 0.3, fH)));
    const lcy = lr.y + lr.h / 2;
    const vr = { x: lr.x, y: lcy > 0.55 * vh ? 0.55 * vh - lr.h / 2 : lr.y, w: lr.w, h: lr.h };
    const RL = 1.2;
    const KR = { r: vr, wc: [0, 0], s: (0.22 * lr.w) / RL, yaw: 0, pitch: 0 };
    K = lerpK(K, KR, eio(ringMix));
    if (NOSMOOTH) window.__vslK = { x: K.r.x + K.r.w / 2, y: K.r.y + K.r.h / 2, s: K.s, hy: hr.y + hr.h / 2, fy: fr.y + fr.h / 2, h, fS };
    const cen = [K.r.x + K.r.w / 2, K.r.y + K.r.h / 2];
    const lean = fine && fU > 0.4 && fH <= 0 ? [(m[0] - cen[0]) / vw * 3, (m[1] - cen[1]) / vh * 3] : [0, 0];
    const yaw = (K.yaw + lean[0]) * D2R, pitch = (K.pitch + lean[1]) * D2R;
    const cy_ = Math.cos(yaw), sy_ = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    // rotation: yaw about y, then pitch about x (column-major mat3)
    const rot = new Float32Array([cy_, sp * sy_, -cp * sy_, 0, cp, sp, sy_, -sp * cy_, cp * cy_]);
    const Rw = Math.min(K.r.w, K.r.h) / 2 / K.s;
    const dist = 7 * Math.max(1.2, Rw);

    // method aperture and loop
    const mr = methodEl.getBoundingClientRect();
    const a = eio(cl01((0.92 * vh - mr.top) / (0.62 * vh)));
    window.__vslAp = a;
    const apR = a * 1.05 * Math.hypot(vw, vh);
    const apC = [Math.min(0.9 * vw, Math.max(0.1 * vw, cen[0])), Math.min(0.9 * vh, Math.max(0.1 * vh, cen[1]))];
    if (!apOpen && a >= 0.85) { apOpen = true; methodEl.classList.add('open'); }
    else if (apOpen && a < 0.8) { apOpen = false; methodEl.classList.remove('open'); }
    const sr = loopStage.getBoundingClientRect();
    const stickTop = parseFloat(getComputedStyle(loopEl).top) || 0;
    const q = sr.height > lr.h + 2 ? cl01((stickTop - sr.top) / (sr.height - lr.h)) : cl01((0.5 * vh - (lr.y + lr.h / 2)) / (0.5 * vh) + 0.5);
    const seg = (a0, a1, t0, t1) => lerp(a0, a1, (1 - Math.cos(Math.PI * cl01((q - t0) / (t1 - t0)))) / 2);
    let phi = q < 0.3 ? seg(-150, -30, 0, 0.3) : q < 0.62 ? seg(-30, 90, 0.3, 0.62) : seg(90, 210, 0.62, 0.9);
    const loopVisible = lr.y < vh && lr.y + lr.h > 0;
    if (q >= 1 && loopVisible && !still_) {
      phiT = phiT === null ? 210 : phiT + dt * 30;
      phi = phiT;
    } else if (q < 1) phiT = null;
    const g1 = 95 * D2R;
    const gapW1 = ss(0.02, 0.2, q);
    const gapW2 = ss(0.86, 0.98, q);
    const inflow = ss(0.27, 0.55, q);
    const snap = ss(0.57, 0.83, q);
    const rwave = q >= 0.84 ? ease('rw', 1, 0.7, dt) : (sw.rw = 0);
    const rwA = rwave > 0 && rwave < 0.98 ? (-(-30 + 360 * rwave) * D2R) : -100;
    const ph = ((phi % 360) + 360) % 360;
    const passed = [q > 0 || ringMix >= 1, q >= 0.3, q >= 0.62];
    stations.forEach((el, i) => {
      let hit = passed[i] && ringMix >= 1 && mr.top < vh * 0.7;
      if (phiT !== null) {
        const sa = [-150, -30, 90][i];
        const d = Math.abs((((ph - sa + 540) % 360) - 180));
        if (d < 3) stHit[i] = now;
        hit = now - stHit[i] < 650;
      }
      el.classList.toggle('hit', hit);
    });
    const act = q < 0.27 ? 0 : q < 0.57 ? 1 : q < 0.85 ? 2 : 3;
    lts.forEach((el, i) => el.classList.toggle('on', ringMix >= 1 && i === act));
    if (lcEl) lcEl.style.setProperty('--p', (cl01((q - 0.85) / 0.15) * 1.15).toFixed(3));

    // text-safe rect: the statement in the dark band, on phones the active text card
    let safe = SAFE_NONE;
    const ms = methodEl.querySelector('.statement');
    if (ringMix > 0 && ms) { const r = ms.getBoundingClientRect(); safe = [r.left, r.top, r.right, r.bottom]; }

    // quiver
    let qa = 1;
    qa = lerp(qa, 0.6, ss(0, 1, fS));
    qa = lerp(qa, 0.5, ss(0, 1, fR));
    qa = lerp(qa, 0.3, ss(0, 1, fT));
    qa = lerp(qa, 0, ss(0, 0.4, fU));
    qa = lerp(qa, 0.4, ss(0.2, 0.5, fH));
    const loopMode = ringMix > 0.5;
    qa = loopMode ? 0.55 * a : qa * (1 - ss(0, 0.5, ringMix));
    let na = 0;
    if (!loopMode) {
      const sink = (1 - 0.65 * wm);
      anc.set([0, 0, sink, 0], 0);
      na = 1;
      for (let i = 0; i < 6; i++) {
        const w = cl[i * 4] * (1 - cl[i * 4 + 1]);
        anc.set([cc[i][0], cc[i][1], 0.8 * w + 0.6 * cl[i * 4 + 2], (i % 2 ? -35 : 35) * D2R], na * 4);
        na++;
      }
    }
    vort = lerp(vort, fine && mActive && !still_ ? 1 : 0, 1 - Math.exp(-dt * 4));

    if (!still_) {
      phO += dt * 0.05 * (1 - 0.85 * tool);
      phE += dt * 0.08 * lerp(1, 2.5, ss(0.75, 0.9, fU));
      phR += dt * 0.25 * lerp(1, 1.25, ss(0.85, 1, q));
    }
    // ---------- draw ----------
    gl.viewport(0, 0, cv.width, cv.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const res = [vw, cv.height / DPR];
    const common = (P) => {
      gl.uniform2f(P.u.uRes, res[0], res[1]);
      gl.uniform3f(P.u.uAp, apC[0], apC[1], apR);
      gl.uniform2f(P.u.uApY, -1e5, mr.bottom);
      gl.uniform4f(P.u.uSafe, safe[0], safe[1], safe[2], safe[3]);
    };
    const dark = C.darkTheme;
    if (apR > 0) {
      gl.useProgram(BG.p);
      common(BG);
      gl.uniform1f(BG.u.uDpr, DPR);
      gl.uniform1f(BG.u.uT, T);
      gl.uniform1f(BG.u.uG, dark ? 0.09 : 0.075);
      gl.uniform1f(BG.u.uRim, a > 0 && a < 1 ? (dark ? 0.7 : 0.5) : 0);
      gl.uniform1f(BG.u.uSpot, fine && mActive && !still_ ? 0.1 : 0);
      gl.uniform3fv(BG.u.uDeep, C.deep);
      gl.uniform3fv(BG.u.uGlow, C.glow);
      gl.uniform2f(BG.u.uMouse, m[0], m[1]);
      gl.bindVertexArray(qvao);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    // points
    gl.useProgram(PT.p);
    const U = PT.u;
    common(PT);
    gl.uniform1f(U.uDpr, DPR);
    gl.uniform1f(U.uT, T);
    gl.uniform1i(U.uFrom, from);
    gl.uniform1i(U.uTo, to);
    gl.uniform1f(U.uMix, mix);
    gl.uniform2f(U.uCen, cen[0], cen[1]);
    gl.uniform2f(U.uWc, K.wc[0], K.wc[1]);
    gl.uniform1f(U.uScale, K.s);
    gl.uniform1f(U.uDist, dist);
    gl.uniformMatrix3fv(U.uRot, false, rot);
    gl.uniform1f(U.uSize, T2 ? 1.7 : 2.0);
    gl.uniform1f(U.uInkA, (T2 ? 0.13 : 0.22) * (dark ? 1.15 : 1));
    gl.uniform1f(U.uLightA, T2 ? 0.34 : 0.5);
    gl.uniform1f(U.uFocus, -1);
    gl.uniform2f(U.uMouse, m[0], m[1]);
    gl.uniform1f(U.uMouseOn, fine && mActive && !still_ ? 1 : 0);
    gl.uniform4fv(U.uCl, cl);
    gl.uniform1f(U.uTool, tool);
    gl.uniform1f(U.uRing, ringP);
    gl.uniform1f(U.uTether, tether);
    gl.uniform1f(U.uPulse, pulse);
    gl.uniform1f(U.uHull, hull);
    gl.uniform1f(U.uData, dataP);
    gl.uniform1f(U.uRehome, 1);
    gl.uniform1f(U.uWait, wait);
    gl.uniform1f(U.uPromise, promise);
    gl.uniform1f(U.uFlash, flash);
    gl.uniform1f(U.uIntro, still_ ? 1 : iE);
    gl.uniform4fv(U.uNode, nodeU);
    gl.uniform4fv(U.uEdge, edgeU);
    gl.uniform4fv(U.uEdgeD, edgeD);
    gl.uniform1f(U.uE, edges.length);
    gl.uniform1f(U.uGrow, ss(0.1, 0.55, fU));
    gl.uniform1f(U.uEdgeGrow, ss(0.3, 0.7, fU));
    gl.uniform1f(U.uPE, phE);
    gl.uniform1f(U.uWave, fU > 0.75 ? 1 : 0);
    gl.uniform1f(U.uPhd, ss(0, 0.25, fU));
    gl.uniform1f(U.uRL, RL);
    gl.uniform1f(U.uPR, phR);
    gl.uniform1f(U.uPO, phO);
    gl.uniform1f(U.uHead, -phi * D2R);
    gl.uniform1f(U.uInflow, inflow);
    gl.uniform1f(U.uSnap, snap);
    gl.uniform1f(U.uRWave, rwA);
    gl.uniform4f(U.uGap, g1, gapW1, g1 - 137.5 * D2R, gapW2);
    gl.uniform3fv(U.uInk, C.ink);
    gl.uniform3fv(U.uAcc, C.acc);
    gl.uniform3fv(U.uGlow, C.glow);
    gl.uniform3fv(U.uGlow2, C.glow2);
    gl.bindVertexArray(vao);
    gl.drawArrays(gl.POINTS, 0, N);
    // quiver
    if (qa > 0.005) {
      gl.useProgram(QV.p);
      const V = QV.u;
      common(QV);
      const qr = loopMode ? { x: 0, y: Math.max(0, mr.top), w: vw, h: Math.min(vh, mr.bottom) - Math.max(0, mr.top) } : K.r;
      const spc = Math.max(T2 ? 40 : 34, Math.ceil(Math.sqrt(Math.max(1, qr.w * qr.h) / 1500)));
      const cols = Math.max(1, Math.floor(qr.w / spc)), rows = Math.max(1, Math.floor(qr.h / spc));
      const ox = qr.x + (qr.w - cols * spc) / 2, oy = qr.y + (qr.h - rows * spc) / 2;
      gl.uniform4f(V.uQR, ox, oy, cols * spc, rows * spc);
      gl.uniform1f(V.uSp, spc);
      gl.uniform1i(V.uCols, cols);
      gl.uniform2f(V.uCen, cen[0], cen[1]);
      gl.uniform2f(V.uWc, K.wc[0], K.wc[1]);
      gl.uniform1f(V.uScale, K.s);
      gl.uniform2f(V.uMouse, m[0], m[1]);
      gl.uniform1f(V.uVort, vort * (loopMode ? 0.6 : 1));
      gl.uniform1f(V.uQ, qa);
      gl.uniform1f(V.uGrowT, still_ ? 2 : Math.max(0, boot - 0.4) / 0.9);
      gl.uniform4fv(V.uAnc, anc);
      gl.uniform1i(V.uNA, na);
      gl.uniform1i(V.uLoop, loopMode ? 1 : 0);
      gl.uniform1f(V.uRL, RL);
      gl.uniform1f(V.uSnap, snap);
      gl.uniform4f(V.uGap, g1, gapW1, g1 - 137.5 * D2R, gapW2);
      gl.uniform3fv(V.uInk, C.ink);
      gl.uniform3f(V.uQDark, 0.65, 0.66, 0.71);
      gl.bindVertexArray(qvao);
      gl.drawArraysInstanced(gl.LINES, 0, 6, cols * rows);
    }
    gl.bindVertexArray(null);

    // ---------- labels ----------
    const proj = (wx, wy) => {
      const x = wx - K.wc[0], yv = wy - K.wc[1];
      const qx = rot[0] * x + rot[3] * yv, qy = rot[1] * x + rot[4] * yv, qz = rot[2] * x + rot[5] * yv;
      const f = dist / Math.max(dist - qz, 0.2);
      return [cen[0] + qx * K.s * f, cen[1] - qy * K.s * f];
    };
    const place = (L, x, y, op) => {
      if (op < 0.01) { if (L.shown) { L.el.style.opacity = '0'; L.el.style.pointerEvents = 'none'; L.shown = false; if (focusT === allL.indexOf(L)) focusT = -1; } return; }
      if (!L.shown) { L.shown = true; L.el.style.pointerEvents = ''; decode(L, L.txt); }
      let tx = x, ty = y;
      const s = L.side || 'c';
      if (s === 'l') { tx = x - L.w - 14; ty = y - L.h / 2; }
      else if (s === 'r') { tx = x + 14; ty = y - L.h / 2; }
      else if (s === 'b') { tx = x - L.w / 2; ty = y + 14; }
      else if (s === 't') { tx = x - L.w / 2; ty = y - L.h - 14; }
      else { tx = x - L.w / 2; ty = y + 14; }
      tx = Math.max(8, Math.min(vw - L.w - 8, tx));
      L.el.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px,0)';
      L.el.style.opacity = op.toFixed(3);
    };
    const dutyVis = (1 - ss(0, 0.2, fU)) * (fH > 0 ? 0 : 1) * (1 - ss(0, 0.3, ringMix));
    for (let i = 0; i < 6; i++) {
      const c = cc[i];
      const n = Math.hypot(c[0], c[1]);
      const sp = 0.17 * (1 + 0.3 * cl[i * 4 + 2]) * (1 + 0.7 * tool);
      const [x, y] = proj(c[0] * (1 + sp / n), c[1] * (1 + sp / n));
      const op = dutyVis * ss(0.5, 0.9, cl[i * 4]) * (1 - cl[i * 4 + 1]) * (1 - 0.45 * tool);
      dutyL[i].el.classList.toggle('lit', cl[i * 4 + 2] > 0.5 || focusA[i] > 0.5);
      place(dutyL[i], x, y, op);
    }
    const word = fR > 0.1 ? 'cooking' : 'the task';
    if (coreL.txt !== word) { coreL.txt = word; coreL.shown = false; coreL.el.textContent = word; coreL.w = coreL.el.offsetWidth; }
    const [cx0, cy0] = proj(0, 0);
    place(coreL, cx0, cy0 + 6, dutyVis * ss(0.5, 0.8, intro) * (1 - Math.exp(-Math.pow((fR - 0.1) / 0.03, 2))));
    const iv = 1 - ss(0, 0.15, fH);
    const [px1, py1] = proj(-8, -0.6);
    place(phdL, px1, py1 + 8, ss(0.1, 0.2, fU) * iv * (ringMix > 0 ? 0 : 1));
    const [ux1, uy1] = proj(0, -5.0);
    place(uniL, ux1, uy1, ss(0.55, 0.65, fU) * iv * (ringMix > 0 ? 0 : 1));

    // ---------- first frame and watchdog ----------
    frames++;
    if (!filmOn) {
      filmOn = true;
      D.classList.add('film');
      document.dispatchEvent(new Event('vsl-film'));
    }
    if (ft.length >= 150 && !judged) {
      judged = true;
      const all = ft.slice();
      ft.length = 0;
      const ok = all.slice(30).sort((p, r) => p - r);
      const med = ok[ok.length >> 1];
      window.__vslFrame = med;
      if (med > 24) N = NMAX >> 1;
      if (med > 45 && !/[?&]watch=off/.test(location.search)) return lose();
    }
    if (still_ && Math.abs(y - ys) < 0.1 && y === lastY) idle++;
    else idle = 0;
    lastY = y;
    if (idle < 60) schedule(0);
  };
  const schedule = (delay) => {
    if (raf || dead) return;
    if (document.hidden) return;
    if (delay) setTimeout(() => { if (!raf && !dead) raf = requestAnimationFrame(frame); }, delay);
    else raf = requestAnimationFrame(frame);
  };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { last = 0; schedule(0); } });
  const wake = () => { idle = 0; schedule(0); };
  wakeUp = wake;
  window.addEventListener('scroll', wake, { passive: true });
  document.addEventListener('vsl-motion', wake);
  still.addEventListener('change', () => { if (still.matches) lose(); });
  cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lose(); });
  schedule(0);
})();
