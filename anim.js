/* Animacje badania objawów – ratownikmedyczny.online
   Jeden szkielet pacjenta (głowa, tułów, udo, podudzie) z kątami w stawach,
   więc części ciała zawsze są połączone. Użycie: <div class="anim" data-sign="kernig"></div> */
(function(){
const SK='#f2c7a5',SK2='#d9a27f',SH='#457b9d',PA='#1d3557',GL='#90e0ef',GL2='#0096c7',RED='#e63946',OK='#2b9348',GR='#5b6b82';
const HIP=[262,184],TH=86,SHN=80,NECK=[96,176];
const rad=d=>d*Math.PI/180, cl=(t)=>t<0?0:t>1?1:t, ez=t=>{t=cl(t);return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}, seg=(t,a,b)=>ez((t-a)/(b-a)), mix=(a,b,k)=>a+(b-a)*k;
const T=(x,y,s,c=RED,z=14,w=800,anc='start')=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" fill="${c}" text-anchor="${anc}" font-family="system-ui,sans-serif">${s}</text>`;
const bed=()=>`<rect x="14" y="204" width="452" height="22" rx="11" fill="#d3dcea" stroke="#b7c3d4"/><rect x="30" y="226" width="10" height="20" rx="3" fill="#8a99ad"/><rect x="440" y="226" width="10" height="20" rx="3" fill="#8a99ad"/><rect x="20" y="188" width="70" height="18" rx="9" fill="#fff" stroke="#d5dde8"/>`;
const glove=(x,y,r)=>`<g transform="rotate(${r} ${x} ${y})"><rect x="${x-17}" y="${y-9}" width="34" height="18" rx="9" fill="${GL}" stroke="${GL2}" stroke-width="2"/><rect x="${x+13}" y="${y-6}" width="24" height="12" rx="5" fill="#264653"/></g>`;
const boom=(x,y,o)=>o>0?`<g opacity="${o}"><path d="M${x} ${y-16}L${x+5} ${y-5}L${x+16} ${y-8}L${x+8} ${y+1}L${x+15} ${y+12}L${x+3} ${y+6}L${x-4} ${y+16}L${x-4} ${y+4}L${x-16} ${y+6}L${x-7} ${y-2}L${x-14} ${y-12}L${x-2} ${y-7}Z" fill="#ffb703" stroke="${RED}" stroke-width="2"/></g>`:'';
const arrow=(d,o,c=RED)=>o>0?`<path d="${d}" fill="none" stroke="${c}" stroke-width="3.5" marker-end="url(#aR)" opacity="${o}"/>`:'';
const badge=(t,c,o)=>o>0?`<g opacity="${o}"><rect x="${470-t.length*8-20}" y="14" width="${t.length*8+20}" height="26" rx="13" fill="${c}"/>${T(470-(t.length*8+20)/2,32,t,'#fff',13,800,'middle')}</g>`:'';
function head(h){ // h: 0 = leży płasko, 110 = broda przy mostku
  const a=rad(180-h), cx=NECK[0]+34*Math.cos(a), cy=NECK[1]-34*Math.sin(a), r=-90+h;
  const neck=`<line x1="${NECK[0]+4}" y1="${NECK[1]}" x2="${mix(NECK[0]+4,cx,.6)}" y2="${mix(NECK[1],cy,.6)}" stroke="${SK}" stroke-width="18" stroke-linecap="round"/>`;
  return {svg:neck+`<g transform="rotate(${r} ${cx} ${cy})"><circle cx="${cx}" cy="${cy}" r="23" fill="${SK}" stroke="${SK2}" stroke-width="2"/><path d="M${cx-23} ${cy-2} A23 23 0 0 1 ${cx+20} ${cy-12} Q${cx} ${cy-8} ${cx-23} ${cy-2}Z" fill="#4a3426"/><circle cx="${cx+12}" cy="${cy+2}" r="2.3" fill="#2b2b2b"/><path d="M${cx+10} ${cy+12} q5 3 9 0" stroke="#a0522d" stroke-width="2" fill="none" stroke-linecap="round"/></g>`,cx,cy,r};
}
function leg(a,k,col=PA){ // a: kąt uda od poziomu (0 płasko, 90 pionowo), k: zgięcie kolana (0 = noga prosta)
  const kx=HIP[0]+TH*Math.cos(rad(a)), ky=HIP[1]-TH*Math.sin(rad(a)), s=rad(a-k), fx=kx+SHN*Math.cos(s), fy=ky-SHN*Math.sin(s);
  const fr=-(a-k)*1+0;
  return {svg:`<polyline points="${HIP[0]},${HIP[1]} ${kx},${ky} ${fx},${fy}" fill="none" stroke="${col}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="${fx+10*Math.cos(s)}" cy="${fy-10*Math.sin(s)}" rx="9" ry="14" transform="rotate(${fr} ${fx+10*Math.cos(s)} ${fy-10*Math.sin(s)})" fill="${SK}" stroke="${SK2}" stroke-width="2"/>`,kx,ky,fx,fy,s};
}
const body=()=>`<rect x="96" y="168" width="166" height="36" rx="16" fill="${SH}"/><path d="M126 174 q20 -6 40 0" stroke="#3a6a8a" stroke-width="3" fill="none"/><rect x="242" y="168" width="34" height="36" rx="12" fill="${PA}"/>`;
const flatLeg=()=>leg(0,0,'#2c4a73').svg;
function angleArc(cx,cy,r,a0,a1,txt,o){ if(o<=0)return '';
  const p=(a)=>[cx+r*Math.cos(rad(a)),cy-r*Math.sin(rad(a))],[x0,y0]=p(a0),[x1,y1]=p(a1),lg=Math.abs(a1-a0)>180?1:0,sw=a1>a0?0:1;
  return `<g opacity="${o}"><path d="M${x0} ${y0} A${r} ${r} 0 ${lg} ${sw} ${x1} ${y1}" fill="none" stroke="#f4a261" stroke-width="3.5"/>${txt}</g>`;
}
/* ---- definicje objawów: f(t, pos) -> {svg, cap, end} ---- */
const S={
 karkowy:{dur:3.4,f(t,p){
   const h=p?mix(0,32,seg(t,.4,1.6))+ (t>1.6&&t<2.2?Math.sin((t-1.6)*40)*1.5:0):mix(0,108,seg(t,.4,2.2));
   const H=head(h), br=rad(H.r), g=glove(H.cx-28*Math.cos(br)-8*Math.sin(br), H.cy-28*Math.sin(br)+8*Math.cos(br), H.r+90);
   let s=H.svg+body()+flatLeg()+g+arrow('M44 116 Q52 76 100 70',seg(t,.2,.6));
   s+=T(20,36,'1. dłoń pod potylicą, biernie zginasz głowę do mostka',"#14213d",13,700);
   if(p){s+=boom(NECK[0]+2,NECK[1]-20,seg(t,1.6,1.9))+T(150,112,'opór i ból karku',RED,15,800).replace('<text','<text opacity="'+seg(t,1.7,2.1)+'"')+T(150,132,'broda NIE dochodzi do mostka',GR,13,700).replace('<text','<text opacity="'+seg(t,1.7,2.1)+'"')}
   else s+=T(150,120,'broda swobodnie dotyka mostka',OK,15,800).replace('<text','<text opacity="'+seg(t,2.0,2.5)+'"');
   s+=badge(p?'DODATNI':'UJEMNY',p?RED:OK,seg(t,2.4,2.8));
   const cap=t<1.6?'<b>Krok 1.</b> Pacjent leży płasko. Kładziesz dłoń pod potylicę i <b>biernie</b> zginasz głowę do mostka (wcześniej wyklucz uraz kręgosłupa szyjnego).':
     (p?'<b>Krok 2.</b> Czujesz <b>opór</b>, pacjent zgłasza <b>ból karku</b>, broda nie dochodzi do mostka. <b style="color:#d62828">Sztywność karku dodatnia</b> – podrażnienie opon (zapalenie opon, SAH).':'<b>Krok 2.</b> Głowa zgina się bez oporu i bólu, broda dotyka mostka. <b style="color:#2b9348">Wynik ujemny</b> – norma.');
   return {svg:s,cap};}},
 kernig:{dur:4.6,f(t,p){
   const a=90*seg(t,.3,1.4), k=mix(0,90,seg(t,.3,1.4)) - (p?mix(0,45,seg(t,1.8,3)):mix(0,90,seg(t,1.8,3.2)));
   const L=leg(a,Math.max(k,0)), ang=Math.round(180-Math.max(k,0));
   let s=head(0).svg+body()+flatLeg()+L.svg+glove(L.kx-10,L.ky+28,80)+glove(L.fx-6,L.fy+16,-20);
   if(t>1.4){const r=34, sa=a-Math.max(k,0);
     s+=angleArc(L.kx,L.ky,r,a-180,sa,T(L.kx+44,L.ky+6,`kolano ${ang}°`,'#b85c00',14,800),seg(t,1.5,1.8));}
   s+=T(20,36,t<1.6?'1. zginasz biodro i kolano do 90°':'2. trzymasz udo, prostujesz kolano',"#14213d",13,700);
   if(p){s+=boom(L.kx+30,L.ky+40,seg(t,3,3.3));
     s+=`<g opacity="${seg(t,3.1,3.5)}">${T(20,90,'opór i ból',RED,15,800)}${T(20,110,'kolana nie da się wyprostować',GR,13,700)}</g>`;}
   else s+=`<g opacity="${seg(t,3.2,3.6)}">${T(20,90,'kolano prostuje się do końca',OK,15,800)}${T(20,110,'bez bólu',OK,13,700)}</g>`;
   s+=badge(p?'DODATNI':'UJEMNY',p?RED:OK,seg(t,3.6,4));
   const cap=t<1.6?'<b>Krok 1.</b> Pacjent leży na plecach. Zginasz jego nogę w biodrze i w kolanie do 90°.':
     t<3.1?'<b>Krok 2.</b> Jedną ręką trzymasz udo (biodro zostaje zgięte 90°), drugą za kostkę <b>prostujesz kolano</b>. Patrz na kąt w kolanie.':
     (p?'<b>Krok 3.</b> Przy kącie ok. <b>135°</b> czujesz opór, pacjent czuje ból z tyłu uda i w krzyżu. <b style="color:#d62828">Objaw Kerniga dodatni</b> – podrażnienie opon.':'<b>Krok 3.</b> Kolano prostuje się do 180° bez oporu i bólu. <b style="color:#2b9348">Wynik ujemny</b>.');
   return {svg:s,cap};}},
 lasegue:{dur:3.8,f(t,p){
   const a=p?mix(0,45,seg(t,.4,2)):mix(0,80,seg(t,.4,2.4)), L=leg(a,0);
   let s=head(0).svg+body()+flatLeg()+L.svg+glove(L.fx-4,L.fy+20,a-90+20);
   s+=angleArc(HIP[0],HIP[1],56,0,a,T(HIP[0]+64,HIP[1]-8,Math.round(a)+'°','#b85c00',15,800),seg(t,.5,.8));
   s+=T(20,36,'unosisz WYPROSTOWANĄ nogę, trzymając za piętę',"#14213d",13,700);
   if(p){const mx=mix(HIP[0],L.fx,.72), my=mix(HIP[1],L.fy,.72);
     s+=`<g opacity="${seg(t,2,2.4)}"><path d="M${HIP[0]-6} ${HIP[1]+4} L${mx} ${my+16}" stroke="${RED}" stroke-width="5" stroke-dasharray="7 5"/></g>`+boom(mx+4,my+20,seg(t,2,2.3));
     s+=`<g opacity="${seg(t,2.2,2.6)}">${T(20,80,'ostry ból z krzyża',RED,15,800)}${T(20,100,'promieniuje PONIŻEJ kolana',RED,14,800)}</g>`;}
   else s+=`<g opacity="${seg(t,2.4,2.8)}">${T(20,90,'noga unosi się do 70–90° bez bólu',OK,14,800)}</g>`;
   s+=badge(p?'DODATNI':'UJEMNY',p?RED:OK,seg(t,2.8,3.2));
   const cap=t<2?'<b>Krok 1.</b> Pacjent leży na plecach. Unosisz jego <b>wyprostowaną</b> nogę, trzymając za piętę. Patrz na kąt między nogą a łóżkiem.':
     (p?'<b>Krok 2.</b> Między ok. <b>30° a 70°</b> pojawia się ostry ból z krzyża, który <b>promieniuje poniżej kolana</b>. <b style="color:#d62828">Objaw Lasègue’a dodatni</b> – ucisk korzenia L5–S1 (np. dyskopatia).':'<b>Krok 2.</b> Noga unosi się wysoko bez bólu promieniującego. Samo ciągnięcie z tyłu uda to nie jest objaw dodatni. <b style="color:#2b9348">Wynik ujemny</b>.');
   return {svg:s,cap};}},
 jaworski:{dur:3.8,f(t,p){
   const a=mix(0,28,seg(t,.5,1.8)), L=leg(a,0), hx=mix(HIP[0],L.fx,.6), hy=mix(HIP[1],L.fy,.6), nx=-Math.sin(rad(a)), ny=-Math.cos(rad(a));
   let s=head(0).svg+body()+flatLeg()+L.svg+glove(hx+20*nx,hy+20*ny,-a)+arrow(`M${hx+62*nx} ${hy+62*ny} L${hx+34*nx} ${hy+34*ny}`,seg(t,.8,1.2))+arrow(`M${L.fx+16} ${L.fy+46} L${L.fx+16} ${L.fy+14}`,seg(t,.3,.7),'#1d4e89');
   s+=`<g opacity="${seg(t,.3,.7)}">${T(20,36,'pacjent sam unosi prostą prawą nogę',"#1d4e89",13,800)}</g><g opacity="${seg(t,.8,1.2)}">${T(20,54,'Ty stawiasz opór dłonią (strzałka w dół)',GR,13,700)}</g>`;
   if(p){s+=boom(232,176,seg(t,1.9,2.2))+`<g opacity="${seg(t,2,2.4)}">${T(20,100,'ból w prawym',RED,15,800)}${T(20,120,'dole biodrowym',RED,15,800)}</g>`;}
   else s+=`<g opacity="${seg(t,2,2.4)}">${T(20,110,'brak bólu',OK,15,800)}</g>`;
   s+=badge(p?'DODATNI':'UJEMNY',p?RED:OK,seg(t,2.6,3));
   const cap=t<1.9?'<b>Krok 1.</b> Pacjent leży na plecach i <b>sam unosi wyprostowaną prawą nogę</b>. Ty kładziesz dłoń na udzie nad kolanem i stawiasz opór.':
     (p?'<b>Krok 2.</b> Napinający się mięsień biodrowo-lędźwiowy ociera o zapalny wyrostek: <b>ból w prawym dole biodrowym</b>. <b style="color:#d62828">Objaw dodatni</b> – typowo wyrostek zakątniczy.':'<b>Krok 2.</b> Pacjent unosi nogę przeciw oporowi bez bólu brzucha. <b style="color:#2b9348">Wynik ujemny</b>.');
   return {svg:s,cap};}},
 obturator:{dur:5.4,f(t,p){
   let s='';const side=1-seg(t,1.7,2.1), front=seg(t,1.9,2.3);
   if(side>0){const a=90*seg(t,.3,1.4),L=leg(a,a);
     s+=`<g opacity="${side}">${head(0).svg}${body()}${flatLeg()}${L.svg}${glove(L.kx-10,L.ky+26,80)}${glove(L.fx-6,L.fy+16,-20)}${T(20,36,'1. zginasz prawe biodro i kolano do 90°',"#14213d",13,700)}</g>`;}
   if(front>0){ // widok od stóp pacjenta: prawa strona pacjenta = lewa strona rysunku
     const rot=40*seg(t,2.4,3.6), kx=170, ky=92, len=92*Math.sin(rad(Math.max(rot,8))), fx=kx-len, fy=ky+6;
     s+=`<g opacity="${front}">
     <rect x="60" y="196" width="360" height="30" rx="12" fill="#d3dcea" stroke="#b7c3d4"/>
     <rect x="110" y="150" width="260" height="50" rx="22" fill="${PA}"/>${T(240,182,'miednica (widok od stóp)','#cfe0f5',12,700,'middle')}
     <circle cx="240" cy="132" r="26" fill="${SH}" opacity=".55"/>
     <rect x="300" y="128" width="40" height="30" rx="14" fill="#2c4a73"/>${T(320,120,'lewa noga',GR,11,700,'middle')}
     <line x1="${kx}" y1="160" x2="${kx}" y2="${ky}" stroke="${PA}" stroke-width="24" stroke-linecap="round"/>${T(kx-6,110,'udo',"#cfe0f5",11,700,'end')}
     <line x1="${kx}" y1="${ky}" x2="${fx}" y2="${fy}" stroke="${PA}" stroke-width="20" stroke-linecap="round"/>
     <ellipse cx="${fx-6}" cy="${fy}" rx="${mix(13,9,rot/40)}" ry="13" fill="${SK}" stroke="${SK2}" stroke-width="2"/>
     ${glove(kx+28,ky-2,180)}${glove(fx-4,fy+24,-90)}
     ${arrow(`M${kx-20} ${ky+36} Q${kx-60} ${ky+40} ${kx-84} ${ky+18}`,seg(t,2.4,2.8))}
     ${T(20,30,'2. widok od stóp: obracasz udo DO WEWNĄTRZ',"#14213d",13,700)}${T(20,48,'(stopa i podudzie idą NA ZEWNĄTRZ)',GR,12,700)}${T(kx+30,ky+40,'kolano',GR,11,700)}
     ${T(70,150,'prawa',GR,11,700,'middle')}</g>`;
     if(p)s+=boom(150,176,seg(t,3.6,3.9))+`<g opacity="${seg(t,3.7,4.1)}">${T(470,96,'ból w podbrzuszu',RED,15,800,'end')}${T(470,116,'(w głębi miednicy)',RED,13,800,'end')}</g>`;
     else s+=`<g opacity="${seg(t,3.7,4.1)}">${T(470,100,'brak bólu',OK,15,800,'end')}</g>`;
     s+=badge(p?'DODATNI':'UJEMNY',p?RED:OK,seg(t,4.3,4.7));}
   const cap=t<1.9?'<b>Krok 1.</b> Pacjent leży na plecach. Zginasz jego <b>prawą</b> nogę w biodrze i w kolanie do 90°.':
     t<3.7?'<b>Krok 2.</b> Teraz patrzymy od stóp pacjenta. Jedną ręką trzymasz kolano, drugą za kostkę i <b>obracasz udo do wewnątrz</b> – dlatego stopa odchodzi na zewnątrz.':
     (p?'<b>Krok 3.</b> Pacjent czuje <b>ból w podbrzuszu</b>. Mięsień zasłaniacz wewnętrzny napina się i drażni zapalny wyrostek leżący w miednicy. <b style="color:#d62828">Objaw dodatni</b>.':'<b>Krok 3.</b> Rotacja nie wywołuje bólu. <b style="color:#2b9348">Wynik ujemny</b>.');
   return {svg:s,cap};}}
};
const DEF='<defs><marker id="aR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#e63946"/></marker></defs>';
function mount(el){
  const sg=S[el.dataset.sign]; if(!sg)return;
  el.innerHTML=`<svg viewBox="0 0 480 256" role="img" aria-label="Animacja badania" style="background:linear-gradient(#ffffff,#f3f7fb);border-radius:14px;width:100%;height:auto;display:block">${DEF}${bed()}<g class="fg"></g></svg>
  <div class="abtn"><button data-m="1">▶ Wynik dodatni</button><button data-m="0" class="g">▶ Wynik ujemny (norma)</button></div><p class="acap">Kliknij przycisk, żeby zobaczyć badanie krok po kroku.</p>`;
  const g=el.querySelector('.fg'),cap=el.querySelector('.acap');let raf;
  const draw=(t,p)=>{const r=sg.f(t,p);g.innerHTML=r.svg;if(r.cap&&cap.innerHTML!==r.cap)cap.innerHTML=r.cap};
  draw(0,1);cap.innerHTML='Kliknij przycisk, żeby zobaczyć badanie krok po kroku.';
  el.querySelectorAll('button').forEach(b=>b.onclick=()=>{cancelAnimationFrame(raf);const p=b.dataset.m==='1',t0=performance.now();
    const step=n=>{const t=(n-t0)/1000;draw(Math.min(t,sg.dur),p);if(t<sg.dur)raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)});
}
function init(){document.querySelectorAll('.anim[data-sign]').forEach(mount)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.RMAnim={S,mount};
})();
