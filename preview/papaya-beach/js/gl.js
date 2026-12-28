/* Papaya Beach 3D engine: depth photos and the gold logo medallion. Plain WebGL, no libraries. */
(()=>{
const VS='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'
const PHOTO=`precision highp float;varying vec2 v;uniform sampler2D uImg,uDep;uniform vec2 uCov,uFoc,uM,uC,uWater,uSun;uniform float uZ,uT,uAmp,uLamp,uDusk,uGlow,uAsp;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
vec2 at(vec2 p,float z){float s=1.+uZ*(.16+z*.62);return uC+(p-uC)/s-uM*(z-.3)*uAmp;}
void main(){
 vec2 p=(v-.5)*uCov*.95+uFoc,q=p;float d=0.,z=1.,st=1./26.;
 for(int i=0;i<27;i++){q=at(p,z);d=texture2D(uDep,q).r;if(d>=z)break;z-=st;}
 float lo=z,hi=min(z+st,1.);for(int i=0;i<4;i++){float m=(lo+hi)*.5;if(texture2D(uDep,at(p,m)).r>=m)lo=m;else hi=m;}
 q=at(p,max(lo,0.));d=texture2D(uDep,q).r;
 float w=smoothstep(uWater.x,uWater.x+.04,q.y)*(1.-smoothstep(uWater.y-.05,uWater.y,q.y))*(1.-smoothstep(.03,.12,d));
 float n=(q.y-uWater.x)*6.+.35;
 vec2 r=vec2(sin(q.y*260./n+uT*1.5)+sin(q.y*140./n-uT*1.1+q.x*30.),cos(q.x*60.+uT*1.2+q.y*90.))*vec2(.0013,.0009)*n*w;
 vec3 c=texture2D(uImg,q+r).rgb;float l=dot(c,vec3(.3,.59,.11));
 c+=vec3(1.,.72,.4)*w*smoothstep(.55,.95,l)*(.5+.5*sin(uT*2.3+q.x*170.+sin(q.y*330.+uT)*2.))*.13;
 float warm=smoothstep(.45,.95,l)*smoothstep(.05,.35,c.r-c.b+.1);
 float fl=.93+.07*sin(uT*2.1+h(floor(q*9.))*40.)*sin(uT*1.3+h(floor(q*7.))*20.);
 c=mix(c,c*mix(.34,1.,uLamp)*mix(1.,1.+warm*.28*fl,uLamp),step(.001,uLamp));
 vec2 g=(q-uSun)*vec2(uAsp,1.);float gd=length(g);
 c+=vec3(1.,.55,.2)*(exp(-gd*7.)*.5+exp(-gd*2.4)*.16)*uGlow*(.94+.06*sin(uT*.8));
 vec3 night=c*vec3(.50,.44,.66)+vec3(.02,.015,.05);c=mix(c,night,uDusk);
 gl_FragColor=vec4(c,1.);}`
const COIN=`precision highp float;varying vec2 v;uniform sampler2D uImg;uniform vec2 uR;uniform float uS;
mat3 M;const float R=1.,H=.085,B=.03;
float sd(vec3 p){vec2 d=vec2(length(p.xy)-R+B,abs(p.z)-H+B);return min(max(d.x,d.y),0.)+length(max(d,0.))-B;}
vec3 env(vec3 d){float y=d.y;vec3 c=mix(vec3(1.,.62,.26),vec3(.16,.22,.42),smoothstep(0.,.75,y));
 c=mix(c,vec3(.30,.17,.10),smoothstep(.02,-.35,y));c+=vec3(1.5,.95,.5)*exp(-abs(y-.03)*9.);
 c+=vec3(2.6,2.3,1.9)*smoothstep(.86,.95,dot(d,normalize(vec3(-.55,.6,.6))));
 c+=vec3(1.1,1.,.95)*smoothstep(.05,.0,abs(d.x-.45))*smoothstep(-.1,.4,y);return c;}
float lum(vec2 u){vec3 c=texture2D(uImg,u).rgb;return smoothstep(.3,.62,c.r);}
void main(){
 vec2 p=(v-.5)*vec2(2.,-2.)*1.12;vec3 ro=vec3(0.,0.,5.),rd=normalize(vec3(p,-5.));
 ro=ro*M_;rd=rd*M_;float t=3.6,m=9.,d;
 for(int i=0;i<44;i++){d=sd(ro+rd*t);m=min(m,d/t*5.);if(d<.0008||t>6.8)break;t+=d;}
 float a=1.-smoothstep(.0,.012,m);if(a<=0.){gl_FragColor=vec4(0.);return;}
 vec3 q=ro+rd*t;vec2 e=vec2(.0015,0.);
 vec3 n=normalize(vec3(sd(q+e.xyy)-sd(q-e.xyy),sd(q+e.yxy)-sd(q-e.yxy),sd(q+e.yyx)-sd(q-e.yyx)));
 float r=length(q.xy),face=smoothstep(.8,.97,abs(n.z))*(1.-smoothstep(.925,.932,r));float sg=sign(q.z);
 vec3 gold=vec3(1.,.74,.36),col;
 if(face<.5){float an=atan(q.y,q.x);n=normalize(n+vec3(-sin(an),cos(an),0.)*sin(an*150.)*.28*(1.-abs(n.z)));}
 vec2 u=vec2(q.x*sg,-q.y)/.93*.5+.5;vec3 tex=texture2D(uImg,u).rgb;
 float k=.0032,hx=lum(u+vec2(k,0.))-lum(u-vec2(k,0.)),hy=lum(u+vec2(0.,k))-lum(u-vec2(0.,k));
 if(face>.5)n=normalize(n+vec3(-hx*sg,hy,0.)*.42);
 float groove=smoothstep(.012,.0,abs(r-.938));
 vec3 N=M_*n,D=M_*rd,F=reflect(D,N),en=env(F);
 vec3 L=normalize(vec3(-.45,.65,.8));float df=max(dot(N,L),0.),fr=pow(1.-max(dot(N,-D),0.),4.);
 vec3 metal=gold*(en*.82+.10)+gold*pow(max(dot(F,L),0.),40.)*.8;
 vec3 enamel=tex*(.42+.72*df)+en*(.02+.45*fr)+vec3(1.)*pow(max(dot(F,L),0.),70.)*.35;
 col=mix(metal,enamel,face)*(1.-groove*.5*step(.5,abs(n.z)));
 col=pow(clamp(col,0.,1.4),vec3(.96));gl_FragColor=vec4(min(col,1.)*a,a);}`.replace(/mat3 M;/,'uniform mat3 M_;')
const SEA=`precision highp float;varying vec2 v;uniform float uT,uAsp,uH;uniform vec2 uM;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
vec3 sky(vec2 q){float y=clamp((uH-q.y)/uH,0.,1.);vec3 c=mix(vec3(.36,.17,.09),vec3(.085,.075,.15),smoothstep(0.,.42,y));c=mix(c,vec3(.078,.04,.02),smoothstep(.55,1.,y));
 vec2 g=(q-vec2(.5,uH*.56))*vec2(uAsp,1.);float d=length(g);return c+vec3(1.,.62,.27)*(exp(-d*5.)*.55+exp(-d*1.7)*.13);}
void main(){vec2 q=v+vec2(uM.x*.006,0.);vec3 c;
 if(q.y<uH){c=mix(vec3(.078,.04,.02),sky(q),smoothstep(0.,uH*.42,q.y));vec2 s=vec2(q.x*uAsp,q.y)*90.,i=floor(s);float k=h(i);c+=vec3(1.,.93,.8)*step(.985,k)*smoothstep(.12,.0,length(fract(s)-.5))*(.45+.4*sin(uT*1.1+k*900.))*smoothstep(uH,uH*.4,q.y);}
 else{float e=q.y-uH,t=.16/(e+.006);vec2 w=vec2((q.x-.5)*uAsp*t*2.4,t*2.4-uT*.10);vec2 n=vec2(0.);float a=1.,f=2.2;
  for(int i=0;i<6;i++){float g=float(i),an=g*1.9+.6;vec2 d=vec2(cos(an),sin(an));n+=d*cos(dot(w,d)*f+uT*(.7+g*.22)+g*2.)*a;f*=1.72;a*=.74;}
  float far=1./(1.+t*.55);n*=far;
  vec2 m=vec2(q.x+n.x*.035,uH-e*.75-abs(n.y)*.05);c=sky(m)*mix(.62,.20,smoothstep(0.,.5,e));
  float dx=(q.x-.5)*uAsp+n.x*.085;float path=exp(-dx*dx/(.006+e*.085));
  float gl=smoothstep(.25,1.5,n.y+n.x*.35+.4*path);
  c+=vec3(1.,.66,.3)*path*(gl*1.15+.10)*mix(1.,.16,smoothstep(.07,.17,e));
  c+=vec3(.20,.22,.36)*smoothstep(.6,1.9,n.y)*.35*far;c=mix(sky(vec2(q.x,uH)),c,smoothstep(0.,.018,e));}
 c+=(h(v*917.+fract(uT))-.5)*.012;gl_FragColor=vec4(c,1.);}`
function prog(gl,fs){
 const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,fs]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
 gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0)
 const c={};return n=>n in c?c[n]:c[n]=gl.getUniformLocation(p,n)}
