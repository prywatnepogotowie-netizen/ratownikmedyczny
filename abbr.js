/* Skróty medyczne – po najechaniu (komputer) lub dotknięciu (telefon) pokazuje pełną nazwę. Wspólne dla całej strony. */
(function () {
  if (window.__rmAbbr) return; window.__rmAbbr = 1;
  var A = {
    // drogi podania
    'iv': 'dożylnie (intravenous)', 'i.v.': 'dożylnie (intravenous)', 'io': 'doszpikowo (intraosseous)', 'i.o.': 'doszpikowo (intraosseous)',
    'im': 'domięśniowo (intramuscular)', 'i.m.': 'domięśniowo (intramuscular)', 'sc': 'podskórnie (subcutaneous)', 's.c.': 'podskórnie (subcutaneous)',
    'sl': 'podjęzykowo (sublingual)', 's.l.': 'podjęzykowo (sublingual)', 'p.o.': 'doustnie (per os)', 'IO': 'dostęp doszpikowy (intraosseous)',
    // parametry
    'RR': 'ciśnienie tętnicze krwi (mierzone mankietem, metodą Riva-Rocciego)', 'HR': 'częstość akcji serca (tętno)', 'SBP': 'ciśnienie skurczowe',
    'DBP': 'ciśnienie rozkurczowe', 'MAP': 'średnie ciśnienie tętnicze', 'SpO2': 'wysycenie krwi tętniczej tlenem (pulsoksymetr)', 'SpO₂': 'wysycenie krwi tętniczej tlenem (pulsoksymetr)',
    'EtCO2': 'stężenie CO₂ w powietrzu wydychanym (kapnografia)', 'EtCO₂': 'stężenie CO₂ w powietrzu wydychanym (kapnografia)', 'GCS': 'skala śpiączki Glasgow (3–15 pkt)',
    'CRT': 'czas powrotu kapilarnego (nawrót kapilarny)', 'AVPU': 'szybka ocena przytomności: Alert, Voice, Pain, Unresponsive',
    'ABCDE': 'kolejność badania: drogi oddechowe, oddychanie, krążenie, stan neurologiczny, ekspozycja', 'SAMPLE': 'wywiad: objawy, alergie, leki, przeszłość chorobowa, ostatni posiłek, zdarzenie',
    'OPQRST': 'wywiad bólowy: początek, czynniki, charakter, promieniowanie, nasilenie, czas',
    // EKG i rytmy
    'EKG': 'elektrokardiogram', 'QT': 'odstęp QT w EKG – od początku QRS do końca załamka T', 'QTc': 'odstęp QT skorygowany do częstości rytmu',
    'QRS': 'zespół QRS w EKG – pobudzenie komór', 'PR': 'odstęp PR w EKG – od początku P do początku QRS', 'ST': 'odcinek ST w EKG',
    'AV': 'przedsionkowo-komorowy (węzeł / blok AV)', 'SA': 'zatokowo-przedsionkowy (węzeł zatokowy)', 'VF': 'migotanie komór', 'VT': 'częstoskurcz komorowy',
    'pVT': 'częstoskurcz komorowy bez tętna', 'PEA': 'aktywność elektryczna bez tętna', 'SVT': 'częstoskurcz nadkomorowy', 'AF': 'migotanie przedsionków',
    'AFL': 'trzepotanie przedsionków', 'TdP': 'torsade de pointes – częstoskurcz komorowy „skręcający się”', 'WPW': 'zespół Wolffa-Parkinsona-White’a (dodatkowa droga przewodzenia)',
    'AVNRT': 'częstoskurcz nawrotny węzłowy', 'AVRT': 'częstoskurcz nawrotny przedsionkowo-komorowy (z drogą dodatkową)', 'LBBB': 'blok lewej odnogi pęczka Hisa',
    'RBBB': 'blok prawej odnogi pęczka Hisa', 'AIVR': 'przyspieszony rytm idiowentrykularny (komorowy)', 'PVC': 'przedwczesne pobudzenie komorowe',
    'AED': 'automatyczny defibrylator zewnętrzny', 'V4R': 'prawostronne odprowadzenie V4 – szuka zawału prawej komory',
    // stany i choroby
    'NZK': 'nagłe zatrzymanie krążenia', 'ROSC': 'powrót spontanicznego krążenia', 'RKO': 'resuscytacja krążeniowo-oddechowa', 'OZW': 'ostry zespół wieńcowy',
    'STEMI': 'zawał z uniesieniem odcinka ST', 'NSTEMI': 'zawał bez uniesienia odcinka ST', 'POChP': 'przewlekła obturacyjna choroba płuc',
    'ARDS': 'zespół ostrej niewydolności oddechowej', 'TIA': 'przemijający atak niedokrwienny mózgu', 'DKA': 'cukrzycowa kwasica ketonowa',
    'HUS': 'zespół hemolityczno-mocznicowy', 'AKI': 'ostre uszkodzenie nerek', 'ZUM': 'zakażenie układu moczowego', 'OUN': 'ośrodkowy układ nerwowy',
    'BE-FAST': 'objawy udaru: równowaga, oczy, twarz, ręka, mowa, czas',
    // leczenie i miejsca
    'PCI': 'przezskórna interwencja wieńcowa (koronarografia z udrożnieniem tętnicy)', 'CABG': 'pomostowanie aortalno-wieńcowe (bypassy)',
    'ZRM': 'zespół ratownictwa medycznego', 'SOR': 'szpitalny oddział ratunkowy', 'TK': 'tomografia komputerowa', 'BVM': 'worek samorozprężalny z maską',
    'CPAP': 'stałe dodatnie ciśnienie w drogach oddechowych', 'PEEP': 'dodatnie ciśnienie końcowo-wydechowe', 'LZK': 'leki',
    'RSI': 'szybka sekwencja intubacji', 'SGA': 'nadgłośniowe urządzenie do udrażniania dróg oddechowych (np. i-gel)', 'ETT': 'rurka intubacyjna',
    'PWE': 'płyn wieloelektrolitowy', 'HES': 'hydroksyetylowana skrobia (koloid)', 'NaCl': 'chlorek sodu – sól fizjologiczna 0,9%',
    // leki i grupy
    'NLPZ': 'niesteroidowe leki przeciwzapalne (np. ibuprofen, ketoprofen)', 'ASA': 'kwas acetylosalicylowy (aspiryna)', 'BZD': 'benzodiazepiny',
    'TLPD': 'trójpierścieniowe leki przeciwdepresyjne', 'PDE-5': 'fosfodiesteraza 5 (sildenafil, tadalafil)', 'PDE5': 'fosfodiesteraza 5 (sildenafil, tadalafil)',
    'P2Y12': 'receptor płytek krwi – blokują go klopidogrel, tikagrelor, prasugrel', 'COX': 'cyklooksygenaza – enzym hamowany przez NLPZ', 'NAC': 'N-acetylocysteina – odtrutka na paracetamol',
    'INR': 'wskaźnik krzepnięcia krwi (przy warfarynie)', 'GABA': 'główny hamujący neuroprzekaźnik w mózgu', 'NKCC2': 'białko w pętli Henlego przenoszące Na⁺, K⁺ i Cl⁻ – blokowane przez furosemid',
    'j.m.': 'jednostki międzynarodowe',
    // instytucje i wytyczne
    'ERC': 'Europejska Rada Resuscytacji', 'ESC': 'Europejskie Towarzystwo Kardiologiczne – wydaje wytyczne kardiologiczne; liczba obok to rok wydania',
    'ESH': 'Europejskie Towarzystwo Nadciśnienia Tętniczego', 'GINA': 'światowe wytyczne leczenia astmy', 'GOLD': 'światowe wytyczne leczenia POChP',
    'EMA': 'Europejska Agencja Leków', 'MZ': 'Ministerstwo Zdrowia', 'ChPL': 'Charakterystyka Produktu Leczniczego (oficjalna ulotka dla fachowców)',
    'ALS': 'zaawansowane zabiegi resuscytacyjne u dorosłych', 'PLS': 'zaawansowane zabiegi resuscytacyjne u dzieci', 'BLS': 'podstawowe zabiegi resuscytacyjne',
    'SSC': 'wytyczne leczenia sepsy (Surviving Sepsis Campaign)', 'PTD': 'Polskie Towarzystwo Diabetologiczne', 'NFZ': 'Narodowy Fundusz Zdrowia',
    'PRM': 'Państwowe Ratownictwo Medyczne', 'WSM': 'Wyższa Szkoła Medyczna',
    // dopisane 12.12.2026
    'ACS': 'ostry zespół wieńcowy (ang. acute coronary syndrome) = OZW', 'NSTE-ACS': 'ostry zespół wieńcowy bez uniesienia odcinka ST', 'STE-ACS': 'ostry zespół wieńcowy z uniesieniem odcinka ST',
    'DAPT': 'podwójne leczenie przeciwpłytkowe: ASA + inhibitor P2Y12', 'UFH': 'heparyna niefrakcjonowana', 'HIT': 'małopłytkowość wywołana heparyną', 'NOAC': 'doustne leki przeciwkrzepliwe niebędące antagonistami witaminy K (np. rywaroksaban, apiksaban)',
    'PCC': 'koncentrat czynników zespołu protrombiny', 'TXA': 'kwas traneksamowy', 'PLT': 'płytki krwi', 'DIC': 'rozsiane wykrzepianie wewnątrznaczyniowe', 'TTP': 'zakrzepowa plamica małopłytkowa', 'WBC': 'krwinki białe (leukocyty)',
    'LAD': 'gałąź przednia zstępująca lewej tętnicy wieńcowej', 'RCA': 'prawa tętnica wieńcowa', 'LVEF': 'frakcja wyrzutowa lewej komory', 'EF': 'frakcja wyrzutowa serca', 'RV': 'prawa komora serca', 'CVP': 'ośrodkowe ciśnienie żylne',
    'ST-T': 'odcinek ST i załamek T w EKG', 'PQ': 'odstęp PQ w EKG – od początku P do początku QRS', 'V1': 'odprowadzenie przedsercowe V1', 'V2': 'odprowadzenie przedsercowe V2', 'V3': 'odprowadzenie przedsercowe V3',
    'V4': 'odprowadzenie przedsercowe V4', 'V5': 'odprowadzenie przedsercowe V5', 'V6': 'odprowadzenie przedsercowe V6', 'V7': 'odprowadzenie tylne V7 – szuka zawału ściany tylnej', 'V8': 'odprowadzenie tylne V8', 'V9': 'odprowadzenie tylne V9',
    'V3R': 'prawostronne odprowadzenie V3', 'PTB-XL': 'publiczna baza prawdziwych zapisów EKG 12-odprowadzeniowych (PhysioNet)', 'MIT-BIH': 'publiczna baza prawdziwych zapisów EKG z Holtera (PhysioNet)', 'NIBP': 'nieinwazyjny pomiar ciśnienia tętniczego (mankietem)',
    'ECLS': 'pozaustrojowe wspomaganie życia', 'ECMO': 'pozaustrojowe utlenowanie krwi', 'BP': 'ciśnienie tętnicze krwi (ang. blood pressure)', 'H4T': 'odwracalne przyczyny NZK: 4H i 4T',
    'SAH': 'krwotok podpajęczynówkowy', 'ICP': 'ciśnienie wewnątrzczaszkowe', 'NIHSS': 'skala ciężkości udaru (0–42 pkt)', 'ACVPU': 'ocena przytomności: przytomny, splątany, reaguje na głos, na ból, nie reaguje',
    'BPPV': 'łagodne napadowe położeniowe zawroty głowy', 'HINTS': 'badanie przy ostrych zawrotach głowy: impuls głowy, oczopląs, test skośnego ustawienia oczu',
    'SBAR': 'schemat przekazania pacjenta: sytuacja, tło (wywiad), ocena, zalecenia', 'ATMIST': 'przekazanie pacjenta urazowego: wiek, czas, mechanizm, obrażenia, objawy, leczenie', 'MARCH': 'kolejność w urazie: masywny krwotok, drogi oddechowe, oddychanie, krążenie, hipotermia i głowa',
    'DOPE': 'przyczyny pogorszenia u zaintubowanego: przemieszczenie rurki, niedrożność, odma, sprzęt', 'AEIOU-TIPS': 'przyczyny zaburzeń przytomności – zapamiętywanka', 'NEXUS': 'kryteria decyzji o unieruchomieniu kręgosłupa szyjnego',
    'ESI': 'Emergency Severity Index – 5-stopniowa skala segregacji pacjentów na SOR', 'NRS': 'numeryczna skala bólu 0–10', 'VAS': 'wzrokowo-analogowa skala bólu', 'FLACC': 'skala bólu u małych dzieci (twarz, nogi, aktywność, płacz, uspokajanie)',
    'TBSA': 'całkowita powierzchnia ciała – oparzenie podaje się w % TBSA', 'USG': 'badanie ultrasonograficzne', 'POCUS': 'USG przyłóżkowe wykonywane przez lekarza lub ratownika medycznego', 'RTG': 'zdjęcie rentgenowskie', 'KTG': 'kardiotokografia – zapis tętna płodu i skurczów macicy',
    'NPA': 'rurka nosowo-gardłowa', 'OPA': 'rurka ustno-gardłowa', 'LMA': 'maska krtaniowa', 'CICO': 'nie można zaintubować i nie można natlenić – wskazanie do konikotomii', 'EZ-IO': 'wiertarka do dostępu doszpikowego', 'NIV': 'wentylacja nieinwazyjna (przez maskę)',
    'MDI': 'inhalator ciśnieniowy z dozownikiem', 'SABA': 'krótko działający β2-mimetyk wziewny (np. salbutamol)', 'ICS': 'glikokortykosteroid wziewny', 'FEV1': 'natężona objętość wydechowa pierwszosekundowa', 'FVC': 'natężona pojemność życiowa płuc',
    'SpCO': 'wysycenie hemoglobiny tlenkiem węgla (karboksyhemoglobina)', 'PaCO₂': 'ciśnienie parcjalne CO₂ we krwi tętniczej', 'HCO3': 'wodorowęglan', 'MgSO₄': 'siarczan magnezu', 'MgSO4': 'siarczan magnezu', 'NTG': 'nitrogliceryna',
    'ACE': 'enzym konwertujący angiotensynę', 'ACE-I': 'inhibitory konwertazy angiotensyny (np. ramipryl)', 'GKS': 'glikokortykosteroidy', 'SSRI': 'selektywne inhibitory wychwytu zwrotnego serotoniny (np. sertralina)', 'MAO': 'monoaminooksydaza – enzym rozkładający aminy (serotoninę, noradrenalinę)',
    'IMAO': 'inhibitory monoaminooksydazy', 'COMT': 'enzym rozkładający katecholaminy', 'COX-1': 'cyklooksygenaza 1 – chroni śluzówkę żołądka, płytki', 'COX-2': 'cyklooksygenaza 2 – działa w zapaleniu', 'GABA-A': 'receptor GABA typu A – działają na niego benzodiazepiny',
    'NMDA': 'receptor glutaminianowy NMDA – blokuje go ketamina', 'H1': 'receptor histaminowy H1', 'CYP3A4': 'enzym wątrobowy rozkładający wiele leków', 'CYP2D6': 'enzym wątrobowy rozkładający leki', 'CYP2C19': 'enzym wątrobowy (aktywuje m.in. klopidogrel)',
    'NAPQI': 'toksyczny metabolit paracetamolu', 'G6PD': 'dehydrogenaza glukozo-6-fosforanowa – jej niedobór grozi hemolizą po niektórych lekach', 'SGLT2': 'kotransporter sodowo-glukozowy 2 – blokują go flozyny', 'GLP-1': 'glukagonopodobny peptyd 1 (np. semaglutyd)',
    'PGE1': 'prostaglandyna E1 – utrzymuje drożny przewód tętniczy', 'ADH': 'hormon antydiuretyczny (wazopresyna)', 'SIADH': 'zespół nieadekwatnego wydzielania wazopresyny', 'TSH': 'hormon tyreotropowy', 'HELLP': 'powikłanie ciąży: hemoliza, wzrost enzymów wątrobowych, mało płytek',
    'PDA': 'przetrwały przewód tętniczy', 'HLHS': 'zespół niedorozwoju lewego serca', 'ASD': 'ubytek przegrody międzyprzedsionkowej', 'VSD': 'ubytek przegrody międzykomorowej', 'TGA': 'przełożenie wielkich pni tętniczych',
    'CPR': 'resuscytacja krążeniowo-oddechowa (ang.)', 'APLS': 'kurs zaawansowanych zabiegów ratujących życie u dzieci', 'ATLS': 'kurs zaawansowanych zabiegów w urazach (lekarze)', 'ITLS': 'kurs ratownictwa urazowego (International Trauma Life Support)',
    'LZRM': 'lotniczy zespół ratownictwa medycznego', 'POZ': 'podstawowa opieka zdrowotna', 'WHO': 'Światowa Organizacja Zdrowia', 'EAACI': 'Europejska Akademia Alergologii i Immunologii Klinicznej'
  };
  delete A.LZK;
  var esc = function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
  var keys = Object.keys(A).sort(function (a, b) { return b.length - a.length; });
  // „im” to też polskie słowo („pomóż im”) – jako skrót tylko przy dawce lub w zapisie drogi (iv/im, im lub sc)
  var RE = new RegExp('(?<![\\p{L}\\d.\\-])(' + keys.filter(function (k) { return k !== 'im'; }).map(esc).join('|') +
    '|(?<=;\\s)im(?!\\s+\\p{L}+(?:szy|szym|ej)(?!\\p{L}))|(?<=(?:\\d\\s?(?:mg|µg|g|ml|j\\.m\\.)\\s)|\\/|(?:iv|io|sc|sl|i\\.v\\.)\\s?[·,]\\s|iniekcj\\p{L}*\\s|wstrzyknię\\p{L}*\\s|domięśniowo \\()im|im(?=\\s?\\/|\\s?·\\s?(?:iv|io|sc)|,\\s?(?:iv|io|sc|gdy|jeśli|gdy brak)|\\s(?:lub|albo|i iv|w udo|w mięsień|\\(|lub sc))' + ')(?![\\p{L}\\d])', 'gu');
  var SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|OPTION|CODE|PRE|SVG|ABBR|TITLE|NOSCRIPT)$/;
  function ok(el) {
    for (var e = el; e && e !== document.body; e = e.parentNode) {
      if (e.nodeType !== 1) continue;
      if (SKIP.test(e.nodeName.toUpperCase()) || e.isContentEditable || (e.classList && (e.classList.contains('ab') || e.classList.contains('rmab') || e.classList.contains('no-ab'))) || e.id === 'rmnav' || e.id === 'abt' || e.id === 'rmabt') return false;
    }
    return true;
  }
  function wrap(node) {
    var t = node.nodeValue; if (!t || t.length < 2) return; RE.lastIndex = 0; if (!RE.test(t)) return; RE.lastIndex = 0;
    var f = document.createDocumentFragment(), last = 0, m;
    while ((m = RE.exec(t))) {
      if (m.index > last) f.appendChild(document.createTextNode(t.slice(last, m.index)));
      var k = m[0], s = document.createElement('abbr'); s.className = 'rmab'; s.textContent = k; s.setAttribute('data-t', A[k] || A[k.toLowerCase()] || ''); s.setAttribute('aria-label', k + ' – ' + s.getAttribute('data-t'));
      f.appendChild(s); last = m.index + k.length;
    }
    if (last < t.length) f.appendChild(document.createTextNode(t.slice(last)));
    node.parentNode.replaceChild(f, node);
  }
  function scan(root) {
    if (!root || (root.nodeType === 1 && !ok(root))) return;
    if (root.nodeType === 3) { if (ok(root.parentNode)) wrap(root); return; }
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return n.nodeValue.trim().length > 1 && ok(n.parentNode) ? 1 : 2; } }), list = [], n;
    while ((n = w.nextNode())) list.push(n);
    list.forEach(wrap);
  }
  var css = document.createElement('style');
  css.textContent = 'abbr.rmab{text-decoration:none;border-bottom:2px dotted currentColor;cursor:help;position:relative}' +
    '@media (hover:hover){abbr.rmab:hover::after{content:attr(data-t);position:absolute;left:50%;bottom:calc(100% + 8px);transform:translateX(-50%);width:max-content;max-width:280px;white-space:normal;background:#0b1f3a;color:#fff;font:600 14px/1.4 system-ui,sans-serif;padding:8px 11px;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.25);z-index:10002;pointer-events:none;text-align:left;text-transform:none;letter-spacing:0}' +
    'abbr.rmab:hover::before{content:"";position:absolute;left:50%;bottom:calc(100% + 2px);transform:translateX(-50%);border:6px solid transparent;border-top-color:#0b1f3a;z-index:10002}}' +
    '#rmabt{position:fixed;left:50%;bottom:92px;transform:translateX(-50%);width:max-content;max-width:min(92vw,420px);background:#0b1f3a;color:#fff;border-radius:14px;padding:10px 14px;font:600 15px/1.4 system-ui,sans-serif;z-index:10003;box-shadow:0 8px 24px rgba(0,0,0,.3);display:none}#rmabt b{color:#ffd166}';
  document.head.appendChild(css);
  // telefon: dotknięcie pokazuje dymek na dole (bez blokowania kliknięcia w przycisk/kafelek)
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('abbr.rmab'), t = document.getElementById('rmabt');
    if (!t) { t = document.createElement('div'); t.id = 'rmabt'; document.body.appendChild(t); }
    if (!a || (window.matchMedia && matchMedia('(hover:hover)').matches)) { t.style.display = 'none'; return; }
    t.innerHTML = '<b>' + a.textContent + '</b> = ' + a.getAttribute('data-t'); t.style.display = 'block';
    clearTimeout(t._h); t._h = setTimeout(function () { t.style.display = 'none'; }, 5000);
  }, true);
  var busy = false, pend = [];
  function run() { busy = false; var p = pend; pend = []; obs.disconnect(); p.forEach(scan); obs.observe(document.body, { childList: true, subtree: true, characterData: false }); }
  var obs = new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1 || n.nodeType === 3) pend.push(n); }); }); if (!busy && pend.length) { busy = true; requestAnimationFrame(run); } });
  function init() { scan(document.body); obs.observe(document.body, { childList: true, subtree: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
