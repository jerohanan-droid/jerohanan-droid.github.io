(()=>{
const $=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement,S=window.SITE
all('[data-link]').forEach(a=>{a.href=a.dataset.link==='call'?'tel:'+S.phone:S[a.dataset.link];if(/^http/.test(a.href)){a.target='_blank';a.rel='noopener'}})
;['photo1','photo2'].forEach(k=>{const i=$('#'+k);if(i&&S[k])i.src=S[k]})
if(!$('.hero'))return
root.classList.add('js')
const rtl=root.dir==='rtl',sg=rtl?1:-1,coarse=matchMedia('(pointer:coarse)').matches,reduce=matchMedia('(prefers-reduced-motion:reduce)');let moving=!reduce.matches
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ease=x=>x*x*(3-2*x),mix=(a,b,k)=>a+(b-a)*k
/* menu */
const header=$('header'),toggle=$('#toggle')
const menu=o=>{header.classList.toggle('open',o);toggle.setAttribute('aria-expanded',o);all('main,footer,.dock').forEach(e=>e.inert=o);if(o)$('#nav a').focus({preventScroll:true})}
toggle.onclick=()=>menu(!header.classList.contains('open'));header.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('open')){menu(false);toggle.focus()}});matchMedia('(min-width:960px)').addEventListener('change',()=>menu(false))
/* camera keyframes. x,y: fractions of half the screen. s: face size. c: base and three soft color clouds */
const wide=()=>innerWidth>=960
const K=[
 {x:-.42,y:-.15,s:.83,ry:.40,rx:.05,w:[0,0,0,0,0],c:[[246,240,247],[251,205,190],[214,200,243],[200,234,229]]},
 {x:-.44,y:-.06,s:.92,ry:.06,rx:0,w:[1,0,0,0,0],c:[[245,240,250],[218,203,247],[251,214,203],[222,220,250]]},
 {x:-.44,y:-.08,s:1.02,ry:.52,rx:.03,w:[0,1,0,0,0],c:[[250,241,240],[252,203,178],[251,224,198],[236,206,230]]},
 {x:-.44,y:-.06,s:.96,ry:.22,rx:-.02,w:[0,0,1,0,0],c:[[240,247,246],[178,226,212],[211,240,222],[204,218,246]]},
 {x:-.44,y:-.08,s:1.04,ry:-.30,rx:-.06,w:[0,0,0,1,0],c:[[249,240,247],[240,190,217],[215,200,247],[252,216,204]]},
 {x:-.44,y:-.06,s:.96,ry:.66,rx:0,w:[0,0,0,0,1],c:[[251,240,240],[250,176,170],[252,208,188],[226,204,242]]},
 {x:-.40,y:-.02,s:.94,ry:.98,rx:.02,w:[0,0,0,0,0],c:[[247,240,247],[250,200,186],[212,198,243],[200,232,228]]}]
let opening=false;const cv=$('#face'),tr=$('#treatments'),steps=all('.t'),tabs=all('.tabs button'),end=$('#contact'),hero=$('.hero');let st=null,pos=0,cur=0,visible=true,active=-1
function where(){ // timeline position from scroll
 const v=innerHeight,y=scrollY,top=tr.offsetTop,n=5,h=(tr.offsetHeight-v)/n;visible=true
 if(y<top)return clamp((y-(hero.offsetHeight-v)*.2)/(top-(hero.offsetHeight-v)*.2))
 if(y<top+tr.offsetHeight-v){const p=(y-top)/h,i=Math.min(4,p|0),f=p-i;return 1+i+(i<4?ease(clamp((f-.72)/.28)):0)}
 const e=end.getBoundingClientRect();if(e.top<v)return 6
 visible=y<top+tr.offsetHeight;return 5}