const pic=s=>new Promise((y,n)=>{const i=new Image();i.onload=()=>y(i);i.onerror=n;i.src=s})
function tex(gl,u,img,mip){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img)
 for(const k of['WRAP_S','WRAP_T'])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],gl.CLAMP_TO_EDGE)
 const w2=mip&&gl instanceof(window.WebGL2RenderingContext||function(){});if(w2)gl.generateMipmap(gl.TEXTURE_2D)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,w2?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)}
const base=document.currentScript.src.replace(/gl\.js.*$/,'')
const need=n=>window.TEX&&TEX[n]?Promise.resolve(TEX[n]):new Promise((y,x)=>{const s=document.createElement('script');s.src=base+'tex/'+n+'.js';s.onload=()=>y(TEX[n]);s.onerror=x;document.head.append(s)})
class Stage{
 constructor(cv,name,o={}){this.cv=cv;this.o=o;this.s={mx:0,my:0,z:0,lamp:o.lamp??0,dusk:0,yaw:0,pitch:0};this.q=1;this.ready=this.init(name)}
 async init(name){
  if(name==='sea'){const gl=this.gl=this.cv.getContext('webgl2',{alpha:false,antialias:false})||this.cv.getContext('webgl',{alpha:false,antialias:false});if(!gl)throw Error('no webgl');this.sea=1;this.u=prog(gl,SEA);this.cv.addEventListener('webglcontextlost',()=>{this.dead=1;this.cv.classList.remove('on')});this.ok=1;this.draw(0);this.cv.classList.add('on');return}
  const T=await need(name),im=await pic(T.img),dp=T.depth?await pic(T.depth):null
  const at={alpha:!dp,antialias:false,premultipliedAlpha:true,powerPreference:'high-performance'}
  const gl=this.gl=this.cv.getContext('webgl2',at)||this.cv.getContext('webgl',at);if(!gl)throw Error('no webgl')
  this.T=T;this.coin=!dp;this.u=prog(gl,this.coin?COIN:PHOTO);tex(gl,0,im,1);gl.uniform1i(this.u('uImg'),0);if(dp){tex(gl,1,dp);gl.uniform1i(this.u('uDep'),1)}
  this.cv.addEventListener('webglcontextlost',()=>{this.dead=1;this.cv.classList.remove('on')});this.size();this.ok=1;this.draw(0);this.cv.classList.add('on')}
 size(){const r=Math.min(devicePixelRatio||1,this.o.dpr||1.6)*this.q,w=Math.round(this.cv.clientWidth*r),h=Math.round(this.cv.clientHeight*r);if(w&&(this.cv.width!==w||this.cv.height!==h)){this.cv.width=w;this.cv.height=h}}
 draw(t){
  if(!this.gl||this.dead)return;this.size();const{gl,u,s,o,T,cv}=this;gl.viewport(0,0,cv.width,cv.height)
  if(this.sea){gl.uniform1f(u('uT'),t);gl.uniform1f(u('uAsp'),cv.width/cv.height);gl.uniform1f(u('uH'),this.o.horizon());gl.uniform2f(u('uM'),s.mx,s.my)}
  else if(this.coin){const a=Math.cos(s.yaw),b=Math.sin(s.yaw),c=Math.cos(s.pitch),d=Math.sin(s.pitch);gl.uniformMatrix3fv(u('M_'),false,[a,d*b,-c*b,0,c,d,b,-d*a,c*a])}
  else{const A=cv.width/cv.height,I=T.w/T.h,cx=Math.min(1,A/I),cy=Math.min(1,I/A),f=o.focus||[.5,.5],cl=(x,k)=>Math.min(1-k/2,Math.max(k/2,x))
   gl.uniform2f(u('uCov'),cx,cy);gl.uniform2f(u('uFoc'),cl(f[0],cx),cl(f[1],cy));gl.uniform2f(u('uM'),s.mx,s.my);gl.uniform2fv(u('uC'),o.centre||[.5,.5]);gl.uniform2fv(u('uWater'),o.water||[2,3]);gl.uniform2fv(u('uSun'),o.sun||[-9,-9])
   gl.uniform1f(u('uZ'),s.z);gl.uniform1f(u('uT'),t);gl.uniform1f(u('uAmp'),o.amp||.03);gl.uniform1f(u('uLamp'),s.lamp);gl.uniform1f(u('uDusk'),s.dusk);gl.uniform1f(u('uGlow'),o.sun?1:0);gl.uniform1f(u('uAsp'),I)}
  gl.drawArrays(gl.TRIANGLES,0,3)}
}
window.PapayaStage=Stage
})()
