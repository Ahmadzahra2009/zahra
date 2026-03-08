/* GALLERY.JS — Loving Homes V4 */
(function(){
  // Filter
  document.querySelectorAll('.gal-filter').forEach(btn=>{
    btn.addEventListener('click',function(){
      document.querySelectorAll('.gal-filter').forEach(b=>{ b.classList.remove('btn-gold'); b.classList.add('btn-ghost'); });
      this.classList.remove('btn-ghost'); this.classList.add('btn-gold');
      const cat=this.dataset.cat;
      document.querySelectorAll('.g-item').forEach(item=>{
        item.style.display=cat==='all'||item.dataset.cat===cat?'':'none';
      });
    });
  });

  // Lightbox
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');
  if(!lb) return;
  let imgs = [], cur = 0;
  function open(i){
    cur=i; lbImg.src=imgs[i].src; lbImg.style.opacity='0';
    setTimeout(()=>lbImg.style.opacity='1',50);
    if(lbCap) lbCap.textContent=imgs[i].alt||'';
    lb.classList.add('open'); document.body.style.overflow='hidden';
  }
  function close(){ lb.classList.remove('open'); document.body.style.overflow=''; }
  document.querySelectorAll('.g-item').forEach((item,i)=>{
    const img=item.querySelector('img'); if(img) imgs.push(img);
    item.addEventListener('click',()=>open(i));
  });
  lb.addEventListener('click',e=>{ if(e.target===lb||e.target.classList.contains('lb-close')) close(); });
  document.getElementById('lbPrev')?.addEventListener('click',e=>{ e.stopPropagation(); open((cur-1+imgs.length)%imgs.length); });
  document.getElementById('lbNext')?.addEventListener('click',e=>{ e.stopPropagation(); open((cur+1)%imgs.length); });
  document.addEventListener('keydown',e=>{ if(!lb.classList.contains('open')) return; if(e.key==='Escape') close(); if(e.key==='ArrowRight'||e.key==='ArrowLeft') open(e.key==='ArrowRight'?(cur+1)%imgs.length:(cur-1+imgs.length)%imgs.length); });
})();
