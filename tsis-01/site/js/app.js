/*
 * ALIBYEK — BEYOND THE CODE
 * Application logic: i18n, navigation, project search, scroll storytelling
 * and the cursor-responsive shanyrak. Vanilla JS, no dependencies.
 */
(function () {
  'use strict';

  var LOCALES = window.LOCALES || {};
  var LOCALE_META = window.LOCALE_META || {};
  var SUPPORTED = Object.keys(LOCALES);
  var DEFAULT_LANG = 'kk';
  var STORAGE_KEY = 'alibyek.lang';
  var MAX_QUERY_LENGTH = 80;
  var SCRAMBLE_CHARS = 'ӘҒҚҢӨҰҮҺІЖЩЯФABCDEFGHKLMNPRSTXYZ0123456789<>/{}#';

  var root = document.documentElement;
  var body = document.body;
  var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  var mobileNavQuery = window.matchMedia('(max-width: 68.75rem)');

  var state = {
    lang: DEFAULT_LANG,
    search: { status: 'idle', query: '', count: 0 }
  };

  /* ---------- Utilities ---------- */
  function $(selector, scope) { return (scope || document).querySelector(selector); }
  function $$(selector, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(selector)); }
  function reducedMotion() { return motionQuery.matches; }
  function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }
  function charLength(text) { return Array.from(text).length; }

  var storage = {
    get: function () {
      try { return window.localStorage.getItem(STORAGE_KEY); } catch (error) { return null; }
    },
    set: function (value) {
      try { window.localStorage.setItem(STORAGE_KEY, value); } catch (error) { /* storage unavailable: keep in memory only */ }
    }
  };

  function dictionary(lang) { return LOCALES[lang] || LOCALES[DEFAULT_LANG] || {}; }

  function t(key, vars) {
    var value = dictionary(state.lang)[key];
    if (value === undefined) value = dictionary(DEFAULT_LANG)[key];
    if (value === undefined) return key;
    if (typeof value === 'string' && vars) {
      value = value.replace(/\{(\w+)\}/g, function (match, name) {
        return Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match;
      });
    }
    return value;
  }

  /* =========================================================
     INTERNATIONALISATION
     ========================================================= */
  function setMetaContent(selector, value) {
    var el = $(selector);
    if (el && value) el.setAttribute('content', value);
  }

  function renderList(listEl, items) {
    if (!Array.isArray(items)) return;
    var fragment = document.createDocumentFragment();
    items.forEach(function (item) {
      var li = document.createElement('li');
      li.textContent = item;
      fragment.appendChild(li);
    });
    listEl.replaceChildren(fragment);
  }

  function translatePage() {
    var meta = LOCALE_META[state.lang] || {};
    root.lang = meta.htmlLang || state.lang;
    document.title = t('meta.title');
    setMetaContent('meta[name="description"]', t('meta.description'));
    setMetaContent('meta[property="og:title"]', t('meta.title'));
    setMetaContent('meta[property="og:description"]', t('meta.description'));
    setMetaContent('meta[property="og:locale"]', meta.ogLocale);

    $$('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });

    $$('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        if (parts.length === 2) el.setAttribute(parts[0].trim(), t(parts[1].trim()));
      });
    });

    $$('[data-i18n-list]').forEach(function (el) {
      renderList(el, t(el.getAttribute('data-i18n-list')));
    });

    $$('[data-lang]').forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-lang') === state.lang));
    });

    updateMenuLabel();
    updateDetailsLabels();
    splitStatementWords();
    renderSearchStatus();
  }

  function captureScrollAnchor() {
    var headerHeight = header ? header.offsetHeight : 0;
    var sections = $$('[data-section]');
    for (var i = 0; i < sections.length; i++) {
      var rect = sections[i].getBoundingClientRect();
      if (rect.bottom > headerHeight + 1) return { el: sections[i], top: rect.top };
    }
    return null;
  }

  function restoreScrollAnchor(anchor) {
    if (!anchor) return;
    var delta = anchor.el.getBoundingClientRect().top - anchor.top;
    if (Math.abs(delta) < 1) return;
    var previous = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollBy(0, delta);
    root.style.scrollBehavior = previous;
  }

  function setLanguage(lang, options) {
    options = options || {};
    if (SUPPORTED.indexOf(lang) === -1) lang = DEFAULT_LANG;
    var anchor = options.preserve ? captureScrollAnchor() : null;
    state.lang = lang;
    translatePage();
    restoreScrollAnchor(anchor);
    if (options.persist) storage.set(lang);
    if (options.animate) scrambleVisibleHeadings();
    measureLetters();
    updateScroll();
  }

  function initLanguageSwitch() {
    $$('[data-lang]').forEach(function (button) {
      button.addEventListener('click', function () {
        var lang = button.getAttribute('data-lang');
        if (lang === state.lang) return;
        setLanguage(lang, { persist: true, preserve: true, animate: true });
      });
    });
  }

  /* ---------- Text scramble (letters cycle through Kazakh, Cyrillic and Latin glyphs) ---------- */
  function randomGlyph() {
    return SCRAMBLE_CHARS.charAt(Math.floor(Math.random() * SCRAMBLE_CHARS.length));
  }

  function scrambleText(el, duration) {
    if (reducedMotion()) return;
    var finalText = el.textContent;
    var chars = Array.from(finalText);
    var settleAt = chars.map(function (char, index) {
      return (index / chars.length) * duration * 0.65 + Math.random() * duration * 0.35;
    });
    var start = performance.now();
    var lastPaint = 0;
    el.setAttribute('aria-label', finalText);

    function frame(now) {
      var elapsed = now - start;
      if (elapsed >= duration || el.textContent === '') {
        el.textContent = finalText;
        el.removeAttribute('aria-label');
        return;
      }
      if (now - lastPaint > 45) {
        lastPaint = now;
        el.textContent = chars.map(function (char, index) {
          if (char === ' ' || elapsed >= settleAt[index]) return char;
          return randomGlyph();
        }).join('');
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function isInViewport(el) {
    var rect = el.getBoundingClientRect();
    return rect.bottom > 0 && rect.top < window.innerHeight;
  }

  function scrambleVisibleHeadings() {
    $$('[data-scramble]').forEach(function (el) {
      if (isInViewport(el)) scrambleText(el, 650);
    });
  }

  /* =========================================================
     HERO NAME — letters that respond to the cursor
     ========================================================= */
  var letters = [];
  var letterCenters = [];

  function buildLetters() {
    var holder = $('[data-letters]');
    if (!holder) return;
    var text = holder.textContent.trim();
    holder.textContent = '';
    Array.from(text).forEach(function (char) {
      var span = document.createElement('span');
      span.className = 'ch';
      span.textContent = char;
      span.setAttribute('data-char', char);
      holder.appendChild(span);
      letters.push(span);
    });
  }

  function measureLetters() {
    letterCenters = letters.map(function (span) {
      var rect = span.getBoundingClientRect();
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 + window.scrollY };
    });
  }

  function introScramble() {
    if (!letters.length) return;
    if (reducedMotion()) return;
    var start = performance.now();
    var lastPaint = 0;
    var settle = letters.map(function (span, index) { return 450 + index * 110; });

    function frame(now) {
      var elapsed = now - start;
      var done = true;
      var paint = now - lastPaint > 50;
      if (paint) lastPaint = now;
      letters.forEach(function (span, index) {
        var finalChar = span.getAttribute('data-char');
        if (elapsed >= settle[index]) {
          if (span.textContent !== finalChar) span.textContent = finalChar;
        } else {
          done = false;
          if (paint) span.textContent = randomGlyph();
        }
      });
      if (!done) requestAnimationFrame(frame);
      else measureLetters();
    }
    requestAnimationFrame(frame);
  }

  function updateLetters(pointerX, pointerY) {
    if (!letters.length || !heroVisible) return;
    var pageY = pointerY + window.scrollY;
    letters.forEach(function (span, index) {
      var center = letterCenters[index];
      if (!center) return;
      var distance = Math.hypot(pointerX - center.x, pageY - center.y);
      var lift = clamp(1 - distance / 240, 0, 1);
      span.style.setProperty('--lift', lift.toFixed(3));
    });
  }

  function resetLetters() {
    letters.forEach(function (span) { span.style.setProperty('--lift', '0'); });
  }

  /* =========================================================
     SHANYRAK — tilts with the cursor, turns with the scroll
     ========================================================= */
  var shanyrak = $('[data-shanyrak]');
  var tilt = { x: 0, y: 0, targetX: 0, targetY: 0, pointerX: -9999, pointerY: -9999, running: false };

  function tiltLoop() {
    tilt.x += (tilt.targetX - tilt.x) * 0.08;
    tilt.y += (tilt.targetY - tilt.y) * 0.08;
    if (shanyrak) {
      shanyrak.style.setProperty('--tx', tilt.x.toFixed(2) + 'deg');
      shanyrak.style.setProperty('--ty', tilt.y.toFixed(2) + 'deg');
    }
    updateLetters(tilt.pointerX, tilt.pointerY);
    if (Math.abs(tilt.targetX - tilt.x) > 0.02 || Math.abs(tilt.targetY - tilt.y) > 0.02) {
      requestAnimationFrame(tiltLoop);
    } else {
      tilt.running = false;
    }
  }

  function initPointer() {
    window.addEventListener('pointermove', function (event) {
      if (!finePointerQuery.matches || reducedMotion() || event.pointerType === 'touch') return;
      tilt.targetX = (event.clientY / window.innerHeight - 0.5) * -10;
      tilt.targetY = (event.clientX / window.innerWidth - 0.5) * 12;
      tilt.pointerX = event.clientX;
      tilt.pointerY = event.clientY;
      if (!tilt.running) {
        tilt.running = true;
        requestAnimationFrame(tiltLoop);
      }
    }, { passive: true });

    document.addEventListener('pointerleave', function () {
      tilt.targetX = 0;
      tilt.targetY = 0;
      resetLetters();
    });
  }

  /* =========================================================
     SCROLL STORYTELLING
     ========================================================= */
  var header = $('[data-header]');
  var progressBar = $('[data-progress]');
  var hero = $('#home');
  var statement = $('[data-words]');
  var statementWords = [];
  var heroVisible = true;
  var scrollTicking = false;

  function splitStatementWords() {
    if (!statement) return;
    var words = statement.textContent.trim().split(/\s+/);
    var fragment = document.createDocumentFragment();
    statementWords = words.map(function (word, index) {
      var span = document.createElement('span');
      span.className = 'w' + (index >= words.length - 2 ? ' is-last' : '');
      span.textContent = word;
      fragment.appendChild(span);
      if (index < words.length - 1) fragment.appendChild(document.createTextNode(' '));
      return span;
    });
    statement.replaceChildren(fragment);
    updateStatementWords();
  }

  function updateStatementWords() {
    if (!statementWords.length) return;
    if (reducedMotion()) {
      statementWords.forEach(function (word) { word.classList.add('is-on'); });
      return;
    }
    var rect = statement.getBoundingClientRect();
    var viewport = window.innerHeight;
    var progress = clamp((viewport * 0.85 - rect.top) / (rect.height + viewport * 0.35), 0, 1);
    var lit = Math.round(progress * statementWords.length);
    statementWords.forEach(function (word, index) {
      word.classList.toggle('is-on', index < lit);
    });
  }

  function updateScroll() {
    scrollTicking = false;
    var y = window.scrollY;
    var max = root.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.transform = 'scaleX(' + (max > 0 ? (y / max).toFixed(4) : 0) + ')';
    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (hero) body.classList.toggle('is-past-hero', y > hero.offsetHeight * 0.55);
    if (shanyrak && !reducedMotion()) shanyrak.style.setProperty('--rot', (y * 0.025).toFixed(2) + 'deg');
    updateStatementWords();
  }

  function initScroll() {
    window.addEventListener('scroll', function () {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScroll);
      }
    }, { passive: true });

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        measureLetters();
        updateScroll();
      }, 150);
    });

    if (hero && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        heroVisible = entries[0].isIntersecting;
        if (!heroVisible) resetLetters();
      }).observe(hero);
    }
    updateScroll();
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var items = $$('[data-reveal]');
    if (!('IntersectionObserver' in window) || reducedMotion()) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Active navigation link ---------- */
  function initActiveNav() {
    if (!('IntersectionObserver' in window)) return;
    var links = $$('[data-nav]');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        links.forEach(function (link) {
          if (link.getAttribute('href') === '#' + id) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('[data-section]').forEach(function (section) { observer.observe(section); });
  }

  /* =========================================================
     MOBILE MENU
     ========================================================= */
  var menu = { open: false };

  function updateMenuLabel() {
    if (!menu.label) return;
    menu.label.textContent = t(menu.open ? 'nav.close' : 'nav.open');
  }

  function setMenu(open, returnFocus) {
    menu.open = open;
    header.classList.toggle('is-menu-open', open);
    menu.toggle.setAttribute('aria-expanded', String(open));
    body.classList.toggle('no-scroll', open);
    [$('#main'), $('.site-footer')].forEach(function (el) {
      if (!el) return;
      if (open) el.setAttribute('inert', '');
      else el.removeAttribute('inert');
    });
    updateMenuLabel();
    if (open) {
      var firstLink = $('a', menu.nav);
      if (firstLink) firstLink.focus();
    } else if (returnFocus) {
      menu.toggle.focus();
    }
  }

  function initMenu() {
    menu.toggle = $('[data-menu-toggle]');
    menu.nav = $('#site-nav');
    menu.label = $('[data-menu-label]');
    if (!menu.toggle || !menu.nav) return;

    menu.toggle.addEventListener('click', function () { setMenu(!menu.open); });

    $$('a', menu.nav).forEach(function (link) {
      link.addEventListener('click', function () {
        if (menu.open) setMenu(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menu.open) setMenu(false, true);
    });

    var onBreakpoint = function (event) {
      if (!event.matches && menu.open) setMenu(false);
    };
    if (mobileNavQuery.addEventListener) mobileNavQuery.addEventListener('change', onBreakpoint);
    else if (mobileNavQuery.addListener) mobileNavQuery.addListener(onBreakpoint);
  }

  /* =========================================================
     PROJECT DETAILS
     ========================================================= */
  function updateDetailsLabel(button) {
    var label = $('[data-details-label]', button);
    if (!label) return;
    label.textContent = t(button.getAttribute('aria-expanded') === 'true' ? 'details.hide' : 'details.show');
  }

  function updateDetailsLabels() { $$('.details-toggle').forEach(updateDetailsLabel); }

  function initDetails() {
    $$('.details-toggle').forEach(function (button) {
      button.addEventListener('click', function () {
        var expanded = button.getAttribute('aria-expanded') === 'true';
        var region = document.getElementById(button.getAttribute('aria-controls'));
        button.setAttribute('aria-expanded', String(!expanded));
        if (region) region.hidden = expanded;
        updateDetailsLabel(button);
      });
    });
  }

  /* =========================================================
     PROJECT SEARCH (local, plain-text only)
     ========================================================= */
  var search = {};

  function normalize(text) {
    return String(text).normalize('NFC').toLocaleLowerCase().replace(/\s+/g, ' ').trim();
  }

  function buildSearchIndex() {
    var index = {};
    search.projects.forEach(function (project) {
      var id = project.getAttribute('data-project');
      var type = project.getAttribute('data-type');
      var parts = [];
      SUPPORTED.forEach(function (lang) {
        var dict = dictionary(lang);
        ['title', 'summary', 'contribution'].forEach(function (field) {
          if (dict[id + '.' + field]) parts.push(dict[id + '.' + field]);
        });
        if (Array.isArray(dict[id + '.tags'])) parts.push(dict[id + '.tags'].join(' '));
        if (dict['badge.' + type]) parts.push(dict['badge.' + type]);
      });
      index[id] = normalize(parts.join(' '));
    });
    return index;
  }

  function setInvalid(invalid) {
    if (invalid) search.input.setAttribute('aria-invalid', 'true');
    else search.input.removeAttribute('aria-invalid');
  }

  function updateCharCount() {
    var length = charLength(search.input.value.trim());
    search.count.textContent = String(length);
    search.count.parentElement.classList.toggle('is-over', length > MAX_QUERY_LENGTH);
  }

  function renderSearchStatus() {
    if (!search.status) return;
    var current = state.search;
    var message = '';
    var isError = false;
    switch (current.status) {
      case 'empty': message = t('msg.empty'); isError = true; break;
      case 'tooLong': message = t('msg.tooLong'); isError = true; break;
      case 'none': message = t('msg.none', { q: current.query }); break;
      case 'found': message = t('msg.found', { n: current.count }); break;
      case 'cleared': message = t('msg.cleared'); break;
      default: message = '';
    }
    search.status.textContent = message;
    search.status.classList.toggle('is-error', isError);
  }

  function showAllProjects() {
    search.projects.forEach(function (project) { project.hidden = false; });
  }

  function runSearch(rawValue) {
    var query = rawValue.trim();
    if (!query) {
      state.search = { status: 'empty', query: '', count: 0 };
      setInvalid(true);
      renderSearchStatus();
      search.input.focus();
      return;
    }
    if (charLength(query) > MAX_QUERY_LENGTH) {
      state.search = { status: 'tooLong', query: '', count: 0 };
      setInvalid(true);
      renderSearchStatus();
      search.input.focus();
      return;
    }

    setInvalid(false);
    var terms = normalize(query).split(' ');
    var count = 0;
    search.projects.forEach(function (project) {
      var haystack = search.index[project.getAttribute('data-project')] || '';
      var match = terms.every(function (term) { return haystack.indexOf(term) !== -1; });
      project.hidden = !match;
      if (match) {
        count++;
        project.classList.add('is-visible');
      }
    });
    state.search = { status: count ? 'found' : 'none', query: query, count: count };
    renderSearchStatus();
  }

  function clearSearch() {
    search.input.value = '';
    setInvalid(false);
    showAllProjects();
    state.search = { status: 'cleared', query: '', count: 0 };
    updateCharCount();
    renderSearchStatus();
    search.input.focus();
  }

  function initSearch() {
    search.form = $('[data-search]');
    if (!search.form) return;
    search.input = $('input', search.form);
    search.status = $('[data-search-status]', search.form);
    search.count = $('[data-search-count]', search.form);
    search.clearButton = $('[data-search-clear]', search.form);
    search.projects = $$('[data-project]');
    search.index = buildSearchIndex();

    search.form.addEventListener('submit', function (event) {
      event.preventDefault();
      runSearch(search.input.value);
    });

    search.input.addEventListener('input', function () {
      updateCharCount();
      if (state.search.status === 'empty' || state.search.status === 'tooLong') {
        setInvalid(false);
        state.search = { status: 'idle', query: '', count: 0 };
        renderSearchStatus();
      }
    });

    search.input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && search.input.value) {
        event.preventDefault();
        clearSearch();
      }
    });

    search.clearButton.addEventListener('click', clearSearch);
    updateCharCount();
  }

  /* =========================================================
     MAGNETIC CONTACT LINK
     ========================================================= */
  function initMagnetic() {
    $$('[data-magnetic]').forEach(function (link) {
      var arrow = $('.github-link-arrow', link);
      if (!arrow) return;
      link.addEventListener('pointermove', function (event) {
        if (!finePointerQuery.matches || reducedMotion()) return;
        var rect = arrow.getBoundingClientRect();
        var dx = (event.clientX - (rect.left + rect.width / 2)) * 0.25;
        var dy = (event.clientY - (rect.top + rect.height / 2)) * 0.25;
        link.style.setProperty('--mx', clamp(dx, -18, 18).toFixed(1) + 'px');
        link.style.setProperty('--my', clamp(dy, -18, 18).toFixed(1) + 'px');
      });
      link.addEventListener('pointerleave', function () {
        link.style.setProperty('--mx', '0px');
        link.style.setProperty('--my', '0px');
      });
    });
  }

  /* =========================================================
     BOOT
     ========================================================= */
  function resolveInitialLanguage() {
    var stored = storage.get();
    return stored && SUPPORTED.indexOf(stored) !== -1 ? stored : DEFAULT_LANG;
  }

  function init() {
    buildLetters();
    initMenu();
    initSearch();
    initDetails();
    setLanguage(resolveInitialLanguage());
    initLanguageSwitch();
    initScroll();
    initReveal();
    initActiveNav();
    initPointer();
    initMagnetic();

    requestAnimationFrame(function () {
      measureLetters();
      introScramble();
    });

    var onMotionChange = function () { updateScroll(); };
    if (motionQuery.addEventListener) motionQuery.addEventListener('change', onMotionChange);
    else if (motionQuery.addListener) motionQuery.addListener(onMotionChange);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
