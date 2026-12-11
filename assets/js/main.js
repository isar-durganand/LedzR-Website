/* LedzR Website Interactions — Theme Sync, Scroll Reveal, Phone Showcase, Quick Shake Demo, Gallery Filter, Lightbox & Mailto */

(function () {
  const STORAGE_KEY = 'ledzr_site_theme';
  const root = document.documentElement;

  // 1. Theme Persistence (defaults to Light to match LedzR Android app default)
  const savedTheme = localStorage.getItem(STORAGE_KEY) || 'light';
  root.setAttribute('data-theme', savedTheme);

  function updateThemeIcons(theme) {
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      const sun = btn.querySelector('.icon-sun');
      const moon = btn.querySelector('.icon-moon');
      if (sun && moon) {
        sun.style.display = theme === 'dark' ? 'block' : 'none';
        moon.style.display = theme === 'dark' ? 'none' : 'block';
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    updateThemeIcons(root.getAttribute('data-theme'));

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem(STORAGE_KEY, next);
        updateThemeIcons(next);
      });
    });

    // Toast Utility
    const toastEl = document.querySelector('[data-toast]');
    let toastTimer = null;
    function showToast(msg) {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.classList.add('show');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
    }

    // 2. Sticky Header Shadow & Scroll Progress Bar
    const header = document.querySelector('.site-header');
    const progressBar = document.querySelector('.scroll-progress');
    const onScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle('scrolled', y > 12);
      if (progressBar) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progressBar.style.width = max > 0 ? `${Math.min(100, (y / max) * 100)}%` : '0%';
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // 3. Mobile Navigation Drawer
    const menuBtn = document.querySelector('[data-menu-toggle]');
    const drawer = document.querySelector('[data-mobile-drawer]');
    if (menuBtn && drawer) {
      const closeDrawer = () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      };
      menuBtn.addEventListener('click', () => {
        const open = drawer.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
      });
      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeDrawer);
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
      });
      window.addEventListener('resize', () => {
        if (window.innerWidth > 1040 && drawer.classList.contains('open')) closeDrawer();
      });
    }

    // 4. Scroll Reveal Choreography
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && reveals.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
      );
      reveals.forEach((el) => observer.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('visible'));
    }

    // 5. Interactive Hero Phone Screen Switcher + Subtle 3D Pointer Tilt
    const phoneFrame = document.querySelector('[data-phone-stage]');
    const screenImgs = document.querySelectorAll('[data-phone-screen]');
    const screenTabs = document.querySelectorAll('[data-screen-tab]');
    let activeScreenIdx = 0;
    let autoCycleTimer = null;

    function selectScreen(index) {
      activeScreenIdx = index;
      screenImgs.forEach((img, i) => img.classList.toggle('is-active', i === index));
      screenTabs.forEach((tab, i) => {
        tab.classList.toggle('active', i === index);
        tab.setAttribute('aria-selected', String(i === index));
      });
    }

    if (screenTabs.length > 0 && screenImgs.length > 0) {
      screenTabs.forEach((tab, i) => {
        tab.addEventListener('click', () => {
          selectScreen(i);
          if (autoCycleTimer) clearInterval(autoCycleTimer);
        });
      });

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reducedMotion) {
        autoCycleTimer = setInterval(() => {
          selectScreen((activeScreenIdx + 1) % screenImgs.length);
        }, 4600);
      }
    }

    if (phoneFrame && window.matchMedia('(pointer: fine)').matches) {
      phoneFrame.addEventListener('mousemove', (e) => {
        const rect = phoneFrame.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        phoneFrame.style.transform = `rotateY(${x * 11}deg) rotateX(${-y * 9}deg)`;
      });
      phoneFrame.addEventListener('mouseleave', () => {
        phoneFrame.style.transform = 'rotateY(0deg) rotateX(0deg)';
      });
    }

    // 6. Quick Shake Spotlight Interactive Double-Shake Demo
    const shakeTrigger = document.querySelector('[data-simulate-shake]');
    const shakeWrap = document.querySelector('[data-shake-wrap]');
    if (shakeTrigger && shakeWrap) {
      shakeTrigger.addEventListener('click', () => {
        shakeWrap.classList.remove('is-shaking');
        void shakeWrap.offsetWidth;
        shakeWrap.classList.add('is-shaking');
        showToast('Double-shake detected — Quick Cash Out ready over any screen.');
      });
    }

    // 7. Vault & Security Split Band Screen Switcher
    const vaultTabs = document.querySelectorAll('[data-vault-tab]');
    const vaultScreens = document.querySelectorAll('[data-vault-screen]');
    if (vaultTabs.length > 0 && vaultScreens.length > 0) {
      vaultTabs.forEach((tab, i) => {
        tab.addEventListener('click', () => {
          vaultTabs.forEach((t, idx) => {
            t.classList.toggle('active', idx === i);
            t.setAttribute('aria-selected', String(idx === i));
          });
          vaultScreens.forEach((img, idx) => img.classList.toggle('is-active', idx === i));
        });
      });
    }

    // 8. 12-Screenshot Interactive Carousel & Category Filter Tabs
    const galleryTabs = document.querySelectorAll('[data-gallery-filter]');
    const galleryCards = document.querySelectorAll('[data-gallery-cat]');
    const carouselViewport = document.querySelector('[data-carousel-viewport]');
    const carouselTrack = document.querySelector('[data-carousel-track]');
    const carouselDotsWrap = document.querySelector('[data-carousel-dots]');
    const carouselCounter = document.querySelector('[data-carousel-counter]');
    const carouselPrevBtns = document.querySelectorAll('[data-carousel-prev]');
    const carouselNextBtns = document.querySelectorAll('[data-carousel-next]');
    let suppressShotClickUntil = 0;

    function getVisibleSlides() {
      return Array.from(galleryCards).filter((card) => card.style.display !== 'none');
    }

    function getSlideStep() {
      const visible = getVisibleSlides();
      if (!visible.length) return 300;
      const trackStyle = carouselTrack ? window.getComputedStyle(carouselTrack) : null;
      const gap = trackStyle ? parseFloat(trackStyle.columnGap || trackStyle.gap || '20') || 20 : 20;
      return visible[0].getBoundingClientRect().width + gap;
    }

    function getActiveSlideIndex() {
      if (!carouselViewport) return 0;
      const visible = getVisibleSlides();
      if (!visible.length) return 0;
      const viewportRect = carouselViewport.getBoundingClientRect();
      const targetCenter = window.innerWidth <= 760
        ? viewportRect.left + viewportRect.width / 2
        : viewportRect.left + visible[0].getBoundingClientRect().width / 2 + 12;

      let bestIdx = 0;
      let bestDist = Infinity;
      visible.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        const center = rect.left + rect.width / 2;
        const dist = Math.abs(center - targetCenter);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      return bestIdx;
    }

    function syncCarouselUI() {
      if (!carouselViewport) return;
      const visible = getVisibleSlides();
      const total = visible.length;
      const activeIdx = getActiveSlideIndex();

      if (carouselCounter) {
        const pad = (n) => String(n).padStart(2, '0');
        carouselCounter.textContent = total ? `${pad(activeIdx + 1)} / ${pad(total)}` : '00 / 00';
      }

      if (carouselDotsWrap) {
        carouselDotsWrap.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
          const isActive = idx === activeIdx;
          dot.classList.toggle('active', isActive);
          dot.setAttribute('aria-selected', String(isActive));
        });
      }

      const maxScroll = Math.max(0, carouselViewport.scrollWidth - carouselViewport.clientWidth);
      const atStart = carouselViewport.scrollLeft <= 4;
      const atEnd = carouselViewport.scrollLeft >= maxScroll - 4;
      carouselPrevBtns.forEach((btn) => { btn.disabled = atStart; });
      carouselNextBtns.forEach((btn) => { btn.disabled = atEnd || maxScroll <= 4; });
    }

    function buildCarouselDots() {
      if (!carouselDotsWrap) return;
      const visible = getVisibleSlides();
      carouselDotsWrap.innerHTML = '';
      visible.forEach((card, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot' + (idx === 0 ? ' active' : '');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-selected', String(idx === 0));
        const title = card.getAttribute('data-shot-title') || `Slide ${idx + 1}`;
        dot.setAttribute('aria-label', `Go to ${title}`);
        dot.addEventListener('click', () => {
          if (!carouselViewport) return;
          const step = getSlideStep();
          carouselViewport.scrollTo({ left: idx * step, behavior: 'smooth' });
        });
        carouselDotsWrap.appendChild(dot);
      });
      syncCarouselUI();
    }

    if (carouselViewport) {
      let scrollRaf = null;
      carouselViewport.addEventListener('scroll', () => {
        if (scrollRaf) cancelAnimationFrame(scrollRaf);
        scrollRaf = requestAnimationFrame(syncCarouselUI);
      }, { passive: true });

      window.addEventListener('resize', () => {
        requestAnimationFrame(syncCarouselUI);
      });

      carouselPrevBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          carouselViewport.scrollBy({ left: -getSlideStep(), behavior: 'smooth' });
        });
      });

      carouselNextBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          carouselViewport.scrollBy({ left: getSlideStep(), behavior: 'smooth' });
        });
      });

      carouselViewport.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          carouselViewport.scrollBy({ left: getSlideStep(), behavior: 'smooth' });
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          carouselViewport.scrollBy({ left: -getSlideStep(), behavior: 'smooth' });
        }
      });

      // Desktop pointer drag-to-scroll
      let isPointerDown = false;
      let startX = 0;
      let startScroll = 0;
      let moved = false;

      carouselViewport.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return;
        isPointerDown = true;
        moved = false;
        startX = e.pageX;
        startScroll = carouselViewport.scrollLeft;
        carouselViewport.classList.add('is-dragging');
      });

      window.addEventListener('mousemove', (e) => {
        if (!isPointerDown) return;
        const dx = e.pageX - startX;
        if (Math.abs(dx) > 6) moved = true;
        carouselViewport.scrollLeft = startScroll - dx;
      });

      window.addEventListener('mouseup', () => {
        if (!isPointerDown) return;
        isPointerDown = false;
        carouselViewport.classList.remove('is-dragging');
        if (moved) suppressShotClickUntil = Date.now() + 180;
      });

      buildCarouselDots();
    }

    if (galleryTabs.length > 0 && galleryCards.length > 0) {
      galleryTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          const target = tab.getAttribute('data-gallery-filter');
          galleryTabs.forEach((t) => {
            const active = t === tab;
            t.classList.toggle('active', active);
            t.setAttribute('aria-selected', String(active));
          });
          galleryCards.forEach((card) => {
            const cats = (card.getAttribute('data-gallery-cat') || '').split(' ');
            const matches = target === 'all' || cats.includes(target);
            card.style.display = matches ? '' : 'none';
          });
          if (carouselViewport) {
            carouselViewport.scrollTo({ left: 0, behavior: 'auto' });
            buildCarouselDots();
          }
        });
      });
    }

    // 9. Screenshot Lightbox Modal with Prev/Next Navigation
    const lightbox = document.querySelector('[data-lightbox]');
    const lightboxImg = document.querySelector('[data-lightbox-img]');
    const lightboxCaption = document.querySelector('[data-lightbox-caption]');
    const lightboxPrev = document.querySelector('[data-lightbox-prev]');
    const lightboxNext = document.querySelector('[data-lightbox-next]');
    let currentGallery = [];
    let currentLightboxIdx = 0;

    function renderLightboxAt(idx) {
      if (!currentGallery.length || !lightboxImg) return;
      currentLightboxIdx = (idx + currentGallery.length) % currentGallery.length;
      const card = currentGallery[currentLightboxIdx];
      lightboxImg.src = card.getAttribute('data-shot-src');
      lightboxImg.alt = card.getAttribute('data-shot-title') || 'LedzR Screenshot';
      if (lightboxCaption) {
        const countLabel = `(${currentLightboxIdx + 1}/${currentGallery.length}) `;
        lightboxCaption.textContent = countLabel + (card.getAttribute('data-shot-caption') || '');
      }
    }

    const closeLightbox = () => {
      if (!lightbox) return;
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    };

    if (lightbox && lightboxImg) {
      document.querySelectorAll('[data-shot-src]').forEach((card) => {
        card.addEventListener('click', () => {
          if (Date.now() < suppressShotClickUntil) return;
          currentGallery = Array.from(document.querySelectorAll('[data-shot-src]')).filter(
            (el) => el.style.display !== 'none'
          );
          const idx = currentGallery.indexOf(card);
          renderLightboxAt(idx >= 0 ? idx : 0);
          lightbox.classList.add('open');
          document.body.style.overflow = 'hidden';
        });
      });

      if (lightboxPrev) {
        lightboxPrev.addEventListener('click', (e) => {
          e.stopPropagation();
          renderLightboxAt(currentLightboxIdx - 1);
        });
      }
      if (lightboxNext) {
        lightboxNext.addEventListener('click', (e) => {
          e.stopPropagation();
          renderLightboxAt(currentLightboxIdx + 1);
        });
      }

      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
      });
      document.querySelectorAll('[data-lightbox-close]').forEach((b) => {
        b.addEventListener('click', closeLightbox);
      });
      document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') renderLightboxAt(currentLightboxIdx - 1);
        if (e.key === 'ArrowRight') renderLightboxAt(currentLightboxIdx + 1);
      });
    }

    // 10. FAQ Accordion
    document.querySelectorAll('.faq-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.faq-item');
        const body = item.querySelector('.faq-body');
        const isOpen = item.classList.toggle('open');
        trigger.setAttribute('aria-expanded', String(isOpen));
        body.style.maxHeight = isOpen ? `${body.scrollHeight}px` : '0px';
      });
    });

    // 11. Copy Utility (Email / SHA-256)
    document.querySelectorAll('[data-copy-text]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.getAttribute('data-copy-text');
        const label = btn.getAttribute('data-copy-label') || value;
        try {
          await navigator.clipboard.writeText(value);
          showToast(`Copied ${label}`);
        } catch {
          showToast(label);
        }
      });
    });

    // 12. Contact Page Mailto Composer
    const contactForm = document.querySelector('[data-contact-form]');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (contactForm.querySelector('#contact-name')?.value || '').trim();
        const topic = (contactForm.querySelector('#contact-topic')?.value || 'General Support').trim();
        const message = (contactForm.querySelector('#contact-message')?.value || '').trim();
        if (!message) {
          showToast('Please enter a short message before sending.');
          return;
        }
        const subject = encodeURIComponent(`[LedzR] ${topic}${name ? ` — from ${name}` : ''}`);
        const body = encodeURIComponent(
          `Name: ${name || 'Not provided'}\nTopic: ${topic}\nApp: LedzR for Android\n\n${message}`
        );
        window.location.href = `mailto:isardurganand@gmail.com?subject=${subject}&body=${body}`;
        showToast('Opening your email app with your message pre-filled.');
      });
    }

    // 13. Feature Category Filter Tabs (features.html)
    const filterTabs = document.querySelectorAll('[data-feature-filter]');
    const featureCards = document.querySelectorAll('[data-feature-category]');
    if (filterTabs.length > 0 && featureCards.length > 0) {
      filterTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          const target = tab.getAttribute('data-feature-filter');
          filterTabs.forEach((t) => t.classList.toggle('active', t === tab));
          featureCards.forEach((card) => {
            const matches = target === 'all' || card.getAttribute('data-feature-category') === target;
            card.style.display = matches ? '' : 'none';
          });
        });
      });
    }
  });
})();
