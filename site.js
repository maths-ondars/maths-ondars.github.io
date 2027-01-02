(function () {
  var TOUT = window.CATALOGUE || [];
  // Onglets : les thèmes ; sous-onglets : les classes. « prevu » : thème affiché même sans document (« À venir »).
  // 4e élément facultatif : les seules classes du thème (une seule classe : pas de sous-onglets).
  // « Cycle 3 » : géométrie originale, énigmes, cahiers de vacances ; les feuilles de calcul de 6e vont dans « Calcul ».
  var THEMES = [['lecons', 'Leçons', true], ['exercices', 'Exercices', true],
    ['cycle3', 'Cycle 3', true, ['6e']], ['revisions', 'Révisions', true, ['6e', '5e', '4e', '3e', '2de', '1re']], ['brevet', 'Brevet', true, ['3e']], ['bac', 'Bac', true, [['tle', 'Terminale']]], ['upe2a', 'UPE2A', true, [['maths', 'Maths']]], ['particuliers', 'Cours particuliers', true], ['superieur', 'Études supérieures', true, ['sup']], ['auto', 'Automatismes du brevet'], ['eval', 'Évaluations passées'], ['autre', 'Autres documents'],
    ['enfants', 'Enfants', true, ['enfants']], // vidéos et jeux pour les plus jeunes (champs « video » et « jeu » du catalogue)
    ['voir', 'À voir', true, [['tous', 'Vidéos et sites'], ['medias', 'Erreurs dans les médias']]]]; // « À voir » : liens vers d'autres sites (champ « lien » du catalogue), pour toutes les classes ; « medias » : voir medias.js
  // Types du catalogue réunis dans un même onglet ; les anciens liens (#vacances-6e, #fiche-3e, #fonctions-4e) y mènent aussi
  var REUNIS = { vacances: 'revisions', fiche: 'revisions', fonctions: 'proportionnalite', exercices: 'divers' };
  // Chapitres : sous-onglets d'« Exercices », sous les classes ; leurs liens restent #calcul-5e, #litteral-4e…
  // Le dernier (documents de type « exercices ») ne s'affiche que s'il contient quelque chose
  var CHAPITRES = [['calcul', 'Calcul'], ['litteral', 'Calcul littéral'], ['proportionnalite', 'Proportionnalité et fonctions'], ['reperage', 'Repérage'], ['divers', 'Autres exercices']];
  function chapitre(t) { t = REUNIS[t] || t; return CHAPITRES.filter(function (c) { return c[0] === t; })[0]; }
  function theme(t) { return chapitre(t) ? 'exercices' : REUNIS[t] || t; }
  var CLASSES = [['6e', '6e'], ['5e', '5e'], ['4e', '4e'], ['3e', '3e']];
  var CORR = / – corrigé$/;
  // Corrigés visibles mais non cliquables (grisés) tant que CORRIGES_OUVERTS vaut false ; mettre true pour les rouvrir
  var CORRIGES_OUVERTS = false, FICHIER_CORRIGE = /-corrige\.pdf$/;
  var navT = document.getElementById('themes'), navC = document.getElementById('classes'), navH = document.getElementById('chapitres'), liste = document.getElementById('liste');
  function el(t, txt) { var e = document.createElement(t); if (txt) e.textContent = txt; return e; }
  function lien(href, txt) { var a = el('a', txt); a.href = href; return a; }
  function pdf(d) { return 'pdf/' + encodeURIComponent(d.fichier); }
  function docs(th, c, ch) { return TOUT.filter(function (d) { return theme(d.type) === th && (!c || d.niv === c) && (!ch || chapitre(d.type) === ch); }); }
  // Animation en boucle devant le titre (champ « gif » du catalogue)
  function anim(n) { var i = el('img'); i.src = 'gif/' + n + '.gif'; i.alt = ''; i.width = i.height = 96; i.loading = 'lazy'; return i; }
  // Une ligne par feuille ; son corrigé (même titre suivi de « – corrigé ») est mis sur la même ligne
  function ligne(d, L) {
    var li = el('li'), c = L.filter(function (x) { return x.titre === d.titre + ' – corrigé'; })[0];
    var ferme = !CORRIGES_OUVERTS && FICHIER_CORRIGE.test(d.fichier || '');
    var a = ferme ? el('span', d.titre) : lien(d.lien || pdf(d), d.titre); if (d.lien) { a.target = '_blank'; a.rel = 'noopener'; } a.className = ferme ? 'doc ferme' : 'doc'; if (d.gif) { a.className += ' anime'; a.insertBefore(anim(d.gif), a.firstChild); } li.appendChild(a);
    if (c) { var b = CORRIGES_OUVERTS ? lien(pdf(c), 'Corrigé') : el('span', 'Corrigé'); b.className = CORRIGES_OUVERTS ? 'corr' : 'corr ferme'; b.setAttribute('aria-label', 'Corrigé : ' + d.titre + (CORRIGES_OUVERTS ? '' : ' (bientôt disponible)')); if (!CORRIGES_OUVERTS) b.title = 'Corrigé bientôt disponible'; li.appendChild(b); }
    // Champ « suite » : [id d'une page intégrée plus bas (iframe), texte du bouton qui y mène], ou plusieurs : [[id, texte], [id, texte]] (sur un téléphone, ils passent sous le titre)
    (!d.suite ? [] : typeof d.suite[0] === 'string' ? [d.suite] : d.suite).forEach(function (p, i) { if (i) li.className = 'deux'; var v = TOUT.filter(function (x) { return x.id === p[0]; })[0], s = lien(v.iframe, p[1]); s.className = 'corr'; s.onclick = function (e) { var bas = document.getElementById(v.id); if (bas && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); bas.scrollIntoView({ behavior: 'smooth' }); } }; li.appendChild(s); });
    return li;
  }
  // Exerciseur en ligne ou page à manipuler (champ « iframe » du catalogue) : intégré sous la liste des feuilles.
  // Facultatifs : « quoi » (texte du lien, « l’exerciseur » par défaut), « hauteur » (en pixels, 575 par défaut)
  // et « feuille » : [PDF, texte du lien], sous le cadre : un lien pour l'afficher, un bouton « Télécharger » à côté
  function cadre(d) {
    var s = el('section'), f = el('iframe'), p = el('p'), a = lien(d.iframe, 'Ouvrir ' + (d.quoi || 'l’exerciseur') + ' dans un nouvel onglet');
    if (d.hauteur) f.style.height = d.hauteur + 'px';
    s.className = 'exo'; s.id = d.id; s.appendChild(el('h2', d.titre));
    f.src = d.iframe; f.title = d.titre; f.loading = 'lazy'; f.setAttribute('scrolling', 'no'); s.appendChild(f);
    if (d.feuille) { var q = el('p'), u = pdf({ fichier: d.feuille[0] }), t = lien(u, d.feuille[1]), g = lien(u, 'Télécharger'); g.setAttribute('aria-label', 'Télécharger la feuille A4'); t.target = '_blank'; t.rel = 'noopener'; g.className = 'corr'; g.download = ''; q.className = 'feuille'; q.appendChild(t); q.appendChild(g); s.appendChild(q); }
    a.target = '_blank'; a.rel = 'noopener'; p.appendChild(a); s.appendChild(p);
    return s;
  }
  // Vidéo du site, lue dans la page (champ « video » : video/nom.mp4 et son image d'attente video/nom.jpg) ; rien n'est chargé avant le clic
  function film(d) {
    var s = el('section'), v = el('video');
    v.controls = true; v.preload = 'none'; v.poster = 'video/' + d.video + '.jpg'; v.src = 'video/' + d.video + '.mp4'; v.setAttribute('playsinline', ''); v.setAttribute('aria-label', d.titre);
    s.className = 'film'; s.id = d.id; s.appendChild(el('h2', d.titre)); s.appendChild(v); if (d.info) s.appendChild(el('p', d.info));
    return s;
  }
  // Jeu du site (champ « jeu » : nom.html et son image nom.jpg), ouvert dans un nouvel onglet pour prendre tout l'écran
  function jeu(d) {
    var s = el('section'), a = lien(d.jeu + '.html'), i = el('img'), b = lien(d.jeu + '.html', 'Jouer'), p = el('p', d.info);
    i.src = d.jeu + '.jpg'; i.alt = ''; i.width = 1280; i.height = 720; a.setAttribute('aria-label', 'Jouer : ' + d.titre); a.appendChild(i);
    b.className = 'corr'; [a, b].forEach(function (x) { x.target = '_blank'; x.rel = 'noopener'; });
    s.className = 'film'; s.id = d.id; [el('h2', d.titre), a, p, b].forEach(function (e) { s.appendChild(e); });
    return s;
  }
  // Erreurs de maths dans les médias (données : medias.js) : filtre par notion, explication à dérouler, liens vers les sources
  var NOTIONS = [['', 'Tout'], ['pct', 'Pourcentages'], ['graph', 'Graphiques'], ['nb', 'Nombres et unités'], ['geo', 'Géométrie'], ['calc', 'Calcul et probabilités']], notion = '';
  var MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juill.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  function ailleurs(href, txt) { var a = lien(href, txt); a.target = '_blank'; a.rel = 'noopener'; return a; }
  // Espaces insécables : nombres, unités, signes de calcul et ponctuation ne sont pas coupés en fin de ligne
  function insec(t) { return t.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/ (?=[;:!?%»€£$÷×])/g, '\u00a0').replace(/([«≈=÷×]) /g, '$1\u00a0').replace(/(\d) (?=(?:mm|cm|dm|m|m²|m³|km|g|kg|ml|h|ans?|mois|kcal|points?|millions?|milliards?)(?![\wà-ÿ]))/g, '$1\u00a0'); }
  // Image d'un exemple : photo, ou capture d'une vidéo (arrêtée à l'instant k, sans lecteur), chargée à l'approche ; un clic l'agrandit
  var veille = window.IntersectionObserver && new IntersectionObserver(function (E) { E.forEach(function (x) { if (x.isIntersecting) { veille.unobserve(x.target); x.target.charger(); } }); }, { rootMargin: '500px' });
  function image(m) {
    var b = el('button'), c = el('span'), i = el(m.v ? 'video' : 'img'), z = m.z || [0, 0, 1, 1];
    b.type = 'button'; b.className = 'image'; b.setAttribute('aria-label', 'Agrandir l’image : ' + m.t);
    if (m.v) { i.muted = true; i.preload = 'metadata'; i.setAttribute('playsinline', ''); i.tabIndex = -1; } else i.alt = m.q;
    i.style.cssText = 'width:' + 100 / z[2] + '%;height:' + 100 / z[3] + '%;left:' + -100 * z[0] / z[2] + '%;top:' + -100 * z[1] / z[3] + '%';
    i.onload = i.onloadedmetadata = function () { c.style.setProperty('--r', (i.naturalWidth || i.videoWidth) * z[2] / ((i.naturalHeight || i.videoHeight) * z[3])); };
    i.onerror = function () { b.className += ' absente'; };
    b.charger = function () { i.src = m.v ? 'https://mathix.org/video/problemes_ouverts/' + m.v + '#t=' + m.k : /^http/.test(m.i) ? m.i : 'https://mathix.org/linux/wp-content/uploads/' + m.i; };
    b.onclick = function () { b.classList.toggle('grande'); }; b.onblur = function () { b.classList.remove('grande'); }; b.onkeydown = function (e) { if (e.key === 'Escape') b.classList.remove('grande'); };
    c.appendChild(i); b.appendChild(c); if (veille) veille.observe(b); else b.charger();
    return b;
  }
  function exemple(m) {
    var li = el('li'), j = m.d.split('-'), i = el('p', [m.s, (j[1] ? MOIS[j[1] - 1] + ' ' : '') + j[0], m.c].join(' · ')), h = el('h2', insec(m.t)), de = el('details');
    i.className = 'info'; i.appendChild(document.createTextNode(' · ')); i.appendChild(ailleurs(m.u || 'https://mathix.org/linux/archives/' + m.m, 'source'));
    de.appendChild(el('summary', 'L’erreur')); de.appendChild(el('p', insec(m.e)));
    [image(m), h, i, el('p', insec(m.q)), de].forEach(function (e) { li.appendChild(e); });
    return li;
  }
  function medias() {
    var s = el('section'), p = el('p', insec('La télévision, la presse et la publicité se trompent aussi : restez vigilants ! Regardez chaque image, cherchez ce qui ne va pas, puis déroulez « L’erreur ». Un clic agrandit l’image.'));
    var f = el('div'), corps = el('ul'), c = el('p', 'La plupart de ces exemples ont été réunis par Arnaud Durand et les contributeurs de Mathix : ');
    s.className = 'medias'; f.className = 'filtres'; f.setAttribute('role', 'group'); f.setAttribute('aria-label', 'Notion'); c.className = 'info';
    function remplir() {
      corps.textContent = '';
      [].forEach.call(f.children, function (b, i) { b.setAttribute('aria-pressed', NOTIONS[i][0] === notion); });
      (window.MEDIAS || []).forEach(function (m) { if (!notion || m.n === notion) corps.appendChild(exemple(m)); });
    }
    NOTIONS.forEach(function (n) { var b = el('button', n[1]); b.type = 'button'; b.onclick = function () { notion = n[0]; remplir(); }; f.appendChild(b); });
    c.appendChild(ailleurs('https://mathix.org/linux/categorie/travail-sur-erreur', 'toute la collection')); c.appendChild(document.createTextNode('.'));
    [p, f, corps, c].forEach(function (e) { s.appendChild(e); }); remplir();
    return s;
  }
  // Petit écran : la ligne d'onglets défile ; le bord droit s'estompe tant qu'il reste des onglets à droite
  function bord() { navT.className = navT.scrollLeft + navT.clientWidth < navT.scrollWidth - 2 ? 'suite' : ''; }
  function montrer() {
    var pos = navT.scrollLeft;
    var h = location.hash.slice(1).split('-'), vus = THEMES.filter(function (t) { return t[2] || docs(t[0]).length; });
    var th = vus.filter(function (t) { return t[0] === theme(h[0]); })[0] || vus[0];
    var cls = th[3] ? th[3].map(function (c) { return typeof c === 'string' ? [c, c] : c; }) : CLASSES;
    // Chapitre demandé dans l'adresse ; « #exercices-5e » mène au premier chapitre qui a des documents pour la classe
    var ch = h[0] === 'exercices' ? null : chapitre(h[0]);
    var avec = cls.filter(function (c) { return docs(th[0], c[0], ch).length; });
    var cl = cls.filter(function (c) { return c[0] === h[1]; })[0] || avec[0] || cls[0];
    var chs = th[0] !== 'exercices' ? [] : CHAPITRES.filter(function (c) { return c[0] !== 'divers' || docs('exercices', '', c).length; });
    if (chs.length && chs.indexOf(ch) < 0) ch = chs.filter(function (c) { return docs('exercices', cl[0], c).length; })[0] || chs[0];
    navT.textContent = navC.textContent = navH.textContent = liste.textContent = '';
    navC.style.display = cls.length < 2 ? 'none' : ''; navH.style.display = chs.length ? '' : 'none';
    // Changer de thème garde la classe choisie, si ce thème a des documents pour elle
    vus.forEach(function (t) { var a = lien('#' + t[0] + (cls.length > 1 && docs(t[0], cl[0]).length ? '-' + cl[0] : ''), t[1]); if (t === th) a.setAttribute('aria-current', 'page'); navT.appendChild(a); });
    // Changer de classe garde le chapitre choisi, si cette classe y a des documents
    cls.forEach(function (c) { var a = lien('#' + (ch && docs(th[0], c[0], ch).length ? ch[0] : th[0]) + '-' + c[0], c[1]); if (!docs(th[0], c[0]).length && c[0] !== 'medias') a.className = 'vide'; if (c === cl) a.setAttribute('aria-current', 'page'); navC.appendChild(a); });
    navC.setAttribute('aria-label', th[0] === 'voir' ? 'Rubrique' : 'Classe');
    chs.forEach(function (c) { var a = lien('#' + c[0] + '-' + cl[0], c[1]); if (!docs('exercices', cl[0], c).length) a.className = 'vide'; if (c === ch) a.setAttribute('aria-current', 'page'); navH.appendChild(a); });
    var tous = docs(th[0], cl[0], ch), cadres = tous.filter(function (d) { return d.iframe; }), films = tous.filter(function (d) { return d.video || d.jeu; }), L = tous.filter(function (d) { return !d.iframe && !d.video && !d.jeu; });
    var seuls = L.filter(function (d) { return !CORR.test(d.titre) || !L.some(function (x) { return x.titre === d.titre.replace(CORR, ''); }); });
    if (seuls.length) { var u = el('ul'); seuls.forEach(function (d) { u.appendChild(ligne(d, L)); }); liste.appendChild(u); }
    else if (cl[0] === 'medias') liste.appendChild(medias());
    else if (!cadres.length && !films.length) { var p = el('p', 'À venir.'); p.className = 'rien'; liste.appendChild(p); }
    if (films.length) { var fs = el('div'); fs.className = 'films'; films.forEach(function (d) { fs.appendChild(d.jeu ? jeu(d) : film(d)); }); liste.appendChild(fs); }
    cadres.forEach(function (d) { liste.appendChild(cadre(d)); });
    // L'onglet choisi reste visible dans la ligne
    var o = navT.querySelector('[aria-current]'), g = o.offsetLeft - 44, dr = o.offsetLeft + o.offsetWidth + 44 - navT.clientWidth;
    navT.scrollLeft = Math.min(g, Math.max(pos, dr)); bord();
  }
  navT.addEventListener('scroll', bord); addEventListener('resize', bord);
  addEventListener('hashchange', montrer); montrer();
  // Compteurs : juste deux nombres, en bas à droite, les vues puis les téléchargements (service gratuit Abacus, jasoncameron.dev).
  // Par visite, la page compte une seule fois et chaque document une seule fois ; l'aperçu sur l'ordinateur ne compte pas.
  // Si le service ne répond pas, rien ne s'affiche.
  var EN_LIGNE = location.hostname === 'maths-ondars.github.io';
  function premiereFois(k) { try { if (sessionStorage.getItem(k)) return false; sessionStorage.setItem(k, '1'); } catch (e) {} return true; }
  function nombre(cle, compter) { // keepalive : le comptage aboutit même si le document s'ouvre à la place de la page
    fetch('https://abacus.jasoncameron.dev/' + (compter && EN_LIGNE ? 'hit' : 'get') + '/atelier-k7m2x9qd/' + cle, { referrerPolicy: 'no-referrer', keepalive: true })
      .then(function (r) { return r.ok ? r.json() : r.status === 404 ? { value: 0 } : {}; }) // 404 : rien de compté pour l'instant
      .then(function (d) { if (d.value >= 0) document.getElementById(cle).textContent = d.value.toLocaleString('fr-FR'); }).catch(function () {});
  }
  function ouvert(e) {
    var a = e.target.closest('a'), h = a && a.getAttribute('href');
    if (e.button < 2 && /^pdf\//.test(h) && premiereFois(h)) nombre('telechargements', true);
  }
  if (window.fetch) {
    nombre('vues', premiereFois('vu')); nombre('telechargements');
    liste.addEventListener('click', ouvert); liste.addEventListener('auxclick', ouvert); // auxclick : clic de la molette
    addEventListener('pageshow', function (e) { if (e.persisted) { nombre('vues'); nombre('telechargements'); } }); // retour depuis un document
  }
})();
