document.addEventListener('DOMContentLoaded', () => {
  // Wait a bit for navbar.js to load the saved settings and apply classes
  setTimeout(() => {
    syncUI();
  }, 50);

  // Sync UI state with localStorage
  function syncUI() {
    const color = localStorage.getItem('lh_color') || 'gold';
    const size = localStorage.getItem('lh_font') || 'medium';
    const family = localStorage.getItem('lh_font_family') || 'Cairo';
    const theme = localStorage.getItem('lh_theme') || 'dark';
    const anims = localStorage.getItem('lh_animations') !== 'false';
    const contrast = localStorage.getItem('lh_contrast') === 'true';

    // Update Color UI
    document.querySelectorAll('.color-opt').forEach(opt => {
      opt.classList.toggle('active', opt.dataset.color === color);
    });

    // Update Font Size UI
    document.querySelectorAll('.font-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.size === size);
    });

    // Update Font Family UI
    document.querySelectorAll('.family-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.family === family);
    });

    // Update Theme UI
    document.querySelectorAll('.theme-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.theme === theme);
    });

    // Update Toggles
    const animToggle = document.getElementById('animToggle');
    if (animToggle) animToggle.checked = anims;

    const contrastToggle = document.getElementById('contrastToggle');
    if (contrastToggle) contrastToggle.checked = contrast;
  }

  // Event Listeners for Color
  document.querySelectorAll('.color-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      if (window.applyColor) {
        window.applyColor(opt.dataset.color);
        syncUI();
      }
    });
  });

  // Event Listeners for Font Size
  document.querySelectorAll('.font-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (window.applyFont) {
        window.applyFont(btn.dataset.size);
        syncUI();
      }
    });
  });

  // Event Listeners for Font Family
  document.querySelectorAll('.family-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (window.applyFontFamily) {
        window.applyFontFamily(btn.dataset.family);
        syncUI();
      }
    });
  });

  // Event Listeners for Theme
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (window.applyTheme) {
        window.applyTheme(btn.dataset.theme);
        syncUI();
      }
    });
  });

  // Event Listeners for Toggles
  const animToggle = document.getElementById('animToggle');
  if (animToggle) {
    animToggle.addEventListener('change', (e) => {
      if (window.applyAnimations) window.applyAnimations(e.target.checked);
    });
  }

  const contrastToggle = document.getElementById('contrastToggle');
  if (contrastToggle) {
    contrastToggle.addEventListener('change', (e) => {
      if (window.applyContrast) window.applyContrast(e.target.checked);
    });
  }

  // Reset Button
  const resetBtn = document.getElementById('settReset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      localStorage.clear();
      if (window.applyColor) window.applyColor('gold');
      if (window.applyFont) window.applyFont('medium');
      if (window.applyFontFamily) window.applyFontFamily('Cairo');
      if (window.applyTheme) window.applyTheme('dark');
      if (window.applyAnimations) window.applyAnimations(true);
      if (window.applyContrast) window.applyContrast(false);
      syncUI();
      
      // Feedback
      const originalText = resetBtn.innerHTML;
      resetBtn.innerHTML = '<i class="fas fa-check"></i> تم التصفير بنجاح';
      resetBtn.style.background = 'rgba(76, 175, 158, 0.1)';
      resetBtn.style.color = '#4caf9e';
      resetBtn.style.borderColor = 'rgba(76, 175, 158, 0.2)';
      
      setTimeout(() => {
        resetBtn.innerHTML = originalText;
        resetBtn.style.background = '';
        resetBtn.style.color = '';
        resetBtn.style.borderColor = '';
      }, 2000);
    });
  }
});