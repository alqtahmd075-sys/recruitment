/* =========================================================
   live.js — سعر الدولار النهاردة (Currency-api)
   المصدر: https://github.com/fawazahmed0/currency-api (مفيش مفتاح، HTTPS + CORS)
   بيحط تقدير بالدولار جنب الرواتب بالجنيه، ولو الـ API وقع مفيش حاجة بتظهر.
   ========================================================= */
(function () {
  'use strict';

  var FX_URL = 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json';
  var CACHE_KEY = 'wz-fx-usd-v1';
  var TTL = 12 * 60 * 60 * 1000;
  var TIMEOUT = 6000;
  var rate = null;

  function readCache() {
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var box = JSON.parse(raw);
      if (!box || !box.rate || !box.at) return null;
      if (Date.now() - box.at > TTL) return null;
      return Number(box.rate) || null;
    } catch (e) { return null; }
  }
  function writeCache(r) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), rate: r })); } catch (e) {}
  }

  function fetchRate() {
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, TIMEOUT);
    var opts = ctrl ? { signal: ctrl.signal } : {};
    return fetch(FX_URL, opts).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (json) {
      clearTimeout(timer);
      var v = json && json.usd ? Number(json.usd.egp) : NaN;
      if (!v || isNaN(v) || v <= 0) throw new Error('bad rate');
      return v;
    }).catch(function (e) { clearTimeout(timer); throw e; });
  }

  function norm(s) {
    return String(s || '')
      .replace(/[٠-٩]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); })
      .replace(/[,\u066C]/g, '')
      .replace(/\u00A0/g, ' ');
  }

  function usd(egp) {
    var v = egp / rate;
    if (v >= 1000) return '$' + Math.round(v / 10) * 10;
    return '$' + Math.round(v);
  }

  function rangeText(txt) {
    var t = norm(txt);
    var m = t.match(/(\d+(?:\.\d+)?)\s*(?:-|–|إلى)\s*(\d+(?:\.\d+)?)/);
    if (m) return usd(Number(m[1])) + '–' + usd(Number(m[2]));
    var one = t.match(/(\d+(?:\.\d+)?)/);
    if (one) return usd(Number(one[1]));
    return null;
  }

  function chip(text) {
    var s = document.createElement('span');
    s.className = 'fx-usd';
    s.dir = 'ltr';
    s.textContent = '≈ ' + text;
    s.title = 'تقدير تقريبي بسعر الدولار النهاردة (1$ = ' + rate.toFixed(2) + ' ج.م)';
    return s;
  }

  function apply() {
    if (!rate) return;
    var view = document.getElementById('view');
    if (!view) return;

    /* كروت الوظائف: <span class="pill">18,000 - 28,000 ج.م</span> */
    Array.prototype.forEach.call(view.querySelectorAll('.pill'), function (el) {
      if (el.getAttribute('data-fx')) return;
      var txt = norm(el.textContent);
      if (!/ج\.?\s*م/.test(txt)) return;
      var t = rangeText(txt);
      el.setAttribute('data-fx', '1');
      if (!t || !el.parentNode) return;
      el.parentNode.insertBefore(chip(t), el.nextSibling);
    });

    /* صفحة الوظيفة: <div class="pd-price"><b>...</b><span>ج.م / شهر</span></div> */
    Array.prototype.forEach.call(view.querySelectorAll('.pd-price'), function (el) {
      if (el.getAttribute('data-fx')) return;
      var t = rangeText(el.textContent);
      el.setAttribute('data-fx', '1');
      if (!t) return;
      var c = chip(t + ' / شهر');
      el.appendChild(c);
    });

    /* صفحة التقديم: <div class="sum-row total"><span>الراتب</span><b>... ج.م</b></div> */
    Array.prototype.forEach.call(view.querySelectorAll('.sum-row.total b'), function (el) {
      if (el.getAttribute('data-fx')) return;
      var t = rangeText(el.textContent);
      el.setAttribute('data-fx', '1');
      if (!t || !el.parentNode) return;
      el.parentNode.insertBefore(chip(t), el.nextSibling);
    });
  }

  var STYLE = '.fx-usd{font-size:.76rem;color:var(--muted);font-weight:600;white-space:nowrap;' +
    'margin-inline-start:6px;opacity:.85}' +
    '.pd-price .fx-usd{display:block;margin:4px 0 0;font-size:.82rem}' +
    '.sum-row .fx-usd{font-size:.76rem}';

  function ensureStyle() {
    if (document.getElementById('fx-style')) return;
    var s = document.createElement('style');
    s.id = 'fx-style';
    s.textContent = STYLE;
    document.head.appendChild(s);
  }

  var timer = null;
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(function () { ensureStyle(); apply(); }, 120);
  }

  function start() {
    var cached = readCache();
    if (cached) { rate = cached; schedule(); }
    fetchRate().then(function (r) {
      rate = r;
      writeCache(r);
      schedule();
    }).catch(function () { /* السعر مش متاح: مفيش تقدير بالدولار، والموقع عادي */ });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

  var view = document.getElementById('view');
  if (view && window.MutationObserver) {
    new MutationObserver(schedule).observe(view, { childList: true, subtree: true });
  }
  window.addEventListener('hashchange', schedule);
})();
