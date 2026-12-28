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
const cv=$('#face'),tr=$('#treatments'),steps=all('.t'),tabs=all('.tabs button'),end=$('#contact'),hero=$('.hero');let st=null,pos=0,cur=0,visible=true,active=-1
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
 if(!document.hidden&&st&&(moving||dirty)){
  if(moving){t+=dt;const k=1-Math.exp(-dt*3);if(coarse){tx=Math.sin(t*.4)*.5;ty=Math.cos(t*.3)*.3}mx+=(tx-mx)*k;my+=(ty-my)*k;cur+=(pos-cur)*(1-Math.exp(-dt*4.2));intro=Math.min(1,intro+dt/1.8)}else{t=0;cur=pos;mx=my=0;intro=1}
  if(visible||dirty){const i=Math.min(K.length-2,Math.floor(cur)),f=ease(cur-i),a=K[i],b=K[i+1],q={};for(const k in a)q[k]=A(a[k],b[k],f)
   const e=1-ease(intro),W=wide(),br=moving?Math.sin(t*.7)*.006:0
   const o={w:q.w,s:(W?q.s:Math.min(q.s*.60,.56*innerWidth/innerHeight*1.75))*(1+br*.5),x:W?q.x*sg:0,y:W?q.y:(cur>5.5?.44:.30),ry:sg*(q.ry+e*.7)+mx*.13+(moving?Math.sin(t*.33)*.035:0),rx:q.rx+my*.06+br,rz:0}
   const tt=moving?t:({0:1,1:5,2:4.2,3:3,4:3,5:.6}[Math.round(cur)]??1);st.draw(tt,o);q.c.forEach((v,j)=>root.style.setProperty('--'+'bpqr'[j],`rgb(${v.map(Math.round)})`))}
  dirty=false
  if(moving&&visible&&raw<250){slow=slow*.95+raw*.05;if(slow>30&&t>3){slow=0;st.q=Math.max(.5,st.q*.82)}}}
 requestAnimationFrame(frame)}
function start(){try{st=new FaceStage(cv,MODEL,{dpr:coarse?1.4:1.5});scroll();cur=pos;requestAnimationFrame(n=>{last=n;frame(n);cv.classList.add('on')});cv.addEventListener('webglcontextlost',()=>{cv.classList.remove('on');st=null})}catch(e){console.warn('Showing the still picture:',e.message)}}
scroll();requestAnimationFrame(()=>{root.classList.add('go');setTimeout(start,60)})
/* buttons */
if(!coarse)all('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;b.style.setProperty('--gx',x*100+'%');b.style.setProperty('--gy',y*100+'%');if(moving){b.style.setProperty('--ry',(x-.5)*15+'deg');b.style.setProperty('--rx',(.5-y)*18+'deg')}});b.addEventListener('pointerleave',()=>['--rx','--ry','--gx','--gy'].forEach(k=>b.style.removeProperty(k)))})
/* reveals, words, pause */
const ob=new IntersectionObserver(x=>x.forEach(i=>{if(i.isIntersecting){i.target.classList.add('in');ob.unobserve(i.target)}}),{threshold:.15});all('.rv,.lines,.wipe').forEach(e=>ob.observe(e))
const words=$('.words');words.innerHTML=words.textContent.trim().split(' ').map(w=>`<span>${w}</span>`).join(' ');const ws=all('span',words)
const lit=()=>{const r=words.getBoundingClientRect(),p=clamp((innerHeight*.88-r.top)/(innerHeight*.55));ws.forEach((w,i)=>w.style.opacity=moving?clamp(p*ws.length-i+.2,.18,1):1)};addEventListener('scroll',lit,{passive:true});lit()
const pause=$('#motion'),motion=on=>{moving=on;root.classList.toggle('still',!on);pause.setAttribute('aria-pressed',!on);const l=on?pause.dataset.stop:pause.dataset.play;pause.setAttribute('aria-label',l);pause.title=l;dirty=true;scroll();lit()}
pause.onclick=()=>motion(!moving);reduce.addEventListener('change',e=>motion(!e.matches));motion(moving)
})()
