(function () {
  'use strict';

  /* ---------- Data (demo) ---------- */
  var MENU = [
    { n: 'Hara Bhara Kabab', c: 'starters', v: 1, p: 349, s: 1, d: 'Spinach, peas and potato patties, pan seared with mint chutney.', t: 'Popular' },
    { n: 'Dahi ke Kabab', c: 'starters', v: 1, p: 379, s: 1, d: 'Hung curd kebabs with a crisp edge and a soft, creamy centre.', t: 'Trending' },
    { n: 'Paneer Tikka', c: 'starters', v: 1, p: 399, s: 2, d: 'Clay oven paneer, bell peppers and onions in a smoky marinade.' },
    { n: 'Chicken Malai Tikka', c: 'starters', v: 0, p: 449, s: 1, d: 'Creamy cashew and cheese marinated chicken, charred to order.' },
    { n: 'Mutton Seekh Kabab', c: 'starters', v: 0, p: 529, s: 2, d: 'Minced mutton skewers with whole spices and fresh herbs.' },
    { n: 'Dal Makhani', c: 'mains', v: 1, p: 399, s: 1, d: 'Black lentils simmered overnight, finished with butter and cream.', t: 'Bestseller' },
    { n: 'Chaap Butter Masala', c: 'mains', v: 1, p: 429, s: 1, d: 'Soya chaap in a rich, silky tomato and butter gravy.', t: 'Trending' },
    { n: 'Paneer Lababdar', c: 'mains', v: 1, p: 449, s: 1, d: 'Cottage cheese in a velvety onion and tomato gravy.' },
    { n: 'Chicken Kadhai', c: 'mains', v: 0, p: 499, s: 3, d: 'Bold kadhai masala, crushed pepper and capsicum. A guest favourite.', t: 'Popular' },
    { n: 'Butter Chicken', c: 'mains', v: 0, p: 519, s: 1, d: 'Tandoori chicken in a mellow tomato cream sauce.' },
    { n: 'Veg Dum Biryani', c: 'biryani', v: 1, p: 399, s: 2, d: 'Seasonal vegetables layered with basmati, sealed and slow cooked.' },
    { n: 'Chicken Dum Biryani', c: 'biryani', v: 0, p: 479, s: 2, d: 'Fragrant long grain rice, tender chicken, saffron and fried onions.', t: 'Bestseller' },
    { n: 'Mutton Biryani', c: 'biryani', v: 0, p: 649, s: 2, d: 'Slow cooked mutton, aged basmati and a hint of kewra.' },
    { n: 'Sizzler Chinese (Veg)', c: 'chinese', v: 1, p: 549, s: 2, d: 'Hot plate with noodles, veg manchurian, rice and pepper sauce.', t: 'Popular' },
    { n: 'Sizzler Chinese (Chicken)', c: 'chinese', v: 0, p: 629, s: 2, d: 'Sizzling chicken, noodles and sautéed veggies in garlic sauce.' },
    { n: 'Crispy Chilli Paneer', c: 'chinese', v: 1, p: 379, s: 2, d: 'Wok tossed paneer, peppers and spring onion, sweet and spicy.' }
  ];
  var BUSY = [12, 18, 30, 38, 34, 26, 22, 24, 40, 62, 86, 100, 78, 42]; // 11 AM to midnight, demo
  var BUSY_START = 11;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var inr = function (n) { return '₹' + n.toLocaleString('en-IN'); };

  /* ---------- Nav ---------- */
  var nav = $('#nav'), burger = $('#burger'), links = $('#navLinks'), sticky = $('.sticky');
  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 24);
    var reserve = $('#reserve').getBoundingClientRect();
    var show = window.scrollY > 500 && !(reserve.top < window.innerHeight && reserve.bottom > 0);
    sticky.classList.toggle('show', show);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  burger.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  $$('a', links).forEach(function (a) {
    a.addEventListener('click', function () {
      links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Open status (assumes 11 AM to 11:30 PM, IST) ---------- */
  function istNow() {
    var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    var h = +parts.find(function (p) { return p.type === 'hour'; }).value % 24;
    var m = +parts.find(function (p) { return p.type === 'minute'; }).value;
    return { h: h, m: m, mins: h * 60 + m };
  }
  var now = istNow();
  var isOpen = now.mins >= 11 * 60 && now.mins < 23 * 60 + 30;
  var st = $('#openStatus');
  st.classList.toggle('closed', !isOpen);
  $('#openText').textContent = isOpen ? 'Open now · Closes 11:30 PM' : 'Closed now · Opens 11:00 AM';
  $('#hoursNow').textContent = isOpen ? 'Open · Closes 11:30 PM' : 'Closed · Opens 11:00 AM';

  /* ---------- Popular times ---------- */
  var bars = $('#bars');
  BUSY.forEach(function (v, i) {
    var h = BUSY_START + i, b = document.createElement('div');
    b.className = 'bar' + (h === now.h ? ' now' : '');
    var lbl = (h % 12 || 12) + (h < 12 || h === 24 ? 'a' : 'p');
    b.setAttribute('data-l', lbl);
    b.title = lbl + ': ' + (v > 70 ? 'very busy' : v > 40 ? 'busy' : 'usually quiet');
    b.style.height = '4px'; b.dataset.h = v;
    bars.appendChild(b);
  });

  /* ---------- Menu ---------- */
  var grid = $('#menuGrid'), empty = $('#empty'), q = $('#q'), vegT = $('#veg'), cat = 'all';
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function renderMenu() {
    var term = q.value.trim().toLowerCase();
    var list = MENU.filter(function (d) {
      return (cat === 'all' || d.c === cat) && (!vegT.checked || d.v) &&
        (!term || (d.n + ' ' + d.d).toLowerCase().indexOf(term) > -1);
    });
    grid.innerHTML = list.map(function (d, i) {
      return '<article class="dish" style="animation-delay:' + (i * 40) + 'ms">' +
        '<div class="dish__top"><span class="veg ' + (d.v ? '' : 'nv') + '" role="img" aria-label="' + (d.v ? 'Vegetarian' : 'Non vegetarian') + '"></span>' +
        (d.t ? '<span class="badge">' + esc(d.t) + '</span>' : '') + '</div>' +
        '<h3>' + esc(d.n) + '</h3><p>' + esc(d.d) + '</p>' +
        '<div class="dish__bot"><span class="price">' + inr(d.p) + '</span>' +
        '<span class="spice" aria-label="Spice level ' + d.s + ' of 3">' + '🌶'.repeat(d.s) + '</span></div></article>';
    }).join('');
    empty.hidden = list.length > 0;
  }
  $$('#tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('#tabs button').forEach(function (x) { x.classList.remove('is-on'); x.setAttribute('aria-selected', 'false'); });
      b.classList.add('is-on'); b.setAttribute('aria-selected', 'true');
      cat = b.dataset.cat; renderMenu();
    });
  });
  q.addEventListener('input', renderMenu);
  vegT.addEventListener('change', renderMenu);
  renderMenu();

  /* ---------- Rating bars (illustrative split) ---------- */
  var split = [[5, 88], [4, 8], [3, 2], [2, 1], [1, 1]];
  $('#ratingBars').innerHTML = split.map(function (r) {
    return '<div class="rbar"><span>' + r[0] + '</span><i><b data-w="' + r[1] + '"></b></i><span>' + r[1] + '%</span></div>';
  }).join('');

  /* ---------- Reviews slider ---------- */
  var slides = $('#slides'), n = $$('.slide', slides).length, idx = 0, pips = $('#pips'), timer;
  for (var i = 0; i < n; i++) {
    (function (k) {
      var b = document.createElement('button');
      b.setAttribute('aria-label', 'Go to review ' + (k + 1));
      b.addEventListener('click', function () { go(k, true); });
      pips.appendChild(b);
    })(i);
  }
  function go(k, user) {
    idx = (k + n) % n;
    slides.style.transform = 'translateX(-' + idx * 100 + '%)';
    $$('button', pips).forEach(function (b, j) { b.classList.toggle('on', j === idx); });
    if (user) restart();
  }
  function restart() { clearInterval(timer); timer = setInterval(function () { go(idx + 1); }, 7000); }
  $('#prev').addEventListener('click', function () { go(idx - 1, true); });
  $('#next').addEventListener('click', function () { go(idx + 1, true); });
  go(0); restart();

  /* ---------- Reveal on scroll + count up ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
      if (e.target.contains(bars)) $$('.bar', bars).forEach(function (b) { b.style.height = b.dataset.h + '%'; });
      if (e.target.id === 'reviews' || e.target.closest('#reviews')) $$('.rbar b').forEach(function (b) { b.style.width = b.dataset.w + '%'; });
    });
  }, { threshold: 0.15 }) : null;
  $$('.reveal').forEach(function (el) { io ? io.observe(el) : el.classList.add('in'); });
  if (!io) {
    $$('.bar').forEach(function (b) { b.style.height = b.dataset.h + '%'; });
    $$('.rbar b').forEach(function (b) { b.style.width = b.dataset.w + '%'; });
  }
  // review bars live outside .reveal blocks, observe the rating card
  if (io) { var rc = $('.rating'); rc.classList.add('reveal'); io.observe(rc); }

  /* ---------- Reservation form ---------- */
  var form = $('#resForm'), err = $('#formErr'), toast = $('#toast');
  var dateEl = form.elements.date, todayStr = new Date().toISOString().slice(0, 10);
  dateEl.min = todayStr; dateEl.value = todayStr;
  function showToast(msg) {
    toast.textContent = msg; toast.hidden = false;
    clearTimeout(showToast.t); showToast.t = setTimeout(function () { toast.hidden = true; }, 5000);
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, problems = [];
    ['name', 'phone', 'date', 'time', 'guests'].forEach(function (k) { f[k].classList.remove('bad'); });
    if (f.name.value.trim().length < 2) problems.push('name');
    if (!/^(\+?91)?[6-9]\d{9}$/.test(f.phone.value.replace(/[\s-]/g, ''))) problems.push('phone');
    if (!f.date.value || f.date.value < todayStr) problems.push('date');
    if (!f.time.value) problems.push('time');
    if (!f.guests.value) problems.push('guests');
    if (problems.length) {
      problems.forEach(function (k) { f[k].classList.add('bad'); });
      err.textContent = 'Please check: ' + problems.join(', ') + '.'; err.hidden = false;
      f[problems[0]].focus(); return;
    }
    err.hidden = true;
    showToast('Thanks ' + f.name.value.trim().split(' ')[0] + '! Request noted for ' + f.time.value + '. We will confirm shortly.');
    form.reset(); dateEl.value = todayStr;
  });

  $('#yr').textContent = new Date().getFullYear();
})();
