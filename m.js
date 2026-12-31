/* mobile menu — Menu button opens the existing nav links as a full-screen sheet */
(()=>{const nav=document.querySelector('.nav'),menu=nav&&nav.querySelector('.menu');if(!nav||!menu)return;
const html=document.documentElement,b=document.createElement('button');b.className='mbtn';b.type='button';
b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Menu');b.innerHTML='<span>Menu</span><i></i>';nav.appendChild(b);
const st=nav.querySelector('.status');if(st){const s=document.createElement('span');s.className='m-status';s.innerHTML=st.innerHTML;menu.appendChild(s);}
const lab=b.querySelector('span');
const set=o=>{html.classList.toggle('m-open',o);b.setAttribute('aria-expanded',o);lab.textContent=o?'Close':'Menu';const l=window.__lenis;l&&(o?l.stop():l.start());};
b.addEventListener('click',()=>set(!html.classList.contains('m-open')));
menu.addEventListener('click',e=>{if(e.target.closest('a'))set(false);});
addEventListener('keydown',e=>{if(e.key==='Escape')set(false);});
matchMedia('(min-width:901px)').addEventListener('change',e=>{if(e.matches)set(false);});})();

/* phone: a case's meta stays one line; only if it can't fit it wraps neatly into two */
(()=>{const els=[...document.querySelectorAll('.hero-meta,#top .meta,#hero .meta,.k-meta')];if(!els.length)return;
// phone: the "scroll / hover" hint moves up to the breadcrumb line, so the meta stays one line
const meta=els[0], hint=meta.lastElementChild, crumb=document.querySelector('.crumb,.k-crumb'), mq=matchMedia('(max-width:900px)');
const place=()=>{ if(!hint||!crumb) return; if(mq.matches){ if(hint.parentNode!==crumb){ hint.classList.add('m-hint'); crumb.appendChild(hint); } } else if(hint.parentNode!==meta){ hint.classList.remove('m-hint'); meta.appendChild(hint); } };
place(); mq.addEventListener('change',()=>{place();chk();});
const chk=()=>els.forEach(e=>{e.classList.remove('ovf');e.classList.toggle('ovf',innerWidth<=900&&e.scrollWidth>e.clientWidth+2);});addEventListener('resize',chk);addEventListener('load',chk);chk();})();
