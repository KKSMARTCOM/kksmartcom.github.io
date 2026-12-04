/* Page Blog : articles et publications LinkedIn de KK SMART COM.

   AJOUTER UN ARTICLE (LinkedIn Pulse) : ajoutez une ligne EN HAUT de KK_ARTICLES
     { date: 'AAAA-MM-JJ', titre: 'Titre', url: 'https://...linkedin.com/pulse/...', theme: 'coulisses' }
     themes possibles : clients, coulisses, tendances, evenements, conseils

   AJOUTER UN POST : sur LinkedIn, menu « ... » du post > « Intégrer ce post »,
     copiez le code urn:li:... du lien et ajoutez-le EN HAUT de KK_LINKEDIN_POSTS. */

var KK_ARTICLES = [
  { date: '2026-12-03', titre: 'Un anniversaire au travail : que se passe-t-il en coulisses ?', url: 'https://fr.linkedin.com/pulse/un-anniversaire-au-travail-que-se-passe-t-il-en-coulisses-q6aqf', theme: 'coulisses' },
  { date: '2026-11-26', titre: 'LinkedIn : les dernières nouveautés qui font évoluer la plateforme professionnelle', url: 'https://fr.linkedin.com/pulse/linkedin-les-derni%C3%A8res-nouveaut%C3%A9s-qui-font-%C3%A9voluer-la-plateforme-en46f', theme: 'tendances' },
  { date: '2026-11-19', titre: "Photoshop et Premiere passent à l'IA : les créatifs doivent-ils revoir leur méthode de travail ?", url: 'https://fr.linkedin.com/pulse/photoshop-et-premiere-passent-%C3%A0-lia-les-cr%C3%A9atifs-doivent-ils-n0iif', theme: 'tendances' },
  { date: '2026-11-05', titre: 'Retour sur notre sortie de mi-semestre', url: 'https://fr.linkedin.com/pulse/retour-sur-notre-sortie-de-mi-semestre-une-journ%C3%A9e-partage-kx4pf', theme: 'coulisses' },
  { date: '2026-10-29', titre: "Retour sur le 8e Congrès des Experts-Comptables de l'UEMOA", url: 'https://fr.linkedin.com/pulse/retour-sur-le-8e-congr%C3%A8s-des-experts-comptables-de-luemoa-b131f', theme: 'clients' },
  { date: '2026-10-22', titre: 'Publicité urbaine : quand les façades deviennent des espaces de communication', url: 'https://fr.linkedin.com/pulse/publicit%C3%A9-urbaine-quand-les-fa%C3%A7ades-deviennent-des-espaces-70zhf', theme: 'tendances' },
  { date: '2026-10-15', titre: "Instagram Edits : l'IA au service de la création de contenu", url: 'https://fr.linkedin.com/pulse/instagram-edits-lintelligence-artificielle-au-service-de-la-dip2f', theme: 'tendances' },
  { date: '2026-10-08', titre: 'Quand le brief passe de main en main', url: 'https://fr.linkedin.com/pulse/quand-le-brief-passe-de-main-en-les-coulisses-dun-projet-chez-yfjaf', theme: 'coulisses' },
  { date: '2026-09-03', titre: '5 questions à notre assistante de direction', url: 'https://fr.linkedin.com/pulse/dans-les-coulisses-de-kk-smart-com-5-questions-%C3%A0-notre-assistante-vxp3f', theme: 'coulisses' },
  { date: '2026-08-06', titre: 'Le processus de production de nos vidéastes', url: 'https://fr.linkedin.com/pulse/dans-les-coulisses-le-processus-de-production-nos-vid%C3%A9astes-ljppf', theme: 'coulisses' },
  { date: '2026-07-02', titre: 'Créativité et rigueur : les deux piliers de notre processus de travail', url: 'https://fr.linkedin.com/pulse/cr%C3%A9ativit%C3%A9-et-rigueur-les-deux-piliers-de-notre-processus-travail-mlhef', theme: 'coulisses' },
  { date: '2026-05-21', titre: 'Dans les coulisses de nos productions : entre créativité et réalité', url: 'https://fr.linkedin.com/pulse/dans-les-coulisses-de-nos-productions-entre-cr%C3%A9ativit%C3%A9-et-r%C3%A9alit%C3%A9-1vebf', theme: 'coulisses' },
  { date: '2026-04-23', titre: 'Le carême à KK SMART COM : défis et partage', url: 'https://fr.linkedin.com/pulse/le-car%C3%AAme-%C3%A0-kk-smart-com-d%C3%A9fis-et-partage-kksmartcom-q65cf', theme: 'coulisses' },
  { date: '2026-09-24', titre: 'NIARIC : construire une communication qui reflète son expertise', url: 'https://fr.linkedin.com/pulse/niaric-construire-une-communication-qui-refl%C3%A8te-son-expertise-il9kf', theme: 'clients' },
  { date: '2026-08-20', titre: "KZ Architectes et Associés : quand l'identité digitale reflète une vision de l'architecture", url: 'https://fr.linkedin.com/pulse/kz-architectes-et-associ%C3%A9s-quand-lidentit%C3%A9-digitale-refl%C3%A8te-ngraf', theme: 'clients' },
  { date: '2026-07-23', titre: 'EcoMoov : repenser la mobilité à travers une communication plus moderne', url: 'https://fr.linkedin.com/pulse/ecomoov-repenser-la-mobilit%C3%A9-%C3%A0-travers-une-communication-plus-fgkrf', theme: 'clients' },
  { date: '2026-06-18', titre: "Couverture de la première session des Journées Techniques du DECOFI 2026 de l'OECCA-Bénin", url: 'https://fr.linkedin.com/pulse/retour-sur-la-couverture-de-premi%C3%A8re-session-des-journ%C3%A9es-techniques-uni0e', theme: 'clients' },
  { date: '2026-05-07', titre: 'Chic Tuk Tuk : quand la communication devient un levier de croissance', url: 'https://fr.linkedin.com/pulse/chic-tuk-quand-la-communication-devient-un-levier-de-croissance-ztf5f', theme: 'clients' },
  { date: '2026-04-09', titre: "Couverture de la campagne de lutte contre l'exercice illégal de la profession comptable : OECCA-Bénin", url: 'https://www.linkedin.com/pulse/couverture-de-la-campagne-lutte-contre-lexercice-ill%C3%A9gal-profession-ajfsf', theme: 'clients' },
  { date: '2026-03-12', titre: 'Revivez la virée Women Trip : moments forts et anecdotes', url: 'https://fr.linkedin.com/pulse/revivez-la-vir%C3%A9e-women-trip-moments-forts-et-anecdotes-kksmartcom-s8vle', theme: 'clients' },
  { date: '2023-11', titre: 'La TVA de 18 % sur les publicités Facebook au Bénin', url: 'https://www.linkedin.com/pulse/la-tva-sur-les-publicit%C3%A9s-facebook-au-b%C3%A9nin-ce-que-vous-devez-coy2e', theme: 'conseils' }
];

