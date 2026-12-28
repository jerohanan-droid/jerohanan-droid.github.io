(()=>{const $=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)],WA='https://wa.me/972525705070'
/* side menu */
const dr=$('#drawer'),sh=$('#shade'),bu=$('#burger'),others=()=>all('body>header,main,footer,.float,.help')
const menu=o=>{dr.hidden=sh.hidden=!o;bu.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';others().forEach(e=>e.inert=o);(o?$('.x',dr):bu).focus()}
bu.onclick=()=>menu(true);$('.x',dr).onclick=sh.onclick=()=>menu(false);addEventListener('keydown',e=>{if(e.key==='Escape'&&!dr.hidden)menu(false)})
const hb=$('.help>button'),hx=$('#helpbox');hb.onclick=()=>{hx.hidden=!hx.hidden;hb.setAttribute('aria-expanded',!hx.hidden)}
/* photo sets */
all('[data-slides]').forEach(s=>{const im=all('.track img',s),d=all('.dots button',s);d.forEach((b,i)=>b.onclick=()=>{im.forEach((x,j)=>x.classList.toggle('on',i===j));d.forEach((x,j)=>j===i?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current'))})})
/* menu tabs */
const pn=all('.pane');if(pn.length){pn.forEach(p=>{p.dataset.id=p.id;p.id='p-'+p.id});const tb=all('.tabs a'),go=(id,mv)=>{if(!pn.some(p=>p.dataset.id===id))id=pn[0].dataset.id;pn.forEach(p=>p.classList.toggle('on',p.dataset.id===id));tb.forEach(a=>{if(a.hash==='#'+id){a.setAttribute('aria-current','true');a.scrollIntoView({block:'nearest',inline:'center'})}else a.removeAttribute('aria-current')});all('#mpic img').forEach(i=>i.classList.toggle('on',i.dataset.for===id));if(mv){const y=$('.tabs').parentElement.getBoundingClientRect().top+scrollY-($('header').offsetHeight)-(innerWidth<761?-60:0);if(scrollY>y)scrollTo(0,y)}}
 tb.forEach(a=>a.onclick=e=>{e.preventDefault();history.replaceState(null,'',a.hash);go(a.hash.slice(1),true)});go(location.hash.slice(1));if(location.hash)scrollTo(0,0);addEventListener('hashchange',()=>go(location.hash.slice(1)))
 if(new URLSearchParams(location.search).has('check'))document.body.classList.add('check')} /* add ?check to preview prices that still need the owner's OK */
/* forms open a ready WhatsApp message */
all('form').forEach(f=>f.onsubmit=e=>{e.preventDefault();const er=$('.err',f),L=i=>$('span',i.closest('label')).textContent.replace(' *',''),I=all('input,textarea',f),miss=I.filter(i=>i.required&&!i.value.trim());I.forEach(i=>i.removeAttribute('aria-invalid'));if(miss.length){er.textContent=f.dataset.need+miss.map(L).join(', ');miss.forEach(i=>i.setAttribute('aria-invalid','true'));miss[0].focus();return}er.textContent='';window.open(WA+'?text='+encodeURIComponent([f.dataset.wa,...I.filter(i=>i.value.trim()).map(i=>L(i)+': '+i.value.trim())].join('\n')),'_blank','noopener')})
const ev=$('[data-ev]'),ef=$('.band form');if(ev&&ef)ev.href=WA+'?text='+encodeURIComponent(ef.dataset.wa)
/* full-size photos */
const dg=$('dialog'),g=all('[data-full]');let n=0;if(g.length){const im=$('img',dg),show=i=>{n=(i+g.length)%g.length;im.src=g[n].dataset.full;im.alt=g[n].getAttribute('aria-label').split(': ').pop()};g.forEach((b,i)=>b.onclick=()=>{show(i);dg.showModal()});$('.x',dg).onclick=()=>dg.close();$('.pv',dg).onclick=()=>show(n-1);$('.nx',dg).onclick=()=>show(n+1);dg.onclick=e=>{if(e.target===dg)dg.close()};dg.onkeydown=e=>{const r=document.dir==='rtl'?-1:1;if(e.key==='ArrowRight')show(n+r);if(e.key==='ArrowLeft')show(n-r)};dg.onclose=()=>g[n].focus()}
/* quiet entrance for what is below the first screen */
const ob=new IntersectionObserver(x=>x.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ob.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});all('.card,.mosaic button,.split.rev .text>*').forEach(e=>{if(e.getBoundingClientRect().top>innerHeight){e.classList.add('rv');ob.observe(e)}})
})()
