/* ratownikmedyczny.online – dostęp Free / Pro
   Ustawienia uzupełnia się po założeniu kont Supabase i Stripe (instrukcja: cennik.html#jak-dziala).
   enforce:false = blokady są widoczne, ale wszystko działa (okres próbny przed uruchomieniem płatności). */
window.RM_CFG = {
  supabaseUrl: 'https://djysqborsvrfdjgjbehm.supabase.co',
  supabaseKey: 'sb_publishable_UpzGJUWwaK7l8_hrQVTT0Q_WAn2DDtt',
  payments: true,           // true = przycisk Kup łączy z Przelewy24 (funkcja Supabase "p24")
  enforce: true,             // 10.12.2026: blokada Pro włączona
  price: '99 zł / rok',
  // kody dostępu (zapisany tylko skrót SHA-256, nie sam kod)
  codes: ['1e1caa6257e19c96ddf67502ceeb389fbdc33770cee552e34152a7d521ccf7e3']
};
(function(){
  const C = window.RM_CFG, LS = window.localStorage;
  const get = k => { try { return LS.getItem(k) } catch(e) { return null } };
  const set = (k,v) => { try { v==null ? LS.removeItem(k) : LS.setItem(k,v) } catch(e) {} };
  const RM = window.RM = {};

  RM.proUntil = () => Number(get('rm_pro_until') || 0);
  RM.isPro = () => !C.enforce || RM.proUntil() > Date.now();
  RM.email = () => get('rm_email');
  RM.trial = () => !C.enforce;

  // logowanie linkiem z e-maila (Supabase, bez hasła)
  RM.login = async email => {
    if (!C.supabaseUrl) throw new Error('Logowanie zostanie uruchomione razem z płatnościami.');
    const r = await fetch(C.supabaseUrl + '/auth/v1/otp', {
      method: 'POST', headers: { apikey: C.supabaseKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, create_user: true, options: { emailRedirectTo: location.origin + '/konto.html' } })
    });
    if (!r.ok) throw new Error('Nie udało się wysłać linku. Sprawdź adres e-mail.');
    set('rm_email', email);
  };
  // zakup: rejestracja transakcji w Przelewy24 i przejście do płatności
  RM.buy = async (inv) => {
    inv = inv || {};
    const t = get('rm_token');
    if (!t) {
      const em = String(inv.email || '').trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) throw new Error('Podaj swój adres e-mail – na niego włączymy Pro i wyślemy fakturę.');
      set('rm_buy_email', em.toLowerCase());
    }
    const h = { apikey: C.supabaseKey, 'Content-Type': 'application/json' };
    if (t) h.Authorization = 'Bearer ' + t;
    const r = await fetch(C.supabaseUrl + '/functions/v1/p24?a=register', { method: 'POST', headers: h, body: JSON.stringify(inv) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.url) throw new Error(d.error || 'Nie udało się rozpocząć płatności. Spróbuj za chwilę.');
    location.href = d.url;
  };
  // kod dostępu: właściciel, testerzy, kody podarunkowe
  RM.redeem = async code => {
    code = (code || '').trim().toUpperCase();
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(code));
    const h = [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
    if (!(C.codes || []).includes(h)) throw new Error('Nieprawidłowy kod.');
    set('rm_pro_until', String(Date.now() + 365 * 864e5)); set('rm_code', '1');
    return true;
  };
  RM.logout = () => { ['rm_token','rm_refresh','rm_pro_until','rm_email','rm_code'].forEach(k => set(k, null)); location.reload(); };

  // sprawdzenie dostępu Pro w bazie
  RM.refresh = async () => {
    const t = get('rm_token'); if (!t || !C.supabaseUrl) return RM.isPro();
    try {
      const r = await fetch(C.supabaseUrl + '/rest/v1/pro_access?select=pro_until', {
        headers: { apikey: C.supabaseKey, Authorization: 'Bearer ' + t } });
      if (r.status === 401) {
        const rt = get('rm_refresh');
        if (rt) {
          const x = await fetch(C.supabaseUrl + '/auth/v1/token?grant_type=refresh_token', { method: 'POST',
            headers: { apikey: C.supabaseKey, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: rt }) });
          if (x.ok) { const j = await x.json(); set('rm_token', j.access_token); set('rm_refresh', j.refresh_token); return RM.refresh(); }
        }
        set('rm_token', null); set('rm_refresh', null); return RM.isPro();
      }
      const d = await r.json();
      if (!get('rm_code')) set('rm_pro_until', d[0] ? String(Date.parse(d[0].pro_until)) : '0');
    } catch(e) {}
    return RM.isPro();
  };

  // powrót z linku logowania: #access_token=...
  if (location.hash.includes('access_token=')) {
    const p = new URLSearchParams(location.hash.slice(1));
    set('rm_token', p.get('access_token')); if (p.get('refresh_token')) set('rm_refresh', p.get('refresh_token'));
    try { const j = JSON.parse(atob(p.get('access_token').split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))); set('rm_email', j.email); } catch(e) {}
    history.replaceState(null, '', location.pathname);
  }

  // odznaka i blokada
  RM.badge = '<span class="rm-pro">PRO</span>';
  RM.go = () => { location.href = 'cennik.html'; };
  RM.lockEl = (el, label) => {
    el.classList.add('rm-locked');
    const o = document.createElement('a');
    o.className = 'rm-lock'; o.href = 'cennik.html';
    o.innerHTML = '<b>🔒 ' + (label || 'Treść w wersji Pro') + '</b><span>Pełny dostęp: ' + C.price + '</span>';
    el.appendChild(o);
  };
  RM.gate = () => {
    document.querySelectorAll('[data-pro]').forEach(el => {
      if (!RM.isPro()) RM.lockEl(el, el.dataset.pro || '');
      else if (RM.trial()) el.classList.add('rm-trial');
    });
  };

  const css = document.createElement('style');
  css.textContent = `
.rm-pro{display:inline-block;background:linear-gradient(135deg,#f4a261,#e63946);color:#fff;font-size:11px;font-weight:800;letter-spacing:.5px;padding:2px 7px;border-radius:6px;vertical-align:middle;margin-left:6px}
.rm-locked{position:relative;min-height:120px}
.rm-locked>*:not(.rm-lock){filter:blur(5px);pointer-events:none;user-select:none}
.rm-lock{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:rgba(255,255,255,.55);text-decoration:none;color:#0b1f3a;border-radius:inherit;z-index:2}
.rm-lock b{font-size:17px}.rm-lock span{font-size:14px;background:#e63946;color:#fff;padding:6px 14px;border-radius:999px;font-weight:700}
.rm-bar{background:linear-gradient(90deg,#2a9d8f,#457b9d);color:#fff;text-align:center;font:600 14px/1.4 system-ui,sans-serif;padding:8px 12px}
.rm-bar a{color:#fff}
.rm-buybar{display:block;background:linear-gradient(90deg,#e63946,#b5172a);color:#fff!important;text-align:center;font:600 14px/1.4 system-ui,sans-serif;padding:9px 12px;text-decoration:none}
.rm-buybar span{display:inline-block;background:#fff;color:#b5172a;border-radius:999px;padding:2px 10px;margin-left:6px;font-weight:800}
.rm-buyfab{position:fixed;left:14px;bottom:14px;z-index:9998;background:#e63946;color:#fff!important;text-decoration:none;font:800 15px system-ui,sans-serif;padding:12px 18px;border-radius:999px;box-shadow:0 6px 18px rgba(230,57,70,.45)}
.rm-acc{position:fixed;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:50;background:#0b1f3a;color:#fff!important;text-decoration:none;font:700 14px system-ui,sans-serif;padding:10px 14px;border-radius:999px;box-shadow:0 6px 18px rgba(11,31,58,.3)}
.rm-acc b{background:linear-gradient(135deg,#f4a261,#e63946);padding:1px 6px;border-radius:6px;font-size:11px}
body.playing .rm-acc{display:none}
@media(max-width:700px){
 table.rm-r{border:0!important;width:100%!important;min-width:0!important}
 table.rm-r thead{display:none}
 table.rm-r tr{display:block;background:#fff;border:1px solid #dfe6ef;border-radius:12px;margin:0 0 10px;padding:8px 12px}
 table.rm-r td,table.rm-r th{display:grid;grid-template-columns:38% 1fr;gap:10px;border:0!important;padding:4px 0!important;white-space:normal!important;text-align:left!important;font-size:15px}
 table.rm-r td:before{content:attr(data-l);font-weight:700;color:#5b6b82}
 table.rm-r td[data-l=""]{grid-template-columns:1fr}
 table.rm-r td:first-child{font-weight:800;font-size:16px}
 .scroll,.tw{overflow:visible!important}
}`;
  document.head.appendChild(css);

  // licznik odwiedzin bez ciasteczek: zapisujemy tylko adres strony, skąd przyszło wejście i typ urządzenia (bez IP, bez identyfikatora)
  RM.hit = () => {
    try {
      if (!C.supabaseUrl || get('rm_nostat') || /^(localhost|127\.)/.test(location.hostname) || navigator.webdriver) return;
      let ref = ''; try { const u = new URL(document.referrer); ref = u.hostname === location.hostname ? '' : u.hostname.replace(/^www\./, ''); } catch(e) {}
      const own = !!document.referrer && !ref;
      fetch(C.supabaseUrl + '/rest/v1/page_views', { method: 'POST', keepalive: true,
        headers: { apikey: C.supabaseKey, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ path: (location.pathname.replace(/\/$/, '/index.html') || '/index.html').slice(0, 120), ref: ref.slice(0, 80), entry: !own,
          dev: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'telefon' : (/iPad|Tablet/i.test(navigator.userAgent) ? 'tablet' : 'komputer') }) }).catch(() => {});
    } catch(e) {}
  };
  RM.hit();
  // zakładka „Pomóż nam się ulepszać”
  try { var mz=document.createElement('script'); mz.src='/menu.js?v=20261211'; document.head.appendChild(mz); } catch(e) {}
  try { var fs=document.createElement('script'); fs.src='/feedback.js?v=20261211'; fs.defer=true; document.head.appendChild(fs); } catch(e) {}

  document.addEventListener('DOMContentLoaded', () => {
    // pasek „Kup Pro” dla osób bez dostępu Pro (na każdej stronie oprócz cennika)
    if (!RM.trial() && !RM.isPro() && !/cennik\.html/.test(location.pathname) && !document.body.dataset.nobar) {
      const b = document.createElement('a'); b.href = '/cennik.html'; b.className = 'rm-buybar';
      var xm=Date.now()>=Date.parse('2026-12-18T00:00:00+01:00')&&Date.now()<Date.parse('2026-12-25T00:00:00+01:00');
      b.innerHTML = xm ? '🎄 <b>Święta: −15% na Pro do 24.12</b> – kod SWIETA15 · egzaminy próbne, scenariusze, 51 kart leków <span>Kup Pro →</span>' : '⭐ <b>Odblokuj wszystko z Pro</b> – egzaminy próbne, scenariusze, 51 kart leków · od 14,99 zł <span>Kup Pro →</span>';
      document.body.prepend(b);
      const fl = document.createElement('a'); fl.href = '/cennik.html'; fl.className = 'rm-buyfab'; fl.textContent = '⭐ Kup Pro';
      document.body.appendChild(fl);
    }
    if (RM.trial() && !document.body.dataset.nobar) {
      const b = document.createElement('div'); b.className = 'rm-bar';
      b.innerHTML = '🎁 Okres próbny: treści <b>PRO</b> są teraz dostępne bezpłatnie. <a href="cennik.html">Zobacz, co obejmuje Pro →</a>';
      document.body.prepend(b);
    }

    // przycisk konta na każdej stronie
    if (!/konto\.html/.test(location.pathname)) {
      const a = document.createElement('a'); a.href = 'konto.html'; a.className = 'rm-acc';
      const logged = get('rm_token') || get('rm_code');
      a.innerHTML = logged ? ('👤 ' + (RM.proUntil() > Date.now() ? 'Moje konto <b>PRO</b>' : 'Moje konto')) : '👤 Zaloguj';
      const slot = document.getElementById('rm-acc-slot');
      if (slot) { a.className = 'rm-acc-in'; a.style.cssText = 'color:#fff;text-decoration:none;font-weight:700;font-size:14px;white-space:nowrap'; slot.appendChild(a); }
      else {
        document.body.appendChild(a);
        // przycisk nie może zasłaniać treści: chowa się podczas przewijania
        let tm = null; window.addEventListener('scroll', () => { a.style.opacity = '0'; a.style.pointerEvents = 'none'; clearTimeout(tm); tm = setTimeout(() => { a.style.opacity = ''; a.style.pointerEvents = ''; }, 1500); }, { passive: true });
        a.style.transition = 'opacity .2s';
      }
    }
    RM.gate();
    // tabele na telefonie: każdy wiersz jako karta z podpisami kolumn
    document.querySelectorAll('table').forEach(t => {
      if (t.dataset.static !== undefined) return;
      const hs = [...t.querySelectorAll('thead th')].map(th => th.textContent.trim());
      const first = t.querySelector('tr');
      const head = hs.length ? hs : (first && first.querySelectorAll('th').length ? [...first.querySelectorAll('th')].map(th => th.textContent.trim()) : []);
      if (!head.length) return;
      t.classList.add('rm-r');
      t.querySelectorAll('tbody tr, tr').forEach(tr => {
        if (tr.closest('thead') || (!hs.length && tr === first)) { if (!hs.length && tr === first) tr.style.display = 'none'; return; }
        [...tr.children].forEach((c, i) => c.setAttribute('data-l', head[i] || ''));
      });
    });
    RM.refresh();
  });
})();
