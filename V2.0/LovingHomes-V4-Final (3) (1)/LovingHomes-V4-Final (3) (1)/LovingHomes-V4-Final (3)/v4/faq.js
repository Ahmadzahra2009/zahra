/* FAQ.JS — Loving Homes V4 */
(function(){
  // Search
  const inp = document.getElementById('faqSearch');
  if(inp){
    inp.addEventListener('input',function(){
      const q = this.value.trim().toLowerCase();
      document.querySelectorAll('.faq-item').forEach(item=>{
        item.style.display = !q || item.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });
  }
  // Filter
  document.querySelectorAll('.faq-filter').forEach(btn=>{
    btn.addEventListener('click',function(){
      document.querySelectorAll('.faq-filter').forEach(b=>{ b.classList.remove('btn-gold'); b.classList.add('btn-ghost'); });
      this.classList.remove('btn-ghost'); this.classList.add('btn-gold');
      const cat = this.dataset.cat;
      document.querySelectorAll('.faq-item').forEach(item=>{
        item.style.display = cat==='all'||!item.dataset.cat||item.dataset.cat===cat ? '' : 'none';
      });
    });
  });
})();
