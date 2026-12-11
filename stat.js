/* Licznik odwiedzin dla stron bez pro.js (np. /poradnik/) – ten sam format co RM.hit w pro.js:
   bez ciasteczek, bez IP i bez identyfikatora; zapisuje adres strony, skąd przyszło wejście i typ urządzenia. */
(function(){try{
 if(localStorage.getItem('rm_nostat')||navigator.webdriver||/^(localhost|127\.)/.test(location.hostname))return;
 var ref='';try{var u=new URL(document.referrer);ref=u.hostname===location.hostname?'':u.hostname.replace(/^www\./,'')}catch(e){}
 var own=!!document.referrer&&!ref,ua=navigator.userAgent;
 fetch('https://djysqborsvrfdjgjbehm.supabase.co/rest/v1/page_views',{method:'POST',keepalive:true,
  headers:{apikey:'sb_publishable_UpzGJUWwaK7l8_hrQVTT0Q_WAn2DDtt','Content-Type':'application/json',Prefer:'return=minimal'},
  body:JSON.stringify({path:(location.pathname.replace(/\/$/,'/index.html')).slice(0,120),ref:ref.slice(0,80),entry:!own,
   dev:/Mobi|Android|iPhone/i.test(ua)?'telefon':(/iPad|Tablet/i.test(ua)?'tablet':'komputer')})}).catch(function(){});
}catch(e){}})();

(function(){try{var f=document.createElement('script');f.src='/feedback.js?v=20261211';var mz=document.createElement('script');mz.src='/menu.js?v=20261211';document.head.appendChild(mz);void '';f.defer=true;document.head.appendChild(f)}catch(e){}})();
