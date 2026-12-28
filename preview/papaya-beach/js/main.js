(()=>{
const $=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement
const links={...settings,call:'tel:'+settings.phone,event:settings.wa+'?text='+encodeURIComponent(settings.eventText)}
all('[data-link]').forEach(a=>{a.href=links[a.dataset.link];const b=$('bdi',a);if(b)b.textContent=settings.phone;if(/^https/.test(a.href)){a.target='_blank';a.rel='noopener'}})
if(!$('.hero'))return
root.classList.add('js')
const rtl=root.dir==='rtl',phone=matchMedia('(max-width:760px)').matches,coarse=matchMedia('(pointer:coarse)').matches
const reduce=matchMedia('(prefers-reduced-motion:reduce)');let moving=!reduce.matches
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ease=x=>x*x*(3-2*x)
/* header and mobile menu */
const header=$('header'),toggle=$('#toggle')
function menu(open){header.classList.toggle('open',open);toggle.setAttribute('aria-expanded',open);all('main,footer,.dock').forEach(e=>e.inert=open);if(open)$('#nav a').focus({preventScroll:true})}
toggle.onclick=()=>menu(!header.classList.contains('open'))
header.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)})
matchMedia('(min-width:960px)').addEventListener('change',()=>menu(false))
/* 3D stages */
const heroC=[.545,.60],stages=[]
function stage(sel,tex,o,C=()=>window.PapayaStage){const cv=$(sel);if(!cv||!C())return null
 const e={cv,box:cv.closest('[data-stage]')||cv,vis:false,st:null,dirty:true};stages.push(e)
 const go=()=>{if(e.st)return;e.st=new(C())(cv,tex,o);e.st.ready.then(scenes).catch(err=>{e.fail=1;console.warn('3D fallback to photo:',err.message)})}
 new IntersectionObserver(([x])=>{e.vis=x.isIntersecting;if(e.vis)go()},{rootMargin:'35% 0px'}).observe(e.box);return e}
const hero=phone?stage('#hero-gl','herom',{amp:.045,centre:[.764,.69],focus:[.5,.5],water:[.535,.74],sun:[.25,.442],dpr:1.4}):stage('#hero-gl','hero',{amp:.034,centre:heroC,focus:[.5,.55],water:[.47,.78],sun:[.363,.34],dpr:1.3})
const lounge=stage('#lounge-gl','lounge',{amp:.05,water:[.395,.47]})
const lamps=stage('#lamps-gl','lanterns',{amp:.05,lamp:.01})
const arch=stage('#arch-gl','arch',{amp:.04,focus:[.5,.55],water:[.38,.72],sun:[.52,.2]})
/* the big logo builds itself when it scrolls into view; a tap plays it again */
const L3=()=>window.PapayaLogo3D||window.PapayaStage,coin=stage('#coin-gl','logo',{dpr:2,fit:.86},L3);let coinT=99,coinSeen=false
if(coin)new IntersectionObserver(([x])=>{if(x.isIntersecting&&!coinSeen&&!$('#intro')){coinSeen=true;coinT=0}},{threshold:.45}).observe($('.coin'))
const moon=stage('#moon-gl','logo',{dpr:2}),foot=$('footer')
stage('#sea-gl','sea',{dpr:1.1,horizon:()=>{const m=$('.moon'),b=foot.getBoundingClientRect(),r=m.getBoundingClientRect();return (r.bottom-b.top+r.height*.06)/b.height}})
/* pointer and phone tilt */
let mx=0,my=0,tx=0,ty=0
if(!coarse)addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1},{passive:true})
/* medallion drag */
let spin=0,vel=0,drag=null
const cc=$('#coin-gl');if(cc){let dx0=0;cc.onpointerdown=e=>{dx0=e.clientX;drag=e.clientX;cc.setPointerCapture(e.pointerId)};cc.onpointermove=e=>{if(drag!==null){vel=(e.clientX-drag)*.011;spin+=vel;drag=e.clientX;if(coin)coin.dirty=true}};cc.onpointercancel=()=>drag=null;cc.onpointerup=e=>{drag=null;if(Math.abs(e.clientX-dx0)<5&&moving&&coinT>3){coinT=0;spin=vel=0}}}
/* dish ring */
const ring=$('.ring'),cards=all('.ring figure'),cap=$('#dish'),N=cards.length,A=360/N;let ang=0,goal=null,rv=0,rd=null,front=-1,ringVis=false,hold=0
const wrap=x=>((x+180)%360+360)%360-180
function layRing(){
 const w=cards[0].offsetWidth,R=w/2/Math.tan(Math.PI/N)*1.12;let best=0,bd=999
 cards.forEach((c,i)=>{const t=wrap(i*A+ang),a=Math.abs(t);if(a<bd){bd=a;best=i}
  const on=a<82;c.style.visibility=on?'visible':'hidden';if(on){c.style.transform=`translate(-50%,-50%) translateZ(${R}px) rotateY(${-t}deg) translateZ(${-R}px)`;c.style.setProperty('--dim',clamp(a/75)*.62)}})
 if(best!==front){front=best;cap.textContent=$('img',cards[best]).alt;cap.classList.remove('in');void cap.offsetWidth;cap.classList.add('in')}}
