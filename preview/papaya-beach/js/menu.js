(()=>{
document.querySelectorAll('[data-link=call]').forEach(a=>a.href='tel:'+settings.phone)
/* Prices read from the blurry photo stay hidden until confirmed: set unconfirmedPrices to true in settings.js. Add ?check to the address to preview them. */
const check=new URLSearchParams(location.search).has('check')
if(settings.unconfirmedPrices)document.body.classList.add('all')
if(check)document.body.classList.add('all','check')
const links=[...document.querySelectorAll('.cats a')],by=id=>links.find(a=>a.hash==='#'+id),bar=document.querySelector('.cats')
const o=new IntersectionObserver(x=>x.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.removeAttribute('aria-current'));const a=by(e.target.id);a.setAttribute('aria-current','true');const r=a.getBoundingClientRect(),b=bar.getBoundingClientRect();bar.scrollBy({left:r.left+r.width/2-b.left-b.width/2,behavior:'smooth'})}}),{rootMargin:'-25% 0px -65% 0px'})
document.querySelectorAll('.sheet section').forEach(s=>o.observe(s))
})()
