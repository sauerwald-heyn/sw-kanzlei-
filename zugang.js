(function(){
  var H='9871487b28301716e6efb5bd109740ef4dbc9a2fa6c63ee4f506579a72c27b70', K='sh-zugang';
  var ok=false; try{ok=localStorage.getItem(K)===H}catch(e){}
  if(ok) return;
  var root=document.documentElement; root.classList.add('locked');
  function hex(b){return [].map.call(new Uint8Array(b),function(x){return('0'+x.toString(16)).slice(-2)}).join('')}
  function build(){
    var d=document.createElement('div'); d.id='gate';
    d.innerHTML='<form><img src="img/logo.svg" alt="" width="64" height="64"><b>Sauerwald + Heyn</b><small>RECHTSANWÄLTE</small><p>Diese Seite befindet sich im Aufbau.<br>Bitte geben Sie das Passwort ein.</p><input type="password" autocomplete="current-password" aria-label="Passwort" placeholder="Passwort" required><button type="submit">Weiter</button><span class="err" hidden>Das Passwort ist nicht korrekt.</span></form>';
    document.body.appendChild(d);
    var f=d.querySelector('form'), i=f.querySelector('input'), e=f.querySelector('.err');
    i.focus();
    f.addEventListener('submit',function(ev){
      ev.preventDefault();
      crypto.subtle.digest('SHA-256',new TextEncoder().encode(i.value)).then(function(b){
        if(hex(b)===H){try{localStorage.setItem(K,H)}catch(x){} root.classList.remove('locked'); d.remove();}
        else{e.hidden=false; i.value=''; i.focus();}
      });
    });
  }
  if(document.body) build(); else document.addEventListener('DOMContentLoaded',build);
})();
