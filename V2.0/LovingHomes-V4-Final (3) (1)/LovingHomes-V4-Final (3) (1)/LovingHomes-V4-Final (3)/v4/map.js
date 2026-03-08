/* MAP.JS — Loving Homes V4 | خريطة تفاعلية OpenStreetMap */
(function(){
  // Load Leaflet CSS + JS dynamically
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
  document.head.appendChild(css);

  const script = document.createElement('script');
  script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
  script.onload = initMap;
  document.head.appendChild(script);

  function initMap(){
    // Hong Kong - Causeway Bay
    const LAT = 22.2793, LNG = 114.1628;

    const map = L.map('map', {
      center: [LAT, LNG],
      zoom: 15,
      zoomControl: false,
    });

    // Custom dark tile layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '© <a href="https://carto.com/">CARTO</a> | © <a href="https://www.openstreetmap.org/">OpenStreetMap</a>',
      subdomains: 'abcd',
      maxZoom: 20
    }).addTo(map);

    // Custom zoom control
    L.control.zoom({ position: 'bottomleft' }).addTo(map);

    // Custom paw icon
    const pawIcon = L.divIcon({
      html: `<div style="
        width:52px;height:52px;background:linear-gradient(135deg,#c8a27b,#d4af37);
        border-radius:50%;display:flex;align-items:center;justify-content:center;
        font-size:1.5rem;box-shadow:0 6px 24px rgba(200,162,123,.55);
        border:3px solid rgba(255,255,255,.25);
        animation:mapBounce 2s ease infinite;
      ">🐾</div>
      <div style="
        position:absolute;bottom:-6px;left:50%;transform:translateX(-50%);
        width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;
        border-top:8px solid #c8a27b;
      "></div>`,
      className: '',
      iconSize: [52, 60],
      iconAnchor: [26, 60],
      popupAnchor: [0, -62],
    });

    // Bounce animation
    const styleEl = document.createElement('style');
    styleEl.textContent = '@keyframes mapBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}';
    document.head.appendChild(styleEl);

    // Main marker
    const marker = L.marker([LAT, LNG], { icon: pawIcon }).addTo(map);
    marker.bindPopup(`
      <div dir="rtl" style="font-family:'Cairo',sans-serif;min-width:220px;padding:.3rem">
        <div style="font-size:1rem;font-weight:800;color:#c8a27b;margin-bottom:.4rem">🐾 Loving Homes</div>
        <div style="font-size:.78rem;color:#666;margin-bottom:.5rem">Causeway Bay، Wan Chai</div>
        <div style="display:flex;gap:.5rem;flex-wrap:wrap">
          <a href="tel:85221234567" style="font-size:.72rem;padding:.28rem .65rem;background:#c8a27b;color:#000;border-radius:20px;text-decoration:none;font-weight:700">📞 اتصل</a>
          <a href="https://maps.google.com/?q=24.7136,46.6753" target="_blank" style="font-size:.72rem;padding:.28rem .65rem;background:#1a73e8;color:#fff;border-radius:20px;text-decoration:none;font-weight:700">🗺️ Google Maps</a>
        </div>
      </div>
    `, { maxWidth: 280 });
    marker.openPopup();

    // Nearby Points of Interest
    const pois = [
      { lat: 24.7180, lng: 46.6820, icon: '🏥', label: 'مستشفى قريب', color: '#22c55e' },
      { lat: 24.7090, lng: 46.6680, icon: '🛒', label: 'مركز تجاري', color: '#60a5fa' },
      { lat: 24.7200, lng: 46.6700, icon: '🌳', label: 'حديقة عامة', color: '#34d399' },
    ];
    pois.forEach(p => {
      const icon = L.divIcon({
        html: `<div style="width:34px;height:34px;background:${p.color};border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.9rem;box-shadow:0 4px 12px rgba(0,0,0,.4);border:2px solid rgba(255,255,255,.35)">${p.icon}</div>`,
        className:'', iconSize:[34,34], iconAnchor:[17,17], popupAnchor:[0,-20]
      });
      L.marker([p.lat, p.lng], { icon }).addTo(map).bindPopup(`<div dir="rtl" style="font-family:'Cairo',sans-serif;font-size:.8rem;font-weight:600">${p.icon} ${p.label}</div>`);
    });

    // Circle radius
    L.circle([LAT, LNG], {
      color: 'rgba(200,162,123,.5)',
      fillColor: 'rgba(200,162,123,.06)',
      fillOpacity: 1,
      radius: 500,
      weight: 1.5,
      dashArray: '6 4',
    }).addTo(map);

    // Buttons
    document.getElementById('btnGoogleMaps')?.addEventListener('click', () => {
      window.open(`https://maps.google.com/?q=${LAT},${LNG}`, '_blank');
    });
    document.getElementById('btnWaze')?.addEventListener('click', () => {
      window.open(`https://waze.com/ul?ll=${LAT},${LNG}&navigate=yes`, '_blank');
    });
    document.getElementById('btnCenter')?.addEventListener('click', () => {
      map.flyTo([LAT, LNG], 16, { duration: 1.2 });
      marker.openPopup();
    });
    document.getElementById('btn3d')?.addEventListener('click', () => {
      map.flyTo([LAT-0.002, LNG], 17, { duration: 1.5 });
    });
  }
})();
