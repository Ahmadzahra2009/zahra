/* ================================================================
   APP.JS — Loving Homes V4 | كل التفاعلية
   ================================================================ */
'use strict';

/* ══ 1. CANVAS PARTICLES ══ */
(function(){
  const cv = document.getElementById('bg-canvas');
  if(!cv) return;
  const ctx = cv.getContext('2d');
  let W, H, pts = [];
  function resize(){ W = cv.width = window.innerWidth; H = cv.height = window.innerHeight; }
  class P {
    constructor(y){ this.reset(y); }
    reset(y){
      this.x  = Math.random()*W; this.y = y!==undefined ? y : H+10;
      this.vx = (Math.random()-.5)*.38; this.vy = -(Math.random()*.5+.12);
      this.r  = Math.random()*1.7+.35; this.l=0; this.ml = 270+Math.random()*230;
      this.a  = 0; this.c = Math.random()>.5 ? [200,162,123] : [212,175,55];
    }
    tick(){
      this.l++; this.x+=this.vx; this.y+=this.vy;
      const t=this.l/this.ml;
      this.a = t<.15?t/.15 : t>.8?(1-t)/.2 : 1;
      if(this.l>this.ml) this.reset();
    }
    draw(){
      ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(${this.c},${this.a*.32})`; ctx.fill();
    }
  }
  resize();
  for(let i=0;i<65;i++){ const p=new P(Math.random()*H); p.l=Math.random()*p.ml; pts.push(p); }
  window.addEventListener('resize',resize);
  (function loop(){ ctx.clearRect(0,0,W,H); pts.forEach(p=>{p.tick();p.draw();}); requestAnimationFrame(loop); })();
})();

/* ══ 2. HERO SLIDER ══ */
(function(){
  const slides=document.querySelectorAll('.hs'); const dots=document.querySelectorAll('.hd');
  const prev=document.getElementById('hPrev'); const next=document.getElementById('hNext');
  if(!slides.length) return;
  let cur=0,tm;
  function go(i){ slides[cur].classList.remove('active'); if(dots[cur]) dots[cur].classList.remove('active'); cur=(i+slides.length)%slides.length; slides[cur].classList.add('active'); if(dots[cur]) dots[cur].classList.add('active'); }
  go(0); tm=setInterval(()=>go(cur+1),5800);
  dots.forEach((d,i)=>d.addEventListener('click',()=>{clearInterval(tm);go(i);tm=setInterval(()=>go(cur+1),5800);}));
  if(prev) prev.addEventListener('click',()=>{clearInterval(tm);go(cur-1);tm=setInterval(()=>go(cur+1),5800);});
  if(next) next.addEventListener('click',()=>{clearInterval(tm);go(cur+1);tm=setInterval(()=>go(cur+1),5800);});
})();

/* ══ 3. SCROLL REVEAL ══ */
(function(){
  const els=document.querySelectorAll('[data-reveal]');
  if(!els.length) return;
  const io=new IntersectionObserver(entries=>{ entries.forEach((e,i)=>{ if(!e.isIntersecting) return; setTimeout(()=>e.target.classList.add('visible'), i*65); io.unobserve(e.target); }); },{threshold:.1,rootMargin:'0px 0px -45px 0px'});
  els.forEach(el=>io.observe(el));
})();

/* ══ 4. COUNTERS ══ */
(function(){
  const els=document.querySelectorAll('[data-count]');
  if(!els.length) return;
  const io=new IntersectionObserver(entries=>{ entries.forEach(e=>{ if(!e.isIntersecting) return; const el=e.target; const end=parseInt(el.dataset.count); let st=null; function step(ts){ if(!st) st=ts; const p=Math.min((ts-st)/1800,1); const ease=1-Math.pow(1-p,4); el.textContent=Math.round(end*ease).toLocaleString('ar-SA'); if(p<1) requestAnimationFrame(step); else el.textContent=end.toLocaleString('ar-SA'); } requestAnimationFrame(step); io.unobserve(el); }); },{threshold:.5});
  els.forEach(el=>io.observe(el));
})();

/* ══ 5. VISITOR COUNTER ══ */
(function(){
  const el=document.getElementById('visNum'); if(!el) return;
  let v=Math.floor(Math.random()*14)+9;
  el.textContent=v;
  function tick(){ const d=Math.random()>.52?1:(Math.random()>.5?-1:0); v=Math.max(4,Math.min(38,v+d)); el.textContent=v; setTimeout(tick,3500+Math.random()*7000); }
  setTimeout(tick,4500);
})();

/* ══ 6. VIDEO MODAL ══ */
(function(){
  const ov=document.getElementById('vidModal'); if(!ov) return;
  const cls=ov.querySelector('.vid-close'); const vid=ov.querySelector('video');
  document.querySelectorAll('[data-vid]').forEach(b=>{ b.addEventListener('click',()=>{ ov.classList.add('open'); document.body.style.overflow='hidden'; if(vid) vid.play().catch(()=>{}); }); });
  function close(){ ov.classList.remove('open'); document.body.style.overflow=''; if(vid){vid.pause();vid.currentTime=0;} }
  if(cls) cls.addEventListener('click',close);
  ov.addEventListener('click',e=>{ if(e.target===ov) close(); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') close(); });
})();

/* ══ 7. FAQ ══ */
(function(){
  document.querySelectorAll('.faq-q').forEach(q=>{
    q.addEventListener('click',()=>{ const item=q.closest('.faq-item'); const was=item.classList.contains('open'); document.querySelectorAll('.faq-item.open').forEach(i=>i.classList.remove('open')); if(!was) item.classList.add('open'); });
  });
})();

/* ══ 8. BACK TO TOP ══ */
(function(){
  const btn=document.getElementById('topBtn'); if(!btn) return;
  window.addEventListener('scroll',()=>btn.classList.toggle('show',window.scrollY>500),{passive:true});
  btn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
})();

/* ══ 9. FORM VALIDATION ══ */
(function(){
  document.querySelectorAll('form[data-val]').forEach(form=>{
    form.addEventListener('submit',e=>{
      e.preventDefault(); let ok=true;
      form.querySelectorAll('[required]').forEach(inp=>{ if(!inp.value.trim()){ ok=false; inp.style.borderColor='#ff6b6b'; inp.style.boxShadow='0 0 0 3px rgba(255,107,107,.14)'; setTimeout(()=>{inp.style.borderColor='';inp.style.boxShadow='';},2800); } });
      if(!ok) return;
      const btn=form.querySelector('[type=submit]'); if(!btn) return;
      const orig=btn.innerHTML;
      btn.innerHTML='<i class="fas fa-check"></i> تم الإرسال بنجاح!';
      btn.style.background='linear-gradient(135deg,#22c55e,#16a34a)'; btn.style.color='#fff'; btn.disabled=true;
      setTimeout(()=>{ btn.innerHTML=orig; btn.style.background=''; btn.style.color=''; btn.disabled=false; form.reset(); },3800);
    });
  });
})();

/* ══ 10. LAZY IMAGES ══ */
(function(){
  const imgs=document.querySelectorAll('img[loading="lazy"]'); if(!imgs.length) return;
  const io=new IntersectionObserver(entries=>{ entries.forEach(e=>{ if(!e.isIntersecting) return; const img=e.target; img.addEventListener('load',()=>img.classList.add('loaded')); img.addEventListener('error',()=>img.classList.add('loaded')); if(img.complete) img.classList.add('loaded'); io.unobserve(img); }); },{rootMargin:'220px'});
  imgs.forEach(img=>io.observe(img));
})();

/* ══ 11. SMOOTH SCROLL ══ */
document.querySelectorAll('a[href^="#"]').forEach(a=>{ a.addEventListener('click',e=>{ const id=a.getAttribute('href').slice(1); const el=document.getElementById(id); if(!el) return; e.preventDefault(); window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-100,behavior:'smooth'}); }); });

/* ══ 12. GALLERY HOVER ══ */
document.querySelectorAll('.gi').forEach(gi=>{ gi.addEventListener('mouseenter',()=>gi.querySelector('.gi-ov').style.opacity='1'); gi.addEventListener('mouseleave',()=>gi.querySelector('.gi-ov').style.opacity='0'); });
