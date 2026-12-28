(function () {
  'use strict';

  var TARGET_ROW_HEIGHT = 260; // px — same justified-gallery target as the original

  /* ======================================================================
     Justified gallery layout (flex-grow = aspect ratio, forced line breaks)
     ====================================================================== */
  var galleries = Array.prototype.slice.call(document.querySelectorAll('.gallery'));

  function layoutGallery(gallery) {
    var items = Array.prototype.slice.call(gallery.querySelectorAll(':scope > .gallery-item'));
    if (!items.length) return;
    Array.prototype.slice.call(gallery.querySelectorAll(':scope > .gallery-break')).forEach(function (b) {
      b.parentNode.removeChild(b);
    });
    var W = gallery.clientWidth;
    if (!W) return;
    var maxPerRow = parseInt(gallery.getAttribute('data-max'), 10) || 0;
    if (W < 700) maxPerRow = 0; // narrow screens: let photos stay readable instead of forcing 5 across
    var ratios = items.map(function (el) {
      var r = parseFloat(el.getAttribute('data-ratio'));
      return r > 0 ? r : 1.5;
    });
    var n = items.length;
    var i = 0;
    while (i < n) {
      var count = 0;
      var sum = 0;
      var last = i;
      while (i < n) {
        sum += ratios[i];
        count += 1;
        last = i;
        i += 1;
        var usable = W - 8 * count; // 4px horizontal padding on each side per item
        var rowHeight = usable / sum;
        if (maxPerRow) {
          if (count >= maxPerRow) break;
        } else if (rowHeight <= TARGET_ROW_HEIGHT) {
          break;
        }
      }
      if (last < n - 1) {
        var br = document.createElement('span');
        br.className = 'gallery-break';
        br.setAttribute('aria-hidden', 'true');
        items[last].insertAdjacentElement('afterend', br);
      }
    }
  }

  function layoutAll() {
    galleries.forEach(layoutGallery);
  }

  var resizeTimer = null;
  function onResize() {
    if (resizeTimer) cancelAnimationFrame(resizeTimer);
    resizeTimer = requestAnimationFrame(layoutAll);
  }

  layoutAll();
  window.addEventListener('load', layoutAll);
  window.addEventListener('resize', onResize);

  /* ======================================================================
     Lightbox
     ====================================================================== */
  var lightbox = document.getElementById('lightbox');
  var lbImg = lightbox.querySelector('.lb-img');
  var lbClose = lightbox.querySelector('.lb-close');
  var lbPrev = lightbox.querySelector('.lb-prev');
  var lbNext = lightbox.querySelector('.lb-next');

  var lbItems = [];   // [{src, alt}]
  var lbIndex = 0;
  var lastFocused = null;

  function showLbImage() {
    var item = lbItems[lbIndex];
    if (!item) return;
    lbImg.src = item.src;
    lbImg.alt = item.alt || '';
    var multi = lbItems.length > 1;
    lbPrev.hidden = !multi;
    lbNext.hidden = !multi;
  }

  function openLightbox(items, index) {
    if (!items || !items.length) return;
    lbItems = items;
    lbIndex = index || 0;
    lastFocused = document.activeElement;
    lightbox.hidden = false;
    showLbImage();
    document.body.classList.add('nav-open');
    lbClose.focus();
  }

  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    lbImg.removeAttribute('src');
    document.body.classList.remove('nav-open');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  function stepLightbox(delta) {
    if (lbItems.length < 2) return;
    lbIndex = (lbIndex + delta + lbItems.length) % lbItems.length;
    showLbImage();
  }

  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', function () { stepLightbox(-1); });
  lbNext.addEventListener('click', function () { stepLightbox(1); });
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', function (e) {
    if (!lightbox.hidden) {
      if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); stepLightbox(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); stepLightbox(1); }
      return;
    }
    if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
      closeMobileNav();
    }
  });

  // gallery images: one lightbox collection per gallery
  galleries.forEach(function (gallery) {
    var btns = Array.prototype.slice.call(gallery.querySelectorAll(':scope > .gallery-item'));
    var items = btns.map(function (btn) {
      var img = btn.querySelector('img');
      return { src: img.getAttribute('src'), alt: img.getAttribute('alt') || '' };
    });
    btns.forEach(function (btn, idx) {
      btn.addEventListener('click', function () { openLightbox(items, idx); });
    });
  });

  // single image modules (headers / tails)
  Array.prototype.slice.call(document.querySelectorAll('.zoomable')).forEach(function (btn) {
    var img = btn.querySelector('img');
    btn.addEventListener('click', function () {
      openLightbox([{ src: img.getAttribute('src'), alt: img.getAttribute('alt') || '' }], 0);
    });
  });

  /* ======================================================================
     Mobile navigation
     ====================================================================== */
  var navToggle = document.querySelector('.nav-toggle');
  var mobileNav = document.getElementById('mobileNav');

  function closeMobileNav() {
    if (!mobileNav) return;
    mobileNav.classList.remove('open');
    mobileNav.setAttribute('aria-hidden', 'true');
    if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', function () {
      var open = !mobileNav.classList.contains('open');
      mobileNav.classList.toggle('open', open);
      mobileNav.setAttribute('aria-hidden', open ? 'false' : 'true');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('nav-open', open);
      if (open) {
        var first = mobileNav.querySelector('a');
        if (first) first.focus();
      }
    });
    var closeBtn = mobileNav.querySelector('.mobile-nav-close');
    if (closeBtn) closeBtn.addEventListener('click', closeMobileNav);
    Array.prototype.slice.call(mobileNav.querySelectorAll('a')).forEach(function (a) {
      a.addEventListener('click', closeMobileNav);
    });
  }

  /* ======================================================================
     Back to top
     ====================================================================== */
  var toTop = document.getElementById('toTop');

  function scrollToTop() {
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      window.scrollTo(0, 0);
    }
  }

  if (toTop) {
    toTop.addEventListener('click', scrollToTop);
    var updateToTop = function () {
      toTop.classList.toggle('show', window.pageYOffset > 480);
    };
    window.addEventListener('scroll', updateToTop, { passive: true });
    updateToTop();
  }

  Array.prototype.slice.call(document.querySelectorAll('.back-to-top a')).forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      scrollToTop();
    });
  });
})();
