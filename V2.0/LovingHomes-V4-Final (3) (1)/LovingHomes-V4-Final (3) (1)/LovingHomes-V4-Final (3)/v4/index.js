/* INDEX.JS — Loving Homes V4 */
// hero counter with animation
(function(){
  const nums = document.querySelectorAll('.hs-item .n[data-count]');
  if(!nums.length) return;
  const io = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(!e.isIntersecting) return;
      const el=e.target, end=parseInt(el.dataset.count);
      let st=null;
      function step(ts){ if(!st)st=ts; const p=Math.min((ts-st)/1200,1); const ease=1-Math.pow(1-p,3); el.textContent=Math.round(end*ease)+(el.dataset.suffix||''); if(p<1) requestAnimationFrame(step); } 
      requestAnimationFrame(step);
      io.unobserve(el);
    });
  },{threshold:.5});
  nums.forEach(el=>io.observe(el));
})();
