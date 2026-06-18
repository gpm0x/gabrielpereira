(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {

    // ── 1. Scroll Progress Bar ──────────────────────────
    var bar = document.getElementById('scrollProgressBar');
    if (bar) {
      window.addEventListener('scroll', function () {
        var scrolled = window.scrollY || document.documentElement.scrollTop;
        var total    = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (total > 0 ? (scrolled / total * 100) : 0).toFixed(2) + '%';
      }, { passive: true });
    }

    // ── 2. Active Nav Link via IntersectionObserver ─────
    var navLinks = document.querySelectorAll('.premium-nav-link[data-section]');
    if (navLinks.length && 'IntersectionObserver' in window) {
      var sectionMap = {};
      navLinks.forEach(function (link) {
        var el = document.getElementById(link.dataset.section);
        if (el) sectionMap[link.dataset.section] = { el: el, link: link };
      });

      var activeLink = null;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var key = entry.target.id;
          var item = sectionMap[key];
          if (!item) return;
          if (entry.isIntersecting) {
            if (activeLink) activeLink.classList.remove('is-active');
            activeLink = item.link;
            activeLink.classList.add('is-active');
          }
        });
      }, { threshold: 0.25, rootMargin: '-80px 0px -40% 0px' });

      Object.values(sectionMap).forEach(function (s) { io.observe(s.el); });
    }

    // ── 3. Portfolio Slide Counter ──────────────────────
    var counterEl   = document.getElementById('pfCounterCurrent');
    var fillEl      = document.getElementById('pfProgressFill');
    var totalEl     = document.getElementById('pfCounterTotal');
    var bullets     = document.querySelectorAll('.pf-bullet');
    var totalSlides = bullets.length;

    if (totalEl) totalEl.textContent = String(totalSlides).padStart(2, '0');

    function updateCounter(idx) {
      if (!counterEl) return;
      counterEl.classList.remove('pop');
      void counterEl.offsetWidth; // reflow to restart animation
      counterEl.textContent = String(idx + 1).padStart(2, '0');
      counterEl.classList.add('pop');
      if (fillEl && totalSlides > 0) {
        fillEl.style.width = ((idx + 1) / totalSlides * 100).toFixed(2) + '%';
      }
    }

    // MutationObserver watches bullet active state
    if (bullets.length && 'MutationObserver' in window) {
      var bulletsObserver = new MutationObserver(function (mutations) {
        mutations.forEach(function (m) {
          if (m.type === 'attributes' && m.attributeName === 'class') {
            var target = m.target;
            if (target.classList.contains('active')) {
              updateCounter(parseInt(target.dataset.index) || 0);
            }
          }
        });
      });
      bullets.forEach(function (b) {
        bulletsObserver.observe(b, { attributes: true, attributeFilter: ['class'] });
      });
    }

    // ── 4. Stats Animated Counter ──────────────────────
    var statValues = document.querySelectorAll('.stat-value[data-count]');
    if (statValues.length && 'IntersectionObserver' in window) {
      var statsIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var target = parseInt(el.dataset.count) || 0;
          var suffix = el.dataset.suffix || '';
          var prefix = el.dataset.prefix || '';
          var duration = 1400;
          var startTime = null;

          function step(ts) {
            if (!startTime) startTime = ts;
            var progress = Math.min((ts - startTime) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3);
            var current = Math.round(target * eased);
            el.textContent = prefix + current + suffix;
            if (progress < 1) requestAnimationFrame(step);
          }

          requestAnimationFrame(step);
          statsIO.unobserve(el);
        });
      }, { threshold: 0.55 });

      statValues.forEach(function (el) { statsIO.observe(el); });
    }

    // ── 5. Service Cards – Stagger Entrance ────────────
    var serviceCards = document.querySelectorAll('.axil-service');
    if (serviceCards.length && 'IntersectionObserver' in window) {
      var triggered = false;
      var cardsIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !triggered) {
            triggered = true;
            serviceCards.forEach(function (card, i) {
              setTimeout(function () {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
              }, i * 70);
            });
            cardsIO.disconnect();
          }
        });
      }, { threshold: 0.12 });

      serviceCards.forEach(function (card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(24px)';
        card.style.transition = 'opacity 0.55s cubic-bezier(0.22,1,0.36,1), transform 0.55s cubic-bezier(0.22,1,0.36,1)';
      });

      if (serviceCards[0]) cardsIO.observe(serviceCards[0]);
    }

  });

})();
