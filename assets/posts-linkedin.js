/* Publications LinkedIn affichées sur la page Blog.
   Pour ajouter un post : sur LinkedIn, menu « ... » du post > « Intégrer ce post »,
   copiez le code urn:li:... qui apparaît dans le lien, et ajoutez-le EN HAUT de la liste. */
var KK_LINKEDIN_POSTS = [
  'urn:li:ugcPost:7534287963128590336'
];
(function(){
  var box = document.getElementById('linkedin-posts'); if (!box) return;
  var en = document.body.dataset.lang === 'en';
  box.innerHTML = '';
  KK_LINKEDIN_POSTS.forEach(function(urn){
    if (!/^urn:li:(ugcPost|share|activity):\d+$/.test(urn)) return;
    var card = document.createElement('article'); card.className = 'kk-post';
    var f = document.createElement('iframe');
    f.src = 'https://www.linkedin.com/embed/feed/update/' + urn;
    f.title = en ? 'LinkedIn post from KK SMART COM' : 'Publication LinkedIn de KK SMART COM';
    f.loading = 'lazy'; f.setAttribute('frameborder', '0'); f.setAttribute('allowfullscreen', '');
    f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox');
    card.appendChild(f);
    var a = document.createElement('a');
    a.href = 'https://www.linkedin.com/feed/update/' + urn + '/'; a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.className = 'kk-post-link'; a.textContent = en ? '↗ Read on LinkedIn' : '↗ Lire sur LinkedIn';
    card.appendChild(a);
    box.appendChild(card);
  });
})();
