(function(){
  var TEL='+493621700444', TEL_TXT='03621 – 70 04 44', MAIL='info@sauerwald-heyn.de';
  var d=document.createElement('dialog');
  d.className='sheet';
  d.innerHTML=
    '<p class="sheet-title">Termin vereinbaren</p>'+
    '<p class="sheet-sub">Unser Sekretariat freut sich auf Ihre Anfrage.</p>'+
    '<a class="sheet-opt" href="tel:'+TEL+'"><span class="ico">✆</span><span><b>Anrufen</b><small>'+TEL_TXT+'</small></span></a>'+
    '<a class="sheet-opt" href="mailto:'+MAIL+'?subject='+encodeURIComponent('Terminanfrage')+'"><span class="ico">✉</span><span><b>E-Mail schreiben</b><small>'+MAIL+'</small></span></a>'+
    '<button class="sheet-cancel" type="button">Abbrechen</button>';
  document.body.appendChild(d);
  d.querySelector('.sheet-cancel').onclick=function(){d.close()};
  d.addEventListener('click',function(e){if(e.target===d)d.close()});   document.querySelectorAll('[data-termin]').forEach(function(b){
    b.addEventListener('click',function(e){
      if(typeof d.showModal!=='function')return;       e.preventDefault();d.showModal();
    });
  });
})();
document.querySelectorAll('.switch').forEach(sw=>{
  const card=sw.closest('.area');
  sw.addEventListener('click',e=>{
    const b=e.target.closest('button'); if(!b) return;
    sw.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));
    card.querySelectorAll('.vk').forEach(p=>p.hidden=p.dataset.p!==b.dataset.p);
  });
});
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
(function(){
  var intern = document.referrer && document.referrer.indexOf(location.origin) === 0;
  if (location.hash && !intern) {
    history.replaceState(null, '', location.pathname + location.search);
  }
  if (!location.hash) window.scrollTo(0, 0);
  window.addEventListener('pageshow', function(e){ if (e.persisted && !intern) window.scrollTo(0, 0); });
})();
(function(){
  document.querySelectorAll('.rating-slot').forEach(function(slot){
    var ph=document.createElement('div');
    ph.className='rating-consent';
    ph.innerHTML=
      '<p>Hier können Sie aktuelle Mandantenbewertungen von anwalt.de anzeigen lassen. Erst nach Ihrem Klick wird eine Verbindung zu anwalt.de hergestellt; dabei werden u. a. Ihre IP-Adresse und Browserdaten übermittelt. <a href="datenschutz.html#anwalt">Mehr dazu</a></p>'+
      '<button type="button" class="btn">Bewertungen laden</button>';
    slot.appendChild(ph);
    ph.querySelector('button').addEventListener('click',function(){
      var w=Math.max(240,Math.floor(slot.clientWidth));
      var id=slot.dataset.anwId, uid=slot.dataset.anwUid;
      slot.removeChild(ph);
      var box=document.createElement('div'); box.setAttribute('data-anw-widget','11'+uid); slot.appendChild(box);
      var sc=document.createElement('script'); sc.async=true;
      sc.src='https://widget.anwalt.de/neueste-anwaltsbewertungen/11/id/'+id+'/maxItems/1/baseColor/ffbc49/headerColor/3b2504/width/'+w+'/rounded/1/linksNewWindow/1/disableBorder/0/get.js?uid='+uid+'&v=2';
      document.body.appendChild(sc);
    });
  });
})();
