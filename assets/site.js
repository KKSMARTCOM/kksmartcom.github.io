(function(){
  function $(s){return document.querySelector(s)}
  function toggle(id,btn){var m=document.getElementById(id);if(!m)return;var open=m.hasAttribute('hidden');
    ['menu-services','menu-entreprise'].forEach(function(x){var e=document.getElementById(x);if(e)e.setAttribute('hidden','')});
    document.querySelectorAll('[aria-expanded]').forEach(function(b){b.setAttribute('aria-expanded','false')});
    if(open){m.removeAttribute('hidden');btn.setAttribute('aria-expanded','true')}}
  function rail(id,dir){var r=document.getElementById(id);if(!r)return;var c=r.firstElementChild;var w=c?c.getBoundingClientRect().width+24:300;
    if(dir>0&&r.scrollLeft+r.clientWidth>=r.scrollWidth-4){r.scrollTo({left:0})}else if(dir<0&&r.scrollLeft<=4){r.scrollTo({left:r.scrollWidth})}else{r.scrollBy({left:dir*w})}}
  var actions={
    toggleServices:function(b){toggle('menu-services',b)},
    toggleCompany:function(b){toggle('menu-entreprise',b)},
    toggleLang:function(){var en=document.body.dataset.lang==='en';try{localStorage.setItem('kk-lang',en?'fr':'en')}catch(e){}var p=location.pathname;window.location.href=en?(p.replace(/^\/en/,'')||'/'):'/en'+(p==='/index.html'?'/':p)},
    prevReview:function(){rail('rail-avis',-1)},nextReview:function(){rail('rail-avis',1)},
    prevClients:function(){rail('rail-clients',-1)},nextClients:function(){rail('rail-clients',1)}
  };
  document.addEventListener('click',function(e){var b=e.target.closest('[data-action]');
    if(b&&actions[b.dataset.action]){e.preventDefault();actions[b.dataset.action](b);return}
    if(!e.target.closest('#menu-services,#menu-entreprise,[data-action]')){['menu-services','menu-entreprise'].forEach(function(x){var m=document.getElementById(x);if(m)m.setAttribute('hidden','')})}});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){['menu-services','menu-entreprise'].forEach(function(x){var m=document.getElementById(x);if(m)m.setAttribute('hidden','')})}});
  document.querySelectorAll('.kk-year').forEach(function(y){y.textContent=new Date().getFullYear()});
  var isEn=document.body.dataset.lang==='en';
  var l=$('#lang-label');if(l)l.textContent=isEn?'ENG':'FRA';
  var saved=null;try{saved=localStorage.getItem('kk-lang')}catch(e){}
  var nav=((navigator.languages&&navigator.languages[0])||navigator.language||'fr').toLowerCase();
  var ref=document.referrer&&document.referrer.indexOf(location.host)>-1;
  if(!saved&&!ref){var want=nav.indexOf('fr')===0?'fr':'en';var p=location.pathname;if(want==='en'&&!isEn){location.replace('/en'+(p==='/index.html'?'/':p));return}if(want==='fr'&&isEn){location.replace(p.replace(/^\/en/,'')||'/');return}}
  var f=document.getElementById('contact-form');
  if(f){f.addEventListener('submit',function(e){e.preventDefault();var btn=f.querySelector('button[type=submit]');btn.disabled=true;
    fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(function(r){
      if(r.ok){f.reset();var ok=document.getElementById('form-ok');if(ok)ok.removeAttribute('hidden')}else{btn.textContent=isEn?'Could not send, please message us on WhatsApp':'Envoi impossible, écrivez-nous sur WhatsApp'}
    }).catch(function(){}).then(function(){btn.disabled=false})})}
  // Google Tag Manager
  (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f)})(window,document,'script','dataLayer','GTM-NG5S546');
})();
