/* Wspólne menu ratownikmedyczny.online – to samo na każdej stronie */
(function () {
  if (window.__rmMenu) return; window.__rmMenu = 1;
  var ITEMS = [
    ['/#narzedzia', '🎮 Gry i symulatory', /^\/(index\.html)?$|gra|wyjazdy|ekg|nauka|fiszki|leki-obliczenia|kurs|biblioteka/],
    ['/egzamin.html', 'Egzamin próbny', /egzamin\.html/],
    ['/przypadki.html', 'Przypadki ZRM', /przypadki|pediatria|neurologia|objawy|drogi-oddechowe/],
    ['/scenariusze.html', 'Scenariusze', /scenariusze/],
    ['/materialy.html', 'Materiały PDF', /materialy/],
    ['/poradnik/', 'Poradnik', /poradnik/]
  ];
  var MORE = [['/#dla-kogo', 'Dla kogo'], ['/#jak', 'Jak się uczyć'], ['/cennik.html', 'Cennik Pro'], ['/kontakt.html', 'Kontakt']];

  function build() {
    if (document.getElementById('rmnav') || document.getElementById('nav')) return;
    var css = document.createElement('style');
    css.textContent =
      '#rmnav{background:#0b1f3a;color:#fff;position:sticky;top:0;z-index:40;font-family:Inter,system-ui,-apple-system,Segoe UI,sans-serif}' +
      '#rmnav .rmn-w{max-width:1180px;margin:0 auto;padding:0 20px;display:flex;align-items:center;height:56px}' +
      '#rmnav a{color:#fff;text-decoration:none}' +
      '#rmnav .rmn-logo{display:flex;align-items:center;gap:9px;font-weight:800;font-size:16px;white-space:nowrap}' +
      '#rmnav .rmn-logo i{width:28px;height:28px;border-radius:8px;background:#e63946;display:grid;place-items:center;font-style:normal;font-size:19px;font-weight:900}' +
      '#rmnav ul{display:flex;gap:18px;list-style:none;margin:0 0 0 auto;padding:0;font-size:15px;white-space:nowrap}' +
      '#rmnav ul a{opacity:.82}#rmnav ul a:hover,#rmnav ul a.on{opacity:1}#rmnav ul a.on{box-shadow:inset 0 -2px 0 #e63946;padding-bottom:3px}' +
      '#rmnav .rmn-r{display:flex;align-items:center;gap:10px;margin-left:18px}' +
      '#rmnav .rmn-acc a{background:rgba(255,255,255,.12);padding:7px 12px;border-radius:999px;font-weight:700;font-size:14px;white-space:nowrap}' +
      '#rmnav .rmn-b{display:none;background:none;border:1px solid rgba(255,255,255,.35);color:#fff;border-radius:10px;font-size:20px;width:42px;height:38px;cursor:pointer}' +
      '#rmnav .rmn-more{display:none}' +
      '@media(max-width:1080px){#rmnav ul{display:none;position:absolute;top:56px;left:0;right:0;background:#0b1f3a;flex-direction:column;gap:0;padding:6px 0 12px;box-shadow:0 14px 24px rgba(0,0,0,.25);font-size:17px;max-height:calc(100vh - 120px);overflow:auto}' +
      '#rmnav.open ul{display:flex}#rmnav ul li a{display:block;padding:12px 22px}#rmnav ul a.on{box-shadow:inset 4px 0 0 #e63946}' +
      '#rmnav .rmn-more{display:block}#rmnav .rmn-more.first{border-top:1px solid rgba(255,255,255,.15);margin-top:6px}' +
      '#rmnav .rmn-b{display:block}#rmnav .rmn-r{margin-left:auto}}' +
      '@media(max-width:520px){#rmnav .rmn-w{padding:0 12px}#rmnav .rmn-logo{font-size:14px;gap:7px}#rmnav .rmn-logo i{width:26px;height:26px;font-size:17px}#rmnav .rmn-r{gap:8px;margin-left:8px}#rmnav .rmn-acc a{padding:6px 9px;font-size:13px}}' +
      '@media print{#rmnav{display:none}}' +
      'body>.rm-acc{display:none!important}';
    document.head.appendChild(css);

    var path = location.pathname;
    var li = ITEMS.map(function (it) {
      return '<li><a href="' + it[0] + '"' + (it[2].test(path) ? ' class="on"' : '') + '>' + it[1] + '</a></li>';
    }).join('') + MORE.map(function (it, i) {
      return '<li class="rmn-more' + (i ? '' : ' first') + '"><a href="' + it[0] + '">' + it[1] + '</a></li>';
    }).join('');
    var nav = document.createElement('nav');
    nav.id = 'rmnav';
    nav.innerHTML = '<div class="rmn-w"><a class="rmn-logo" href="/"><i>+</i>ratownikmedyczny.online</a><ul>' + li +
      '</ul><div class="rmn-r"><span class="rmn-acc" id="rm-acc-slot2"></span><button class="rmn-b" aria-label="Menu">☰</button></div></div>';
    nav.querySelector('.rmn-b').onclick = function () { nav.classList.toggle('open'); };
    nav.addEventListener('click', function (e) { if (e.target.closest('ul a')) nav.classList.remove('open'); });

    // stary pasek „← ratownikmedyczny.online” zastępujemy nowym menu (zakładki aplikacji zostają)
    var old = [].slice.call(document.querySelectorAll('body > nav')).filter(function (n) {
      return !n.classList.contains('tabs') && n.querySelector('a[href="/"],a[href="index.html"],a[href="konto.html"]');
    })[0];
    if (old) old.replaceWith(nav);
    else {
      var bar = document.querySelector('body > .rm-bar');
      if (bar) bar.after(nav); else document.body.prepend(nav);
    }
    // strony z wąskim <body> (kontakt, regulamin…): menu i tak na całą szerokość
    if (getComputedStyle(document.body).maxWidth !== 'none' && nav.parentNode === document.body) { nav.style.width = '100vw'; nav.style.marginLeft = 'calc(50% - 50vw)'; nav.style.boxSizing = 'border-box'; var pt = parseFloat(getComputedStyle(document.body).paddingTop) || 0; if (pt) { nav.style.marginTop = (-pt) + 'px'; nav.style.marginBottom = pt + 'px'; } }
    moveAcc();
    setTimeout(moveAcc, 600); setTimeout(moveAcc, 2000);
  }
  // przycisk „Zaloguj / Moje konto” trafia do menu
  function moveAcc() {
    var slot = document.getElementById('rm-acc-slot2'); if (!slot || slot.firstChild) return;
    var a = document.querySelector('body > a.rm-acc');
    if (a) { a.className = 'rm-acc-in'; a.removeAttribute('style'); slot.appendChild(a); return; }
    if (/konto\.html/.test(location.pathname)) return;
    var n = document.createElement('a'); n.href = '/konto.html';
    var logged = false; try { logged = localStorage.getItem('rm_token') || localStorage.getItem('rm_code'); } catch (e) {}
    n.textContent = logged ? '👤 Moje konto' : '👤 Zaloguj'; slot.appendChild(n);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
/* skróty medyczne z objaśnieniem po najechaniu / dotknięciu */
(function(){if(window.__rmAbbrL)return;window.__rmAbbrL=1;var s=document.createElement('script');s.src='/abbr.js?v=2';s.defer=true;document.head.appendChild(s);})();