var KK_LINKEDIN_POSTS = [
  'urn:li:ugcPost:7534287963128590336'
];

(function () {
  var box = document.getElementById('linkedin-posts'); if (!box) return;
  var en = document.body.dataset.lang === 'en';
  var THEMES = {
    clients: { fr: 'Cas clients', en: 'Client stories', c: '#FF0062' },
    coulisses: { fr: 'Coulisses', en: 'Behind the scenes', c: '#FBBC05' },
    tendances: { fr: 'Tendances', en: 'Trends', c: '#4285F4' },
    evenements: { fr: 'Événements', en: 'Events', c: '#FF0062' },
    conseils: { fr: 'Conseils', en: 'Tips', c: '#414042' }
  };
  function fmt(d) {
    var p = d.split('-'), dt = new Date(Date.UTC(+p[0], +p[1] - 1, +(p[2] || 1)));
    var o = p[2] ? { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' } : { month: 'long', year: 'numeric', timeZone: 'UTC' };
    return new Intl.DateTimeFormat(en ? 'en-GB' : 'fr-FR', o).format(dt);
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function heading(text) { var h = el('h2', 'kk-blog-h', text); return h; }

  box.className = ''; box.innerHTML = '';
  var arts = KK_ARTICLES.filter(function (a) { return /^https:\/\/([a-z]+\.)?linkedin\.com\/pulse\//.test(a.url); })
    .sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  var postsBlock = [];
  if (arts.length) {
    box.appendChild(heading('Articles'));
    // Filtres par thème (seulement les thèmes utilisés)
    var used = [];
    Object.keys(THEMES).forEach(function (k) { if (arts.some(function (a) { return a.theme === k; })) used.push(k); });
    var bar = el('div', 'kk-filters'); bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', en ? 'Filter articles by topic' : 'Filtrer les articles par thème');
    var buttons = {};
    function addBtn(key, label, count) {
      var b = el('button', 'kk-filter', label + ' (' + count + ')'); b.type = 'button'; b.dataset.theme = key;
      b.addEventListener('click', function () { apply(key, true); });
      buttons[key] = b; bar.appendChild(b);
    }
    addBtn('all', en ? 'All' : 'Tous', arts.length);
    used.forEach(function (k) { addBtn(k, en ? THEMES[k].en : THEMES[k].fr, arts.filter(function (a) { return a.theme === k; }).length); });
    box.appendChild(bar);
    var grid = el('div', 'kk-posts');
    arts.forEach(function (a) {
      var t = THEMES[a.theme] || THEMES.coulisses;
      var card = el('a', 'kk-article');
      card.href = a.url; card.target = '_blank'; card.rel = 'noopener noreferrer'; card.dataset.theme = a.theme;
      var top = el('div', 'kk-article-top');
      var tag = el('span', 'kk-article-tag', en ? t.en : t.fr); tag.style.background = t.c;
      if (t.c !== '#FBBC05') tag.style.color = '#FFFFFF';
      top.appendChild(tag);
      top.appendChild(el('span', 'kk-article-date', fmt(a.date)));
      card.appendChild(top);
      card.appendChild(el('h3', 'kk-article-title', a.titre));
      card.appendChild(el('span', 'kk-article-more', (en ? '↗ Read on LinkedIn (in French)' : '↗ Lire sur LinkedIn')));
      grid.appendChild(card);
    });
    box.appendChild(grid);
    var apply = function (key, fromClick) {
      if (key !== 'all' && used.indexOf(key) < 0) key = 'all';
      Object.keys(buttons).forEach(function (k) { buttons[k].setAttribute('aria-pressed', k === key ? 'true' : 'false'); });
      Array.prototype.forEach.call(grid.children, function (c) { c.hidden = !(key === 'all' || c.dataset.theme === key); });
      postsBlock.forEach(function (n) { n.hidden = key !== 'all'; });
      if (fromClick && window.history && history.replaceState) history.replaceState(null, '', key === 'all' ? location.pathname : '#' + key);
    };
    window.addEventListener('hashchange', function () { apply(location.hash.slice(1) || 'all'); box.scrollIntoView({ behavior: 'smooth' }); });
    setTimeout(function () { var h = location.hash.slice(1); apply(h || 'all'); if (h) box.scrollIntoView(); }, 0);
  }
  var posts = KK_LINKEDIN_POSTS.filter(function (u) { return /^urn:li:(ugcPost|share|activity):\d+$/.test(u); });
  if (posts.length) {
    var ph = heading(en ? 'Posts' : 'Publications'); box.appendChild(ph);
    var g2 = el('div', 'kk-posts'); postsBlock.push(ph, g2);
    posts.forEach(function (urn) {
      var card = el('article', 'kk-post');
      var f = document.createElement('iframe');
      f.src = 'https://www.linkedin.com/embed/feed/update/' + urn;
      f.title = en ? 'LinkedIn post from KK SMART COM' : 'Publication LinkedIn de KK SMART COM';
      f.loading = 'lazy'; f.setAttribute('frameborder', '0'); f.setAttribute('allowfullscreen', '');
      f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox');
      card.appendChild(f);
      var a = el('a', 'kk-post-link', en ? '↗ Read on LinkedIn' : '↗ Lire sur LinkedIn');
      a.href = 'https://www.linkedin.com/feed/update/' + urn + '/'; a.target = '_blank'; a.rel = 'noopener noreferrer';
      card.appendChild(a);
      g2.appendChild(card);
    });
    box.appendChild(g2);
  }
})();
