/* ================================================================
   LANG.JS — Loving Homes V4
   ترجمة شاملة: عربي | English | 中文
   يطبّق اللغة على كامل الموقع فور الضغط
   ================================================================ */
(function () {
  'use strict';

  /* ═══════════════════════════════════════════
     قاموس الترجمات الكامل
  ═══════════════════════════════════════════ */
  var T = {

    /* ─── عربي ─── */
    ar: {
      _dir: 'rtl', _lang: 'ar',

      /* نافبار */
      'الرئيسية': 'الرئيسية', 'من نحن': 'من نحن', 'الخدمات': 'الخدمات',
      'الحزم': 'الحزم', 'المرافق': 'المرافق', 'الحلاقة': 'الحلاقة',
      'البيطرية': 'البيطرية', 'التدريب': 'التدريب', 'المعرض': 'المعرض',
      'الفيديوهات': 'الفيديوهات', 'الموقع': 'الموقع',
      'تواصل': 'تواصل', 'احجز الآن': 'احجز الآن',
      'المميزة': 'المميزة', 'الكلاسيكية': 'الكلاسيكية', 'باقة اليوم': 'باقة اليوم',
      'العناية': 'العناية',

      /* بحث */
      '_search_ph': 'ابحث في الموقع...',

      /* هيرو - الرئيسية */
      '_hero_location': 'هونج كونج، الصين',
      '_hero_title': 'Loving Homes',
      '_hero_subtitle': 'حيث الرعاية تلتقي بالرفاهية',
      '_hero_desc': 'منتجع وفندق الحيوانات الأليفة الأول في هونج كونج. رعاية متخصصة 24/7 في بيئة آمنة وفاخرة مع فريق خبراء دولي.',

      /* أزرار */
      'احجز الآن btn': 'احجز الآن',
      'الحزم والأسعار': 'الحزم والأسعار',

      /* إحصاء */
      'حيوان سعيد': 'حيوان سعيد',
      'رعاية مستمرة': 'رعاية مستمرة',
      'خبير متخصص': 'خبير متخصص',
      'ليلة مريحة': 'ليلة مريحة',
      'اكتشف': 'اكتشف',

      /* الأقسام */
      'خدماتنا lbl': 'خدماتنا',
      'كل ما يحتاجه حيوانك': 'كل ما يحتاجه حيوانك',
      'طيف متكامل': 'طيف متكامل من الخدمات الفاخرة في مكان واحد مع أعلى معايير الجودة',
      'الحزم lbl': 'الحزم',
      'اختر الباقة المثالية': 'اختر الباقة المثالية',
      'المعرض lbl': 'معرض الصور',
      'لحظات من المنتجع': 'لحظات من المنتجع',
      'التقييمات lbl': 'التقييمات',
      'ماذا يقولون عنا': 'ماذا يقولون عنا',

      /* CTA */
      'هل أنت جاهز': 'هل أنت جاهز لمنح حيوانك تجربة لا تُنسى؟',
      'احجز الآن واستمتع': 'احجز الآن واستمتع بخصم 20% على أول إقامة + توصيل مجاني من منزلك',
      'تحدث معنا': 'تحدث معنا',

      /* باقات */
      'باقة اليوم name': 'باقة اليوم',
      'رعاية من 8ص إلى 8م': 'رعاية من 8ص إلى 8م',
      'الباقة المميزة name': 'الباقة المميزة',
      'إقامة ليلية فاخرة': 'إقامة ليلية فاخرة متكاملة',
      'باقة مخصصة name': 'باقة مخصصة',
      'صمّم باقتك': 'صمّم باقتك بنفسك',

      /* فوتر */
      'منتجع الحيوانات الأليفة': 'منتجع الحيوانات الأليفة',
      '_foot_desc': 'منتجع وفندق الحيوانات الأليفة الأول. رعاية متخصصة 24/7 بأعلى معايير الفخامة والأمان.',
      'روابط': 'روابط سريعة',
      'خدماتنا foot': 'خدماتنا',
      'تواصل foot': 'تواصل معنا',
      '_copy': '© 2025 Loving Homes — جميع الحقوق محفوظة',

      /* خريطة */
      '_map_open': 'مفتوح الآن',
      '_map_info': 'معلومات الموقع',
      '_map_address': 'Causeway Bay، Wan Chai، هونج كونج',
      '_map_hours_h': 'ساعات العمل',
      '_map_transport': 'كيف تصل إلينا',
      '_map_title': 'ابحث عنا بسهولة',
      '_map_subtitle': 'Causeway Bay، هونج كونج',

      /* عداد الزوار */
      '_vis': 'زائر الآن',

      /* إعدادات */
      '_sett_title': 'إعدادات الموقع',
      '_sett_font': 'حجم الخط',
      '_sett_small': 'صغير', '_sett_med': 'متوسط', '_sett_lg': 'كبير',
      '_sett_accent': 'لون التمييز',
      '_sett_theme': 'المظهر',
      '_sett_dark': 'داكن', '_sett_light': 'فاتح',
      '_sett_lang': 'اللغة / Language / 语言',
      '_sett_reset': 'إعادة تعيين',

      /* عناوين الصفحات الداخلية */
      '_page_about': 'قصتنا مع الحيوانات',
      '_page_services': 'خدمات لا مثيل لها',
      '_page_packages': 'اختر الأنسب لحيوانك',
      '_page_facilities': 'بيئة ملكية لحيوانك',
      '_page_grooming': 'اجعل حيوانك يلمع',
      '_page_vet': 'صحة حيوانك أولويتنا',
      '_page_training': 'اجعل حيوانك بطلاً',
      '_page_gallery': 'لحظات لا تُنسى',
      '_page_faq': 'كل ما تريد معرفته',
      '_page_videos': 'اكتشف عالم الكلاب معنا',
      '_page_booking': 'احجز الآن بسهولة',
      '_page_contact': 'نحن هنا لمساعدتك',
      '_page_testimonials': 'ماذا يقولون عنا؟',
      '_page_map': 'موقعنا في هونج كونج',
    },

    /* ─── English ─── */
    en: {
      _dir: 'ltr', _lang: 'en',
      'الرئيسية': 'Home', 'من نحن': 'About', 'الخدمات': 'Services',
      'الحزم': 'Packages', 'المرافق': 'Facilities', 'الحلاقة': 'Grooming',
      'البيطرية': 'Veterinary', 'التدريب': 'Training', 'المعرض': 'Gallery',
      'الفيديوهات': 'Videos', 'الموقع': 'Location',
      'تواصل': 'Contact', 'احجز الآن': 'Book Now',
      'المميزة': 'Premium', 'الكلاسيكية': 'Classic', 'باقة اليوم': 'Day Care',
      'العناية': 'Care',
      '_search_ph': 'Search the site...',
      '_hero_location': 'Hong Kong, China',
      '_hero_title': 'Loving Homes',
      '_hero_subtitle': 'Where Care Meets Luxury',
      '_hero_desc': "Hong Kong's premier pet resort & hotel. Specialized 24/7 care in a safe, luxurious environment with a world-class expert team.",
      'احجز الآن btn': 'Book Now',
      'الحزم والأسعار': 'Packages & Pricing',
      'حيوان سعيد': 'Happy Pets',
      'رعاية مستمرة': 'Continuous Care',
      'خبير متخصص': 'Expert Staff',
      'ليلة مريحة': 'Comfortable Nights',
      'اكتشف': 'Explore',
      'خدماتنا lbl': 'Our Services',
      'كل ما يحتاجه حيوانك': 'Everything Your Pet Needs',
      'طيف متكامل': 'A complete range of luxury services in one place with the highest quality and safety standards',
      'الحزم lbl': 'Packages',
      'اختر الباقة المثالية': 'Choose the Perfect Package',
      'المعرض lbl': 'Gallery',
      'لحظات من المنتجع': 'Moments from the Resort',
      'التقييمات lbl': 'Reviews',
      'ماذا يقولون عنا': 'What Our Clients Say',
      'هل أنت جاهز': 'Ready to Give Your Pet an Unforgettable Experience?',
      'احجز الآن واستمتع': 'Book now and enjoy 20% off your first stay + free home pickup',
      'تحدث معنا': 'Talk to Us',
      'باقة اليوم name': 'Day Care',
      'رعاية من 8ص إلى 8م': 'Care from 8am to 8pm',
      'الباقة المميزة name': 'Premium Package',
      'إقامة ليلية فاخرة': 'Full luxury overnight stay',
      'باقة مخصصة name': 'Custom Package',
      'صمّم باقتك': 'Design your own package',
      'منتجع الحيوانات الأليفة': 'Pet Resort',
      '_foot_desc': 'Premier pet resort & hotel in Hong Kong. 24/7 specialized care with the highest standards of luxury.',
      'روابط': 'Quick Links',
      'خدماتنا foot': 'Our Services',
      'تواصل foot': 'Contact Us',
      '_copy': '© 2025 Loving Homes — All Rights Reserved',
      '_map_open': 'Open Now',
      '_map_info': 'Location Info',
      '_map_address': 'Causeway Bay, Wan Chai, Hong Kong',
      '_map_hours_h': 'Opening Hours',
      '_map_transport': 'How to Get Here',
      '_map_title': 'Find Us Easily',
      '_map_subtitle': 'Causeway Bay, Hong Kong',
      '_vis': 'visitors now',
      '_sett_title': 'Site Settings',
      '_sett_font': 'Font Size',
      '_sett_small': 'Small', '_sett_med': 'Medium', '_sett_lg': 'Large',
      '_sett_accent': 'Accent Color',
      '_sett_theme': 'Theme',
      '_sett_dark': 'Dark', '_sett_light': 'Light',
      '_sett_lang': 'Language / اللغة / 语言',
      '_sett_reset': 'Reset Settings',
      '_page_about': 'Our Story with Animals',
      '_page_services': 'Unmatched Services',
      '_page_packages': 'Choose What Suits Your Pet',
      '_page_facilities': 'A Royal Environment for Your Pet',
      '_page_grooming': 'Make Your Pet Shine',
      '_page_vet': "Your Pet's Health is Our Priority",
      '_page_training': 'Make Your Pet a Champion',
      '_page_gallery': 'Unforgettable Moments',
      '_page_faq': 'Everything You Want to Know',
      '_page_videos': 'Discover the World of Dogs',
      '_page_booking': 'Book Now Easily',
      '_page_contact': 'We Are Here to Help',
      '_page_testimonials': 'What Do They Say About Us?',
      '_page_map': 'Our Location in Hong Kong',
    },

    /* ─── 中文 ─── */
    zh: {
      _dir: 'ltr', _lang: 'zh',
      'الرئيسية': '首页', 'من نحن': '关于我们', 'الخدمات': '服务',
      'الحزم': '套餐', 'المرافق': '设施', 'الحلاقة': '美容',
      'البيطرية': '兽医服务', 'التدريب': '训练', 'المعرض': '相册',
      'الفيديوهات': '视频', 'الموقع': '位置',
      'تواصل': '联系', 'احجز الآن': '立即预订',
      'المميزة': '高级', 'الكلاسيكية': '经典', 'باقة اليوم': '日托',
      'العناية': '护理',
      '_search_ph': '搜索网站...',
      '_hero_location': '中国香港',
      '_hero_title': 'Loving Homes',
      '_hero_subtitle': '爱与奢华相遇的地方',
      '_hero_desc': '香港首屈一指的宠物度假村。24/7全天候专业护理，安全豪华的环境，国际专家团队。',
      'احجز الآن btn': '立即预订',
      'الحزم والأسعار': '套餐与价格',
      'حيوان سعيد': '快乐宠物',
      'رعاية مستمرة': '全天候护理',
      'خبير متخصص': '专业员工',
      'ليلة مريحة': '舒适夜晚',
      'اكتشف': '探索',
      'خدماتنا lbl': '我们的服务',
      'كل ما يحتاجه حيوانك': '宠物所需的一切',
      'طيف متكامل': '汇集一流豪华服务，以最高质量和安全标准为您的宠物服务',
      'الحزم lbl': '套餐',
      'اختر الباقة المثالية': '选择完美套餐',
      'المعرض lbl': '相册',
      'لحظات من المنتجع': '度假村的精彩瞬间',
      'التقييمات lbl': '评价',
      'ماذا يقولون عنا': '客户怎么说',
      'هل أنت جاهز': '准备好给您的宠物一个难忘的体验了吗？',
      'احجز الآن واستمتع': '立即预订，首次入住享受8折优惠 + 免费上门接送',
      'تحدث معنا': '联系我们',
      'باقة اليوم name': '日托套餐',
      'رعاية من 8ص إلى 8م': '早8时至晚8时护理',
      'الباقة المميزة name': '高级套餐',
      'إقامة ليلية فاخرة': '全方位豪华夜间住宿',
      'باقة مخصصة name': '定制套餐',
      'صمّم باقتك': '自行设计套餐',
      'منتجع الحيوانات الأليفة': '宠物度假村',
      '_foot_desc': '香港首屈一指的宠物度假村。24/7专业护理，安全豪华的环境。',
      'روابط': '快速链接',
      'خدماتنا foot': '我们的服务',
      'تواصل foot': '联系我们',
      '_copy': '© 2025 Loving Homes — 版权所有',
      '_map_open': '现在开放',
      '_map_info': '位置信息',
      '_map_address': '铜锣湾，湾仔，中国香港',
      '_map_hours_h': '营业时间',
      '_map_transport': '如何到达',
      '_map_title': '轻松找到我们',
      '_map_subtitle': '铜锣湾，中国香港',
      '_vis': '访客在线',
      '_sett_title': '网站设置',
      '_sett_font': '字体大小',
      '_sett_small': '小', '_sett_med': '中', '_sett_lg': '大',
      '_sett_accent': '主题颜色',
      '_sett_theme': '主题',
      '_sett_dark': '深色', '_sett_light': '浅色',
      '_sett_lang': '语言 / Language / اللغة',
      '_sett_reset': '重置设置',
      '_page_about': '我们与动物的故事',
      '_page_services': '无与伦比的服务',
      '_page_packages': '选择适合您宠物的套餐',
      '_page_facilities': '宠物的皇家环境',
      '_page_grooming': '让您的宠物闪耀',
      '_page_vet': '您宠物的健康是我们的首要任务',
      '_page_training': '让您的宠物成为冠军',
      '_page_gallery': '难忘时刻',
      '_page_faq': '您想了解的一切',
      '_page_videos': '与我们一起探索犬类世界',
      '_page_booking': '轻松立即预订',
      '_page_contact': '我们在这里帮助您',
      '_page_testimonials': '他们怎么评价我们？',
      '_page_map': '我们在香港的位置',
    }
  };

  /* ═══════════════════════════════════════════
     نخزّن المحتوى الأصلي لأول تشغيل
  ═══════════════════════════════════════════ */
  var originalTexts = {};
  function cacheOriginals() {
    document.querySelectorAll('[data-i18n]').forEach(function(el) {
      if (!el.dataset.orig) el.dataset.orig = el.textContent.trim();
    });
  }

  /* ═══════════════════════════════════════════
     تطبيق اللغة على كامل الصفحة
  ═══════════════════════════════════════════ */
  function applyLang(lang) {
    var t = T[lang];
    if (!t) return;

    /* ① اتجاه الصفحة */
    document.documentElement.setAttribute('lang', t._lang);
    document.documentElement.setAttribute('dir', t._dir);
    document.body.setAttribute('data-lang', lang);

    /* ② كل عناصر [data-i18n] */
    document.querySelectorAll('[data-i18n]').forEach(function(el) {
      var key = el.dataset.orig || el.textContent.trim();
      if (!el.dataset.orig) el.dataset.orig = key;
      if (t[key] !== undefined) el.textContent = t[key];
    });

    /* ③ نصوص النافبار مباشرة (نص بدون attr) */
    translateNavText(lang);

    /* ④ البحث */
    var srch = document.getElementById('navSearch');
    if (srch) srch.placeholder = t['_search_ph'] || '';
    var oSrch = document.getElementById('overlaySearch');
    if (oSrch) oSrch.placeholder = t['_search_ph'] || '';

    /* ⑤ الهيرو */
    setTxt('.hero-tag', t['_hero_location']);
    setTxt('.hero-p', t['_hero_desc']);
    setTxt('.h1-sub, .hero-subtitle', t['_hero_subtitle']);
    // تسميات الإحصاء
    var statCells = document.querySelectorAll('.hs-item .l');
    var statKeys = ['حيوان سعيد','رعاية مستمرة','خبير متخصص','ليلة مريحة'];
    statCells.forEach(function(el,i){ if(t[statKeys[i]]) el.textContent = t[statKeys[i]]; });
    var statL = document.querySelectorAll('.stat-l');
    statL.forEach(function(el,i){ if(t[statKeys[i]]) el.textContent = t[statKeys[i]]; });
    // scroll hint
    setTxt('.scroll-hint span', t['اكتشف']);

    /* ⑥ CTA banner */
    setTxt('.cta-banner h2', t['هل أنت جاهز']);
    setTxt('.cta-banner p',  t['احجز الآن واستمتع']);

    /* ⑦ عنوان الصفحة الداخلية */
    var pageFile = (location.pathname.split('/').pop() || 'index.html').replace(/\?.*/,'');
    var pageKeyMap = {
      'about.html':        '_page_about',
      'services.html':     '_page_services',
      'packages.html':     '_page_packages',
      'facilities.html':   '_page_facilities',
      'grooming.html':     '_page_grooming',
      'veterinary.html':   '_page_vet',
      'training.html':     '_page_training',
      'gallery.html':      '_page_gallery',
      'faq.html':          '_page_faq',
      'videos.html':       '_page_videos',
      'booking.html':      '_page_booking',
      'contact.html':      '_page_contact',
      'testimonials.html': '_page_testimonials',
      'map.html':          '_page_map',
    };
    if (pageKeyMap[pageFile] && t[pageKeyMap[pageFile]]) {
      var ph = document.querySelector('.page-hero .sec-title');
      if (ph) ph.textContent = t[pageKeyMap[pageFile]];
    }

    /* ⑧ فوتر */
    setTxt('.foot-sub',  t['منتجع الحيوانات الأليفة']);
    setTxt('.foot-desc', t['_foot_desc']);
    var footColH = document.querySelectorAll('.foot-col h4');
    var footHKeys = ['روابط','خدماتنا foot','تواصل foot'];
    footColH.forEach(function(el,i){ if(t[footHKeys[i]]) el.textContent = t[footHKeys[i]]; });
    var footCopy = document.querySelector('.foot-bottom > span:first-child');
    if (footCopy) footCopy.textContent = t['_copy'];

    /* ⑨ عداد الزوار */
    var vb = document.querySelector('.visitor-badge');
    if (vb) {
      var spans = vb.querySelectorAll('span');
      if (spans[2]) spans[2].textContent = t['_vis'];
    }

    /* ⑩ لوحة الإعدادات */
    setTxtNode('.settings-title', t['_sett_title']);
    var fontBtns = document.querySelectorAll('.font-btn');
    var fontLabels = [t['_sett_small'], t['_sett_med'], t['_sett_lg']];
    fontBtns.forEach(function(b,i){ if(fontLabels[i]) b.textContent = fontLabels[i]; });
    // theme btns (not lang)
    document.querySelectorAll('.theme-btn:not([data-lang])').forEach(function(b){
      if (b.dataset.theme === 'dark' && t['_sett_dark']) b.innerHTML = '<i class="fas fa-moon"></i> ' + t['_sett_dark'];
      if (b.dataset.theme === 'light' && t['_sett_light']) b.innerHTML = '<i class="fas fa-sun"></i> ' + t['_sett_light'];
    });
    // reset btn
    var rst = document.getElementById('settReset');
    if (rst) rst.innerHTML = '<i class="fas fa-undo"></i> ' + t['_sett_reset'];

    /* ⑪ تحديث حالة أزرار اللغة */
    document.querySelectorAll('[data-lang]').forEach(function(b){
      b.classList.toggle('active', b.dataset.lang === lang);
    });

    /* ⑫ عنوان التبويب */
    var pageTitles = {
      ar: 'Loving Homes | منتجع الحيوانات — هونج كونج',
      en: 'Loving Homes | Premier Pet Resort — Hong Kong',
      zh: 'Loving Homes | 香港顶级宠物度假村'
    };
    document.title = pageTitles[lang] || document.title;

    /* ⑬ حفظ */
    localStorage.setItem('lh_lang', lang);
  }

  /* ══ ترجمة النافبار (نصوص مدمجة مع أيقونات) ══ */
  function translateNavText(lang) {
    var t = T[lang];
    // كل روابط النافبار - نستبدل آخر text node فقط
    document.querySelectorAll('.nav-links a').forEach(function(a) {
      var nodes = Array.from(a.childNodes);
      for (var i = nodes.length - 1; i >= 0; i--) {
        var n = nodes[i];
        if (n.nodeType === 3 && n.textContent.trim()) {
          var orig = n.textContent.trim();
          if (!n._orig) n._orig = orig;
          var trans = t[n._orig];
          if (trans) n.textContent = trans;
          break;
        }
      }
    });
    // أزرار الحجز
    document.querySelectorAll('.nav-book-btn').forEach(function(btn) {
      var nodes = Array.from(btn.childNodes);
      for (var i = nodes.length - 1; i >= 0; i--) {
        if (nodes[i].nodeType === 3 && nodes[i].textContent.trim()) {
          if (!nodes[i]._orig) nodes[i]._orig = nodes[i].textContent.trim();
          nodes[i].textContent = t['احجز الآن'] || nodes[i]._orig;
          break;
        }
      }
    });
  }

  /* ══ مساعدات ══ */
  function setTxt(sel, val) {
    if (!val) return;
    document.querySelectorAll(sel).forEach(function(el){ el.textContent = val; });
  }
  function setTxtNode(sel, val) {
    if (!val) return;
    var el = document.querySelector(sel);
    if (!el) return;
    var nodes = Array.from(el.childNodes);
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].nodeType === 3) { nodes[i].textContent = ' ' + val; return; }
    }
  }

  /* ═══════════════════════════════════════════
     ربط أزرار اللغة + الإعدادات
  ═══════════════════════════════════════════ */
  function wireSettings() {
    /* أزرار اللغة */
    document.querySelectorAll('[data-lang]').forEach(function(btn) {
      if (btn._lw) return; btn._lw = 1;
      btn.addEventListener('click', function() { applyLang(this.dataset.lang); });
    });

    /* أزرار الخط */
    var FONT_SIZES = { small: '14px', medium: '16px', large: '18px' };
    document.querySelectorAll('.font-btn').forEach(function(btn) {
      if (btn._fw) return; btn._fw = 1;
      btn.addEventListener('click', function() {
        var sz = FONT_SIZES[this.dataset.size] || '16px';
        document.documentElement.style.fontSize = sz;
        document.querySelectorAll('.font-btn').forEach(function(b){ b.classList.toggle('active', b.dataset.size === btn.dataset.size); });
        localStorage.setItem('lh_font', btn.dataset.size);
      });
    });

    /* ألوان */
    var PALETTE = {
      gold:   ['#c8a27b','#e5c5a8','#d4af37'],
      blue:   ['#5b8dee','#93b8f8','#3b7dd8'],
      green:  ['#4caf9e','#7dd8cb','#2e9e8b'],
      purple: ['#9c6fde','#c4a1f5','#7a4ec4'],
      rose:   ['#e07b8e','#f5a8b5','#c45a6e'],
    };
    document.querySelectorAll('.color-swatch').forEach(function(s) {
      if (s._cw) return; s._cw = 1;
      s.addEventListener('click', function() {
        var c = PALETTE[this.dataset.color]; if (!c) return;
        document.documentElement.style.setProperty('--gold',    c[0]);
        document.documentElement.style.setProperty('--gold-lt', c[1]);
        document.documentElement.style.setProperty('--amber',   c[2]);
        document.querySelectorAll('.color-swatch').forEach(function(sw){ sw.classList.toggle('active', sw === s); });
        localStorage.setItem('lh_color', s.dataset.color);
      });
    });

    /* المظهر */
    document.querySelectorAll('.theme-btn:not([data-lang])').forEach(function(btn) {
      if (btn._tw) return; btn._tw = 1;
      btn.addEventListener('click', function() {
        document.body.dataset.theme = this.dataset.theme;
        document.querySelectorAll('.theme-btn:not([data-lang])').forEach(function(b){ b.classList.toggle('active', b === btn); });
        localStorage.setItem('lh_theme', btn.dataset.theme);
      });
    });

    /* فتح/إغلاق لوحة الإعدادات */
    var sBtn = document.getElementById('settBtn');
    var sPanel = document.getElementById('settPanel');
    if (sBtn && sPanel) {
      if (!sBtn._sw) {
        sBtn._sw = 1;
        sBtn.addEventListener('click', function(e) {
          e.stopPropagation();
          sPanel.classList.toggle('open');
        });
        document.addEventListener('click', function(e) {
          if (!sPanel.contains(e.target) && e.target !== sBtn) sPanel.classList.remove('open');
        });
      }
    }

    /* إعادة تعيين */
    var rst = document.getElementById('settReset');
    if (rst && !rst._rw) {
      rst._rw = 1;
      rst.addEventListener('click', function() {
        localStorage.removeItem('lh_lang');
        localStorage.removeItem('lh_font');
        localStorage.removeItem('lh_color');
        localStorage.removeItem('lh_theme');
        document.documentElement.style.fontSize = '16px';
        document.documentElement.style.setProperty('--gold','#c8a27b');
        document.documentElement.style.setProperty('--gold-lt','#e5c5a8');
        document.documentElement.style.setProperty('--amber','#d4af37');
        document.body.dataset.theme = 'dark';
        applyLang('ar');
      });
    }
  }

  /* ═══════════════════════════════════════════
     تحميل الإعدادات المحفوظة
  ═══════════════════════════════════════════ */
  function loadSaved() {
    var color = localStorage.getItem('lh_color') || 'gold';
    var PALETTE = {
      gold:['#c8a27b','#e5c5a8','#d4af37'], blue:['#5b8dee','#93b8f8','#3b7dd8'],
      green:['#4caf9e','#7dd8cb','#2e9e8b'], purple:['#9c6fde','#c4a1f5','#7a4ec4'],
      rose:['#e07b8e','#f5a8b5','#c45a6e'],
    };
    var c = PALETTE[color];
    if (c) {
      document.documentElement.style.setProperty('--gold',    c[0]);
      document.documentElement.style.setProperty('--gold-lt', c[1]);
      document.documentElement.style.setProperty('--amber',   c[2]);
    }
    document.querySelectorAll('.color-swatch').forEach(function(s){ s.classList.toggle('active', s.dataset.color === color); });

    var font = localStorage.getItem('lh_font') || 'medium';
    var FSIZES = { small:'14px', medium:'16px', large:'18px' };
    document.documentElement.style.fontSize = FSIZES[font] || '16px';
    document.querySelectorAll('.font-btn').forEach(function(b){ b.classList.toggle('active', b.dataset.size === font); });

    var theme = localStorage.getItem('lh_theme') || 'dark';
    document.body.dataset.theme = theme;
    document.querySelectorAll('.theme-btn:not([data-lang])').forEach(function(b){ b.classList.toggle('active', b.dataset.theme === theme); });
  }

  /* ═══════════════════════════════════════════
     تهيئة
  ═══════════════════════════════════════════ */
  var savedLang = localStorage.getItem('lh_lang') || 'ar';
  cacheOriginals();
  loadSaved();
  wireSettings();
  applyLang(savedLang);

  // إعادة الربط بعد اكتمال التحميل
  window.addEventListener('load', function() {
    cacheOriginals();
    wireSettings();
    applyLang(savedLang);
  });

})();