function setActive(i){if(i===active)return;active=i;steps.forEach((e,k)=>e.classList.toggle('on',k===i));tabs.forEach((b,k)=>b.setAttribute('aria-current',k===i))}
function scroll(){pos=where();header.classList.toggle('solid',scrollY>40);setActive(clamp(Math.round(pos)-1,0,4));const r=$('.process').getBoundingClientRect();$('.process').style.setProperty('--p',moving?clamp((innerHeight*.85-r.top)/(innerHeight*.75)):1);dirty=true}
let dirty=true,mx=0,my=0,tx=0,ty=0
addEventListener('scroll',scroll,{passive:true});addEventListener('resize',scroll)
const goStep=i=>scrollTo({top:tr.offsetTop+(tr.offsetHeight-innerHeight)/5*(i+.25),behavior:moving?'smooth':'auto'})
tabs.forEach((b,i)=>b.onclick=()=>goStep(i));steps.forEach((e,i)=>e.addEventListener('focusin',()=>{if(active!==i)goStep(i)}))
if(!coarse)addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1},{passive:true})
const A=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>A(v,b[i],k)):mix(a,b,k)
let last=0,t=0,slow=0,intro=0
function frame(now){const raw=now-last,dt=Math.min(.05,raw/1000);last=now
 if(!document.hidden&&st&&!opening&&(moving||dirty)){
  if(moving){t+=dt;const k=1-Math.exp(-dt*3);if(coarse){tx=Math.sin(t*.4)*.5;ty=Math.cos(t*.3)*.3}mx+=(tx-mx)*k;my+=(ty-my)*k;cur+=(pos-cur)*(1-Math.exp(-dt*4.2));intro=Math.min(1,intro+dt/1.8)}else{t=0;cur=pos;mx=my=0;intro=1}
  if(visible||dirty){const i=Math.min(K.length-2,Math.floor(cur)),f=ease(cur-i),a=K[i],b=K[i+1],q={};for(const k in a)q[k]=A(a[k],b[k],f)
   const e=1-ease(intro),W=wide(),br=moving?Math.sin(t*.7)*.006:0
   const o={w:q.w,s:(W?q.s:Math.min(q.s*.60,.56*innerWidth/innerHeight*1.75))*(1+br*.5),x:W?q.x*sg:0,y:W?q.y:(cur>5.5?.44:.30),ry:sg*(q.ry+e*.7)+mx*.13+(moving?Math.sin(t*.33)*.035:0),rx:q.rx+my*.06+br,rz:0}
   const tt=moving?t:({0:1,1:5,2:4.2,3:3,4:3,5:.6}[Math.round(cur)]??1);st.draw(tt,o);q.c.forEach((v,j)=>root.style.setProperty('--'+'bpqr'[j],`rgb(${v.map(Math.round)})`))}
  dirty=false
  if(moving&&visible&&raw<250){slow=slow*.95+raw*.05;if(slow>30&&t>3){slow=0;st.q=Math.max(.5,st.q*.82)}}}
 requestAnimationFrame(frame)}
function start(){try{st=new FaceStage(cv,0,{dpr:coarse?1.4:1.5});scroll();cur=pos;requestAnimationFrame(n=>{last=n;frame(n);cv.classList.add('on')});cv.addEventListener('webglcontextlost',()=>{cv.classList.remove('on');st=null})}catch(e){console.warn('Showing the still picture:',e.message)}}
/* the 3D face file is big, so it loads on its own */
const model=()=>new Promise((y,n)=>{if(window.FACE)return y();const s=document.createElement('script');s.src='js/face.js';s.onload=y;s.onerror=n;document.head.append(s)}).then(()=>FaceStage.prepare()).then(start,()=>console.warn('Showing the still picture'))
/* opening: the flame grows, the name writes itself, then the logo glides into the header. Any tap, key or scroll skips it. */
const mark=$('header .logo img');let shown=false
const reveal=()=>{if(shown)return;shown=true;root.classList.add('go');all('.rv,.lines,.wipe').forEach(e=>ob.observe(e))}
function opened(first){
 if($('#opening'))return
 const box=document.createElement('div'),c=document.createElement('canvas'),FLY=3.45,LEN=1.05;box.id='opening';box.setAttribute('aria-hidden','true');box.append(c);document.body.append(box);root.classList.add('opening');opening=true
 let L=null,b=0,prev=performance.now(),done=false,out=first
 const ev=['wheel','touchmove','keydown'],skip=()=>{if(!L)end();else if(b<FLY)b=FLY}
 const end=()=>{if(done)return;done=true;opening=false;dirty=true;root.classList.remove('opening');reveal();box.classList.add('gone');setTimeout(()=>{box.remove();L?.free()},280);ev.forEach(n=>removeEventListener(n,skip));if(first)model()}
 box.onclick=skip;ev.forEach(n=>addEventListener(n,skip,{passive:true}))
 try{L=new BarakLogo3D(c,{dpr:coarse?1.7:1.75});L.s.b=0;L.draw()}catch(e){console.warn('No 3D opening:',e.message);return end()}
 function tick(now){if(done)return;if(L.dead)return end()
  b+=Math.min(.07,(now-prev)/1000);prev=now
  const vh=16*Math.tan(12*Math.PI/180),px=vh/innerHeight,R=Math.min(innerHeight*.29,innerWidth*.38)*px,f=clamp((b-FLY)/LEN),e=f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2,m=mark.getBoundingClientRect(),s=L.s
  s.b=s.t=b;s.m=clamp(f*1.15);s.k=mix(R,m.width*px*480/1230,e);s.x=(m.left+m.width/2-innerWidth/2)*px*e;s.y=(innerHeight/2-m.top-m.height/2)*px*e
  s.yaw=(Math.sin(b*.9)*.16+tx*.10)*(1-e);s.pitch=(Math.sin(b*.7)*.05+ty*.06)*(1-e);s.glint=(b-2.7)/.8
  L.draw();box.style.setProperty('--v',1-clamp((b-FLY)/(LEN*.75)));if(b>FLY+.2){opening=false;reveal()}if(f>=1)return end();requestAnimationFrame(tick)}
 requestAnimationFrame(tick)}
