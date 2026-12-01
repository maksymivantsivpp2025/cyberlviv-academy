/**
 * Модуль інтеграції динамічних медіакомпонентів та Vanilla JS-бібліотек (ЛР №10)
 * Підключається після CDN-скриптів перед закриваючим тегом </body>.
 * Бібліотеки: Swiper.js v11, Fancybox v5, Typed.js v2.1, AOS.js v2.3.
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Ініціалізація адаптивного слайдера відгуків (Swiper.js v11)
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

  // 4. Делікатна анімація появи блоків при скролі (AOS.js)
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    });
  }
});