if(ring){
 new IntersectionObserver(([x])=>ringVis=x.isIntersecting).observe(ring)
 const step=d=>{goal=Math.round(((goal??ang)+d*A)/A)*A;hold=performance.now()+5000;if(!moving){ang=goal;goal=null;layRing()}}
 $('#dish-next').onclick=()=>step(rtl?1:-1);$('#dish-prev').onclick=()=>step(rtl?-1:1)
 ring.onpointerdown=e=>{rd=e.clientX;goal=null;ring.setPointerCapture(e.pointerId);ring.classList.add('grab')}
 ring.onpointermove=e=>{if(rd===null)return;const d=e.clientX-rd;rv=-d*(phone?.16:.07);ang+=rv;rd=e.clientX;layRing()}
 ring.onpointerup=ring.onpointercancel=()=>{if(rd===null)return;rd=null;hold=performance.now()+3500;ring.classList.remove('grab');if(!moving){ang=Math.round(ang/A)*A;layRing()}}
 layRing();addEventListener('resize',layRing)}
/* 3D buttons: tilt toward the pointer, light follows it */
if(!coarse)all('.btn,.arrow').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;b.style.setProperty('--gx',x*100+'%');b.style.setProperty('--gy',y*100+'%');if(moving){b.style.setProperty('--ry',(x-.5)*16+'deg');b.style.setProperty('--rx',(.5-y)*18+'deg')}});b.addEventListener('pointerleave',()=>['--rx','--ry','--gx','--gy'].forEach(k=>b.style.removeProperty(k)))})
/* tilt cards */
if(!coarse)all('.tilt').forEach(el=>{el.onpointermove=e=>{if(!moving)return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(1100px) rotateY(${x*9}deg) rotateX(${-y*9}deg) translateZ(14px)`;el.style.setProperty('--gx',x*100+50+'%');el.style.setProperty('--gy',y*100+50+'%')};el.onpointerleave=()=>el.style.transform=''})
/* scroll scenes */
const hs=$('.hero'),grow=$('.grow'),nightS=$('.night'),par=all('[data-par]'),copy=$('.hero .copy')
const prog=(el,a=1,b=0)=>{const r=el.getBoundingClientRect();return clamp((innerHeight*a-r.top)/(r.height+innerHeight*(a-b)))}
function scenes(){
 header.classList.toggle('solid',scrollY>innerHeight*.12)
 const hp=clamp(scrollY/Math.max(1,hs.offsetHeight-innerHeight))
 if(hero?.st){hero.st.s.z=moving?Math.pow(hp,1.4)*1.7:0;hero.st.s.dusk=ease(clamp((hp-.25)/.75))*.85}
 copy.style.opacity=moving?1-clamp((hp-.12)/.4):1;copy.style.transform=moving?`translateY(${-hp*90}px)`:'';copy.style.pointerEvents=hp>.45?'none':''
 if(moving){const g=ease(clamp((innerHeight*.95-grow.getBoundingClientRect().top)/(innerHeight*.8)));grow.style.setProperty('--g',1-g)
  par.forEach(e=>{const r=e.parentElement.getBoundingClientRect();if(r.bottom>-200&&r.top<innerHeight+200)e.style.translate=`0 ${((r.top+r.height/2)/innerHeight-.5)*+e.dataset.par}px`})}
 if(lamps?.st)lamps.st.s.lamp=moving?clamp(ease(clamp((prog(nightS)-.2)/.24)),.02,1):1
 stages.forEach(e=>e.dirty=true)}
addEventListener('scroll',scenes,{passive:true});addEventListener('resize',scenes);scenes()
/* single animation loop */
let last=0,slow=0,t=0
function frame(now){
 const dt=Math.min(.05,(now-last)/1000);const raw=now-last;last=now
 if(!document.hidden){
  if(moving){t+=dt;const k=1-Math.exp(-dt*3.2);if(coarse){tx=Math.sin(t*.45)*.7;ty=Math.cos(t*.33)*.45}mx+=(tx-mx)*k;my+=(ty-my)*k
   if(ring&&ringVis){if(goal!==null){ang+=(goal-ang)*(1-Math.exp(-dt*6));if(Math.abs(goal-ang)<.05){ang=goal;goal=null}}else if(rd===null){rv*=Math.exp(-dt*3);ang+=rv+(now>hold?dt*2.6*(rtl?1:-1):0)}layRing()}
  }
  if(drag===null){vel*=Math.exp(-dt*2.2);spin+=vel}
  let busy=false
  for(const e of stages){if(!e.vis||!e.st?.ok||!(moving||e.dirty))continue;const s=e.st.s;busy=true
   if(e===coin){if(moving)coinT+=dt;s.b=moving?(coinSeen?coinT:0):99;s.glint=moving?(coinT<3.6?(coinT-2.6)/.9:((coinT-3.6)%7-5.6)/1.1):-1;const r=e.box.getBoundingClientRect(),c=(r.top+r.height/2)/innerHeight-.5;s.yaw=spin+(moving?Math.sin(t*.55)*.42+mx*.35+c*1.7:-.25);s.pitch=moving?.10+my*.18+Math.sin(t*.4)*.05:.08}
   else if(e===moon){s.yaw=moving?Math.sin(t*.38)*.75+mx*.25:-.2;s.pitch=moving?Math.sin(t*.5)*.06:.05}
   else{s.mx=moving?mx:0;s.my=moving?my:0}
   e.st.draw(t);e.dirty=false}
  if(busy&&moving&&raw<250){slow=slow*.95+raw*.05;if(slow>30&&t>3){slow=0;stages.forEach(e=>{if(e.st)e.st.q=Math.max(e===coin?.8:.5,e.st.q*.8)})}}
 }
 requestAnimationFrame(frame)}
requestAnimationFrame(frame)
const pause=$('#motion');function motion(on){moving=on;root.classList.toggle('still',!on);pause.setAttribute('aria-pressed',!on);pause.setAttribute('aria-label',on?pause.dataset.stop:pause.dataset.play);pause.title=pause.getAttribute('aria-label');scenes();if(!on){grow.style.setProperty('--g',0);par.forEach(e=>e.style.translate='')}}
pause.onclick=()=>motion(!moving);reduce.addEventListener('change',e=>motion(!e.matches));motion(moving)
/* reveals */
const ob=new IntersectionObserver(x=>x.forEach(i=>{if(i.isIntersecting){i.target.classList.add('in');ob.unobserve(i.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'})
const reveal=()=>{all('.rv,.lines,.wipe').forEach(e=>ob.observe(e));requestAnimationFrame(()=>root.classList.add('go'))}
/* opening: the 3D logo builds over the sunset, then flies into the header. Any tap, key or scroll skips it. */
const mark=$('header .logo'),glide=x=>x*x*x*(x*(x*6-15)+10)
function intro(first){
 if($('#intro'))return
 const box=document.createElement('div'),cv=document.createElement('canvas'),FLY=3.15,LEN=1.65,flat=mark.cloneNode();flat.removeAttribute('class');flat.alt='';box.id='intro';box.setAttribute('aria-hidden','true');cv.setAttribute('aria-hidden','true');box.append(cv,flat);document.body.append(box);root.classList.add('intro')
 let st=null,b=0,prev=0,done=false,shown=!first;const t0=performance.now()
 const show=()=>{if(!shown){shown=true;reveal()}}
 const end=()=>{if(done)return;done=true;root.classList.remove('intro');show();box.remove();st?.free();['wheel','touchmove','keydown'].forEach(n=>removeEventListener(n,skip))}
 const skip=()=>{if(!st)end();else if(b<FLY)b=FLY};box.onclick=skip;['wheel','touchmove','keydown'].forEach(n=>addEventListener(n,skip,{passive:true}))
 function tick(now){if(done)return
  if(!st){if(window.PapayaLogo3D){try{st=new PapayaLogo3D(cv,0,{dpr:phone?1.6:1.75,dust:1,hold:1});st.draw();cv.classList.add('on');prev=performance.now()}catch(e){console.warn('No 3D intro:',e.message);return end()}}else if(now-t0>2500)return end();return requestAnimationFrame(tick)}
  if(st.dead)return end()
  b+=Math.min(.07,(now-prev)/1000);prev=now
  const vh=2*8*Math.tan(13*Math.PI/180),px=vh/innerHeight,R=Math.min(innerHeight*.33,innerWidth*.40)*px,f=clamp((b-FLY)/LEN),e=glide(f),m=mark.getBoundingClientRect(),s=st.s
  const X=(m.left+m.width/2-innerWidth/2)*px,Y=(innerHeight/2-m.top-m.height/2)*px,r1=m.width/2*px,turn=glide(clamp(f/.74)),melt=ease(clamp((f-.56)/.32))
  s.b=b;s.k=R+(r1-R)*e;s.x=X*e;s.y=Y*e+Math.sin(Math.PI*e)*-.12;s.yaw=(rtl?1:-1)*turn*Math.PI*2+(Math.sin(b*1.1)*.10+mx*.12)*(1-turn);s.pitch=(.06+my*.1)*(1-turn);s.flat=ease(clamp((f-.42)/.42));s.glint=(b-2.45)/.75
  st.draw();{const w=s.k/px*2;flat.style.cssText=`width:${w}px;opacity:${melt};transform:translate(${innerWidth/2+s.x/px-w/2}px,${innerHeight/2-s.y/px-w*m.height/m.width/2}px)`;if(f>0){cv.style.transition='none';cv.style.opacity=1-ease(clamp((f-.80)/.17))}}box.style.setProperty('--v',1-ease(clamp((b-FLY)/(LEN*.72))));if(b>FLY+.45)show();if(f>=1)return end();requestAnimationFrame(tick)}
 requestAnimationFrame(tick)}
const inside=document.referrer.startsWith(location.href.replace(/[^/]*([?#].*)?$/,'')),reloaded=performance.getEntriesByType('navigation')[0]?.type==='reload'
if(moving&&!location.hash&&scrollY<10&&(!inside||reloaded))intro(true);else reveal()
mark.parentElement.addEventListener('click',e=>{if(moving&&scrollY<10){e.preventDefault();intro(false)}})
/* gallery and viewer */
const photos=all('[data-cat]'),more=$('#more'),viewer=$('dialog'),view=$('.stage');let group=photos,limit=16,index=null,scale=1,start=null
function render(){photos.forEach(a=>a.hidden=true);group.slice(0,limit).forEach(a=>a.hidden=false);more.hidden=limit>=group.length}
render()
all('[data-filter]').forEach(b=>b.onclick=()=>{all('[data-filter]').forEach(v=>v.setAttribute('aria-pressed',v===b));group=photos.filter(a=>b.dataset.filter==='*'||a.dataset.cat===b.dataset.filter);limit=16;render()})
more.onclick=()=>{const n=limit;limit+=16;render();group[n].focus({preventScroll:true})}
function zoom(n){scale=clamp(n,1,6);const p=view.firstChild;p.style.width=p.style.height=100*scale+'%';view.scrollLeft=(view.scrollWidth-view.clientWidth)/2;view.scrollTop=(view.scrollHeight-view.clientHeight)/2}
function show(i){index=i;const p=new Image();p.src=group[index].href;p.alt=$('img',group[index]).alt
 $('.tools span').textContent=index+1+' / '+group.length;view.replaceChildren(p);if(!viewer.open)viewer.showModal();zoom(1)}
const step=d=>{if(index!==null)show((index+d+group.length)%group.length)}
photos.forEach(a=>a.onclick=e=>{e.preventDefault();show(group.indexOf(a))})
$('#close').onclick=()=>viewer.close();$('#plus').onclick=()=>zoom(scale+1);$('#minus').onclick=()=>zoom(scale-1);$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('open')){menu(false);toggle.focus()}
 if(viewer.open&&index!==null&&scale===1&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();step((e.key==='ArrowRight'?1:-1)*(rtl?-1:1))}})
view.ontouchstart=e=>start=e.touches.length===1?e.touches[0]:null
view.ontouchend=e=>{if(!start||scale!==1)return;const c=e.changedTouches[0],dx=c.clientX-start.clientX;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(c.clientY-start.clientY))step(Math.sign(dx)*(rtl?1:-1));start=null}
})()
