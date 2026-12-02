/**
 * Інтерактивний віджет калькулятора ігрового часу та плану тренувань «КіберЛьвів» (ЛР №11)
 * Версія v2 (Production Defensive Programming — 3 рівні захисту та повна ізоляція коду)
 * Без сторонніх залежностей (Vanilla JS ES6+, нульові глобальні змінні, захист від XSS через .textContent).
 */
(function () {
  'use strict';

  const MIN_HOURS = 1;
  const MAX_HOURS = 16;
  const MAX_DAY_HOURS = 24;
  const MAX_BAR_REFERENCE_MINUTES = MAX_HOURS * 60 * 0.45;
  const HOUR_RATE = 400;
  const MIN_SLEEP = 4;
  const MAX_SLEEP = 12;
  const DEFAULT_SLEEP = 8;
  const MAX_NICKNAME_LENGTH = 24;

  const PLAN_PRICES = Object.freeze({
    starter: 2500,
    rating: 4200,
    pro: 6800,
  });

  const OPTION_PRICES = Object.freeze({
    vod: 800,
    sport: 500,
    scrims: 1200,
  });

  const DISCIPLINES = Object.freeze({
    cs2: Object.freeze({
      name: 'CS2',
      aimLabel: 'Aim-розминка (25%)',
      scrimsLabel: 'Командні праки (45%)',
      vodLabel: 'Розбір VOD (15%)',
      ratios: Object.freeze({ aim: 0.25, scrims: 0.45, vod: 0.15, breaks: 0.15 }),
    }),
    valorant: Object.freeze({
      name: 'Valorant',
      aimLabel: 'Aim & Micro (30%)',
      scrimsLabel: 'Командні праки (40%)',
      vodLabel: 'Розбір VOD (15%)',
      ratios: Object.freeze({ aim: 0.30, scrims: 0.40, vod: 0.15, breaks: 0.15 }),
    }),
    dota2: Object.freeze({
      name: 'Dota 2',
      aimLabel: 'Лейнінг і механіка (20%)',
      scrimsLabel: 'Праки та драфти (45%)',
      vodLabel: 'Аналіз реплеїв (20%)',
      ratios: Object.freeze({ aim: 0.20, scrims: 0.45, vod: 0.20, breaks: 0.15 }),
    }),
  });

  const NUMERIC_PATTERN = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i;

  function setText(el, text) {
    if (el) {
      el.textContent = text;
    }
  }

  function setStyleWidth(el, pct) {
    if (el) {
      el.style.width = pct;
    }
  }

  function calcBarWidthPercent(minutes) {
    if (!Number.isFinite(minutes) || minutes <= 0) {
      return '0%';
    }
    const pct = Math.min(100, Math.max(3, Math.round((minutes / MAX_BAR_REFERENCE_MINUTES) * 100)));
    return pct + '%';
  }

  function setFieldError(inputEl, errorEl, message) {
    if (inputEl) {
      inputEl.classList.remove('border-cyber-border', 'border-emerald-500/60', 'focus:border-cyber-cyan');
      inputEl.classList.add('border-red-500', 'focus:border-red-500', 'ring-1', 'ring-red-500/40', 'widget-input-error');
      inputEl.setAttribute('aria-invalid', 'true');
    }
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.remove('hidden');
    }
  }

  function clearFieldError(inputEl, errorEl) {
    if (inputEl) {
      inputEl.classList.remove('border-red-500', 'focus:border-red-500', 'ring-1', 'ring-red-500/40', 'widget-input-error');
      inputEl.classList.add('border-cyber-border', 'focus:border-cyber-cyan');
      inputEl.setAttribute('aria-invalid', 'false');
    }
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.add('hidden');
    }
  }

  function setFieldInfo(infoEl, message) {
    if (!infoEl) return;
    if (message) {
      infoEl.textContent = message;
      infoEl.classList.remove('hidden');
    } else {
      infoEl.textContent = '';
      infoEl.classList.add('hidden');
    }
  }

  function clearFieldInfo(infoEl) {
    if (infoEl) {
      infoEl.textContent = '';
      infoEl.classList.add('hidden');
    }
  }

  function validateHours(hoursInput) {
    if (!hoursInput) {
      return { valid: false, value: 0, error: 'Поле годин відсутнє в DOM.', info: '' };
    }

    if (hoursInput.validity && hoursInput.validity.badInput) {
      return {
        valid: false,
        value: 0,
        error: 'Некоректний формат числа. Введіть ціле число від 1 до 16.',
        info: '',
      };
    }

    const raw = String(hoursInput.value ?? '').trim();
    if (raw === '') {
      return {
        valid: false,
        value: 0,
        error: 'Поле не може бути порожнім. Введіть кількість годин від 1 до 16.',
        info: '',
      };
    }

    const normalizedRaw = raw.replace(',', '.');
    if (!NUMERIC_PATTERN.test(normalizedRaw)) {
      return {
        valid: false,
        value: 0,
        error: 'Введіть коректне скінченне число від 1 до 16 (без тексту та спецсимволів).',
        info: '',
      };
    }

    const parsed = Number(normalizedRaw);
    if (!Number.isFinite(parsed) || Number.isNaN(parsed)) {
      return {
        valid: false,
        value: 0,
        error: 'Введіть коректне скінченне число від 1 до 16 (без тексту та спецсимволів).',
        info: '',
      };
    }

    if (parsed < 0) {
      return {
        valid: false,
        value: 0,
        error: "Від'ємне значення заборонено. Введіть кількість годин від 1 до 16.",
        info: '',
      };
    }

    if (parsed === 0) {
      return {
        valid: false,
        value: 0,
        error: 'Кількість ігрових годин має бути більшою за 0 (мінімум 1 год/добу).',
        info: '',
      };
    }

    if (parsed > MAX_HOURS) {
      return {
        valid: false,
        value: 0,
        error: 'Максимум 16 годин на добу (перевищення ліміту безпеки та ризик переповнення).',
        info: '',
      };
    }

    if (!Number.isInteger(parsed)) {
      const rounded = Math.min(MAX_HOURS, Math.max(MIN_HOURS, Math.round(parsed)));
      return {
        valid: true,
        value: rounded,
        error: '',
        info: 'Дробове значення ' + raw + ' нормалізовано до ' + rounded + ' год/добу.',
      };
    }

    return { valid: true, value: parsed, error: '', info: '' };
  }

  function validateDiscipline(disciplineSelect, errorDisciplineEl) {
    const rawKey = disciplineSelect ? String(disciplineSelect.value ?? '') : 'cs2';
    if (Object.prototype.hasOwnProperty.call(DISCIPLINES, rawKey)) {
      clearFieldError(disciplineSelect, errorDisciplineEl);
      return rawKey;
    }

    setFieldError(
      disciplineSelect,
      errorDisciplineEl,
      'Обрано невідому дисципліну — застосовано CS2 за замовчуванням.'
    );
    return 'cs2';
  }

  function sanitizeSleep(sleepInput) {
    if (!sleepInput) return DEFAULT_SLEEP;
    const parsed = parseInt(String(sleepInput.value ?? ''), 10);
    if (Number.isNaN(parsed) || !Number.isFinite(parsed)) {
      return DEFAULT_SLEEP;
    }
    return Math.min(MAX_SLEEP, Math.max(MIN_SLEEP, parsed));
  }

  function validateNickname(nicknameInput, errorNicknameEl) {
    if (!nicknameInput) return 'Гість';
    const raw = String(nicknameInput.value ?? '').trim();
    const hasHtmlChars = /[<>]/.test(raw);
    const wasTooLong = raw.length > MAX_NICKNAME_LENGTH;
    const safeNickname = raw.slice(0, MAX_NICKNAME_LENGTH);

    if (hasHtmlChars) {
      setFieldError(
        nicknameInput,
        errorNicknameEl,
        'Виявлено HTML-символи (< >): вивід екрановано через безпечний textContent (XSS-захист).'
      );
    } else if (wasTooLong) {
      setFieldError(
        nicknameInput,
        errorNicknameEl,
        'Максимальна довжина нікнейму — 24 символи.'
      );
    } else {
      clearFieldError(nicknameInput, errorNicknameEl);
    }

    return safeNickname || 'Гість';
  }

  function initTrainingWidget(rootElement) {
    if (!rootElement) return;

    const nicknameInput = rootElement.querySelector('#widget-nickname');
    const disciplineSelect = rootElement.querySelector('#widget-discipline');
    const hoursInput = rootElement.querySelector('#widget-hours');
    const sleepInput = rootElement.querySelector('#widget-sleep');
    const sleepValueEl = rootElement.querySelector('#widget-sleep-value');
    const planRadios = rootElement.querySelectorAll('input[name="widget-plan"]');
    const planCards = rootElement.querySelectorAll('[data-plan-card]');
    const optVod = rootElement.querySelector('#widget-opt-vod');
    const optSport = rootElement.querySelector('#widget-opt-sport');
    const optScrims = rootElement.querySelector('#widget-opt-scrims');
    const resetBtn = rootElement.querySelector('#widget-reset-btn');

    const errorNicknameEl = rootElement.querySelector('#widget-error-nickname');
    const errorDisciplineEl = rootElement.querySelector('#widget-error-discipline');
    const errorHoursEl = rootElement.querySelector('#widget-error-hours');
    const infoHoursEl = rootElement.querySelector('#widget-info-hours');
    const globalErrorEl = rootElement.querySelector('#widget-global-error');

    const profileTitleEl = rootElement.querySelector('#widget-profile-title');
    const weeklyHoursEl = rootElement.querySelector('#widget-weekly-hours');
    const totalPriceEl = rootElement.querySelector('#widget-total-price');
    const priceBreakdownEl = rootElement.querySelector('#widget-price-breakdown');

    const labelAimEl = rootElement.querySelector('#widget-label-aim');
    const labelScrimsEl = rootElement.querySelector('#widget-label-scrims');
    const labelVodEl = rootElement.querySelector('#widget-label-vod');

    const timeAimEl = rootElement.querySelector('#widget-time-aim');
    const timeScrimsEl = rootElement.querySelector('#widget-time-scrims');
    const timeVodEl = rootElement.querySelector('#widget-time-vod');
    const timeBreaksEl = rootElement.querySelector('#widget-time-breaks');

    const barAimEl = rootElement.querySelector('#widget-bar-aim');
    const barScrimsEl = rootElement.querySelector('#widget-bar-scrims');
    const barVodEl = rootElement.querySelector('#widget-bar-vod');
    const barBreaksEl = rootElement.querySelector('#widget-bar-breaks');

    const readinessScoreEl = rootElement.querySelector('#widget-readiness-score');
    const healthBadgeEl = rootElement.querySelector('#widget-health-badge');
    const healthMessageEl = rootElement.querySelector('#widget-health-message');
    const applyBtn = rootElement.querySelector('#widget-apply-btn');

    let keepNormalizationInfoOnce = false;

    function updatePlanHighlight(activePlanKey) {
      planCards.forEach((card) => {
        const cardKey = card.getAttribute('data-plan-card');
        if (cardKey === activePlanKey) {
          card.classList.add('widget-plan-active', 'border-cyber-cyan/70');
          card.classList.remove('border-cyber-border');
        } else {
          card.classList.remove('widget-plan-active', 'border-cyber-cyan/70');
          card.classList.add('border-cyber-border');
        }
      });
    }

    function getSelectedPlan() {
      const checked = rootElement.querySelector('input[name="widget-plan"]:checked');
      const rawPlan = checked ? String(checked.value ?? '') : 'rating';
      const safePlan = Object.prototype.hasOwnProperty.call(PLAN_PRICES, rawPlan) ? rawPlan : 'rating';
      updatePlanHighlight(safePlan);
      return safePlan;
    }

    function renderErrorState(errorMessage, customGlobalMessage) {
      if (hoursInput && errorMessage) {
        setFieldError(hoursInput, errorHoursEl, errorMessage);
      }
      clearFieldInfo(infoHoursEl);

      if (globalErrorEl) {
        globalErrorEl.textContent =
          customGlobalMessage ||
          'Розрахунок призупинено: виправте некоректне значення в полі «Ігрові години на добу».';
        globalErrorEl.classList.remove('hidden');
      }

      if (totalPriceEl) {
        totalPriceEl.classList.remove('text-cyber-cyan');
        totalPriceEl.classList.add('text-red-400');
        totalPriceEl.textContent = '— грн/міс';
      }

      setText(priceBreakdownEl, 'Введіть коректні дані (1–16 год/добу) для розрахунку вартості');
      setText(weeklyHoursEl, '— год/тиждень');
      setText(timeAimEl, '— хв');
      setText(timeScrimsEl, '— хв');
      setText(timeVodEl, '— хв');
      setText(timeBreaksEl, '— хв');

      setStyleWidth(barAimEl, '0%');
      setStyleWidth(barScrimsEl, '0%');
      setStyleWidth(barVodEl, '0%');
      setStyleWidth(barBreaksEl, '0%');

      setText(readinessScoreEl, '—%');
      if (healthBadgeEl) {
        healthBadgeEl.textContent = 'Некоректні дані';
        healthBadgeEl.className =
          'inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-red-500/15 text-red-400 border border-red-500/30';
      }
      setText(
        healthMessageEl,
        'Введіть коректну кількість ігрових годин (від 1 до 16), щоб побудувати безпечний графік.'
      );

      if (applyBtn) {
        applyBtn.setAttribute('aria-disabled', 'true');
        applyBtn.classList.add('pointer-events-none', 'opacity-50');
      }
    }

    function renderValidState(hours, sleep, disc, planKey, optionsPrice, sportChecked, infoMessage) {
      clearFieldError(hoursInput, errorHoursEl);
      if (!keepNormalizationInfoOnce) {
        setFieldInfo(infoHoursEl, infoMessage);
      }

      if (globalErrorEl) {
        globalErrorEl.textContent = '';
        globalErrorEl.classList.add('hidden');
      }

      const planPrice = PLAN_PRICES[planKey];
      const totalPrice = planPrice + hours * HOUR_RATE + optionsPrice;
      if (!Number.isFinite(totalPrice) || totalPrice <= 0) {
        renderErrorState('Виникла помилка обчислення вартості.', 'Помилка перевірки меж обчислень.');
        return;
      }

      const totalMinutes = hours * 60;
      const weeklyHours = hours * 7;

      const aimMin = Math.round(totalMinutes * disc.ratios.aim);
      const scrimsMin = Math.round(totalMinutes * disc.ratios.scrims);
      const vodMin = Math.round(totalMinutes * disc.ratios.vod);
      const breaksMin = totalMinutes - aimMin - scrimsMin - vodMin;

      const rawReadiness =
        96 -
        Math.max(0, 8 - sleep) * 9 -
        Math.max(0, hours - 5) * 7 +
        (sportChecked ? 4 : 0);
      const readiness = Math.min(100, Math.max(15, Math.round(rawReadiness)));

      setText(weeklyHoursEl, weeklyHours + ' год/тиждень');

      if (totalPriceEl) {
        totalPriceEl.classList.remove('text-red-400');
        totalPriceEl.classList.add('text-cyber-cyan');
        totalPriceEl.textContent = totalPrice.toLocaleString('uk-UA') + ' грн/міс';
      }

      setText(
        priceBreakdownEl,
        'База ' +
          planPrice.toLocaleString('uk-UA') +
          ' + ' +
          hours +
          ' год × ' +
          HOUR_RATE +
          ' + опції ' +
          optionsPrice.toLocaleString('uk-UA') +
          ' грн'
      );

      setText(timeAimEl, aimMin + ' хв');
      setText(timeScrimsEl, scrimsMin + ' хв');
      setText(timeVodEl, vodMin + ' хв');
      setText(timeBreaksEl, breaksMin + ' хв');

      setStyleWidth(barAimEl, calcBarWidthPercent(aimMin));
      setStyleWidth(barScrimsEl, calcBarWidthPercent(scrimsMin));
      setStyleWidth(barVodEl, calcBarWidthPercent(vodMin));
      setStyleWidth(barBreaksEl, calcBarWidthPercent(breaksMin));

      setText(readinessScoreEl, readiness + '%');

      if (healthBadgeEl) {
        if (readiness < 50) {
          healthBadgeEl.textContent = 'Критичне перевантаження';
          healthBadgeEl.className =
            'inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-red-500/15 text-red-400 border border-red-500/30';
          if (sleep < 8) {
            setText(
              healthMessageEl,
              'Критично низький індекс реакції (' +
                readiness +
                '%). Негайно скоротіть ігровий час та збільште тривалість сну щонайменше до 8 годин.'
            );
          } else {
            setText(
              healthMessageEl,
              'Критично низький індекс реакції (' +
                readiness +
                '%). Навіть достатній сон (' +
                sleep +
                ' год) не компенсує надмірне ігрове навантаження (' +
                hours +
                ' год/добу) — скоротіть гру до 4–5 год.'
            );
          }
        } else if (hours > 5 || sleep < 7) {
          healthBadgeEl.textContent = 'Ризик перевтоми (Aim Lag)';
          healthBadgeEl.className =
            'inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30';
          if (hours > 5 && sleep < 7) {
            setText(
              healthMessageEl,
              'Перевищення навантаження (' +
                hours +
                ' год/добу) у поєднанні з дефіцитом сну (' +
                sleep +
                ' год). Скоротіть ігровий час та додайте сон до 8 год.'
            );
          } else if (hours > 5) {
            setText(
              healthMessageEl,
              'Перевищення рекомендованого ігрового часу (' +
                hours +
                ' год/добу > 5 год). Робіть перерви для зору й постави кожні 45 хвилин.'
            );
          } else {
            setText(
              healthMessageEl,
              'Дефіцит сну (' +
                sleep +
                ' год/добу < 7 год) сповільнює реакцію (Aim Lag). Рекомендується щонайменше 8 годин сну.'
            );
          }
        } else {
          healthBadgeEl.textContent = 'Оптимальний баланс';
          healthBadgeEl.className =
            'inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30';
          setText(
            healthMessageEl,
            'Оптимальне ігрове навантаження та повноцінний сон забезпечують стабільний час реакції.'
          );
        }
      }

      if (applyBtn) {
        applyBtn.removeAttribute('aria-disabled');
        applyBtn.classList.remove('pointer-events-none', 'opacity-50');
      }
    }

    function setSleepBadgeState(isError) {
      if (!sleepValueEl) return;
      if (isError) {
        sleepValueEl.classList.remove('text-cyber-cyan', 'border-cyber-border-cyan');
        sleepValueEl.classList.add('text-red-400', 'border-red-500/60');
      } else {
        sleepValueEl.classList.remove('text-red-400', 'border-red-500/60');
        sleepValueEl.classList.add('text-cyber-cyan', 'border-cyber-border-cyan');
      }
    }

    function calculate() {
      try {
        const safeNickname = validateNickname(nicknameInput, errorNicknameEl);
        const disciplineKey = validateDiscipline(disciplineSelect, errorDisciplineEl);
        const disc = DISCIPLINES[disciplineKey];
        const sleep = sanitizeSleep(sleepInput);
        const planKey = getSelectedPlan();

        setSleepBadgeState(false);
        if (hoursInput) {
          hoursInput.setAttribute('max', String(Math.min(MAX_HOURS, MAX_DAY_HOURS - sleep)));
        }

        setText(profileTitleEl, 'План тренувань: ' + safeNickname + ' · ' + disc.name);
        setText(sleepValueEl, sleep + ' год');
        setText(labelAimEl, disc.aimLabel);
        setText(labelScrimsEl, disc.scrimsLabel);
        setText(labelVodEl, disc.vodLabel);

        const hoursResult = validateHours(hoursInput);
        if (!hoursResult.valid) {
          keepNormalizationInfoOnce = false;
          renderErrorState(hoursResult.error);
          return;
        }

        const totalDayHours = hoursResult.value + sleep;
        if (totalDayHours > MAX_DAY_HOURS) {
          const maxAllowedHours = MAX_DAY_HOURS - sleep;
          keepNormalizationInfoOnce = false;
          setSleepBadgeState(true);
          renderErrorState(
            'У добі лише 24 години: ' +
              hoursResult.value +
              ' год гри + ' +
              sleep +
              ' год сну = ' +
              totalDayHours +
              ' год. При ' +
              sleep +
              ' год сну максимум ' +
              maxAllowedHours +
              ' год гри.',
            'Логічний конфлікт доби (' +
              totalDayHours +
              ' / 24 год): зменшіть кількість ігрових годин або тривалість сну.'
          );
          return;
        }

        let optionsPrice = 0;
        if (optVod && optVod.checked) optionsPrice += OPTION_PRICES.vod;
        if (optSport && optSport.checked) optionsPrice += OPTION_PRICES.sport;
        if (optScrims && optScrims.checked) optionsPrice += OPTION_PRICES.scrims;

        const sportChecked = Boolean(optSport && optSport.checked);
        renderValidState(
          hoursResult.value,
          sleep,
          disc,
          planKey,
          optionsPrice,
          sportChecked,
          hoursResult.info
        );
      } catch (_err) {
        renderErrorState(
          null,
          'Виявлено непередбачену помилку інтерфейсу — активувано безпечний режим віджета.'
        );
      }
    }

    if (hoursInput) {
      hoursInput.addEventListener('input', () => {
        keepNormalizationInfoOnce = false;
        calculate();
      });

      hoursInput.addEventListener('blur', () => {
        const result = validateHours(hoursInput);
        if (result.valid && String(hoursInput.value).trim() !== String(result.value)) {
          hoursInput.value = String(result.value);
          setFieldInfo(infoHoursEl, result.info);
          keepNormalizationInfoOnce = true;
          calculate();
          keepNormalizationInfoOnce = false;
        }
      });
    }

    if (nicknameInput) {
      nicknameInput.addEventListener('input', calculate);
    }

    if (sleepInput) {
      sleepInput.addEventListener('input', calculate);
    }

    if (disciplineSelect) {
      disciplineSelect.addEventListener('change', calculate);
    }

    planRadios.forEach((radio) => radio.addEventListener('change', calculate));
    if (optVod) optVod.addEventListener('change', calculate);
    if (optSport) optSport.addEventListener('change', calculate);
    if (optScrims) optScrims.addEventListener('change', calculate);

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        keepNormalizationInfoOnce = false;
        if (nicknameInput) nicknameInput.value = '';
        if (disciplineSelect) disciplineSelect.value = 'cs2';
        if (hoursInput) hoursInput.value = '4';
        if (sleepInput) sleepInput.value = String(DEFAULT_SLEEP);

        const defaultPlan = rootElement.querySelector('#widget-plan-rating');
        if (defaultPlan) defaultPlan.checked = true;
        if (optVod) optVod.checked = true;
        if (optSport) optSport.checked = true;
        if (optScrims) optScrims.checked = false;

        clearFieldError(nicknameInput, errorNicknameEl);
        clearFieldError(disciplineSelect, errorDisciplineEl);
        clearFieldError(hoursInput, errorHoursEl);
        clearFieldInfo(infoHoursEl);
        setSleepBadgeState(false);

        calculate();
      });
    }

    calculate();
  }

  document.addEventListener('DOMContentLoaded', () => {
    const widgetRoot = document.getElementById('cyber-training-widget');
    initTrainingWidget(widgetRoot);
  });
})();
