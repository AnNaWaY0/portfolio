/* v2: a random project on the home page, the Work filter, the e-mail copy */
(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const h=$('[data-hero]');
if(h){const L=JSON.parse(h.dataset.hero),p=L[Math.floor(Math.random()*L.length)],img=h.querySelector('img');
  img.src='../'+p.img;img.alt=p.t;const url=p.href+'/index.html';h.href=url;
  $('[data-ht]').textContent=p.t;$('[data-ht]').href=url;$('[data-hd]').textContent=p.d;$('[data-hy]').textContent=p.y;$('[data-hl]').href=url;}
const set=f=>{$$('.filter button').forEach(b=>b.classList.toggle('on',b.dataset.f===f));$$('.card').forEach(c=>c.hidden=!(f==='all'||c.dataset.d===f));};
$$('.filter button').forEach(b=>b.addEventListener('click',()=>{set(b.dataset.f);history.replaceState(null,'',b.dataset.f==='all'?location.pathname+'#work':'?f='+b.dataset.f+'#work');}));
const q=new URLSearchParams(location.search).get('f');if(q&&$('.filter'))set(q);
$$('[data-copy]').forEach(b=>b.addEventListener('click',()=>{navigator.clipboard&&navigator.clipboard.writeText(b.dataset.copy);const s=b.parentElement.querySelector('.copied');if(s){s.textContent='Copied';setTimeout(()=>s.textContent='',1800);}}));
$$('[data-top]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();scrollTo({top:0,behavior:'smooth'});}));
})();
