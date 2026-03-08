/* ================================================================
   NAVBAR.JS — Loving Homes | نافبار + إعدادات + بحث
   ================================================================ */
(function () {
  'use strict';

  const navbar   = document.getElementById('navbar');
  const navLinks = document.getElementById('navLinks');
  const menuBtn  = document.getElementById('menuBtn');
  const navOv    = document.getElementById('navOv');
  const settBtn  = document.getElementById('settBtn');
  const settClose= document.getElementById('settClose');
  const settPanel= document.getElementById('settPanel');
  const progress = document.getElementById('nav-progress');

  /* ── Scroll ── */
  let lastY = 0, ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        navbar.classList.toggle('scrolled', y > 60);
        if (y > lastY + 70 && y > 280) navbar.classList.add('hidden');
        else if (y < lastY - 5 || y < 80) navbar.classList.remove('hidden');
        lastY = y;
        if (progress) {
          const tot = document.documentElement.scrollHeight - window.innerHeight;
          progress.style.transform = `scaleX(${tot > 0 ? y/tot : 0})`;
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  /* ── Mobile menu ── */
  function openMenu() { navLinks.classList.add('open'); menuBtn.classList.add('open'); navOv.classList.add('on'); document.body.style.overflow = 'hidden'; }
  function closeMenu() { navLinks.classList.remove('open'); menuBtn.classList.remove('open'); navOv.classList.remove('on'); document.body.style.overflow = ''; document.querySelectorAll('.has-dd.open').forEach(e => e.classList.remove('open')); }
  if (menuBtn) menuBtn.addEventListener('click', e => { e.stopPropagation(); navLinks.classList.contains('open') ? closeMenu() : openMenu(); });
  if (navOv) navOv.addEventListener('click', () => { closeMenu(); closeSett(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeMenu(); closeSett(); } });
  window.addEventListener('resize', () => { if (window.innerWidth > 920) closeMenu(); });

  /* ── Dropdowns ── */
  document.querySelectorAll('.has-dd').forEach(item => {
    const link = item.querySelector(':scope > a');
    if (link) link.addEventListener('click', e => {
      if (window.innerWidth <= 920) {
        e.preventDefault();
        const was = item.classList.contains('open');
        document.querySelectorAll('.has-dd.open').forEach(i => i.classList.remove('open'));
        if (!was) item.classList.add('open');
      }
    });
  });

  /* ── Close on link click (mobile) ── */
  document.querySelectorAll('.nav-links a:not(.has-dd > a)').forEach(a => {
    a.addEventListener('click', () => { if (window.innerWidth <= 920) closeMenu(); });
  });

  /* ── Active link ── */
  const cur = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links > li > a').forEach(a => {
    const fn = (a.getAttribute('href') || '').split('#')[0].split('/').pop() || 'index.html';
    if (fn === cur) a.classList.add('active');
  });

  /* ── Body padding ── */
  function setpad() { document.documentElement.style.setProperty('--navbar-h', (navbar ? navbar.offsetHeight : 76) + 'px'); }
  setpad(); window.addEventListener('resize', setpad);

  /* ── Settings panel (Popup) ── */
  function openSett() { if (settPanel) { settPanel.classList.add('open'); navOv.classList.add('on'); } }
  function closeSett() { if (settPanel) { settPanel.classList.remove('open'); if (!navLinks.classList.contains('open')) navOv.classList.remove('on'); } }
  
  if (settBtn) settBtn.addEventListener('click', e => { e.stopPropagation(); (settPanel && settPanel.classList.contains('open')) ? closeSett() : openSett(); });
  if (settClose) settClose.addEventListener('click', closeSett);

  /* ── SEARCH ── */
  const pages = [
    { title: 'الرئيسية', icon: 'fa-home', url: 'index.html' },
    { title: 'من نحن', icon: 'fa-paw', url: 'about.html' },
    { title: 'الخدمات', icon: 'fa-concierge-bell', url: 'services.html' },
    { title: 'الحزم والأسعار', icon: 'fa-crown', url: 'packages.html' },
    { title: 'المرافق', icon: 'fa-building', url: 'facilities.html' },
    { title: 'الحلاقة والمنتجع', icon: 'fa-cut', url: 'grooming.html' },
    { title: 'الخدمات البيطرية', icon: 'fa-stethoscope', url: 'veterinary.html' },
    { title: 'التدريب والأنشطة', icon: 'fa-dumbbell', url: 'training.html' },
    { title: 'آراء العملاء', icon: 'fa-comments', url: 'testimonials.html' },
    { title: 'معرض الصور', icon: 'fa-images', url: 'gallery.html' },
    { title: 'الأسئلة الشائعة', icon: 'fa-question-circle', url: 'faq.html' },
    { title: 'احجز الآن', icon: 'fa-calendar-check', url: 'booking.html' },
    { title: 'اتصل بنا', icon: 'fa-envelope', url: 'contact.html' },
    { title: 'الحجز المميز', icon: 'fa-star', url: 'packages.html#premium' },
    { title: 'الاستحمام الفاخر', icon: 'fa-shower', url: 'grooming.html' },
    { title: 'التطعيمات', icon: 'fa-syringe', url: 'veterinary.html' },
    { title: 'التدريب الأساسي', icon: 'fa-graduation-cap', url: 'training.html' },
    { title: 'المراعي الخارجية', icon: 'fa-tree', url: 'facilities.html' },
  ];

  const srchInp = document.getElementById('navSearch');
  const srchRes = document.getElementById('navSearchResults');
  if (srchInp && srchRes) {
    srchInp.addEventListener('input', function () {
      const q = this.value.trim().toLowerCase();
      if (!q) { srchRes.classList.remove('show'); return; }
      const hits = pages.filter(p => p.title.toLowerCase().includes(q)).slice(0, 7);
      if (!hits.length) { srchRes.classList.remove('show'); return; }
      srchRes.innerHTML = hits.map(p =>
        `<a href="${p.url}" class="search-result-item"><i class="fas ${p.icon}"></i>${p.title}</a>`
      ).join('');
      srchRes.classList.add('show');
    });
    document.addEventListener('click', e => {
      if (!srchInp.closest('.nav-search-wrap').contains(e.target)) srchRes.classList.remove('show');
    });
    srchInp.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const first = srchRes.querySelector('a');
        if (first) { location.href = first.href; }
      }
    });
  }

  /* ── SETTINGS LOGIC (Global Application) ── */
  const COLORS = {
    gold:   { '--gold': '#c8a27b', '--gold-lt': '#e5c5a8', '--amber': '#d4af37' },
    blue:   { '--gold': '#5b8dee', '--gold-lt': '#93b8f8', '--amber': '#3b7dd8' },
    green:  { '--gold': '#4caf9e', '--gold-lt': '#7dd8cb', '--amber': '#2e9e8b' },
    purple: { '--gold': '#9c6fde', '--gold-lt': '#c4a1f5', '--amber': '#7a4ec4' },
    rose:   { '--gold': '#e07b8e', '--gold-lt': '#f5a8b5', '--amber': '#c45a6e' },
  };

  window.applyColor = function(name) {
    const c = COLORS[name]; if (!c) return;
    Object.entries(c).forEach(([k,v]) => document.documentElement.style.setProperty(k, v));
    localStorage.setItem('lh_color', name);
    document.querySelectorAll('.color-swatch').forEach(s => s.classList.toggle('active', s.dataset.color === name));
  }

  const FONT_SIZES = { small: '14px', medium: '16px', large: '18px' };
  window.applyFont = function(size) {
    document.documentElement.style.fontSize = FONT_SIZES[size] || '16px';
    localStorage.setItem('lh_font', size);
    document.querySelectorAll('.font-btn').forEach(b => b.classList.toggle('active', b.dataset.size === size));
  }

  const FONT_FAMILIES = {
    'Cairo': "'Cairo', sans-serif",
    'Almarai': "'Almarai', sans-serif",
    'Tajawal': "'Tajawal', sans-serif"
  };
  window.applyFontFamily = function(font) {
    document.documentElement.style.setProperty('--font-main', FONT_FAMILIES[font] || FONT_FAMILIES['Cairo']);
    localStorage.setItem('lh_font_family', font);
    document.querySelectorAll('.family-btn').forEach(b => b.classList.toggle('active', b.dataset.family === font));
  }

  window.applyTheme = function(theme) {
    document.body.dataset.theme = theme;
    localStorage.setItem('lh_theme', theme);
    document.querySelectorAll('.theme-btn').forEach(b => b.classList.toggle('active', b.dataset.theme === theme));
  }

  window.applyAnimations = function(enabled) {
    document.documentElement.classList.toggle('no-animations', !enabled);
    localStorage.setItem('lh_animations', enabled);
    const toggle = document.getElementById('animToggle');
    if (toggle) toggle.checked = enabled;
  }

  window.applyContrast = function(enabled) {
    document.documentElement.classList.toggle('high-contrast', enabled);
    localStorage.setItem('lh_contrast', enabled);
    const toggle = document.getElementById('contrastToggle');
    if (toggle) toggle.checked = enabled;
  }

  // Load saved settings on every page
  applyColor(localStorage.getItem('lh_color') || 'gold');
  applyFont(localStorage.getItem('lh_font') || 'medium');
  applyFontFamily(localStorage.getItem('lh_font_family') || 'Cairo');
  applyTheme(localStorage.getItem('lh_theme') || 'dark');
  applyAnimations(localStorage.getItem('lh_animations') !== 'false');
  applyContrast(localStorage.getItem('lh_contrast') === 'true');

  // Wire buttons (Popup context)
  document.querySelectorAll('.color-swatch').forEach(s => s.addEventListener('click', () => applyColor(s.dataset.color)));
  document.querySelectorAll('.font-btn').forEach(b => b.addEventListener('click', () => applyFont(b.dataset.size)));
  document.querySelectorAll('.theme-btn').forEach(b => b.addEventListener('click', () => applyTheme(b.dataset.theme)));
  document.querySelectorAll('.family-btn').forEach(b => b.addEventListener('click', () => applyFontFamily(b.dataset.family)));

  const animToggle = document.getElementById('animToggle');
  if (animToggle) animToggle.addEventListener('change', e => applyAnimations(e.target.checked));
  
  const contrastToggle = document.getElementById('contrastToggle');
  if (contrastToggle) contrastToggle.addEventListener('change', e => applyContrast(e.target.checked));

  const resetBtn = document.getElementById('settReset');
  if (resetBtn) resetBtn.addEventListener('click', () => { 
    localStorage.clear(); 
    applyColor('gold'); 
    applyFont('medium'); 
    applyFontFamily('Cairo');
    applyTheme('dark'); 
    applyAnimations(true); 
    applyContrast(false); 
  });
});

  /* ── Ripple on nav links ── */
  document.querySelectorAll('.nav-links > li > a').forEach(a => {
    a.addEventListener('click', function (e) {
      const r = document.createElement('span');
      const rect = this.getBoundingClientRect();
      r.style.cssText = `position:absolute;border-radius:50%;background:rgba(200,162,123,.22);width:55px;height:55px;left:${e.clientX-rect.left-27}px;top:${e.clientY-rect.top-27}px;transform:scale(0);animation:ripN .45s ease forwards;pointer-events:none;z-index:0;`;
      this.style.position = 'relative'; this.style.overflow = 'hidden';
      this.appendChild(r); setTimeout(() => r.remove(), 450);
    });
  });
  const rs = document.createElement('style');
  rs.textContent = '@keyframes ripN{to{transform:scale(3);opacity:0}}';
  document.head.appendChild(rs);

})();