/* the footer logo: same object, alive while it is on screen */
{const c=$('#foot-logo');let L=null,on=false,b=0,prev=0,yaw=0,pit=0
 const run=now=>{if(!on||!L||L.dead)return;const dt=Math.min(.05,(now-prev)/1000);prev=now
  if(moving&&!document.hidden){b+=dt;const k=1-Math.exp(-dt*3);yaw+=(tx*.4-yaw)*k;pit+=(ty*.14-pit)*k;Object.assign(L.s,{b,t:b,yaw:yaw+Math.sin(b*.5)*.22,pitch:pit+Math.sin(b*.4)*.04,glint:b<4?(b-2.7)/.8:((b-4)%6-4.6)/1.1});L.draw()}
  else if(!moving&&L.still!==L.w+'x'+L.h){Object.assign(L.s,{b:99,t:0,yaw:-.15,pitch:0,glint:-1});L.draw();L.still=L.w+'x'+L.h}
  requestAnimationFrame(run)}
 if(c&&window.BarakLogo3D)new IntersectionObserver(([x])=>{on=x.isIntersecting;if(!on)return;if(!L)try{L=new BarakLogo3D(c,{dpr:1.75,fit:.68,dark:1});L.s.b=0;L.draw();c.classList.add('on')}catch(e){return}prev=performance.now();requestAnimationFrame(run)},{threshold:.2}).observe(c)}
scroll()
/* buttons */
if(!coarse)all('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;b.style.setProperty('--gx',x*100+'%');b.style.setProperty('--gy',y*100+'%');if(moving){b.style.setProperty('--ry',(x-.5)*15+'deg');b.style.setProperty('--rx',(.5-y)*18+'deg')}});b.addEventListener('pointerleave',()=>['--rx','--ry','--gx','--gy'].forEach(k=>b.style.removeProperty(k)))})
/* reveals, words, pause */
var ob=new IntersectionObserver(x=>x.forEach(i=>{if(i.isIntersecting){i.target.classList.add('in');ob.unobserve(i.target)}}),{threshold:.15});
const words=$('.words');words.innerHTML=words.textContent.trim().split(' ').map(w=>`<span>${w}</span>`).join(' ');const ws=all('span',words)
const lit=()=>{const r=words.getBoundingClientRect(),p=clamp((innerHeight*.88-r.top)/(innerHeight*.55));ws.forEach((w,i)=>w.style.opacity=moving?clamp(p*ws.length-i+.2,.18,1):1)};addEventListener('scroll',lit,{passive:true});lit()
const pause=$('#motion'),motion=on=>{moving=on;root.classList.toggle('still',!on);pause.setAttribute('aria-pressed',!on);const l=on?pause.dataset.stop:pause.dataset.play;pause.setAttribute('aria-label',l);pause.title=l;dirty=true;scroll();lit()}
pause.onclick=()=>motion(!moving);reduce.addEventListener('change',e=>motion(!e.matches));motion(moving)
if(moving&&root.classList.contains('opening')&&scrollY<10)opened(true);else{root.classList.remove('opening');requestAnimationFrame(reveal);setTimeout(model,60)}
mark.parentElement.addEventListener('click',e=>{if(moving&&scrollY<10){e.preventDefault();opened(false)}})
})()
