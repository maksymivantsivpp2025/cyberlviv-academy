# Кіберспортивна академія «КіберЛьвів» (Cyber-Athletic HUD)

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-00f0ff?style=for-the-badge&logo=github)](https://maksymivantsivpp2025.github.io/cyberlviv-academy/) [![Netlify Status](https://img.shields.io/badge/Netlify-Deployed-d91a52?style=for-the-badge&logo=netlify)](https://cyberlviv-lab6.netlify.app/) [![Vercel](https://img.shields.io/badge/Vercel-Live-000000?style=for-the-badge&logo=vercel)](https://cyberlviv-academy.vercel.app/)

Офіційний адаптивний лендинг кіберспортивної академії **«КіберЛьвів»** з інтегрованим калькулятором аналізу ігрового часу, розрахунком плану тренувань, оперативними інформерами арени, адаптивною формою зворотного зв'язку та динамічними медіакомпонентами на базі **Vanilla JS** бібліотек.

Проєкт розроблено в межах дисципліни **«Технології веброзробки та дизайну»** (Лабораторні роботи №1–12) у Національному університеті «Львівська політехніка» (Кафедра САП).

![Прев'ю кіберарени КіберЛьвів](assets/images/hero-arena.webp)

---

## Про проєкт та бізнес-задачу

Вебсайт вирішує проблему хаотичного ігрового режиму підлітків та молоді (12–19 років), перетворюючи аматорський геймінг у дисциплінах **CS2**, **Valorant** та **Dota 2** на структурований тренувальний процес із контролем здоров'я, постави, зору та режиму сну.

### Ключові можливості:
- **Cyber-Athletic HUD Дизайн-система:** темна кіберспортивна палітра (`#0a0a0c`, `#d91a52`, `#00f0ff`) із високим контрастом за стандартом доступності **WCAG 2.2 AA**.
- **Калькулятор ігрового часу, плану тренувань та вартості пакета (`#calculator`, ЛР №11):**
  - Інтерактивний Vanilla JS модуль (`js/widget.js`) із миттєвим перерахунком вартості місячного курсу, добового розподілу годин (Aim, праки, VOD, перерви) та індексу готовності реакції на базі 6 параметрів (`text`, `select`, `number`, `range`, `radio`, `checkbox`);
  - Повне **захисне програмування (Defensive Programming)** на 3 рівнях: HTML5-обмеження (`type="number"`, `min="1"`, `max="16"`, `required`), JavaScript-валідація та нормалізація Edge Cases (порожнє поле, `0`, від'ємні значення, переповнення / `Infinity`, дробові числа, невалідний `select`, `null`-гварди DOM) та XSS-захист через безпечне виведення `.textContent`;
  - Повна ізоляція коду через IIFE + `'use strict'` (0 глобальних змінних у `window`, 0 помилок у Chrome DevTools Console).
- **Мультимедійні інтеграції (Embedding):**
  - Нативне HTML5-відео (`<video>` WebM/MP4) у Hero-секції;
  - Адаптивний плеєр YouTube (`<iframe>` з `aspect-ratio: 16 / 9` та `loading="lazy"`);
  - Інтерактивна карта Google Maps локації буткемпу (м. Львів, вул. Івана Франка, 61).
- **Динамічний сайдбар інформерів (`<aside>`):**
  - Точний час у Львові (`Intl.DateTimeFormat`, часовий пояс `Europe/Kyiv`) та статус роботи арени;
  - Погода в реальному часі для Львова та Києва через **Open-Meteo API**;
  - Інтерактивний конвертер валют (`UAH / USD / EUR / PLN`) для розрахунку вартості навчання та турнірних призових.
- **Адаптивна форма зворотного зв'язку та клієнтська валідація (ЛР №9):**
  - Семантична верстка форми (`<form>`, `<label for>`, `<input>`, `<select>`, `<textarea>`, `<button>`) з підтримкою **WCAG 2.2 AA** (`aria-describedby`, `aria-invalid`, `role="alert"`);
  - 4 візуальні UI-стани кожного поля (`Normal`, `Focus`, `Error`, `Success`);
  - Перевірка регулярними виразами (`REGEX_EMAIL`, `REGEX_PHONE = /^\+380\d{9}$/`, `REGEX_NAME`) та UX-обробка граничних випадків (Edge Cases);
  - Кастомне доступне модальне вікно (`role="dialog"`, `aria-modal="true"`) з закриттям через кнопку, клік по оверлею та клавішу `Escape`.
- **Динамічні медіакомпоненти та Vanilla JS-бібліотеки через CDN (ЛР №10):**
  - **Swiper.js v11:** адаптивний слайдер відгуків (`#reviews`, 6 слайдів) із циклічністю `loop`, автопрокруткою з `pauseOnMouseEnter`, навігацією та брейкпоінтами (`320px` → 1, `768px` → 2, `1024px` → 3 слайди);
  - **Fancybox v5:** інтерактивна лайтбокс-галерея (`#gallery`) з графічними UI-активами ЛР №3 (`data-fancybox="cyberlviv-gallery"`), ефектом переходу `fade`, мініатюрами та зумом `Panzoom` (до `3x`);
  - **Typed.js v2.1 & AOS.js v2.3:** ефект живого друку тексту в HUD-терміналі Hero-секції та делікатна поява блоків при скролі (із підтримкою `prefers-reduced-motion`).
- **Аудит продуктивності, доступність (a11y), SEO та QR-шеринг (ЛР №12):**
  - Заміна рендер-блокуючого CDN-скрипта Tailwind JIT на попередньо зкомпільований і мініфікований CSS-бандл (`css/tailwind.min.css`, ~38 КБ);
  - Конвертація всіх растрових зображень Hero та галереї у формат **WebP** (-88.7% ваги), додавання явних атрибутів `width`/`height` та відкладеного запуску `<video>` через `IntersectionObserver`;
  - Усунення зсуву макета (`CLS → 0.001`), виправлення ARIA-ролей слайдера/рейтингів, видимий `:focus-visible`, тач-цілі `≥ 48×48px`;
  - Повноцінне технічне SEO (`robots.txt`, `sitemap.xml`, `canonical`, оновлені Open Graph теги);
  - Інтерактивний генератор QR-кодів швидкого доступу зі смартфона (`#qr-share`, рівень корекції `H` — 30%, експорт у PNG, toast-сповіщення без `alert()` та текстовий дублікат посилання).

---

## Стек технологій

- **Розмітка:** Семантичний HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<form>`, `<footer>`)
- **Стилізація:** Tailwind CSS (Utility-First) + кастомні CSS3-змінні (`:root`) та захист від FOUC у `css/style.css`
- **Скрипти:** Нативний JavaScript (ES6+, RegEx, Fetch API, DOM API, Defensive Programming) у `js/widget.js`, `js/plugins.js`, `assets/js/validation.js` та `js/widgets.js`
- **JS-бібліотеки (CDN jsDelivr):** Swiper.js v11, Fancybox v5, Typed.js v2.1, AOS.js v2.3
- **Іконки та типографіка:** Font Awesome 6, Google Fonts (`Orbitron`, `Inter`), оптимізована векторна графіка SVG та UI-активи ЛР №3
- **Контроль версій та CI/CD Деплой:** Git, GitHub, GitHub Actions (`.github/workflows/deploy.yml`), Vercel, GitHub Pages, Netlify, StackBlitz

---

## Live Demo (Опубліковані версії сайту)

- **Vercel (CI/CD Production):** [https://cyberlviv-academy.vercel.app/](https://cyberlviv-academy.vercel.app/)
- **Інтерактивний калькулятор тренувань (ЛР №11):** [https://cyberlviv-academy.vercel.app/#calculator](https://cyberlviv-academy.vercel.app/#calculator)
- **Галерея арени (Fancybox v5):** [https://cyberlviv-academy.vercel.app/#gallery](https://cyberlviv-academy.vercel.app/#gallery)
- **Слайдер відгуків (Swiper.js v11):** [https://cyberlviv-academy.vercel.app/#reviews](https://cyberlviv-academy.vercel.app/#reviews)
- **Хмарна IDE StackBlitz (Live Import):** [https://stackblitz.com/github/maksymivantsivpp2025/cyberlviv-academy](https://stackblitz.com/github/maksymivantsivpp2025/cyberlviv-academy)
- **GitHub Pages:** [https://maksymivantsivpp2025.github.io/cyberlviv-academy/](https://maksymivantsivpp2025.github.io/cyberlviv-academy/)
- **Netlify Hosting:** [https://cyberlviv-lab6.netlify.app/](https://cyberlviv-lab6.netlify.app/)

---

## Структура репозиторію

```text
cyberlviv-academy/
├── .github/
│   └── workflows/
│       └── deploy.yml    # CI/CD пайплайн автоматичного тестування та деплою (ЛР №12)
├── assets/
│   ├── fonts/            # Локальні шрифти Inter та Orbitron (.woff2)
│   ├── icons/            # Векторний логотип та іконки переваг (.svg)
│   ├── images/           # Медіаактиви Hero та галереї ЛР №3 (*.webp, *.png, *.jpg)
│   └── js/
│       ├── plugins.js    # Дзеркальна копія модуля ініціалізації JS-плагінів та QR-коду
│       └── validation.js # Модуль клієнтської RegEx-валідації форми та модального вікна (ЛР №9)
├── css/
│   ├── style.css         # Вихідні кастомні стилі та змінні :root
│   ├── tailwind-input.css# Вхідний файл збірки Tailwind CSS + style.css
│   └── tailwind.min.css  # Мініфікований production-бандл CSS (ЛР №12)
├── js/
│   ├── plugins.js        # Ініціалізація Swiper, Fancybox, Typed, AOS та QRCode.js
│   ├── validation.js     # Дзеркальна копія модуля клієнтської валідації
│   ├── widget.js         # Інтерактивний калькулятор тренувань із 3-рівневим захистом (ЛР №11)
│   └── widgets.js        # Асинхронний модуль погоди, точного часу та конвертера валют
├── .gitignore            # Правила ігнорування службових і тимчасових файлів
├── index.html            # Головна сторінка лендингу «КіберЛьвів»
├── robots.txt            # Правила індексації для пошукових роботів (ЛР №12)
├── sitemap.xml           # XML-мапа сайту для пошукових систем (ЛР №12)
├── tailwind.config.js    # Конфігурація дизайн-системи Cyber-Athletic HUD
└── README.md             # Документація проєкту
```

---

## Інструкція зі встановлення та локального запуску

1. **Клонувати репозиторій з GitHub:**
   ```bash
   git clone https://github.com/maksymivantsivpp2025/cyberlviv-academy.git
   ```
2. **Перейти в папку проєкту:**
   ```bash
   cd cyberlviv-academy
   ```
3. **Запустити проєкт локально:**
   - Відкрити папку в **Visual Studio Code**: `code .`
   - Запустити розширення **Live Server** (кнопка *Go Live* у нижній панелі VS Code) або відкрити файл `index.html` у будь-якому сучасному браузері.

---

## Автор та розробник

- **Виконав:** студент групи **ПП-24** Іванців Максим Богданович (`maksym.ivantsiv.pp.2025@lpnu.ua`)
- **Заклад вищої освіти:** Національний університет «Львівська політехніка», Інститут комп'ютерних наук та інформаційних технологій, Кафедра систем автоматизованого проєктування (САП)
- **Викладач:** Стефанович Тетяна Олександрівна
