/**
 * Модуль інтеграції динамічних медіакомпонентів, доступності та QR-генератора (ЛР №10–12)
 * Підключається з атрибутом defer перед закриваючим тегом </body>.
 * Бібліотеки: Swiper.js v11, Fancybox v5, Typed.js v2.1, AOS.js v2.3, QRCode.js v1.0.
 */
document.addEventListener('DOMContentLoaded', () => {
  // Утиліта кастомних toast-сповіщень замість системного alert() (ЛР №12)
  function showHudToast(message, variant = 'info') {
    const existing = document.getElementById('cyber-hud-toast');
    if (existing) {
      existing.remove();
    }

    const toast = document.createElement('div');
    toast.id = 'cyber-hud-toast';
    toast.setAttribute('role', variant === 'error' ? 'alert' : 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.className = 'cyber-toast' + (variant === 'error' ? ' is-error' : '');
    toast.textContent = message;
    document.body.appendChild(toast);

    window.setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      window.setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 260);
    }, 3400);
  }

  // 1. Ініціалізація адаптивного слайдера відгуків (Swiper.js v11 + WCAG a11y)
  const reviewsSliderEl = document.querySelector('.reviews-swiper');
  if (reviewsSliderEl && typeof Swiper !== 'undefined') {
    new Swiper('.reviews-swiper', {
      loop: true,
      speed: 650,
      spaceBetween: 24,
      grabCursor: true,
      autoplay: {
        delay: 3500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      a11y: {
        enabled: true,
        prevSlideMessage: 'Попередній відгук',
        nextSlideMessage: 'Наступний відгук',
        firstSlideMessage: 'Перший відгук',
        lastSlideMessage: 'Останній відгук',
        paginationBulletMessage: 'Перейти до відгуку {{index}}',
      },
      pagination: {
        el: '.reviews-swiper-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.reviews-swiper-next',
        prevEl: '.reviews-swiper-prev',
      },
      keyboard: {
        enabled: true,
      },
      breakpoints: {
        320: {
          slidesPerView: 1,
          spaceBetween: 16,
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 24,
        },
      },
    });
  }

  // 2. Ініціалізація інтерактивної лайтбокс-галереї (Fancybox v5)
  const galleryItems = document.querySelectorAll('[data-fancybox="cyberlviv-gallery"]');
  if (galleryItems.length > 0 && typeof Fancybox !== 'undefined') {
    Fancybox.bind('[data-fancybox="cyberlviv-gallery"]', {
      Carousel: {
        Transition: 'fade',
      },
      Thumbs: {
        type: 'classic',
      },
      Images: {
        Panzoom: {
          maxScale: 3,
        },
      },
      Toolbar: {
        display: {
          left: ['infobar'],
          middle: [],
          right: ['iterateZoom', 'thumbs', 'close'],
        },
      },
    });
  }

  // 3. Ефект живого друку тексту в HUD-терміналі Hero-секції (Typed.js)
  const typedTarget = document.getElementById('typed-text');
  if (typedTarget && typeof Typed !== 'undefined') {
    new Typed('#typed-text', {
      strings: [
        'CS2 Pro Aim: вихід на Faceit Level 10 за 12 тижнів.',
        'Valorant Radiant Protocol: коучинг та Aim-телеметрія 360Hz.',
        'Dota 2 Macro & Draft Lab: системний ріст MMR без вигорання.',
        'Безкоштовний трайаут у Львові — вул. Івана Франка, 61.',
      ],
      typeSpeed: 45,
      backSpeed: 26,
      backDelay: 2000,
      loop: true,
      smartBackspace: true,
    });
  }

  // 4. Делікатна анімація появи блоків при скролі (AOS.js, без forced reflow)
  if (typeof AOS !== 'undefined') {
    window.requestAnimationFrame(() => {
      AOS.init({
        duration: 700,
        easing: 'ease-out-cubic',
        once: true,
        offset: 60,
        disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      });
    });
  }

  // 5. Відкладене завантаження фонового відео Hero після першого рендеру (Performance LCP)
  const heroVideo = document.getElementById('hero-arena-video');
  if (heroVideo && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const startHeroVideo = () => {
      heroVideo.preload = 'metadata';
      const playPromise = heroVideo.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    };

    if ('IntersectionObserver' in window) {
      const videoObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              window.setTimeout(startHeroVideo, 600);
              obs.disconnect();
            }
          });
        },
        { rootMargin: '120px' }
      );
      videoObserver.observe(heroVideo);
    } else {
      window.addEventListener('load', () => window.setTimeout(startHeroVideo, 600), { once: true });
    }
  }

  // 6. Обробка форми підписки у футері без alert()
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const emailEl = document.getElementById('newsletter-email');
      const emailVal = emailEl ? emailEl.value.trim() : '';
      if (!emailVal) {
        showHudToast('Введіть коректний email для підписки на дайджест.', 'error');
        return;
      }
      showHudToast('Дякуємо! Ви підписані на аналітичний дайджест КіберЛьвів.');
      newsletterForm.reset();
    });
  }

  // 7. Інтерактивний генератор QR-коду швидкого мобільного доступу (ЛР №12)
  const qrContainer = document.getElementById('qr-code-container');
  const qrUrlInput = document.getElementById('qr-url-input');
  const qrPresetSelect = document.getElementById('qr-preset-select');
  const qrGenerateBtn = document.getElementById('qr-generate-btn');
  const qrCopyBtn = document.getElementById('qr-copy-btn');
  const qrDownloadBtn = document.getElementById('qr-download-btn');
  const qrFallbackLink = document.getElementById('qr-fallback-link');

  if (qrContainer && typeof QRCode !== 'undefined') {
    const DEFAULT_QR_URL = 'https://cyberlviv-academy.vercel.app/';
    let qrInstance = null;

    const ensureQrImageAccessible = (targetUrl) => {
      const imgs = qrContainer.querySelectorAll('img');
      imgs.forEach((img) => {
        img.alt = 'QR-код для швидкого відкриття сторінки КіберЛьвів: ' + targetUrl;
        img.width = 176;
        img.height = 176;
      });
      const canvas = qrContainer.querySelector('canvas');
      if (canvas) {
        canvas.setAttribute('aria-label', 'QR-код посилання ' + targetUrl);
      }
    };

    const observer = new MutationObserver(() => {
      const currentUrl = (qrUrlInput && qrUrlInput.value.trim()) || DEFAULT_QR_URL;
      ensureQrImageAccessible(currentUrl);
    });
    observer.observe(qrContainer, { childList: true, subtree: true });

    const renderQr = (rawUrl, announce = false) => {
      const candidate = String(rawUrl || '').trim() || DEFAULT_QR_URL;
      let safeUrl = candidate;
      if (!/^https?:\/\//i.test(safeUrl)) {
        safeUrl = 'https://' + safeUrl;
      }

      if (qrFallbackLink) {
        qrFallbackLink.href = safeUrl;
        qrFallbackLink.textContent = safeUrl;
      }

      if (!qrInstance) {
        qrContainer.textContent = '';
        qrInstance = new QRCode(qrContainer, {
          text: safeUrl,
          width: 176,
          height: 176,
          colorDark: '#0a0a0c',
          colorLight: '#ffffff',
          correctLevel: QRCode.CorrectLevel.H,
        });
      } else {
        qrInstance.clear();
        qrInstance.makeCode(safeUrl);
      }

      ensureQrImageAccessible(safeUrl);
      window.setTimeout(() => ensureQrImageAccessible(safeUrl), 50);

      if (announce) {
        showHudToast('QR-код оновлено (рівень корекції H — 30% відновлення).');
      }
    };

    renderQr(qrUrlInput ? qrUrlInput.value : DEFAULT_QR_URL, false);

    if (qrPresetSelect && qrUrlInput) {
      qrPresetSelect.addEventListener('change', () => {
        qrUrlInput.value = qrPresetSelect.value;
        renderQr(qrUrlInput.value, true);
      });
    }

    if (qrGenerateBtn && qrUrlInput) {
      qrGenerateBtn.addEventListener('click', () => {
        const val = qrUrlInput.value.trim();
        if (!val) {
          showHudToast('Введіть URL-адресу або текст для генерації QR-коду.', 'error');
          qrUrlInput.focus();
          return;
        }
        renderQr(val, true);
      });
    }

    if (qrCopyBtn && qrUrlInput) {
      qrCopyBtn.addEventListener('click', async () => {
        const textToCopy = qrUrlInput.value.trim() || DEFAULT_QR_URL;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(textToCopy);
            showHudToast('Посилання скопійовано: ' + textToCopy);
          } else {
            qrUrlInput.select();
            document.execCommand('copy');
            showHudToast('Посилання скопійовано у буфер обміну.');
          }
        } catch (_err) {
          showHudToast('Не вдалося скопіювати автоматично — скопіюйте посилання поруч із QR-кодом.', 'error');
        }
      });
    }

    if (qrDownloadBtn) {
      qrDownloadBtn.addEventListener('click', () => {
        const canvas = qrContainer.querySelector('canvas');
        const img = qrContainer.querySelector('img');
        let dataUrl = '';
        if (canvas && typeof canvas.toDataURL === 'function') {
          dataUrl = canvas.toDataURL('image/png');
        } else if (img && img.src) {
          dataUrl = img.src;
        }
        if (!dataUrl) {
          showHudToast('Спочатку згенеруйте QR-код.', 'error');
          return;
        }
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = 'cyberlviv-qr.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showHudToast('PNG-файл QR-коду збережено.');
      });
    }
  }
});
