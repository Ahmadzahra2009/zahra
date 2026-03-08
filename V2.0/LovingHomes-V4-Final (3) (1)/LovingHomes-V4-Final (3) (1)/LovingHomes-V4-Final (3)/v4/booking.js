/* BOOKING.JS — Loving Homes V4 */
(function(){
  // Multi-step indicator
  const steps = document.querySelectorAll('.bstep');
  const fields = ['ownerName','ownerPhone','dogName','pkg'];
  function updateSteps(){
    const filled = fields.filter(f=>{ const el=document.getElementById(f); return el&&el.value.trim(); }).length;
    const step = Math.min(Math.floor(filled/1.5),steps.length-1);
    steps.forEach((s,i)=>{ s.classList.toggle('active',i===step); s.classList.toggle('done',i<step); });
  }
  fields.forEach(f=>{ const el=document.getElementById(f); if(el) el.addEventListener('input',updateSteps); });
  updateSteps();

  // Date min
  const today = new Date().toISOString().split('T')[0];
  const chkIn = document.getElementById('checkIn'); const chkOut = document.getElementById('checkOut');
  if(chkIn){ chkIn.min=today; chkIn.addEventListener('change',()=>{ if(chkOut){ chkOut.min=chkIn.value; if(chkOut.value&&chkOut.value<chkIn.value) chkOut.value=''; } }); }
  if(chkOut) chkOut.min=today;

  // Price estimate
  function updatePrice(){
    const pkgEl = document.getElementById('pkg'); const inEl = document.getElementById('checkIn'); const outEl = document.getElementById('checkOut');
    const priceEl = document.getElementById('priceEst'); const totalEl = document.getElementById('priceTotal');
    if(!pkgEl||!priceEl||!totalEl) return;
    const prices = {'premium':349,'classic':229,'daycare':149,'custom':0};
    const pName = pkgEl.value.toLowerCase(); let pPrice = 0;
    for(const[k,v] of Object.entries(prices)){ if(pName.includes(k)){ pPrice=v; break; } }
    let nights=1;
    if(inEl&&outEl&&inEl.value&&outEl.value){
      const diff=(new Date(outEl.value)-new Date(inEl.value))/(1000*60*60*24);
      if(diff>0) nights=diff;
    }
    const extras = document.querySelectorAll('.booking-extra:checked').length * 50;
    const total = pPrice*nights + extras;
    priceEl.textContent = nights + (nights===1?' ليلة':' ليالٍ');
    totalEl.textContent = total>0 ? '$'+total.toLocaleString() : '—';
  }
  ['pkg','checkIn','checkOut'].forEach(id=>{ const el=document.getElementById(id); if(el) el.addEventListener('change',updatePrice); });
  document.querySelectorAll('.booking-extra').forEach(cb=>cb.addEventListener('change',updatePrice));
  updatePrice();
})();
