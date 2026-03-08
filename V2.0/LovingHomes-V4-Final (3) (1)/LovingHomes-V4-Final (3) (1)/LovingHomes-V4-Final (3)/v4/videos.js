/* VIDEOS.JS — Loving Homes V4 | يشغّل داخل الصفحة بدون يوتيوب */
(function(){
  'use strict';
  const modal    = document.getElementById('ytModal');
  const videoEl  = document.getElementById('localVideo');
  const closeBtn = document.getElementById('ytClose');
  if(!modal||!videoEl) return;

  function openVideo(src){
    if(!src) return;
    videoEl.src=src;
    videoEl.load();
    videoEl.play();
    modal.classList.add('open');
    document.body.style.overflow='hidden';
  }
  function closeVideo(){
    videoEl.pause();
    videoEl.src='';
    modal.classList.remove('open');
    document.body.style.overflow='';
  }

  document.querySelectorAll('[data-video]').forEach(el=>{
    el.addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation(); openVideo(this.dataset.video); });
  });

  if(closeBtn) closeBtn.addEventListener('click',closeVideo);
  modal.addEventListener('click',e=>{ if(e.target===modal) closeVideo(); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeVideo(); });

  document.querySelectorAll('.vid-filter').forEach(btn=>{
    btn.addEventListener('click',function(){
      document.querySelectorAll('.vid-filter').forEach(b=>{ b.classList.remove('btn-gold'); b.classList.add('btn-ghost'); });
      this.classList.remove('btn-ghost'); this.classList.add('btn-gold');
      const cat=this.dataset.cat;
      document.querySelectorAll('.video-card').forEach(c=>{ c.style.display=cat==='all'||c.dataset.cat===cat?'':'none'; });
    });
  });
})();
