/* Centrum EKG – wspólne zakładki i mapa postępów (ratownikmedyczny.online)
   Postęp zapisuje się lokalnie w przeglądarce (localStorage 'rm_ekgp'): gra, lekcje i atlas dopisują do jednej mapy. */
(function(){
const KEY='rm_ekgp';
const G=[
 {g:'Podstawy',c:'#7b2cbf',t:[
  ['kroki','7 kroków analizy',[],'ekg.html#kroki'],['fale','Załamki, odcinki, normy',[],'ekg.html#fale'],['odpr','Odprowadzenia i ściany serca',[],'ekg.html#odpr']]},
 {g:'Rytmy zatokowe',c:'#2b9348',t:[
  ['nsr','Rytm zatokowy prawidłowy',['nsr','dx:norm'],'ekg.html#zatokowy'],['stach','Tachykardia zatokowa',['stach','stach2','p_stach'],'ekg.html#tachy'],
  ['sbrad','Bradykardia zatokowa',['sbrad','sbrad2'],'ekg.html#bradu'],['sarr','Niemiarowość oddechowa (dzieci)',['p_sarr4','p_sarr10'],'ekg.html#dzieci']]},
 {g:'Nadkomorowe',c:'#e76f51',t:[
  ['af','Migotanie przedsionków',['af','af2','af3','af_slow','af_fast','af_lbbb','dx:af'],'ekg.html#af'],['afl','Trzepotanie przedsionków',['afl','afl4','dx:afl'],'ekg.html#afl'],
  ['svt','Częstoskurcz nadkomorowy',['svt','svt2','at_svt'],'ekg.html#svt'],['pac','Pobudzenia przedwczesne nadkomorowe',['pac'],'ekg-atlas.html'],['jun','Rytm węzłowy',['jun'],'ekg-atlas.html']]},
 {g:'Komorowe',c:'#9d0208',t:[
  ['pvc','Pobudzenia komorowe, bigeminia',['pvc','bigem','trigem'],'ekg-atlas.html'],['vt','Częstoskurcz komorowy',['vt','vt2','nsvt'],'ekg.html#vt'],
  ['tdp','Torsades de pointes',['tdp'],'ekg-atlas.html'],['aivr','Rytm idiowentrykularny',['aivr','ivr'],'ekg-atlas.html']]},
 {g:'Zatrzymanie krążenia',c:'#343a40',t:[
  ['vf','Migotanie komór',['vf','vf2','vffine','vfl'],'ekg.html#vf'],['asys','Asystolia',['asys'],'ekg.html#asys'],['pea','PEA',['pea'],'ekg-gra.html']]},
 {g:'Bloki i pauzy',c:'#0096c7',t:[
  ['av1','Blok AV I°',['av1'],'ekg.html#av1'],['mob1','Blok AV II° Mobitz I',['mob1'],'ekg.html#mob1'],['mob2','Blok AV II° Mobitz II / 2:1',['mob2','av2_31'],'ekg.html#mob2'],
  ['av3','Blok AV III°',['av3','av3b','dx:av3'],'ekg.html#av3'],['snode','Pauzy zatokowe',['pauza','sapause'],'ekg-atlas.html']]},
 {g:'Przewodzenie',c:'#457b9d',t:[
  ['lbbb','Blok lewej odnogi (LBBB)',['lbbb','dx:lbbb'],'ekg-atlas.html'],['rbbb','Blok prawej odnogi (RBBB)',['rbbb','p_irbbb','dx:rbbb'],'ekg-atlas.html'],
  ['wpw','Zespół WPW',['wpw','p_wpw','dx:wpw'],'ekg-atlas.html'],['paced','Rytm ze stymulatora',['paced'],'ekg-atlas.html']]},
 {g:'Niedokrwienie i zawał',c:'#c1121f',t:[
  ['stemi','STEMI – ściany serca',['stemi','stemia','ste_inf','dx:stemi_inf','dx:stemi_ant','dx:stemi_post'],'ekg.html#zawal'],['nstemi','Obniżenie ST (NSTE-ACS)',['st_dep','dx:nstemi'],'ekg.html#zawal'],
  ['qwave','Załamek Q – martwica',['qwave'],'ekg.html#zawal']]},
 {g:'Stany szczególne',c:'#6a4c93',t:[
  ['hyperk','Hiperkaliemia',['hyperk'],'ekg-atlas.html'],['lqt','Wydłużony QT',['lqt'],'ekg-atlas.html'],['lvh','Przerost lewej komory',['dx:lvh'],'ekg-gra.html'],
  ['pe','Zatorowość płucna',['dx:pe'],'ekg-gra.html'],['artef','Artefakty',['artef'],'ekg-atlas.html']]},
 {g:'Wkrótce',c:'#9aa5b1',soon:1,t:[
  ['axis','Oś serca'],['fasc','Bloki wiązek (LAFB, LPFB)'],['atr','Powiększenie przedsionków, RVH'],['peri','Zapalenie osierdzia vs STEMI'],['brug','Zespół Brugadów'],
  ['well','Wellens i de Winter'],['rv','Zawał prawej komory i tylny'],['erep','Wczesna repolaryzacja'],['lead','Zamienione elektrody'],['lowv','Niski woltaż']]}
];
const ALIAS={};G.forEach(g=>g.t.forEach(t=>(t[2]||[]).forEach(k=>ALIAS[k]=t[0])));
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}};
const save=d=>{try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}};
function rec(id,ok){const t=ALIAS[id]||id;if(!t)return;const d=load(),x=d[t]||(d[t]={ok:0,bad:0,seen:0});ok?x.ok++:x.bad++;x.last=Date.now();save(d)}
function seen(t){const d=load(),x=d[t]||(d[t]={ok:0,bad:0,seen:0});if(!x.seen){x.seen=1;save(d)}}
function status(t){const x=load()[t];if(!x)return 0;const n=x.ok+x.bad;if(x.ok>=3&&x.ok/n>=.8)return 3;if(n&&x.bad>x.ok)return 1;return(n||x.seen)?2:0}
const SC=[['#e9edf2','#5b6b82','nie zaczęte'],['#ffe1e1','#b3261e','do powtórki'],['#fff1c7','#8a5a00','w trakcie'],['#d6f5df','#1f7a3a','umiesz']];
function map(el){const d=load();let all=0,done=0;
 const h=G.map(g=>`<div class="emg"><h4 style="--c:${g.c}">${g.g}</h4><div class="emt">${g.t.map(t=>{if(g.soon)return`<span class="emk soon">${t[1]}<small>wkrótce</small></span>`;
  const s=status(t[0]),x=d[t[0]];all++;if(s===3)done++;const sc=SC[s];
  return `<a class="emk" href="${t[3]}" style="background:${sc[0]};color:${sc[1]};border-color:${s?sc[1]:'#cfd8e3'}">${t[1]}<small>${sc[2]}${x&&(x.ok+x.bad)?` · ${x.ok}/${x.ok+x.bad}`:''}</small></a>`}).join('')}</div></div>`).join('');
 el.innerHTML=`<div class="emh"><b>🗺️ Twoja mapa EKG</b><span>${done} z ${all} tematów opanowanych</span></div><div class="emb"><i style="width:${all?Math.round(done/all*100):0}%"></i></div>
 <details class="emd"><summary>Pokaż wszystkie tematy (${all})</summary><div class="eml">${SC.map(s=>`<span><i style="background:${s[0]};border-color:${s[1]}"></i>${s[2]}</span>`).join('')}</div>${h}
 <p class="emn">Kolor zmienia się sam: gra i ćwiczenia liczą poprawne odpowiedzi, a lekcje i atlas zaznaczają, co już widziałeś. <b>Umiesz</b> = co najmniej 3 dobre rozpoznania i 80% trafień. Postęp zapisuje się na tym urządzeniu.</p></details>`}
