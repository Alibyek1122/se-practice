/*
 * ALIBYEK — BEYOND THE CODE
 * "Түндік": one night under the shanyrak.
 *
 * Application logic: i18n, navigation, project search, scroll storytelling,
 * the 3D canvas shanyrak and sky, the technology constellation and the
 * cursor-responsive light. Vanilla JS, no dependencies, no network requests.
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
  var SVG_NS = 'http://www.w3.org/2000/svg';

  var root = document.documentElement;
  var body = document.body;
  var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  var mobileNavQuery = window.matchMedia('(max-width: 68.75rem)');
  var lowPowerQuery = window.matchMedia('(max-width: 50rem), (hover: none)');

  var state = {
    lang: DEFAULT_LANG,
    search: { status: 'idle', query: '', count: 0 }
  };

  /* ---------- Utilities ---------- */
  function $(selector, scope) { return (scope || document).querySelector(selector); }
  function $$(selector, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(selector)); }
  function reducedMotion() { return motionQuery.matches; }
  function finePointer() { return finePointerQuery.matches && !reducedMotion(); }
  function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smoothstep(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
  function charLength(text) { return Array.from(text).length; }
  function onQueryChange(query, handler) {
    if (query.addEventListener) query.addEventListener('change', handler);
    else if (query.addListener) query.addListener(handler);
  }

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

  /* Write only when the value differs: on first load the Kazakh HTML already
     matches the locale, so boot no longer rewrites ~150 nodes and re-lays out the page. */
  function setText(el, value) {
    if (el.textContent !== value) el.textContent = value;
  }

  function setAttr(el, name, value) {
    if (el.getAttribute(name) !== value) el.setAttribute(name, value);
  }

  function renderList(listEl, items) {
    if (!Array.isArray(items)) return;
    var current = listEl.children;
    var same = current.length === items.length;
    for (var i = 0; same && i < items.length; i++) {
      if (current[i].textContent !== String(items[i])) same = false;
    }
    if (same) return;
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
    cancelScrambles();
    root.lang = meta.htmlLang || state.lang;
    document.title = t('meta.title');
    setMetaContent('meta[name="description"]', t('meta.description'));
    setMetaContent('meta[property="og:title"]', t('meta.title'));
    setMetaContent('meta[property="og:description"]', t('meta.description'));
    setMetaContent('meta[property="og:locale"]', meta.ogLocale);

    $$('[data-i18n]').forEach(function (el) {
      setText(el, t(el.getAttribute('data-i18n')));
    });

    $$('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        if (parts.length === 2) setAttr(el, parts[0].trim(), t(parts[1].trim()));
      });
    });

    $$('[data-i18n-list]').forEach(function (el) {
      renderList(el, t(el.getAttribute('data-i18n-list')));
    });

    $$('[data-lang]').forEach(function (button) {
      setAttr(button, 'aria-pressed', String(button.getAttribute('data-lang') === state.lang));
    });

    updateMenuLabel();
    updateDetailsLabels();
    splitStatementWords();
    renderSearchStatus();
    buildConstellation();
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
    if (options.animate) {
      scrambleVisibleHeadings();
      skyPulse();
    }
    measureLetters();
    measureLayout();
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
  var scrambleSeq = 0;

  function randomGlyph() {
    return SCRAMBLE_CHARS.charAt(Math.floor(Math.random() * SCRAMBLE_CHARS.length));
  }

  function cancelScrambles() {
    $$('[data-scramble]').forEach(function (el) {
      if (el.__scramble) {
        el.__scramble = 0;
        el.removeAttribute('aria-label');
      }
    });
  }

  function scrambleText(el, duration) {
    if (reducedMotion()) return;
    var token = ++scrambleSeq;
    var finalText = el.textContent;
    var chars = Array.from(finalText);
    var settleAt = chars.map(function (char, index) {
      return (index / chars.length) * duration * 0.65 + Math.random() * duration * 0.35;
    });
    var start = performance.now();
    var lastPaint = 0;
    el.__scramble = token;
    el.setAttribute('aria-label', finalText);

    function frame(now) {
      if (el.__scramble !== token) return;
      var elapsed = now - start;
      if (elapsed >= duration) {
        el.textContent = finalText;
        el.removeAttribute('aria-label');
        el.__scramble = 0;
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
    Array.from(text).forEach(function (char, index) {
      var span = document.createElement('span');
      span.className = 'ch';
      span.textContent = char;
      span.setAttribute('data-char', char);
      span.style.setProperty('--n', String(index));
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
    if (!letters.length || reducedMotion()) return;
    var start = performance.now();
    var lastPaint = 0;
    var settle = letters.map(function (span, index) { return 450 + index * 110; });
    // Pin each slot to its final glyph width while random glyphs flicker through,
    // so the name doesn't reflow every 50 ms (Lighthouse logged these as layout shifts).
    var widths = letters.map(function (span) { return span.getBoundingClientRect().width; });
    letters.forEach(function (span, index) { span.style.width = widths[index] + 'px'; });

    function frame(now) {
      var elapsed = now - start;
      var done = true;
      var paint = now - lastPaint > 50;
      if (paint) lastPaint = now;
      letters.forEach(function (span, index) {
        var finalChar = span.getAttribute('data-char');
        if (elapsed >= settle[index]) {
          if (span.textContent !== finalChar) {
            span.textContent = finalChar;
            span.style.width = '';
          }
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
      var lift = clamp(1 - distance / 240, 0, 1).toFixed(2);
      // Skip the style write (and the recalc it triggers) when nothing changed,
      // e.g. every frame the cursor is far from the name.
      if (span.__lift === lift) return;
      span.__lift = lift;
      span.style.setProperty('--lift', lift);
    });
  }

  function resetLetters() {
    letters.forEach(function (span) {
      if (span.__lift === '0.00') return;
      span.__lift = '0.00';
      span.style.setProperty('--lift', '0');
    });
  }

  /* =========================================================
     THE SKY — a 3D shanyrak, stars and dawn on one canvas
     Camera sits on the floor of the yurt looking straight up.
     World: x/z horizontal, y = height above the viewer.
     ========================================================= */
  var CROWN_H = 3;
  var GOLD = '227,169,63';
  var FELT = '239,232,218';
  var SKY = '92,200,220';
  var INK = '12,21,36';
  var INTRO_MS = 1700;

  var sky = {
    canvas: null, ctx: null,
    w: 0, h: 0, dpr: 1, low: false, wide: true,
    cx: 0, cy: 0, r0: 0, focal: 0,
    stars: [], spokes: 64,
    introStart: 0, intro: 0,
    pulseStart: -1, meteor: null,
    rise: 0, riseT: 0, dawn: 0, dawnT: 0,
    tiltX: 0, tiltZ: 0, tiltXT: 0, tiltZT: 0,
    lx: 0, ly: 0, lxT: 0, lyT: 0, lightOn: 0, lightOnT: 0,
    raf: 0, timer: 0, hidden: false,
    cache: null, cacheCtx: null, cacheValid: false
  };

  function seeded(seed) {
    return function () {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
  }

  function skyLayout() {
    if (!sky.ctx) return;
    sky.low = lowPowerQuery.matches;
    sky.w = window.innerWidth;
    sky.h = window.innerHeight;
    sky.wide = sky.w >= 800;
    sky.dpr = Math.min(window.devicePixelRatio || 1, sky.low ? 1.25 : 1.75);
    sky.canvas.width = Math.round(sky.w * sky.dpr);
    sky.canvas.height = Math.round(sky.h * sky.dpr);
    sky.ctx.setTransform(sky.dpr, 0, 0, sky.dpr, 0, 0);
    sky.cacheValid = false;
    sky.spokes = sky.low ? 40 : 64;
    sky.cx = sky.w * (sky.wide ? 0.7 : 0.5);
    sky.cy = sky.h * (sky.wide ? 0.47 : 0.3);
    sky.r0 = Math.min(sky.w, sky.h) * (sky.wide ? 0.17 : 0.2);
    sky.focal = sky.r0 * CROWN_H;
    if (!sky.lightOn) { sky.lx = sky.lxT = sky.w * 0.2; sky.ly = sky.lyT = sky.h * 0.1; }

    var rand = seeded(1122);
    var count = Math.round(clamp((sky.w * sky.h) / (sky.low ? 9000 : 6000), 60, sky.low ? 110 : 240));
    sky.stars = [];
    for (var i = 0; i < count; i++) {
      sky.stars.push({
        x: rand(), y: rand(),
        r: 0.5 + rand() * rand() * 1.5,
        a: 0.25 + rand() * 0.75,
        p: rand() * Math.PI * 2,
        layer: 0.25 + rand() * 0.75,
        blue: rand() < 0.14
      });
    }
  }

  /* Rotate a world point by the current camera pose and project it to the screen. */
  function project(x, y, z, pose) {
    var x1 = x * pose.cs - z * pose.ss;
    var z1 = x * pose.ss + z * pose.cs;
    var y2 = y * pose.cx - z1 * pose.sx;
    var z2 = y * pose.sx + z1 * pose.cx;
    var x3 = x1 * pose.cz - y2 * pose.sz;
    var y3 = x1 * pose.sz + y2 * pose.cz;
    var depth = y3 - pose.camY;
    if (depth < 0.06) return null;
    var f = sky.focal / depth;
    return { x: sky.cx + x3 * f, y: sky.cy + z2 * f, f: f };
  }

  function ringPoints(radius, height, segments, pose) {
    var pts = [];
    for (var i = 0; i < segments; i++) {
      var a = (i / segments) * Math.PI * 2;
      var p = project(Math.cos(a) * radius, height, Math.sin(a) * radius, pose);
      if (!p) return null;
      pts.push(p);
    }
    return pts;
  }

  function tracePolygon(ctx, pts, reverse) {
    var n = pts.length;
    for (var i = 0; i < n; i++) {
      var p = pts[reverse ? n - 1 - i : i];
      if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    }
    ctx.closePath();
  }

  function lightAngle() {
    return Math.atan2(sky.ly - sky.cy, sky.lx - sky.cx);
  }

  function drawStars(ctx, now, alpha, twinkle) {
    if (alpha < 0.01) return;
    var stars = sky.stars;
    var shiftX = sky.tiltZ * 160;
    var shiftY = sky.rise * sky.h * 0.45;
    for (var pass = 0; pass < 2; pass++) {
      ctx.fillStyle = pass ? 'rgb(' + SKY + ')' : 'rgb(' + FELT + ')';
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        if (s.blue !== !!pass) continue;
        var x = s.x * sky.w + shiftX * s.layer;
        var y = (s.y * sky.h + shiftY * s.layer) % sky.h;
        var tw = twinkle ? 0.65 + 0.35 * Math.sin(now * 0.0016 + s.p) : 1;
        ctx.globalAlpha = s.a * tw * alpha;
        ctx.fillRect(x, y, s.r, s.r);
      }
    }
    ctx.globalAlpha = 1;
  }

  /* The felt dome: dark everywhere except the opening of the crown. */
  function drawFelt(ctx, pose, alpha) {
    if (alpha < 0.01) return;
    var hole = ringPoints(0.92, CROWN_H, 48, pose);
    if (!hole) return;
    ctx.beginPath();
    ctx.rect(0, 0, sky.w, sky.h);
    tracePolygon(ctx, hole, true);
    ctx.fillStyle = 'rgba(' + INK + ',' + alpha.toFixed(3) + ')';
    ctx.fill('evenodd');
  }

  /* Uyks: the poles that run from the crown down to the walls. */
  function drawSpokes(ctx, pose, alpha) {
    var n = sky.spokes;
    var la = lightAngle();
    var lightStrength = 0.45 + 0.55 * sky.lightOn;
    ctx.fillStyle = 'rgb(' + GOLD + ')';
    for (var i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2;
      var grow = easeOut(clamp(sky.intro * 1.7 - (i % 8) / 8 * 0.7, 0, 1));
      if (grow <= 0) continue;
      var ca = Math.cos(a), sa = Math.sin(a);
      var r1 = lerp(1.12, 5.6, grow);
      var h1 = lerp(CROWN_H - 0.08, CROWN_H - 2.75, grow);
      var p = project(ca * 1.12, CROWN_H - 0.08, sa * 1.12, pose);
      if (!p) continue;
      var q = project(ca * r1, h1, sa * r1, pose);
      if (!q) {
        // clip the pole where it passes the camera plane
        var lo = 0, hi = grow, mid;
        for (var k = 0; k < 6; k++) {
          mid = (lo + hi) / 2;
          if (project(ca * lerp(1.12, 5.6, mid), lerp(CROWN_H - 0.08, CROWN_H - 2.75, mid), sa * lerp(1.12, 5.6, mid), pose)) lo = mid; else hi = mid;
        }
        q = project(ca * lerp(1.12, 5.6, lo), lerp(CROWN_H - 0.08, CROWN_H - 2.75, lo), sa * lerp(1.12, 5.6, lo), pose);
        if (!q) continue;
      }
      var dx = q.x - p.x, dy = q.y - p.y;
      var len = Math.hypot(dx, dy) || 1;
      var nx = -dy / len, ny = dx / len;
      var wp = Math.min(0.028 * p.f, 30), wq = Math.min(0.05 * q.f, 46);
      var screenA = Math.atan2(p.y - sky.cy, p.x - sky.cx);
      var lit = 0.5 + 0.5 * Math.cos(screenA - la);
      lit = lit * lit * lightStrength;
      ctx.globalAlpha = alpha * (0.16 + 0.62 * lit);
      ctx.beginPath();
      ctx.moveTo(p.x + nx * wp, p.y + ny * wp);
      ctx.lineTo(q.x + nx * wq, q.y + ny * wq);
      ctx.lineTo(q.x - nx * wq, q.y - ny * wq);
      ctx.lineTo(p.x - nx * wp, p.y - ny * wp);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  /* Kulduresh: the crossing arches inside the crown, bulging up into the sky. */
  function drawArches(ctx, pose, alpha) {
    var offsets = [-0.34, 0, 0.34];
    var R = 0.92;
    var steps = sky.low ? 12 : 20;
    var la = lightAngle();
    ctx.lineCap = 'round';
    for (var set = 0; set < 2; set++) {
      for (var o = 0; o < offsets.length; o++) {
        var c = offsets[o];
        var half = Math.sqrt(R * R - c * c);
        var pts = [];
        var fSum = 0;
        for (var s = 0; s <= steps; s++) {
          var u = lerp(-half, half, s / steps);
          var bulge = 0.42 * (1 - (u * u) / (half * half));
          var x = set ? c : u;
          var z = set ? u : c;
          var p = project(x, CROWN_H + bulge, z, pose);
          if (!p) { pts = null; break; }
          pts.push(p);
          fSum += p.f;
        }
        if (!pts) continue;
        var dir = set ? Math.PI / 2 : 0;
        var lit = 0.55 + 0.45 * Math.abs(Math.cos(dir - la));
        ctx.strokeStyle = 'rgba(' + GOLD + ',' + (alpha * (0.55 + 0.4 * lit * (0.5 + 0.5 * sky.lightOn))).toFixed(3) + ')';
        ctx.lineWidth = Math.max(1.5, 0.042 * (fSum / pts.length));
        ctx.beginPath();
        for (var j = 0; j < pts.length; j++) {
          if (j === 0) ctx.moveTo(pts[j].x, pts[j].y); else ctx.lineTo(pts[j].x, pts[j].y);
        }
        ctx.stroke();
      }
    }
  }

  /* The crown ring itself, with real thickness: underside, inner wall and carved dots. */
  function drawRing(ctx, pose, alpha) {
    var seg = sky.low ? 48 : 72;
    var bottom = CROWN_H - 0.14;
    var outer = ringPoints(1.14, bottom, seg, pose);
    var innerB = ringPoints(0.92, bottom, seg, pose);
    var innerT = ringPoints(0.92, CROWN_H, seg, pose);
    if (!outer || !innerB || !innerT) return;

    // inner wall (seen from below, between the bottom and top edge of the opening)
    ctx.beginPath();
    tracePolygon(ctx, innerB, false);
    tracePolygon(ctx, innerT, true);
    ctx.fillStyle = 'rgba(' + GOLD + ',' + (alpha * 0.32).toFixed(3) + ')';
    ctx.fill('evenodd');

    // underside annulus, lit along the light direction
    var la = lightAngle();
    var reach = sky.r0 * 1.4;
    var gx = Math.cos(la) * reach, gy = Math.sin(la) * reach;
    var grad = ctx.createLinearGradient(sky.cx - gx, sky.cy - gy, sky.cx + gx, sky.cy + gy);
    var boost = 0.5 + 0.5 * sky.lightOn;
    grad.addColorStop(0, 'rgba(' + GOLD + ',' + (alpha * 0.42).toFixed(3) + ')');
    grad.addColorStop(1, 'rgba(' + GOLD + ',' + (alpha * (0.75 + 0.25 * boost)).toFixed(3) + ')');
    ctx.beginPath();
    tracePolygon(ctx, outer, false);
    tracePolygon(ctx, innerB, true);
    ctx.fillStyle = grad;
    ctx.fill('evenodd');

    // carved ornament: dark dots around the ring
    var dots = sky.low ? 24 : 36;
    ctx.fillStyle = 'rgba(' + INK + ',' + (alpha * 0.75).toFixed(3) + ')';
    for (var i = 0; i < dots; i++) {
      var a = (i / dots) * Math.PI * 2;
      var p = project(Math.cos(a) * 1.03, bottom - 0.001, Math.sin(a) * 1.03, pose);
      if (!p) continue;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1, 0.022 * p.f), 0, Math.PI * 2);
      ctx.fill();
    }

    // fine edges
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(' + FELT + ',' + (alpha * 0.28).toFixed(3) + ')';
    ctx.beginPath(); tracePolygon(ctx, outer, false); ctx.stroke();
    ctx.strokeStyle = 'rgba(' + SKY + ',' + (alpha * 0.35).toFixed(3) + ')';
    ctx.beginPath(); tracePolygon(ctx, innerT, false); ctx.stroke();
  }

  /* Түндік: the felt flap that covers the crown, pulled open during the intro. */
  function drawTundik(ctx, pose, alpha) {
    if (sky.intro >= 1) return;
    var theta = easeInOut(clamp(sky.intro * 1.15, 0, 1)) * 1.95;
    var fade = 1 - Math.pow(sky.intro, 4);
    var seg = 36;
    var z0 = -1.05;
    var pts = [];
    for (var i = 0; i < seg; i++) {
      var a = (i / seg) * Math.PI * 2;
      var x = Math.cos(a) * 1.05;
      var z = Math.sin(a) * 1.05;
      var dz = z - z0;
      var p = project(x, CROWN_H + 0.05 + dz * Math.sin(theta), z0 + dz * Math.cos(theta), pose);
      if (!p) return;
      pts.push(p);
    }
    ctx.beginPath();
    tracePolygon(ctx, pts, false);
    ctx.fillStyle = 'rgba(' + INK + ',' + (fade * alpha).toFixed(3) + ')';
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(' + GOLD + ',' + (fade * alpha * 0.6).toFixed(3) + ')';
    ctx.stroke();
  }

  function drawPulse(ctx, pose, now, alpha) {
    if (sky.pulseStart < 0) return;
    var t = (now - sky.pulseStart) / 900;
    if (t >= 1) { sky.pulseStart = -1; return; }
    var ring = ringPoints(1.14 + easeOut(t) * 2.4, CROWN_H - 0.14, 48, pose);
    if (!ring) return;
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(' + SKY + ',' + ((1 - t) * 0.8 * Math.max(alpha, 0.35)).toFixed(3) + ')';
    ctx.beginPath();
    tracePolygon(ctx, ring, false);
    ctx.stroke();
  }

  function drawMeteor(ctx, now) {
    var m = sky.meteor;
    if (!m) return;
    var t = (now - m.start) / 850;
    if (t >= 1) { sky.meteor = null; return; }
    var hx = m.x + m.dx * easeOut(t);
    var hy = m.y + m.dy * easeOut(t);
    var tail = 140;
    var len = Math.hypot(m.dx, m.dy);
    var tx = hx - (m.dx / len) * tail;
    var ty = hy - (m.dy / len) * tail;
    var grad = ctx.createLinearGradient(hx, hy, tx, ty);
    var a = Math.sin(Math.PI * t);
    grad.addColorStop(0, 'rgba(' + FELT + ',' + a.toFixed(3) + ')');
    grad.addColorStop(1, 'rgba(' + FELT + ',0)');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(tx, ty);
    ctx.stroke();
  }

  /* Dawn: the horizon warms and a 32-ray sun (as on the flag of Kazakhstan) rises. */
  function drawDawn(ctx) {
    var d = sky.dawn;
    if (d < 0.005) return;
    var w = sky.w, h = sky.h;
    var glow = ctx.createLinearGradient(0, h, 0, h * 0.35);
    glow.addColorStop(0, 'rgba(' + GOLD + ',' + (0.26 * d).toFixed(3) + ')');
    glow.addColorStop(0.45, 'rgba(' + SKY + ',' + (0.05 * d).toFixed(3) + ')');
    glow.addColorStop(1, 'rgba(' + SKY + ',0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, h * 0.35, w, h * 0.65);

    var R = Math.min(w, h) * (sky.wide ? 0.13 : 0.17);
    var sx = w * (sky.wide ? 0.72 : 0.5);
    var sy = h + R * 0.4 - easeOut(d) * R * 1.9;
    var rot = d * 0.5;
    ctx.fillStyle = 'rgba(' + GOLD + ',' + (0.32 * d).toFixed(3) + ')';
    ctx.beginPath();
    for (var i = 0; i < 32; i++) {
      var a = rot + (i / 32) * Math.PI * 2;
      var spread = Math.PI / 64 * 0.7;
      ctx.moveTo(sx + Math.cos(a - spread) * R * 1.22, sy + Math.sin(a - spread) * R * 1.22);
      ctx.lineTo(sx + Math.cos(a) * R * 1.72, sy + Math.sin(a) * R * 1.72);
      ctx.lineTo(sx + Math.cos(a + spread) * R * 1.22, sy + Math.sin(a + spread) * R * 1.22);
    }
    ctx.fill();
    ctx.fillStyle = 'rgba(' + GOLD + ',' + (0.42 * d).toFixed(3) + ')';
    ctx.beginPath();
    ctx.arc(sx, sy, R, 0, Math.PI * 2);
    ctx.fill();
  }

  function stepSky(now) {
    var k = 0.12;
    if (reducedMotion()) {
      sky.intro = 1;
      sky.rise = sky.riseT; sky.dawn = sky.dawnT;
      sky.tiltX = sky.tiltZ = 0; sky.lightOn = 0;
      return true;
    }
    sky.intro = clamp((now - sky.introStart) / INTRO_MS, 0, 1);
    sky.rise = lerp(sky.rise, sky.riseT, k);
    sky.dawn = lerp(sky.dawn, sky.dawnT, k);
    sky.tiltX = lerp(sky.tiltX, sky.tiltXT, 0.08);
    sky.tiltZ = lerp(sky.tiltZ, sky.tiltZT, 0.08);
    sky.lx = lerp(sky.lx, sky.lxT, 0.1);
    sky.ly = lerp(sky.ly, sky.lyT, 0.1);
    sky.lightOn = lerp(sky.lightOn, sky.lightOnT, 0.06);
    return Math.abs(sky.rise - sky.riseT) < 0.0005 &&
      Math.abs(sky.dawn - sky.dawnT) < 0.0005 &&
      Math.abs(sky.tiltX - sky.tiltXT) < 0.0005 &&
      Math.abs(sky.tiltZ - sky.tiltZT) < 0.0005 &&
      Math.abs(sky.lx - sky.lxT) < 0.5 && Math.abs(sky.ly - sky.lyT) < 0.5 &&
      Math.abs(sky.lightOn - sky.lightOnT) < 0.005;
  }

  function drawCrown(ctx, pose, feltAlpha, crownAlpha) {
    drawFelt(ctx, pose, feltAlpha);
    drawSpokes(ctx, pose, crownAlpha);
    drawArches(ctx, pose, crownAlpha);
    drawRing(ctx, pose, crownAlpha);
    drawTundik(ctx, pose, crownAlpha);
  }

  function crownLayer() {
    if (!sky.cache) {
      sky.cache = document.createElement('canvas');
      sky.cacheCtx = sky.cache.getContext('2d');
    }
    if (sky.cache.width !== sky.canvas.width || sky.cache.height !== sky.canvas.height) {
      sky.cache.width = sky.canvas.width;
      sky.cache.height = sky.canvas.height;
      sky.cacheValid = false;
    }
    sky.cacheCtx.setTransform(sky.dpr, 0, 0, sky.dpr, 0, 0);
    return sky.cacheCtx;
  }

  /* useCache: the crown is perfectly still (only the stars twinkle), so its
     ~200 spokes, arches and rings are rasterised once into an offscreen layer
     and blitted on each twinkle frame instead of being re-stroked 9 times a second. */
  function drawSky(now, useCache) {
    var ctx = sky.ctx;
    var rise = easeInOut(sky.rise);
    var introSpin = (1 - easeOut(sky.intro)) * -0.5;
    var spin = sky.rise * 1.1 + introSpin;
    var pose = {
      cs: Math.cos(spin), ss: Math.sin(spin),
      cx: Math.cos(sky.tiltX), sx: Math.sin(sky.tiltX),
      cz: Math.cos(sky.tiltZ), sz: Math.sin(sky.tiltZ),
      camY: CROWN_H * 0.95 * rise
    };
    var twinkle = !sky.low && !reducedMotion();
    var base = sky.wide ? 1 : 0.7;
    var crownAlpha = base * (1 - 0.5 * smoothstep(0.08, 0.45, sky.rise)) * (1 - smoothstep(0.68, 0.98, sky.rise));
    var feltAlpha = 0.82 * (1 - smoothstep(0.15, 0.7, sky.rise));
    var starAlpha = (0.45 + 0.55 * smoothstep(0, 0.6, sky.rise)) * (1 - 0.75 * sky.dawn);

    ctx.clearRect(0, 0, sky.w, sky.h);
    drawStars(ctx, now, starAlpha, twinkle);
    drawMeteor(ctx, now);
    drawDawn(ctx);
    if (crownAlpha > 0.01) {
      if (useCache) {
        if (!sky.cacheValid) {
          var layer = crownLayer();
          layer.clearRect(0, 0, sky.w, sky.h);
          drawCrown(layer, pose, feltAlpha * base, crownAlpha);
          sky.cacheValid = true;
        }
        ctx.drawImage(sky.cache, 0, 0, sky.w, sky.h);
      } else {
        drawCrown(ctx, pose, feltAlpha * base, crownAlpha);
      }
    }
    if (!useCache) sky.cacheValid = false;
    drawPulse(ctx, pose, now, crownAlpha);
  }

  function skyFrame(now) {
    sky.raf = 0;
    if (sky.hidden) return;
    var settled = stepSky(now);
    var busy = !settled || sky.intro < 1 || sky.pulseStart >= 0 || sky.meteor;
    // Note: every input that moves the crown (scroll, pointer, intro, pulse) makes the
    // frame "busy", which draws live and invalidates the layer.
    drawSky(now, !busy && !sky.low && !reducedMotion());
    if (busy && !reducedMotion()) {
      requestSky();
    } else if (!sky.low && !reducedMotion()) {
      clearTimeout(sky.timer);
      sky.timer = setTimeout(requestSky, 110); // slow twinkle on capable desktops only
    }
  }

  function requestSky() {
    if (!sky.ctx || sky.raf || sky.hidden) return;
    sky.raf = requestAnimationFrame(skyFrame);
  }

  function skyPulse() {
    if (!sky.ctx || reducedMotion()) return;
    sky.pulseStart = performance.now();
    requestSky();
  }

  function skyMeteor() {
    if (!sky.ctx || reducedMotion()) return;
    sky.meteor = {
      start: performance.now(),
      x: sky.w * (0.55 + Math.random() * 0.4),
      y: sky.h * (0.05 + Math.random() * 0.2),
      dx: -sky.w * 0.35,
      dy: sky.h * 0.28
    };
    requestSky();
  }

  function initSky() {
    var canvas = $('[data-sky]');
    if (!canvas || !canvas.getContext) return;
    sky.canvas = canvas;
    sky.ctx = canvas.getContext('2d');
    if (!sky.ctx) return;
    skyLayout();
    sky.introStart = performance.now();
    requestSky();

    document.addEventListener('visibilitychange', function () {
      sky.hidden = document.visibilityState === 'hidden';
      if (sky.hidden) {
        if (sky.raf) cancelAnimationFrame(sky.raf);
        sky.raf = 0;
        clearTimeout(sky.timer);
      } else {
        requestSky();
      }
    });
    onQueryChange(lowPowerQuery, function () { skyLayout(); requestSky(); });
  }

  /* =========================================================
     POINTER — tilt the sky, move the lamp, light the letters
     ========================================================= */
  var lamp = $('[data-lamp]');
  var pointer = { x: -9999, y: -9999, ticking: false };

  function pointerFrame() {
    pointer.ticking = false;
    if (lamp) lamp.style.transform = 'translate3d(' + pointer.x.toFixed(1) + 'px,' + pointer.y.toFixed(1) + 'px,0)';
    updateLetters(pointer.x, pointer.y);
  }

  function initPointer() {
    window.addEventListener('pointermove', function (event) {
      if (!finePointer() || event.pointerType === 'touch') return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      sky.tiltXT = (event.clientY / window.innerHeight - 0.5) * -0.16;
      sky.tiltZT = (event.clientX / window.innerWidth - 0.5) * 0.18;
      sky.lxT = event.clientX;
      sky.lyT = event.clientY;
      sky.lightOnT = 1;
      if (lamp && !lamp.classList.contains('is-on')) lamp.classList.add('is-on');
      requestSky();
      if (!pointer.ticking) {
        pointer.ticking = true;
        requestAnimationFrame(pointerFrame);
      }
    }, { passive: true });

    document.addEventListener('pointerleave', function () {
      sky.tiltXT = 0;
      sky.tiltZT = 0;
      sky.lightOnT = 0;
      if (lamp) lamp.classList.remove('is-on');
      resetLetters();
      requestSky();
    });
  }

  /* ---------- Spotlight inside cards ---------- */
  function initSpotlight() {
    $$('[data-spotlight]').forEach(function (el) {
      var pending = null;
      el.addEventListener('pointermove', function (event) {
        if (!finePointer()) return;
        if (!pending) {
          requestAnimationFrame(function () {
            var rect = el.getBoundingClientRect();
            el.style.setProperty('--sx', (pending.x - rect.left).toFixed(0) + 'px');
            el.style.setProperty('--sy', (pending.y - rect.top).toFixed(0) + 'px');
            pending = null;
          });
        }
        pending = { x: event.clientX, y: event.clientY };
      }, { passive: true });
    });
  }

  /* =========================================================
     TECHNOLOGY CONSTELLATION — built from the translated skill lists.
     A skill that belongs to several groups becomes a bridge star.
     ========================================================= */
  var constellation = { holder: null, groups: [], built: false, lit: false };
  var HUBS = [
    { x: 120, y: 92 }, { x: 480, y: 92 },
    { x: 120, y: 262 }, { x: 480, y: 262 }
  ];

  function svgEl(name, attrs) {
    var el = document.createElementNS(SVG_NS, name);
    Object.keys(attrs || {}).forEach(function (key) { el.setAttribute(key, attrs[key]); });
    return el;
  }

  function buildConstellation() {
    var holder = constellation.holder;
    if (!holder) return;
    var groupEls = $$('.skill-group');
    var nodes = [];
    var byLabel = {};

    groupEls.forEach(function (groupEl, g) {
      $$('.chips li', groupEl).forEach(function (li) {
        var label = li.textContent.trim();
        var key = label.toLocaleLowerCase();
        if (!byLabel[key]) {
          byLabel[key] = { label: label, groups: [] };
          nodes.push(byLabel[key]);
        }
        if (byLabel[key].groups.indexOf(g) === -1) byLabel[key].groups.push(g);
      });
    });

    var perGroupIndex = [0, 0, 0, 0];
    var perGroupCount = [0, 0, 0, 0];
    nodes.forEach(function (node) { if (node.groups.length === 1) perGroupCount[node.groups[0]]++; });

    nodes.forEach(function (node) {
      if (node.groups.length > 1) {
        var sx = 0, sy = 0;
        node.groups.forEach(function (g) { sx += HUBS[g].x; sy += HUBS[g].y; });
        node.x = sx / node.groups.length;
        node.y = sy / node.groups.length + (sy / node.groups.length < 170 ? -44 : 44);
      } else {
        var g = node.groups[0];
        var hub = HUBS[g];
        var count = perGroupCount[g];
        var idx = perGroupIndex[g]++;
        var toward = Math.atan2(170 - hub.y, 300 - hub.x);
        var spread = Math.min(1.7, 0.85 * count);
        var a = toward + Math.PI + (count > 1 ? (idx / (count - 1) - 0.5) * spread : 0);
        var r = 62 + (idx % 2) * 14;
        node.x = hub.x + Math.cos(a) * r;
        node.y = hub.y + Math.sin(a) * r;
      }
    });

    var svg = svgEl('svg', { viewBox: '0 0 600 340', focusable: 'false' });
    var edges = svgEl('g');
    var stars = svgEl('g');
    var k = 0;

    groupEls.forEach(function (groupEl, g) {
      var hub = HUBS[g];
      if (!hub) return;
      var hubGroup = svgEl('g', { 'class': 'c-node c-hubnode', 'data-g': String(g) });
      hubGroup.style.setProperty('--k', String(k++));
      hubGroup.appendChild(svgEl('circle', { 'class': 'c-halo', cx: hub.x, cy: hub.y, r: 12 }));
      hubGroup.appendChild(svgEl('circle', { 'class': 'c-hub', cx: hub.x, cy: hub.y, r: 3.5 }));
      var leftSide = hub.x < 300;
      var title = svgEl('text', {
        'class': 'c-hub-label',
        x: hub.x + (leftSide ? 18 : -18),
        y: hub.y + 4,
        'text-anchor': leftSide ? 'start' : 'end'
      });
      var heading = $('h4', groupEl);
      title.textContent = heading ? heading.textContent.trim() : '';
      hubGroup.appendChild(title);
      stars.appendChild(hubGroup);
    });

    nodes.forEach(function (node) {
      node.groups.forEach(function (g) {
        var hub = HUBS[g];
        var dx = node.x - hub.x, dy = node.y - hub.y;
        var mx = hub.x + dx / 2 - dy * 0.12;
        var my = hub.y + dy / 2 + dx * 0.12;
        var path = svgEl('path', {
          'class': 'c-edge',
          d: 'M' + hub.x + ' ' + hub.y + 'Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + node.x.toFixed(1) + ' ' + node.y.toFixed(1),
          pathLength: '1',
          'data-g': String(g)
        });
        path.style.setProperty('--k', String(k));
        edges.appendChild(path);
      });

      var group = svgEl('g', { 'class': 'c-node', 'data-g': node.groups.join(' ') });
      group.style.setProperty('--k', String(k++));
      var bridge = node.groups.length > 1;
      group.appendChild(svgEl('circle', { 'class': 'c-halo', cx: node.x, cy: node.y, r: bridge ? 11 : 7 }));
      group.appendChild(svgEl('circle', { 'class': 'c-star', cx: node.x, cy: node.y, r: bridge ? 3.6 : 2.4 }));
      var halfWidth = Array.from(node.label).length * 3.4 + 4;
      var label = svgEl('text', {
        'class': 'c-label',
        x: clamp(node.x, halfWidth, 600 - halfWidth).toFixed(1),
        y: node.y + (node.y < 170 ? -12 : 20),
        'text-anchor': 'middle'
      });
      label.textContent = node.label;
      group.appendChild(label);
      stars.appendChild(group);
    });

    svg.appendChild(edges);
    svg.appendChild(stars);
    holder.replaceChildren(svg);
    constellation.groups = groupEls;
    constellation.built = true;
    if (constellation.lit || reducedMotion()) holder.classList.add('is-lit');
  }

  function setConstellationActive(index) {
    var holder = constellation.holder;
    if (!holder) return;
    constellation.groups.forEach(function (el, g) { el.classList.toggle('is-active', g === index); });
    if (index === null) {
      holder.removeAttribute('data-active');
      $$('.is-active', holder).forEach(function (el) { el.classList.remove('is-active'); });
      return;
    }
    holder.setAttribute('data-active', String(index));
    $$('[data-g]', holder).forEach(function (el) {
      var groups = el.getAttribute('data-g').split(' ');
      el.classList.toggle('is-active', groups.indexOf(String(index)) !== -1);
    });
  }

  function initConstellation() {
    constellation.holder = $('[data-constellation]');
    if (!constellation.holder) return;
    $$('.skill-group').forEach(function (groupEl, g) {
      groupEl.addEventListener('pointerenter', function () { setConstellationActive(g); });
      groupEl.addEventListener('pointerleave', function () { setConstellationActive(null); });
    });

    if (!('IntersectionObserver' in window) || reducedMotion()) {
      constellation.lit = true;
      constellation.holder.classList.add('is-lit');
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      constellation.lit = true;
      constellation.holder.classList.add('is-lit');
      observer.disconnect();
    }, { threshold: 0.3 });
    observer.observe(constellation.holder);
  }

  /* =========================================================
     SCROLL STORYTELLING
     ========================================================= */
  var header = $('[data-header]');
  var progressBar = $('[data-progress]');
  var hero = $('#home');
  var about = $('#about');
  var goals = $('#goals');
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

  /* Layout metrics are read once here (on load, resize, language change and
     whenever the page height changes) instead of on every scroll frame. The old
     handler wrote styles and then read offsetHeight/getBoundingClientRect in the
     same frame, forcing a synchronous layout ~60 times a second while scrolling. */
  var layout = { viewport: 0, scrollHeight: 0, heroH: 0, aboutH: 0, goalsTop: 0, statementTop: 0, statementH: 0 };
  var scrollState = { scrolled: null, pastHero: null, lit: -1 };

  function measureLayout() {
    var y = window.scrollY;
    layout.viewport = window.innerHeight;
    layout.scrollHeight = root.scrollHeight;
    layout.heroH = hero ? hero.offsetHeight : layout.viewport;
    layout.aboutH = about ? about.offsetHeight : 0;
    layout.goalsTop = goals ? goals.getBoundingClientRect().top + y : 0;
    if (statement) {
      var rect = statement.getBoundingClientRect();
      layout.statementTop = rect.top + y;
      layout.statementH = rect.height;
    }
    scrollState.lit = -1;
  }

  function updateStatementWords(y) {
    if (!statementWords.length) return;
    if (reducedMotion()) {
      statementWords.forEach(function (word) { word.classList.add('is-on'); });
      return;
    }
    var viewport = layout.viewport;
    var top = layout.statementTop - y;
    var progress = clamp((viewport * 0.85 - top) / (layout.statementH + viewport * 0.35), 0, 1);
    var lit = Math.round(progress * statementWords.length);
    if (lit === scrollState.lit) return;
    scrollState.lit = lit;
    statementWords.forEach(function (word, index) {
      word.classList.toggle('is-on', index < lit);
    });
  }

  function updateSkyTargets(y) {
    if (!sky.ctx) return;
    if (reducedMotion()) {
      sky.riseT = 0;
      sky.dawnT = 0;
    } else {
      var riseDistance = layout.heroH + layout.aboutH * 0.55;
      sky.riseT = clamp(y / riseDistance, 0, 1);
      if (goals) {
        var start = layout.goalsTop;
        var span = Math.max(1, layout.scrollHeight - start);
        sky.dawnT = clamp((y + layout.viewport - start) / span, 0, 1);
      }
    }
    requestSky();
  }

  function updateScroll() {
    scrollTicking = false;
    var y = window.scrollY;
    var max = layout.scrollHeight - layout.viewport;
    if (progressBar) progressBar.style.transform = 'scaleX(' + (max > 0 ? (y / max).toFixed(4) : 0) + ')';
    var scrolled = y > 8;
    if (header && scrolled !== scrollState.scrolled) {
      scrollState.scrolled = scrolled;
      header.classList.toggle('is-scrolled', scrolled);
    }
    var pastHero = y > layout.heroH * 0.55;
    if (pastHero !== scrollState.pastHero) {
      scrollState.pastHero = pastHero;
      body.classList.toggle('is-past-hero', pastHero);
    }
    updateStatementWords(y);
    updateSkyTargets(y);
  }

  function initScroll() {
    window.addEventListener('scroll', function () {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScroll);
      }
    }, { passive: true });

    var resizeTimer;
    var lastW = window.innerWidth;
    var lastH = window.innerHeight;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (window.innerWidth !== lastW || window.innerHeight !== lastH) {
          lastW = window.innerWidth;
          lastH = window.innerHeight;
          skyLayout();
        }
        measureLetters();
        measureLayout();
        updateScroll();
      }, 150);
    });

    /* Page height changes without a resize when details expand, search filters
       projects, or late layout settles: keep the cached metrics honest. */
    if ('ResizeObserver' in window) {
      var remeasureQueued = false;
      new ResizeObserver(function () {
        if (remeasureQueued) return;
        remeasureQueued = true;
        requestAnimationFrame(function () {
          remeasureQueued = false;
          measureLayout();
          updateScroll();
        });
      }).observe(body);
    }
    window.addEventListener('load', function () { measureLayout(); updateScroll(); });
    measureLayout();

    if (hero && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        heroVisible = entries[0].isIntersecting;
        if (!heroVisible) resetLetters();
      }).observe(hero);
    }
    updateScroll();
  }

  /* ---------- Reveal on scroll (headings decode once as they arrive) ---------- */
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
        var heading = $('[data-scramble]', entry.target);
        if (heading && !heading.__decoded) {
          heading.__decoded = true;
          scrambleText(heading, 900);
        }
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (el) { observer.observe(el); });

    // Infinite decorative loops (the forecast ping) only run while their card is on screen.
    var inView = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        entry.target.classList.toggle('is-inview', entry.isIntersecting);
      });
    });
    $$('.project').forEach(function (el) { inView.observe(el); });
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

    onQueryChange(mobileNavQuery, function (event) {
      if (!event.matches && menu.open) setMenu(false);
    });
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
        ['title', 'summary', 'role', 'contribution'].forEach(function (field) {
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
      project.classList.remove('is-found');
      if (match) {
        count++;
        project.classList.add('is-visible');
        if (!reducedMotion()) {
          void project.offsetWidth;
          project.classList.add('is-found');
        }
      }
    });
    state.search = { status: count ? 'found' : 'none', query: query, count: count };
    renderSearchStatus();
    if (count) skyMeteor();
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
        if (!finePointer()) return;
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
    initConstellation();
    setLanguage(resolveInitialLanguage());
    initLanguageSwitch();
    initSky();
    initScroll();
    initReveal();
    initActiveNav();
    initPointer();
    initSpotlight();
    initMagnetic();

    requestAnimationFrame(function () {
      measureLetters();
      introScramble();
    });

    onQueryChange(motionQuery, function () {
      updateScroll();
      requestSky();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