/* ═══════════════════════════════════════════════════════
   SEARCH OVERLAY — محسّن ومرئي وسريع
══════════════════════════════════════════════════════════ */
(function () {
  var inp = document.getElementById('navSearch');
  if (!inp) return;

  var PAGES = [
    { ar:'الرئيسية',         en:'Home',              zh:'首页',       icon:'fa-home',           url:'index.html' },
    { ar:'من نحن',           en:'About Us',           zh:'关于我们',   icon:'fa-paw',            url:'about.html' },
    { ar:'الخدمات',          en:'Services',           zh:'服务',       icon:'fa-concierge-bell', url:'services.html' },
    { ar:'الحزم والأسعار',   en:'Packages',           zh:'套餐价格',   icon:'fa-crown',          url:'packages.html' },
    { ar:'المرافق',          en:'Facilities',         zh:'设施',       icon:'fa-building',       url:'facilities.html' },
    { ar:'الحلاقة والعناية', en:'Grooming',           zh:'美容护理',   icon:'fa-cut',            url:'grooming.html' },
    { ar:'الخدمات البيطرية', en:'Veterinary',         zh:'兽医服务',   icon:'fa-stethoscope',    url:'veterinary.html' },
    { ar:'التدريب',          en:'Training',           zh:'训练课程',   icon:'fa-dumbbell',       url:'training.html' },
    { ar:'التقييمات والآراء',en:'Reviews',            zh:'客户评价',   icon:'fa-comments',       url:'testimonials.html' },
    { ar:'معرض الصور',       en:'Photo Gallery',      zh:'相册',       icon:'fa-images',         url:'gallery.html' },
    { ar:'مقاطع الفيديو',   en:'Videos',              zh:'视频',       icon:'fa-video',          url:'videos.html' },
    { ar:'موقعنا - هونج كونج', en:'Our Location HK',  zh:'香港位置',   icon:'fa-map-marker-alt', url:'map.html' },
    { ar:'الأسئلة الشائعة',  en:'FAQ',                zh:'常见问题',   icon:'fa-question-circle',url:'faq.html' },
    { ar:'تواصل معنا',       en:'Contact Us',         zh:'联系我们',   icon:'fa-envelope',       url:'contact.html' },
    { ar:'احجز الآن',        en:'Book Now',           zh:'立即预订',   icon:'fa-calendar-check', url:'booking.html' },
    { ar:'الباقة المميزة',   en:'Premium Package',    zh:'高级套餐',   icon:'fa-star',           url:'packages.html#premium' },
    { ar:'تدريب الكلاب',     en:'Dog Training',       zh:'犬类训练',   icon:'fa-graduation-cap', url:'training.html' },
    { ar:'الطوارئ البيطرية', en:'Vet Emergency',      zh:'兽医急诊',   icon:'fa-syringe',        url:'veterinary.html' },
    { ar:'استحمام الكلاب',   en:'Dog Bathing',        zh:'犬类洗澡',   icon:'fa-shower',         url:'grooming.html' },
  ];

  /* بناء الـ overlay */
  if (document.getElementById('searchOverlay')) return;

  var ov = document.createElement('div');
  ov.id = 'searchOverlay';
  ov.style.cssText = [
    'display:none', 'position:fixed', 'inset:0', 'z-index:9997',
    'background:rgba(4,8,18,.82)', 'backdrop-filter:blur(12px)',
    '-webkit-backdrop-filter:blur(12px)',
    'align-items:flex-start', 'justify-content:center', 'padding-top:88px',
    'transition:opacity .2s'
  ].join(';');
  document.body.appendChild(ov);

  var box = document.createElement('div');
  box.style.cssText = [
    'width:min(660px,92vw)',
    'background:rgba(8,12,22,.98)',
    'border:1px solid rgba(200,162,123,.32)',
    'border-radius:20px',
    'box-shadow:0 32px 90px rgba(0,0,0,.85), 0 0 0 1px rgba(200,162,123,.08)',
    'overflow:hidden',
    'transform:translateY(-18px) scale(.96)',
    'transition:transform .28s cubic-bezier(.4,0,.2,1)',
    'font-family:inherit'
  ].join(';');
  ov.appendChild(box);

  box.innerHTML =
    '<div style="padding:1rem 1.3rem;border-bottom:1px solid rgba(200,162,123,.1);display:flex;align-items:center;gap:.75rem">' +
      '<i class="fas fa-search" style="color:#c8a27b;font-size:.9rem;flex-shrink:0"></i>' +
      '<input id="overlaySearch" autocomplete="off" spellcheck="false" style="flex:1;background:none;border:none;color:#f0f4ff;font-family:inherit;font-size:1rem;outline:none;direction:inherit" placeholder="ابحث...">' +
      '<span style="font-size:.67rem;color:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.1);border-radius:5px;padding:.2rem .45rem;cursor:pointer" id="srchCloseX">ESC</span>' +
    '</div>' +
    '<div id="srchRes" style="max-height:390px;overflow-y:auto;padding:.55rem"></div>' +
    '<div style="padding:.62rem 1.2rem;border-top:1px solid rgba(200,162,123,.08);display:flex;gap:1.5rem;font-size:.67rem;color:rgba(255,255,255,.2)">' +
      '<span>↑↓ تنقّل</span><span>↵ اختر</span><span>ESC إغلاق</span>' +
    '</div>';

  var srchInp = box.querySelector('#overlaySearch');
  var srchRes = box.querySelector('#srchRes');
  var focusIdx = -1;

  function getLang() { return localStorage.getItem('lh_lang') || 'ar'; }
  function getLabel(p) {
    var l = getLang();
    return l === 'en' ? p.en : l === 'zh' ? p.zh : p.ar;
  }

  function escape(s) { return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'); }

  function render(q) {
    var hits = q
      ? PAGES.filter(function(p){ return (p.ar+' '+p.en+' '+p.zh).toLowerCase().indexOf(q.toLowerCase()) >= 0; })
      : PAGES;
    if (!hits.length) {
      srchRes.innerHTML = '<div style="padding:1.6rem;text-align:center;color:rgba(255,255,255,.28);font-size:.85rem">لا توجد نتائج</div>';
      return;
    }
    srchRes.innerHTML = hits.slice(0,11).map(function(p, i){
      var lbl = getLabel(p);
      var hl = q
        ? lbl.replace(new RegExp('('+escape(q)+')', 'gi'),
            '<mark style="background:rgba(200,162,123,.28);color:#d4af37;border-radius:3px;padding:0 2px">$1</mark>')
        : lbl;
      return '<a href="'+p.url+'" data-idx="'+i+'" style="display:flex;align-items:center;gap:.8rem;padding:.68rem 1rem;border-radius:11px;color:#8fa5c2;font-size:.86rem;text-decoration:none;transition:background .15s,color .15s">' +
        '<span style="width:30px;height:30px;background:rgba(200,162,123,.1);border:1px solid rgba(200,162,123,.18);border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0">' +
          '<i class="fas '+p.icon+'" style="color:#c8a27b;font-size:.75rem"></i></span>' +
        '<span>'+hl+'</span>' +
        '<i class="fas fa-chevron-left" style="margin-right:auto;margin-left:0;font-size:.6rem;opacity:.25"></i>' +
      '</a>';
    }).join('');
    focusIdx = -1;
  }

  function open() {
    ov.style.display = 'flex';
    requestAnimationFrame(function(){ box.style.transform = 'translateY(0) scale(1)'; });
    srchInp.value = ''; srchInp.focus(); render('');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    box.style.transform = 'translateY(-18px) scale(.96)';
    setTimeout(function(){ ov.style.display = 'none'; }, 240);
    document.body.style.overflow = '';
    inp.blur();
  }

  inp.addEventListener('focus', open);
  inp.addEventListener('click', open);

  srchInp.addEventListener('input', function(){ render(this.value.trim()); });

  srchInp.addEventListener('keydown', function(e) {
    var items = srchRes.querySelectorAll('a');
    if (!items.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (focusIdx > 0) items[focusIdx].style.background = '';
      focusIdx = Math.min(focusIdx+1, items.length-1);
      items[focusIdx].style.background = 'rgba(200,162,123,.14)';
      items[focusIdx].style.color = '#f0f4ff';
      items[focusIdx].scrollIntoView({ block:'nearest' });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (focusIdx >= 0) items[focusIdx].style.background = '';
      focusIdx = Math.max(focusIdx-1, 0);
      items[focusIdx].style.background = 'rgba(200,162,123,.14)';
      items[focusIdx].style.color = '#f0f4ff';
      items[focusIdx].scrollIntoView({ block:'nearest' });
    } else if (e.key === 'Enter') {
      if (focusIdx >= 0 && items[focusIdx]) { location.href = items[focusIdx].getAttribute('href'); close(); }
      else if (items[0]) { location.href = items[0].getAttribute('href'); close(); }
    } else if (e.key === 'Escape') { close(); }
  });

  ov.addEventListener('click', function(e){ if (e.target === ov) close(); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && ov.style.display !== 'none') close(); });
  var xBtn = document.getElementById('srchCloseX');
  if (xBtn) xBtn.addEventListener('click', close);

  // hover highlight
  srchRes.addEventListener('mouseover', function(e){
    var a = e.target.closest('a'); if (!a) return;
    srchRes.querySelectorAll('a').forEach(function(el){ el.style.background=''; el.style.color='#8fa5c2'; });
    a.style.background = 'rgba(200,162,123,.1)';
    a.style.color = '#f0f4ff';
  });
  srchRes.addEventListener('mouseout', function(){
    srchRes.querySelectorAll('a').forEach(function(el){ el.style.background=''; el.style.color='#8fa5c2'; });
  });

})();