const TABS=[['ekg.html','📖','Ucz się'],['ekg-atlas.html','📚','Atlas'],['ekg-gra.html','🎮','Ćwicz'],['','🩺','Przypadki'],['','📝','Sprawdź się']];
const CSS=`.ehub{background:#0b1f3a;position:sticky;top:0;z-index:50;box-shadow:0 2px 8px rgba(0,0,0,.15)}.ehub .w{display:flex;gap:6px;overflow-x:auto;padding:8px 12px;max-width:1100px;margin:0 auto;scrollbar-width:none}
.ehub a,.ehub span{flex:0 0 auto;display:flex;align-items:center;gap:5px;padding:8px 12px;border-radius:999px;font:700 14px system-ui,sans-serif;color:#dce6f5;text-decoration:none;background:rgba(255,255,255,.08)}
.ehub a.on{background:#e63946;color:#fff}.ehub span{opacity:.55}.ehub span small{font-size:10px;background:#ffd166;color:#0b1f3a;border-radius:6px;padding:1px 5px}.ehub .mp{margin-left:auto;background:#2b9348;color:#fff}
.emap{background:#fff;border:1px solid #dfe6ef;border-radius:18px;padding:16px;margin:18px 0}.emh{display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;font-size:17px}.emh span{color:#5b6b82;font-size:14px;font-weight:700}
.emb{height:10px;background:#e9edf2;border-radius:99px;margin:8px 0 6px;overflow:hidden}.emb i{display:block;height:100%;background:linear-gradient(90deg,#f4a261,#2b9348)}
.eml{display:flex;flex-wrap:wrap;gap:12px;font-size:12px;color:#5b6b82;margin-bottom:6px}.eml i{display:inline-block;width:12px;height:12px;border-radius:4px;border:2px solid;margin-right:4px;vertical-align:-2px}
.emg h4{margin:12px 0 6px;font:800 14px system-ui;color:var(--c)}.emt{display:flex;flex-wrap:wrap;gap:6px}
.emk{border:2px solid;border-radius:12px;padding:7px 10px;font:700 13px system-ui;text-decoration:none;display:flex;flex-direction:column;line-height:1.25}.emk small{font-weight:600;font-size:11px;opacity:.85}
.emk.soon{background:#f4f6f9;color:#8a99ad;border:2px dashed #cfd8e3}.emd summary{cursor:pointer;font:800 14px system-ui;color:#1d4e89;padding:6px 0}.emn{font-size:12.5px;color:#5b6b82;margin:12px 0 0}`;
function bar(){if(document.querySelector('.ehub'))return;const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
 const here=location.pathname.split('/').pop()||'ekg.html',b=document.createElement('div');b.className='ehub';
 b.innerHTML='<div class="w">'+TABS.map(t=>t[0]?`<a href="${t[0]}" class="${here===t[0]?'on':''}">${t[1]} ${t[2]}</a>`:`<span title="w przygotowaniu">${t[1]} ${t[2]} <small>wkrótce</small></span>`).join('')+'<a class="mp" href="ekg.html#mapa">🗺️ Moja mapa</a></div>';
 const nav=document.getElementById('rmnav')||document.querySelector('nav');nav?nav.after(b):document.body.prepend(b);if(nav&&getComputedStyle(nav).position==='sticky')b.style.top=nav.offsetHeight+'px';if(nav&&nav.id==='rmnav')document.querySelectorAll('nav:not(#rmnav),body>.top').forEach(n=>n.style.display='none')}
function lessonSeen(){const ids={};G.forEach(g=>g.t.forEach(t=>{if(t[3]&&t[3].startsWith('ekg.html#'))(ids[t[3].slice(9)]=ids[t[3].slice(9)]||[]).push(t[0])}));
 if(!('IntersectionObserver'in window))return;const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>.5){(ids[e.target.id]||[]).forEach(seen);io.unobserve(e.target)}}),{threshold:[.5]});
 Object.keys(ids).forEach(id=>{const el=document.getElementById(id);if(el&&el.tagName==='ARTICLE')io.observe(el)})}
function init(){bar();const m=document.getElementById('mapa');if(m)map(m);if(/ekg\.html$|\/$/.test(location.pathname)||location.pathname.endsWith('ekg.html'))lessonSeen()}
window.EKGP={rec,seen,status,map,ALIAS,G};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
