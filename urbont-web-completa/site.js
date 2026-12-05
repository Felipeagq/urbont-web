/* Urbont · Propuesta B v2 · script compartido (sin dependencias) */
(function () {
  var doc = document.documentElement;
  doc.classList.add('js');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var A = document.body.getAttribute('data-assets') || 'assets/';
  var page = document.body.getAttribute('data-page') || 'home';
  /* En el link compartido (claude.ai) las páginas se cargan sin recargar: la URL pedida llega aquí */
  var NAV = window.__urbontNav || { search: location.search, hash: location.hash };
  window.__urbontNav = null;
  var ARROW = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var APPLE = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.9-.8-3.1-.8C6.8 7.3 5.3 8.2 4.5 9.7c-1.7 2.9-.4 7.2 1.2 9.6.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.9.8 3.1.8c1.3 0 2.1-1.2 2.9-2.4.9-1.3 1.3-2.6 1.3-2.7 0 0-2.7-1-2.7-4zM14.2 5.6c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z"/></svg>';
  var PLAY = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 3l14 9-14 9V3z"/><path d="M5 3l9 9-9 9"/></svg>';

  /* Icono de la app (SUV dentro de la U) */
  var ICON = A + '4_Icono-app/urbont_icono-app_192.png';
  function appIco(size) { return '<img class="app-ico" src="' + ICON + '" alt="" width="' + size + '" height="' + size + '">'; }
  (function () {
    var h = document.head;
    if (!h.querySelector('link[rel="icon"]')) {
      var l = document.createElement('link'); l.rel = 'icon'; l.type = 'image/png'; l.href = A + '4_Icono-app/urbont_favicon-32.png'; h.appendChild(l);
      var t = document.createElement('link'); t.rel = 'apple-touch-icon'; t.href = A + '4_Icono-app/urbont_apple-touch-icon.png'; h.appendChild(t);
    }
  })();

  function stores(cls, icon) {
    return '<div class="stores">' + (icon ? '<span class="app-tile" aria-hidden="true">' + appIco(54) + '</span>' : '') +
      '<a class="store ' + (cls || '') + '" href="#" aria-label="App Store">' + APPLE + '<span class="t"><span class="s1" data-en="Get it on the">Consíguelo en el</span><span class="s2">App Store</span></span></a>' +
      '<a class="store ' + (cls || '') + '" href="#" aria-label="Google Play">' + PLAY + '<span class="t"><span class="s1" data-en="AVAILABLE ON">DISPONIBLE EN</span><span class="s2">Google Play</span></span></a></div>';
  }
  window.UrbontStores = stores;

  /* ---------- Navegación ---------- */
  var links = [
    ['home', 'index.html', 'Inicio', 'Home'],
    ['pasajeros', 'pasajeros.html', 'Pasajeros', 'Passengers'],
    ['conductores', 'conductores.html', 'Conductores', 'Drivers'],
    ['empresas', 'empresas.html', 'Empresas', 'Business'],
    ['seguridad', 'seguridad.html', 'Seguridad', 'Safety'],
    ['ciudades', 'ciudades.html', 'Ciudades', 'Cities']
  ];
  /* Logo marino en tema claro, blanco en tema oscuro */
  var LOGO = '<img class="logo-l" src="' + A + '1_Logo-completo/URBONT_logo-completo_marino.png" alt="Urbont">' +
    '<img class="logo-d" src="' + A + '1_Logo-completo/URBONT_logo-completo_blanco.png" alt="Urbont">';
  function linkHtml(l) { return '<a href="' + l[1] + '" data-en="' + l[3] + '"' + (page === l[0] ? ' class="cur" aria-current="page"' : '') + '>' + l[2] + '</a>'; }
  var nav = document.createElement('header');
  nav.className = 'nav';
  nav.innerHTML = '<div class="nav-in"><div class="nav-bar">' +
    '<a class="nav-logo" href="index.html" aria-label="Urbont">' + LOGO + '</a>' +
    '<nav class="nav-links" aria-label="Principal">' + links.map(linkHtml).join('') + '</nav>' +
    '<div class="nav-r"><button class="theme" type="button" aria-label="Modo claro / oscuro" title="Modo claro / oscuro">' +
    '<svg class="i-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>' +
    '<svg class="i-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>' +
    '<div class="lang" role="group" aria-label="Idioma / Language"><button type="button" data-lang="es" lang="es">ES</button><button type="button" data-lang="en" lang="en">EN</button></div>' +
    '<a class="btn btn-gold btn-sm btn-reg" href="registro.html" data-en="Sign up">Regístrate</a>' +
    '<button class="burger" type="button" aria-expanded="false" aria-label="Menú"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div>' +
    '</div><div class="sheet" hidden>' + links.map(linkHtml).join('') + '<a href="ayuda.html" data-en="Help center"' + (page === 'ayuda' ? ' class="cur"' : '') + '>Centro de ayuda</a>' +
    '<a class="sheet-app" href="index.html#descarga">' + appIco(44) + '<span><b data-en="Download the app">Descarga la app</b><small data-en="iOS and Android · Free">iOS y Android · Gratis</small></span></a>' +
    '<a class="btn btn-gold" href="registro.html" data-en="Sign up">Regístrate</a></div></div>';
  document.body.insertBefore(nav, document.body.firstChild);
  var burger = $('.burger', nav), sheet = $('.sheet', nav);
  /* Tema claro (principal) / oscuro */
  $('.theme', nav).addEventListener('click', function () {
    var dark = doc.getAttribute('data-theme') !== 'dark';
    if (dark) doc.setAttribute('data-theme', 'dark'); else doc.removeAttribute('data-theme');
    try { localStorage.setItem('urbont-theme', dark ? 'dark' : 'light'); } catch (e) {}
  });
  burger.addEventListener('click', function () {
    var open = sheet.hidden;
    sheet.hidden = !open; nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  var progress = document.createElement('div');
  progress.className = 'progress';
  document.body.appendChild(progress);

  /* ---------- Bloque de descarga (urbont.com) ---------- */
  $$('[data-dl]').forEach(function (el) {
    el.innerHTML = '<div class="dl" data-rv>' +
      '<div class="dl-tx"><span class="ey" data-en="Free download">Descarga gratis</span>' +
      '<h2 class="h2"><span data-en="Your next ride is just">Tu próximo viaje está</span> <span class="g" data-en="one tap away">a un tap de distancia</span></h2>' +
      '<p class="lead" data-en="Download Urbont today and get a special discount on your first 3 rides. Welcome to the new mobility.">Descarga Urbont hoy y recibe un descuento especial en tus primeros 3 viajes. Bienvenida a la nueva movilidad.</p>' +
      '<div class="app-row">' + appIco(64) + '<span><b>Urbont</b><small data-en="Rides and mobility">Viajes y movilidad</small><span class="app-stars" aria-label="4.9">★★★★★ <em>4.9</em></span></span></div>' +
      stores() + '<span class="small">Available on iOS &amp; Android</span></div>' +
      '<div class="ph"><img src="' + A + 'banco-de-fotos/01_llegada-chofer-puerta/urbont_llegada-chofer-puerta_01_pexels-7594130.jpg" alt="" style="object-position:40% 50%">' +
      '<span class="dl-badge glass">' + appIco(46) + '<span><b data-en="The Urbont app">La app Urbont</b><small data-en="Your chauffeur, one tap away">Tu chofer a un tap</small></span></span></div></div>';
  });
  $$('[data-stores]').forEach(function (el) { el.outerHTML = stores(el.getAttribute('data-stores'), true); });

  /* ---------- Pie ---------- */
  var foot = document.createElement('footer');
  foot.className = 'foot';
  foot.innerHTML = '<div class="wrap"><div class="foot-g">' +
    '<div style="display:flex;flex-direction:column;gap:14px"><span class="foot-logo">' + LOGO + '</span>' +
    '<p class="small" style="max-width:36ch" data-en="The mobility platform connecting people and cities, creating opportunities and safe experiences on every ride.">La plataforma de movilidad que conecta personas y ciudades, creando oportunidades y experiencias seguras en cada viaje.</p>' +
    '<span style="display:flex;flex-direction:column;gap:4px;font-size:14px"><a href="mailto:contact@urbont.com">contact@urbont.com</a><a href="tel:+18666407712">+1 (866) 640-7712</a><a href="https://wa.me/15616632691" target="_blank" rel="noopener">WhatsApp +1 (561) 663-2691</a></span>' +
    '<a class="foot-app" href="index.html#descarga">' + appIco(48) + '<span><b data-en="Download the Urbont app">Descarga la app Urbont</b><small>App Store · Google Play</small></span></a></div>' +
    '<nav aria-label="Compañía"><span data-en="Company">Compañía</span><a href="#" data-en="About us">Sobre nosotros</a><a href="#" data-en="Careers">Empleo</a><a href="#" data-en="Press">Prensa</a><a href="#" data-en="Investors">Inversores</a></nav>' +
    '<nav aria-label="Servicios"><span data-en="Services">Servicios</span><a href="pasajeros.html" data-en="Ride">Viajar</a><a href="conductores.html" data-en="Drive">Conducir</a><a href="empresas.html" data-en="Urbont for Business">Urbont para Empresas</a><a href="ciudades.html" data-en="Cities">Ciudades</a></nav>' +
    '<nav aria-label="Soporte"><span data-en="Support">Soporte</span><a href="ayuda.html" data-en="Help center">Centro de ayuda</a><a href="seguridad.html" data-en="Safety">Seguridad</a><a href="#" data-en="Terms of service">Términos de servicio</a><a href="#" data-en="Privacy">Privacidad</a></nav>' +
    '</div><div class="legal"><span data-en="© 2026 Urbont Technologies Inc. All rights reserved.·v1.3.0">© 2026 Urbont Technologies Inc. Todos los derechos reservados.·v1.3.0</span>' +
    '<nav aria-label="Legal"><a href="#" data-en="Privacy">Privacidad</a><a href="#" data-en="Terms">Términos</a><a href="#">Cookies</a><a href="#">PQRS</a></nav></div></div>';
  document.body.appendChild(foot);

  /* ---------- Idioma ---------- */
  var state = { lang: 'es' };
  var nodes = $$('[data-en]');
  nodes.forEach(function (n) { n._es = n.textContent; });
  var phs = $$('[data-en-ph]');
  phs.forEach(function (n) { n._es = n.getAttribute('placeholder'); });
  var arias = $$('[data-en-aria]');
  arias.forEach(function (n) { n._esA = n.getAttribute('aria-label'); });
  var hooks = [];
  function renderLang() {
    var en = state.lang === 'en';
    doc.lang = state.lang;
    var t = document.body.getAttribute(en ? 'data-title-en' : 'data-title-es');
    if (t) document.title = t;
    nodes.forEach(function (n) { n.textContent = en ? n.getAttribute('data-en') : n._es; });
    phs.forEach(function (n) { n.setAttribute('placeholder', en ? n.getAttribute('data-en-ph') : n._es); });
    arias.forEach(function (n) { n.setAttribute('aria-label', en ? n.getAttribute('data-en-aria') : n._esA); });
    $$('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === state.lang ? 'true' : 'false'); });
    hooks.forEach(function (f) { f(); });
  }
  $$('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      state.lang = b.getAttribute('data-lang');
      try { localStorage.setItem('urbont-lang', state.lang); } catch (e) {}
      renderLang();
    });
  });

  /* ---------- Flota (portada) ---------- */
  var fleet = $('[data-fleet]');
  if (fleet) {
    var P = A + 'banco-de-fotos/12_vehiculos/';
    var cars = {
      sedan: { word: 'SEDAN', img: P + 'urbont_vehicle_sedan-2026_pexels-26691371.jpg', name: 'Urbont Premium', es: { tag: 'Lujo', desc: 'Vehículos de alta gama con conductores de élite. Experiencia ejecutiva de principio a fin.' }, en: { tag: 'Luxury', desc: 'High-end vehicles with elite drivers. Executive experience from start to finish.' } },
      suv: { word: 'SUV', img: P + 'urbont_vehicle_suv-2026b_pexels-33525861.jpg', name: 'Urbont SUV', es: { tag: 'Grupos', desc: 'Vehículos espaciosos para grupos de hasta 6 personas. Perfecto para familias o salidas con amigos.' }, en: { tag: 'Groups', desc: 'Spacious vehicles for groups of up to 6 people. Perfect for families or outings with friends.' } },
      van: { word: 'VAN', img: P + 'urbont_vehicle_van15_pexels-36377071.jpg', name: 'Urbont Pool', es: { tag: 'Compartido', desc: 'Vans de hasta 15 pasajeros. Comparte el viaje con personas en tu misma ruta, ahorra dinero y reduce tu huella de carbono.' }, en: { tag: 'Shared', desc: 'Vans for up to 15 passengers. Share your ride with people on the same route, save money and reduce your carbon footprint.' } }
    };
    Object.keys(cars).forEach(function (k) { var i = new Image(); i.src = cars[k].img; });
    var cur = 'sedan';
    var renderCar = function (anim) {
      var c = cars[cur], t = c[state.lang];
      $$('[data-car]', fleet).forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-car') === cur ? 'true' : 'false'); });
      var img = $('#f-img', fleet); img.src = c.img; img.alt = c.name;
      $('#f-word', fleet).textContent = c.word;
      $('#f-tag', fleet).textContent = t.tag;
      $('#f-name', fleet).textContent = c.name;
      $('#f-desc', fleet).textContent = t.desc;
      if (anim) {
        [img, $('#f-word', fleet)].forEach(function (el) { el.classList.remove('fx-swap'); void el.offsetWidth; el.classList.add('fx-swap'); });
        ['#f-tag', '#f-name', '#f-desc'].forEach(function (s, i) { var el = $(s, fleet); el.classList.remove('fx-up'); el.style.setProperty('--d', i * 70 + 'ms'); void el.offsetWidth; el.classList.add('fx-up'); });
      }
    };
    $$('[data-car]', fleet).forEach(function (b) { b.addEventListener('click', function () { cur = b.getAttribute('data-car'); renderCar(true); }); });
    hooks.push(function () { renderCar(false); });
  }

  /* ---------- Calculadora (supuestos de urbont.com) ---------- */
  var cD = $('#c-d');
  if (cD) {
    var money = function (v) { return '$' + Math.round(v).toLocaleString('en-US'); };
    var calc = function () {
      var d = +cD.value, en = state.lang === 'en';
      /* 25 viajes × $32 por día; 6 días ≈ $4,000 por semana */
      var gross = d * 25 * 32;
      var week = Math.round(gross * 0.85), month = Math.round(week * 52 / 12), comp = Math.round(gross * 0.75), diff = week - comp;
      $('#c-do').textContent = d + (en ? (d === 1 ? ' day' : ' days') : (d === 1 ? ' día' : ' días'));
      $('#c-week').textContent = money(week);
      $('#c-month').textContent = money(month);
      $('#c-comp').textContent = money(comp);
      $('#c-diff').textContent = '+' + money(diff);
      $('#c-note').textContent = en ? 'With Urbont you earn ' + money(diff) + ' more per week — ' + money(diff * 52) + ' more per year'
        : 'Con Urbont ganas ' + money(diff) + ' más por semana — ' + money(diff * 52) + ' más al año';
    };
    cD.addEventListener('input', calc);
    hooks.push(calc);
  }

  /* ---------- Registro por rol ---------- */
  var form = $('#reg-form');
  if (form) {
    var role = 'rider';
    var m = /[?&]rol=(rider|driver|valet|biz)/.exec(NAV.search);
    if (m) role = m[1];
    var renderRole = function (anim) {
      $$('[data-role]').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-role') === role ? 'true' : 'false'); });
      $$('[data-role-only]', form).forEach(function (n) {
        var on = n.getAttribute('data-role-only') === role;
        n.hidden = !on; if (n.tagName === 'FIELDSET') n.disabled = !on;
        if (on && anim) { n.classList.remove('fx-up'); void n.offsetWidth; n.classList.add('fx-up'); }
      });
      $('#reg-ok').hidden = true; $('#reg-err').hidden = true;
    };
    $$('[data-role]').forEach(function (b) { b.addEventListener('click', function () { role = b.getAttribute('data-role'); renderRole(true); }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = [];
      $$('input, select', form).forEach(function (el) {
        var invalid = !el.closest('fieldset[disabled]') && !el.checkValidity();
        if (invalid) { el.setAttribute('aria-invalid', 'true'); el.style.borderColor = '#C2353A'; bad.push(el); }
        else { el.removeAttribute('aria-invalid'); el.style.borderColor = ''; }
      });
      $('#reg-err').hidden = bad.length === 0;
      $('#reg-ok').hidden = bad.length !== 0;
      if (bad.length) { bad[0].focus(); return; }
      form.reset();
    });
    renderRole(false);
  }

  /* ---------- Lista de espera ---------- */
  var wl = $('#waitlist');
  if (wl) wl.addEventListener('submit', function (e) { e.preventDefault(); $('#wl-msg').hidden = false; });

  /* ---------- FAQ: abrir la pregunta del enlace ---------- */
  if (NAV.hash) {
    var d = null; try { d = $(NAV.hash); } catch (e) {}
    if (d && d.tagName === 'DETAILS') d.open = true;
    if (d && window.__urbontJump) setTimeout(function () { window.scrollTo({ top: d.getBoundingClientRect().top + window.scrollY - 90, behavior: 'instant' }); }, 250);
  }
  window.__urbontJump = false;

  /* ---------- Enlaces entre páginas dentro del link compartido ----------
     claude.ai intercepta los enlaces relativos a otras páginas; ahí se cargan con fetch. */
  var embedded = false;
  try { embedded = window.self !== window.top; } catch (e) { embedded = true; }
  if (/claudeusercontent\.com$/.test(location.hostname)) embedded = true;
  if (embedded) {
    /* Sin href el visor no puede secuestrar el clic: el destino queda en data-go */
    $$('a[href]').forEach(function (a) {
      var h = a.getAttribute('href');
      if (/^(?:\.\/)?[a-z]+\.html(\?[^#]*)?(#.*)?$/.test(h) || (h.charAt(0) === '#' && h.length > 1)) {
        a.setAttribute('data-go', h); a.removeAttribute('href');
        a.setAttribute('role', 'link'); a.setAttribute('tabindex', '0'); a.style.cursor = 'pointer';
      }
    });
    var go = function (e) {
      var a = e.target.closest && e.target.closest('[data-go]');
      if (!a) return;
      if (e.type === 'keydown' && e.key !== 'Enter') return;
      var h = a.getAttribute('data-go');
      var m = /^(?:\.\/)?([a-z]+\.html)(\?[^#]*)?(#.*)?$/.exec(h);
      e.preventDefault();
      if (sheet && !sheet.hidden) burger.click();
      if (!m) { var t = null; try { t = $(h); } catch (x) {} if (t) t.scrollIntoView({ behavior: 'smooth' }); return; }
      var file = m[1], search = m[2] || '', hash = m[3] || '';
      var cur = (document.body.getAttribute('data-page') || 'home');
      var target = file === 'index.html' ? 'home' : file.replace('.html', '');
      if (target === cur && !search) {
        var el = hash ? $(hash) : null;
        if (el) { if (el.tagName === 'DETAILS') el.open = true; el.scrollIntoView({ behavior: 'smooth' }); }
        else window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      fetch(new URL(file, document.baseURI).href).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (html) {
        window.__urbontNav = { search: search, hash: hash };
        window.__urbontJump = !!hash;
        window.scrollTo({ top: 0, behavior: 'instant' });
        document.open(); document.write(html); document.close();
      }).catch(function () {});
    };
    document.addEventListener('click', go, true);
    document.addEventListener('keydown', go, true);
  }

  try { var saved = localStorage.getItem('urbont-lang'); if (saved === 'en' || saved === 'es') state.lang = saved; } catch (e) {}
  renderLang();

  /* ---------- Videos de fondo: asegurar reproducción en celulares (iOS/Android) ---------- */
  $$('video[autoplay]').forEach(function (v) {
    v.muted = true; v.defaultMuted = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
    function go() { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    go();
    v.addEventListener('loadeddata', go, { once: true });
    ['touchstart', 'pointerdown', 'scroll'].forEach(function (ev) { window.addEventListener(ev, go, { once: true, passive: true }); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) go(); });
  });

  /* ---------- Edición del video en vivo (data-segs="inicio-fin@velocidad, ...") ----------
     Reproduce solo los tramos indicados: salta lo que queda fuera y aplica cámara lenta. */
  $$('video[data-segs]').forEach(function (v) {
    var segs = v.getAttribute('data-segs').split(',').map(function (s) {
      var m = s.trim().match(/^([\d.]+)-([\d.]+|end)(?:@([\d.]+))?$/);
      return m ? { a: +m[1], b: m[2] === 'end' ? Infinity : +m[2], r: m[3] ? +m[3] : 1 } : null;
    }).filter(Boolean);
    if (!segs.length) return;
    var seeking = false;
    function check(t) {
      if (seeking) return;
      for (var i = 0; i < segs.length; i++) {
        var s = segs[i];
        if (t >= s.a - 0.02 && t < s.b) { if (v.playbackRate !== s.r) v.playbackRate = s.r; return; }
        if (t < s.a) { jump(s); return; }
      }
      jump(segs[0]);
    }
    function jump(s) {
      seeking = true; v.playbackRate = s.r;
      try { v.currentTime = s.a; } catch (e) { seeking = false; }
    }
    v.addEventListener('seeked', function () { seeking = false; });
    if ('requestVideoFrameCallback' in v) {
      var tick = function (now, meta) { check(meta.mediaTime); v.requestVideoFrameCallback(tick); };
      v.requestVideoFrameCallback(tick);
    }
    v.addEventListener('timeupdate', function () { check(v.currentTime); });
  });

  /* ---------- Movimiento ---------- */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  $$('[data-stagger]').forEach(function (g) {
    Array.prototype.slice.call(g.children).forEach(function (c, i) {
      if (!c.hasAttribute('data-rv')) c.setAttribute('data-rv', g.getAttribute('data-stagger') || '');
      c.style.setProperty('--d', (i % 4) * 90 + 'ms');
    });
  });
  $$('.enter').forEach(function (el, i) { if (!el.style.getPropertyValue('--d')) el.style.setProperty('--d', 150 + i * 120 + 'ms'); });
  var targets = $$('[data-rv]');
  function reveal(el) { el.classList.add('in'); }
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    targets.forEach(function (el) { io.observe(el); });
  } else { targets.forEach(reveal); }
  function passed() {
    targets = targets.filter(function (el) {
      if (el.classList.contains('in')) return false;
      if (el.getBoundingClientRect().top < innerHeight * 0.95) { reveal(el); return false; }
      return true;
    });
  }

  var ticking = false;
  function frame() {
    ticking = false;
    var y = scrollY, max = doc.scrollHeight - innerHeight;
    progress.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    nav.classList.toggle('solid', y > 24);
    if (targets.length) passed();
    var hi = $('.hero > img');
    if (hi && !reduce && y < innerHeight) hi.style.translate = '0 ' + (y * 0.25) + 'px';
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  frame();

  if (!reduce && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('.tilt').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.transition = 'transform .25s var(--ease)';
        el.style.transform = 'perspective(1000px) rotateX(' + ((0.5 - y) * 4) + 'deg) rotateY(' + ((x - 0.5) * 4) + 'deg)';
      });
      el.addEventListener('pointerleave', function () { el.style.transition = ''; el.style.transform = ''; });
    });
  }
})();
