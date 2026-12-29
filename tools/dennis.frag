precision highp float;
uniform vec2 R; uniform vec3 CO, CT; uniform float FOV, SEED; uniform vec2 J;
float h1(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return ns(p)*.5+ns(p*2.1)*.27+ns(p*4.3)*.14+ns(p*8.7)*.07;}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float ell(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/max(b,1e-4);}
float cap(vec3 p,vec3 a,vec3 b,float r,float s){vec3 q=p-a,d=b-a;float h=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*h)-mix(r,s,h);}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
const vec3 HC=vec3(0.,3.02,.1);
vec3 hs(vec3 p){vec3 q=p-HC;q.xy=rot(.16)*q.xy;return q;}
vec2 duck(vec3 p){
  float b=ell(p-vec3(.1,.2,0),vec3(1.5,.78,.98));
  b=smin(b,cap(p,vec3(1.2,.4,0.),vec3(1.85,.95,-.1),.35,.06),.4);
  b=smin(b,cap(p,vec3(-1.05,.45,.35),vec3(-1.72,1.2,.75),.42,.3),.35);
  vec3 h=p-vec3(-1.78,1.32,.8); b=smin(b,length(h)-.41,.12);
  b=smin(b,ell(p-vec3(.35,.35,.93),vec3(.75,.38,.16)),.08);
  b+=.02*sin(p.x*17.+sin(p.y*9.)*2.)*step(-1.2,p.x)*.5;
  vec2 r=vec2(b,3.);
  vec3 k=h-vec3(-.14,-.08,.42); k.xz=rot(-.3)*k.xz;
  r=U(r,vec2(min(ell(k-vec3(0,.05,0),vec3(.2,.055,.25)),ell(k+vec3(0,.08,.03),vec3(.17,.045,.2))),4.));
  r=U(r,vec2(length(h-vec3(.12,.15,.33))-.105,5.)); r=U(r,vec2(length(h-vec3(-.29,.15,.24))-.09,5.));
  return r;
}
vec2 map(vec3 p){
  vec2 r=vec2(p.y+.32-.10*ns(vec3(p.xz*1.1,1.))-.05,8.);
  if(p.y<.1){vec2 g=p.xz*4.6,ip=floor(g);float m=9.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 c=ip+vec2(i,j);float a=h1(vec3(c,3.))*6.3;vec2 o=g-c-.5-.3*(vec2(h1(vec3(c,1.)),h1(vec3(c,2.)))-.5);o=rot(a)*o;m=min(m,length(o/vec2(.68,.44)));}r.x-=.10*sqrt(max(0.,1.-m*m));r.x*=.6;}
  r=U(r,duck(p));
  float bb=length(p-vec3(.1,2.,.4))-2.6; if(bb>.4){ if(bb<r.x) r.x=min(r.x,bb+.2); return r; }
  vec3 t=(p-vec3(.0,3.62,.05))/.17; vec2 td=duck(t); td.x*=.17; r=U(r,td); // emotional support duck
  // torso
  float s=ell(p-vec3(0,1.62,0),vec3(.62,.8,.44)); s=smin(s,cap(p,vec3(-.5,2.08,0),vec3(.5,2.08,0),.22,.22),.2);
  vec3 a1=vec3(1.12,1.78,.3),w1=vec3(1.36,2.5,.5),a2=vec3(-1.12,1.62,.3),w2=vec3(-.72,1.62,1.);
  float ar=min(min(cap(p,vec3(.6,2.1,0),a1,.2,.16),cap(p,a1,w1,.17,.14)),min(cap(p,vec3(-.6,2.1,0),a2,.2,.16),cap(p,a2,w2,.17,.14)));
  s=smin(s,ar,.1); s+=.012*sin(p.y*21.+p.x*9.+3.*ns(p*4.));
  r=U(r,vec2(s*.9,2.));
  // three legs
  float l=min(cap(p,vec3(.3,1.05,.1),vec3(.98,.92,.75),.25,.2),cap(p,vec3(-.3,1.05,.1),vec3(-.62,.95,1.),.25,.2));
  l=min(l,cap(p,vec3(0,1.05,.2),vec3(.22,1.12,1.2),.24,.19));
  r=U(r,vec2(l,17.));
  float c=min(min(cap(p,vec3(.98,.92,.75),vec3(1.1,.15,.95),.17,.1),cap(p,vec3(-.62,.95,1.),vec3(-.6,.2,1.2),.17,.1)),cap(p,vec3(.22,1.12,1.2),vec3(.3,.4,1.5),.17,.1));
  r=U(r,vec2(c,15.));
  float f=min(min(ell(p-vec3(1.12,.06,1.08),vec3(.15,.12,.3)),ell(p-vec3(-.62,.1,1.35),vec3(.15,.12,.3))),ell(p-vec3(.32,.3,1.66),vec3(.16,.13,.32)));
  r=U(r,vec2(f,18.));
  // head
  vec3 q=hs(p);
  float d=ell(q-vec3(0,.05,0),vec3(.46,.56,.47)); d=smin(d,ell(q-vec3(0,-.3,.09),vec3(.37,.3,.36)),.15);
  d=smin(d,ell(q-vec3(.21,-.1,.33),vec3(.15,.12,.13)),.1); d=smin(d,ell(q-vec3(-.21,-.1,.33),vec3(.15,.12,.13)),.1);
  d=smin(d,ell(q-vec3(.01,.0,.53),vec3(.085,.15,.13)),.06); d=smin(d,ell(q-vec3(.02,-.06,.6),vec3(.11,.085,.09)),.05);
  d=smin(d,ell(q-vec3(.5,.02,-.02),vec3(.07,.16,.11)),.04); d=smin(d,ell(q-vec3(-.51,-.08,-.02),vec3(.09,.25,.14)),.04);
  d=smin(d,cap(q,vec3(-.28,.27,.36),vec3(.28,.27,.36),.05,.05),.1);
  d=min(d,cap(p,vec3(0,2.1,0),vec3(0,2.6,.05),.21,.2));
  d+=.008*ns(q*16.);
  vec3 mq=q-vec3(0,-.29,.5); float mo=ell(mq,vec3(.275,.145,.26));
  d=max(d,-mo); r=U(r,vec2(d,1.));
  float be=ell(q-vec3(0,-.4,.1),vec3(.45,.42,.42))-.05*fbm(q*vec3(17.,6.,17.))+.02; be=max(be,q.y+.12+.5*max(0.,.25-abs(q.x))*step(.2,q.z)); be=max(be,-(mo-.03));
  float mu=min(cap(q,vec3(.02,-.135,.57),vec3(.32,-.2,.41),.055,.02),cap(q,vec3(-.02,-.135,.57),vec3(-.32,-.17,.41),.055,.02))-.02*ns(q*vec3(40.,12.,40.));
  float br=min(cap(q,vec3(.07,.27,.5),vec3(.32,.38,.36),.045,.025),cap(q,vec3(-.07,.31,.5),vec3(-.32,.24,.38),.045,.025))-.015*ns(q*40.);
  float hr=max(ell(q-vec3(0,.02,-.06),vec3(.51,.5,.5))-.03*ns(q*14.),max(q.y-.22,.0-abs(q.x)+.36)); hr=max(hr,q.z-.12);
  r=U(r,vec2(min(min(be,mu),min(br,hr))*.7,7.));
  // too many teeth
  float zx=.5-q.x*q.x*2.4, tx=(fract(q.x/.040+.5)-.5)*.040, id=floor(q.x/.040+.5);
  float up=box(vec3(tx,q.y+.215+.012*sin(id*7.),q.z-zx),vec3(.0185,.062,.03),.011), lo=box(vec3(tx,q.y+.365-.012*sin(id*5.),q.z-zx+.02),vec3(.0185,.055,.03),.011);
  float te=max(min(up,lo),abs(q.x)-.25); r=U(r,vec2(te*.7,6.));
  r=U(r,vec2(max(mo+.02,q.z-.36),13.));
  r=U(r,vec2(length(q-vec3(.175,.13,.4))-.125,5.)); r=U(r,vec2(length(q-vec3(-.17,.12,.4))-.1,5.));
  // seven fingers, toaster
  vec3 pc=vec3(1.38,2.68,.55); float ha=ell(p-pc,vec3(.17,.15,.12));
  for(int i=0;i<7;i++){float a=(float(i)-3.)*.42;vec3 k=pc+vec3(sin(a)*.24,cos(a)*.17,.1),e=pc+vec3(sin(a)*.36,cos(a)*.36+.03,.15);ha=smin(ha,min(cap(p,pc,k,.055,.05),cap(p,k,e,.05,.042)),.025);}
  // the other hand has eight
  for(int i=0;i<8;i++){float x=-1.05+float(i)*.085;ha=smin(ha,min(cap(p,vec3(x,1.6,1.15),vec3(x-.03,1.68,1.47),.045,.043),cap(p,vec3(x-.03,1.68,1.47),vec3(x-.02,1.9,1.46),.043,.036)),.02);}
  ha=smin(ha,ell(p-vec3(-.75,1.6,1.12),vec3(.36,.1,.14)),.05); r=U(r,vec2(ha,1.));
  vec3 tq=p-vec3(1.4,3.05,.42); tq.xy=rot(-.12)*tq.xy; float to=box(tq,vec3(.36,.24,.2),.07); to=max(to,-box(tq-vec3(0,.2,.07),vec3(.27,.2,.035),.01)); to=max(to,-box(tq-vec3(0,.2,-.07),vec3(.27,.2,.035),.01));
  r=U(r,vec2(to,9.)); r=U(r,vec2(min(box(tq-vec3(.02,.24,.07),vec3(.22,.2,.026),.02),box(tq-vec3(-.03,.3,-.07),vec3(.22,.2,.026),.02)),10.));
  // fish
  vec3 fq=p-vec3(-.78,1.9,1.3); fq.xy=rot(-.13)*fq.xy; float fi=ell(fq,vec3(.72,.23,.12)); fi=smin(fi,ell(fq-vec3(.78,.0,0),vec3(.1,.27,.035)),.12); fi=smin(fi,ell(fq-vec3(.0,.22,0),vec3(.25,.1,.03)),.06);
  r=U(r,vec2(fi*.8,11.)); r=U(r,vec2(length(fq-vec3(-.5,.06,.07))-.06,5.));
  r=U(r,vec2(min(cap(fq,vec3(-.73,.03,-.02),vec3(-.71,.04,.08),.04,.04),cap(fq,vec3(-.73,-.045,-.02),vec3(-.71,-.05,.08),.04,.04)),16.));
  return r;
}
vec3 nor(vec3 p){vec2 e=vec2(.0012,-.0012);return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
vec3 bg(vec2 u){
  vec3 c=mix(vec3(.06,.03,.25),vec3(.35,.08,.5),fbm(vec3(u*2.5,SEED))*1.3); c+=vec3(.05,.2,.4)*fbm(vec3(u*1.3+7.,2.));
  for(int i=0;i<9;i++){float f=float(i);vec2 n=normalize(vec2(cos(f*1.7+.6),sin(f*2.3+1.)));float d=abs(dot(u,n)-.75+.2*f+.02);c+=(mod(f,3.)<1.?vec3(1.,.1,.7):mod(f,3.)<2.?vec3(.1,.9,1.):vec3(.4,1.,.2))*(.0045/(d+.004)+.02/(d*9.+.12)*.35);}
  return c;
}
float eye(vec3 p,vec3 c,vec3 d){return dot(normalize(p-c),normalize(d));}
void main(){
  vec2 u=(2.*(gl_FragCoord.xy+J)-R)/R.y; vec3 w=normalize(CT-CO),a=normalize(cross(w,vec3(0,1,0))),b=cross(a,w),rd=normalize(u.x*a+u.y*b+FOV*w);
  float t=.5;vec2 m=vec2(0);bool hit=false; for(int i=0;i<190;i++){m=map(CO+rd*t);if(m.x<.0009*t){hit=true;break;}t+=m.x*.8;if(t>16.)break;}
  vec3 col=bg(u);
  if(hit&&t<16.){
    vec3 p=CO+rd*t,n=nor(p),q=hs(p),k=vec3(.7);float sp=.25,sh=20.,ss=0.;float id=m.y;
    if(id<1.5){k=mix(vec3(.86,.5,.36),vec3(.93,.62,.48),ns(p*7.));k=mix(k,vec3(.9,.27,.2),.55*smoothstep(.22,.0,length(q-vec3(.02,-.06,.62)))+.35*smoothstep(.2,.05,length(vec3(abs(q.x),q.yz)-vec3(.25,-.1,.4))));k*=.9+.14*ns(p*60.);sp=.5;sh=28.;ss=1.;}
    else if(id<2.5){float v=q.y;k=mix(vec3(.10,.42,.36),vec3(.9,.45,.1),step(.5,fract(p.x*3.6))*.55);k*=.8+.3*step(.5,fract(p.y*3.6));float V=(p.y-1.25)*.27;if(p.z>.1&&abs(p.x)<V){k=vec3(.95,.93,.85);if(abs(p.x)<.075+.05*(2.1-p.y)*step(p.y,2.05)){k=.5+.5*cos(vec3(0,2,4)+p.y*22.+p.x*14.);}}sp=.1;}
    else if(id<3.5){k=vec3(1.,.76,.06)*(.82+.25*ns(p*vec3(9.,22.,9.)));sp=.15;ss=.5;}
    else if(id<4.5){k=vec3(1.,.38,.03);sp=.5;}
    else if(id<5.5){k=vec3(.96,.94,.9);float e=max(max(eye(q,vec3(.175,.13,.4),vec3(.35,.2,1.)),eye(q,vec3(-.17,.12,.4),vec3(.25,-.3,1.))),0.);
      if(length(q-vec3(0,.13,.4))>.4){vec3 h=p-vec3(-1.78,1.32,.8);e=max(eye(h,vec3(.12,.15,.33),vec3(.3,.1,1.)),eye(h,vec3(-.29,.15,.24),vec3(-.2,.0,1.)));vec3 fq=p-vec3(-.78,1.9,1.3);fq.xy=rot(-.13)*fq.xy;if(length(fq-vec3(-.5,.06,.07))<.09)e=eye(fq,vec3(-.5,.06,.07),vec3(0,.1,1.));}
      k=mix(k,vec3(.85,.2,.15),.5*smoothstep(.55,.8,ns(p*vec3(38.,60.,38.))));k=mix(k,vec3(.1,.6,.9),smoothstep(.86,.875,e));k=mix(k,vec3(.01),smoothstep(.945,.955,e));sp=1.6;sh=90.;}
    else if(id<6.5){k=vec3(.97,.92,.74);sp=1.2;sh=60.;}
    else if(id<7.5){k=vec3(.26,.12,.05)*(.6+.8*ns(q*vec3(60.,14.,60.)));sp=.3;}
    else if(id<8.5){k=mix(vec3(.62,.2,.05),vec3(.85,.36,.1),ns(p*5.));sp=1.1;sh=45.;}
    else if(id<9.5){vec3 r=reflect(rd,n);k=mix(vec3(.45),vec3(.95),smoothstep(-.3,.6,r.y+.3*sin(r.x*8.)));sp=2.;sh=70.;}
    else if(id<10.5){k=vec3(.42,.2,.07);sp=.05;}
    else if(id<11.5){k=mix(vec3(.5,.66,.7),vec3(.85,.9,.85),smoothstep(1.95,1.75,p.y));k*=.75+.35*sin(p.x*55.)*sin(p.y*55.);sp=1.3;sh=40.;}
    else if(id<13.5){k=vec3(.22,.02,.03);sp=.6;}
    else if(id<15.5){k=mix(vec3(.95),vec3(.9,.05,.1),step(.5,fract(p.y*7.)));sp=.05;}
    else if(id<16.5){k=vec3(.95,.05,.25);sp=1.5;}
    else if(id<17.5){k=vec3(.13,.17,.4)*(.8+.4*ns(p*30.));sp=.05;}
    else {k=vec3(.45,.95,.1);sp=.8;}
    vec3 L=normalize(vec3(-.45,.75,.85));float s=1.,x=.03;for(int i=0;i<34;i++){float d=map(p+n*.01+L*x).x;s=min(s,9.*d/x);x+=clamp(d,.02,.25);if(s<.01||x>5.)break;}s=clamp(s,0.,1.);
    float ao=0.,am=1.;for(int i=1;i<6;i++){float h=.05*float(i);ao+=(h-map(p+n*h).x)*am;am*=.7;}ao=clamp(1.-2.2*ao,0.,1.);
    float df=max(dot(n,L),0.),wr=max((dot(n,L)+.4)/1.4,0.);vec3 H=normalize(L-rd);
    vec3 li=vec3(1.45,1.3,1.15)*mix(df,wr,.45*ss)*mix(.12,1.,s)+vec3(.26,.27,.42)*ao*(.6+.4*n.y)+vec3(.35)*ao*max(dot(n,-rd),0.);
    vec3 fl=vec3(1.4,3.75,.5)-p;li+=vec3(1.7,.62,.12)*max(dot(n,normalize(fl)),0.)/(.6+dot(fl,fl));
    vec3 c=k*li+k*vec3(.35,.06,.03)*ss*(1.-df)*.5*ao; c+=sp*pow(max(dot(n,H),0.),sh)*s; float fr=pow(1.-max(dot(n,-rd),0.),3.5);c+=fr*ao*vec3(.85,.2,.9)*.75*(n.x>0.?1.:.0)+fr*ao*vec3(.1,.6,.9)*.6*(n.x<0.?1.:0.);
    col=mix(c,bg(u)*.7,smoothstep(8.5,15.,t));
  }
  // the toaster is on fire
  float ft=max(length(vec3(1.4,3.7,.42)-CO)-1.,.2);vec3 fc=vec3(0);for(int i=0;i<44;i++){vec3 p=CO+rd*ft;if(hit&&ft>t)break;vec3 z=p-vec3(1.4,3.28,.42);float H=z.y/1.25;if(H>-.05&&H<1.1){float r=length(z.xz)*1.;float ww=.52*(1.-H*H)+.03;float dn=smoothstep(ww,ww*.3,r+.95*(fbm(vec3(p.x*5.,p.y*3.2-SEED*3.,p.z*5.))-.42)*(.5+H*1.3));fc+=dn*mix(vec3(1.6,1.,.25),vec3(1.3,.16,.02),clamp(H*1.4+.15,0.,1.))*.36*(1.-H*.55);}ft+=2./44.;}
  col=mix(col,vec3(0),clamp(fc.r*.12,0.,.5))+fc*1.2;
  col=col/(1.+col*.32);col=pow(max(col,0.),vec3(.4545));col=mix(col,col*col*(3.-2.*col),.45);
  gl_FragColor=vec4(col,1.);
}
