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

    // 4. Scroll Reveal Choreography (with viewport & scroll fallback so tall mobile blocks never stay hidden)
    const reveals = Array.from(document.querySelectorAll('.reveal'));
    const revealVisibleInViewport = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      reveals.forEach((el) => {
        if (el.classList.contains('visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh + 60) {
          el.classList.add('visible');
        }
      });
    };

    if ('IntersectionObserver' in window && reveals.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight + 60) {
              entry.target.classList.add('visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: '60px 0px 60px 0px' }
      );
      reveals.forEach((el) => observer.observe(el));
      revealVisibleInViewport();
      window.addEventListener('load', revealVisibleInViewport, { passive: true });
      window.addEventListener('scroll', revealVisibleInViewport, { passive: true });
      window.addEventListener('resize', revealVisibleInViewport, { passive: true });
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

    // 8. 12-Screenshot Symmetry-Style 3-Up Coverflow Carousel & Category Filters
    const galleryTabs = document.querySelectorAll('[data-gallery-filter]');
    const galleryCards = document.querySelectorAll('[data-gallery-cat]');
    const carouselViewport = document.querySelector('[data-carousel-viewport]');
    const carouselDotsWrap = document.querySelector('[data-carousel-dots]');
    const carouselCounter = document.querySelector('[data-carousel-counter]');
    const carouselPrevBtns = document.querySelectorAll('[data-carousel-prev]');
    const carouselNextBtns = document.querySelectorAll('[data-carousel-next]');
    const carouselTextWrap = document.querySelector('[data-carousel-text]');
    const carouselTagEl = document.querySelector('[data-carousel-tag]');
    const carouselTitleEl = document.querySelector('[data-carousel-title]');
    const carouselDescEl = document.querySelector('[data-carousel-desc]');
    let activeSlideIdx = 0;
    let suppressShotClickUntil = 0;
    let textAnimTimer = null;
    const prevDiffMap = new WeakMap();

    function getVisibleSlides() {
      return Array.from(galleryCards).filter((card) => !card.hidden);
    }

    function computeCircularOffset(index, active, total) {
      let diff = index - active;
      const half = Math.floor(total / 2);
      if (diff > half) diff -= total;
      if (diff < -half) diff += total;
      return diff;
    }

    function updateCaptionText(card, direction) {
      if (!card || !carouselTitleEl || !carouselDescEl) return;
      const tag = card.getAttribute('data-shot-tag') || '';
      const title = card.getAttribute('data-shot-title') || '';
      const desc = card.getAttribute('data-shot-desc') || '';
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const applyText = () => {
        if (carouselTagEl) carouselTagEl.textContent = tag;
        carouselTitleEl.textContent = title;
        carouselDescEl.textContent = desc;
      };

      if (!carouselTextWrap || direction === 0 || reducedMotion) {
        applyText();
        return;
      }

      if (textAnimTimer) clearTimeout(textAnimTimer);
      carouselTextWrap.classList.remove(
        'is-leaving-up',
        'is-leaving-down',
        'is-entering-from-bottom',
        'is-entering-from-top'
      );
      carouselTextWrap.classList.add(direction > 0 ? 'is-leaving-up' : 'is-leaving-down');

      textAnimTimer = setTimeout(() => {
        applyText();
        carouselTextWrap.classList.remove('is-leaving-up', 'is-leaving-down');
        carouselTextWrap.classList.add(direction > 0 ? 'is-entering-from-bottom' : 'is-entering-from-top');
        void carouselTextWrap.offsetWidth;
        requestAnimationFrame(() => {
          carouselTextWrap.classList.remove('is-entering-from-bottom', 'is-entering-from-top');
        });
      }, 170);
    }

    function renderCoverflow(direction = 0, immediate = false) {
      const visible = getVisibleSlides();
      const total = visible.length;

      galleryCards.forEach((card) => {
        if (card.hidden) {
          card.setAttribute('data-pos', 'hidden');
          card.setAttribute('aria-hidden', 'true');
          prevDiffMap.delete(card);
        }
      });

      if (!total) return;
      activeSlideIdx = ((activeSlideIdx % total) + total) % total;

      visible.forEach((card, idx) => {
        let diff = computeCircularOffset(idx, activeSlideIdx, total);
        if (total % 2 === 0 && Math.abs(diff) === total / 2) {
          diff = direction >= 0 ? -(total / 2) : (total / 2);
        }
        const prevDiff = prevDiffMap.get(card);

        let pos = 'hidden';
        if (diff === 0) pos = 'center';
        else if (diff === -1) pos = 'left';
        else if (diff === 1) pos = 'right';
        else if (diff === -2) pos = 'far-left';
        else if (diff === 2) pos = 'far-right';

        // If an off-stage card is entering at +/-1 from the opposite side (e.g. N=4), pre-stage it silently at +/-2
        const enteringOpposite =
          prevDiff !== undefined &&
          Math.abs(prevDiff) >= 2 &&
          (diff === 1 || diff === -1) &&
          Math.sign(prevDiff) !== Math.sign(diff);

        if (enteringOpposite) {
          card.classList.add('no-transition');
          card.setAttribute('data-pos', diff === 1 ? 'far-right' : 'far-left');
          void card.offsetWidth;
          card.classList.remove('no-transition');
        }

        // Avoid flying across the stage when wrapping at the far back
        const wrappedBack = !enteringOpposite && prevDiff !== undefined && Math.abs(diff - prevDiff) > 2;
        if (immediate || wrappedBack) {
          card.classList.add('no-transition');
        }

        card.setAttribute('data-pos', pos);
        card.setAttribute('aria-hidden', String(pos !== 'center' && pos !== 'left' && pos !== 'right'));
        prevDiffMap.set(card, diff);

        if (immediate || wrappedBack) {
          void card.offsetWidth;
          card.classList.remove('no-transition');
        }
      });

      const activeCard = visible[activeSlideIdx];
      updateCaptionText(activeCard, direction);

      if (carouselCounter) {
        const pad = (n) => String(n).padStart(2, '0');
        carouselCounter.textContent = `${pad(activeSlideIdx + 1)} / ${pad(total)}`;
      }

      if (carouselDotsWrap) {
        carouselDotsWrap.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
          const isActive = idx === activeSlideIdx;
          dot.classList.toggle('active', isActive);
          dot.setAttribute('aria-selected', String(isActive));
        });
      }
    }

    function stepCarousel(delta) {
      const visible = getVisibleSlides();
      if (visible.length <= 1) return;
      activeSlideIdx = ((activeSlideIdx + delta) % visible.length + visible.length) % visible.length;
      renderCoverflow(delta, false);
    }

    function buildCarouselDots() {
      if (!carouselDotsWrap) return;
      const visible = getVisibleSlides();
      carouselDotsWrap.innerHTML = '';
      visible.forEach((card, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot' + (idx === activeSlideIdx ? ' active' : '');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-selected', String(idx === activeSlideIdx));
        const title = card.getAttribute('data-shot-title') || `Slide ${idx + 1}`;
        dot.setAttribute('aria-label', `View ${title}`);
        dot.addEventListener('click', () => {
          if (idx === activeSlideIdx) return;
          const dir = computeCircularOffset(idx, activeSlideIdx, visible.length) >= 0 ? 1 : -1;
          activeSlideIdx = idx;
          renderCoverflow(dir, false);
        });
        carouselDotsWrap.appendChild(dot);
      });
    }

    if (carouselViewport && galleryCards.length > 0) {
      carouselPrevBtns.forEach((btn) => {
        btn.addEventListener('click', () => stepCarousel(-1));
      });

      carouselNextBtns.forEach((btn) => {
        btn.addEventListener('click', () => stepCarousel(1));
      });

      carouselViewport.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepCarousel(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepCarousel(-1);
        }
      });

      // Touch & mouse swipe support on coverflow stage
      let swipeStartX = 0;
      let swipeStartY = 0;
      let swipeActive = false;

      carouselViewport.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        swipeStartX = e.clientX;
        swipeStartY = e.clientY;
        swipeActive = true;
      });

      carouselViewport.addEventListener('pointerup', (e) => {
        if (!swipeActive) return;
        swipeActive = false;
        const dx = e.clientX - swipeStartX;
        const dy = e.clientY - swipeStartY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          suppressShotClickUntil = Date.now() + 220;
          stepCarousel(dx < 0 ? 1 : -1);
        }
      });

      carouselViewport.addEventListener('pointercancel', () => {
        swipeActive = false;
      });

      buildCarouselDots();
      renderCoverflow(0, true);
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
            card.hidden = !matches;
          });
          activeSlideIdx = 0;
          buildCarouselDots();
          renderCoverflow(0, true);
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
          if (card.classList.contains('coverflow-card')) {
            const pos = card.getAttribute('data-pos');
            if (pos === 'left') {
              stepCarousel(-1);
              return;
            }
            if (pos === 'right') {
              stepCarousel(1);
              return;
            }
            if (pos !== 'center') return;
          }
          currentGallery = Array.from(document.querySelectorAll('[data-shot-src]')).filter(
            (el) => !el.hidden && el.style.display !== 'none'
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
