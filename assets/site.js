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
  if(f){
    var MAIL='hello@kksmartcom.com', WA='2290156141438', mode='mail';
    f.querySelectorAll('button[data-send]').forEach(function(b){b.addEventListener('click',function(){mode=b.dataset.send})});
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var v=function(n){return (f.elements[n].value||'').trim()};
      var err=document.getElementById('form-err');
      var missing=['prenom','nom','objet','message'].filter(function(n){return !v(n)});
      if(missing.length){err.textContent=isEn?'Please fill in your first name, last name, subject and message.':'Merci de renseigner votre prénom, votre nom, l’objet et votre message.';err.hidden=false;f.elements[missing[0]].focus();return}
      err.hidden=true;
      var who=v('prenom')+' '+v('nom');
      var subject=(isEn?'[Website] ':'[Site web] ')+v('objet')+' – '+who;
      var body=(isEn?'Hello KK SMART COM,':'Bonjour KK SMART COM,')+'\n\n'+v('message')+'\n\n'+who+'\n'+(isEn?'Sent from kksmartcom.com':'Envoyé depuis kksmartcom.com');
      if(mode==='whatsapp'){
        window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(v('objet')+'\n\n'+body),'_blank','noopener');
      }else{
        window.location.href='mailto:'+MAIL+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
      }
      var ok=document.getElementById('form-ok');if(ok){var d=ok.lastElementChild;if(mode==='whatsapp'){d.textContent=isEn?'WhatsApp has opened with your message filled in: just press Send.':'WhatsApp s\u2019est ouvert avec votre message rempli : il ne vous reste qu\u2019à appuyer sur Envoyer.'}ok.hidden=false}
      if(window.dataLayer)window.dataLayer.push({event:'contact_'+mode,objet:v('objet')});
    });
  }
  // Google Tag Manager
  (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f)})(window,document,'script','dataLayer','GTM-NG5S546');
})();
