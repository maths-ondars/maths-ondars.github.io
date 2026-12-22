(function () {
  var TOUT = window.CATALOGUE || [];
  // Onglets : les thèmes ; sous-onglets : les classes. « prevu » : thème affiché même sans document (« À venir »).
  // 4e élément facultatif : les seules classes du thème (une seule classe : pas de sous-onglets).
  // « Cycle 3 » : géométrie originale, énigmes, cahiers de vacances ; les feuilles de calcul de 6e vont dans « Calcul ».
  var THEMES = [['lecons', 'Leçons', true], ['calcul', 'Calcul', true], ['litteral', 'Calcul littéral', true], ['proportionnalite', 'Proportionnalité et fonctions', true], ['reperage', 'Repérage', true],
    ['cycle3', 'Cycle 3', true, ['6e']], ['revisions', 'Révisions'], ['brevet', 'Brevet', true, ['3e']], ['exercices', 'Exercices'], ['auto', 'Automatismes du brevet'], ['eval', 'Évaluations passées'], ['autre', 'Autres documents'],
    ['voir', 'À voir', true, ['tous']]]; // « À voir » : liens vers d'autres sites (champ « lien » du catalogue), pour toutes les classes
  // Types du catalogue réunis dans un même onglet ; les anciens liens (#vacances-6e, #fiche-3e, #fonctions-4e) y mènent aussi
  var REUNIS = { vacances: 'revisions', fiche: 'revisions', fonctions: 'proportionnalite' };
  function theme(t) { return REUNIS[t] || t; }
  var CLASSES = [['6e', '6e'], ['5e', '5e'], ['4e', '4e'], ['3e', '3e']];
  var CORR = / – corrigé$/;
  // Corrigés visibles mais non cliquables (grisés) tant que CORRIGES_OUVERTS vaut false ; mettre true pour les rouvrir
  var CORRIGES_OUVERTS = false, FICHIER_CORRIGE = /-corrige\.pdf$/;
  var navT = document.getElementById('themes'), navC = document.getElementById('classes'), liste = document.getElementById('liste');
  function el(t, txt) { var e = document.createElement(t); if (txt) e.textContent = txt; return e; }
  function lien(href, txt) { var a = el('a', txt); a.href = href; return a; }
  function pdf(d) { return 'pdf/' + encodeURIComponent(d.fichier); }
  function docs(th, c) { return TOUT.filter(function (d) { return theme(d.type) === th && (!c || d.niv === c); }); }
  // Animation en boucle devant le titre (champ « gif » du catalogue)
  function anim(n) { var i = el('img'); i.src = 'gif/' + n + '.gif'; i.alt = ''; i.width = i.height = 96; i.loading = 'lazy'; return i; }
  // Une ligne par feuille ; son corrigé (même titre suivi de « – corrigé ») est mis sur la même ligne
  function ligne(d, L) {
    var li = el('li'), c = L.filter(function (x) { return x.titre === d.titre + ' – corrigé'; })[0];
    var ferme = !CORRIGES_OUVERTS && FICHIER_CORRIGE.test(d.fichier || '');
    var a = ferme ? el('span', d.titre) : lien(d.lien || pdf(d), d.titre); if (d.lien) { a.target = '_blank'; a.rel = 'noopener'; } a.className = ferme ? 'doc ferme' : 'doc'; if (d.gif) { a.className += ' anime'; a.insertBefore(anim(d.gif), a.firstChild); } li.appendChild(a);
    if (c) { var b = CORRIGES_OUVERTS ? lien(pdf(c), 'Corrigé') : el('span', 'Corrigé'); b.className = CORRIGES_OUVERTS ? 'corr' : 'corr ferme'; b.setAttribute('aria-label', 'Corrigé : ' + d.titre + (CORRIGES_OUVERTS ? '' : ' (bientôt disponible)')); if (!CORRIGES_OUVERTS) b.title = 'Corrigé bientôt disponible'; li.appendChild(b); }
    return li;
  }
  // Exerciseur en ligne (champ « iframe » du catalogue) : intégré sous la liste des feuilles
  function cadre(d) {
    var s = el('section'), f = el('iframe'), p = el('p'), a = lien(d.iframe, 'Ouvrir l’exerciseur dans un nouvel onglet');
    s.className = 'exo'; s.appendChild(el('h2', d.titre));
    f.src = d.iframe; f.title = d.titre; f.loading = 'lazy'; f.setAttribute('scrolling', 'no'); s.appendChild(f);
    a.target = '_blank'; a.rel = 'noopener'; p.appendChild(a); s.appendChild(p);
    return s;
  }
  // Petit écran : la ligne d'onglets défile ; le bord droit s'estompe tant qu'il reste des onglets à droite
  function bord() { navT.className = navT.scrollLeft + navT.clientWidth < navT.scrollWidth - 2 ? 'suite' : ''; }
  function montrer() {
    var pos = navT.scrollLeft;
    var h = location.hash.slice(1).split('-'), vus = THEMES.filter(function (t) { return t[2] || docs(t[0]).length; });
    var th = vus.filter(function (t) { return t[0] === theme(h[0]); })[0] || vus[0];
    var cls = th[3] ? th[3].map(function (c) { return [c, c]; }) : CLASSES;
    var avec = cls.filter(function (c) { return docs(th[0], c[0]).length; });
    var cl = cls.filter(function (c) { return c[0] === h[1]; })[0] || avec[0] || cls[0];
    navT.textContent = navC.textContent = liste.textContent = '';
    navC.style.display = cls.length < 2 ? 'none' : '';
    // Changer de thème garde la classe choisie, si ce thème a des documents pour elle
    vus.forEach(function (t) { var a = lien('#' + t[0] + (cls.length > 1 && docs(t[0], cl[0]).length ? '-' + cl[0] : ''), t[1]); if (t === th) a.setAttribute('aria-current', 'page'); navT.appendChild(a); });
    cls.forEach(function (c) { var a = lien('#' + th[0] + '-' + c[0], c[1]); if (!docs(th[0], c[0]).length) a.className = 'vide'; if (c === cl) a.setAttribute('aria-current', 'page'); navC.appendChild(a); });
    var tous = docs(th[0], cl[0]), cadres = tous.filter(function (d) { return d.iframe; }), L = tous.filter(function (d) { return !d.iframe; });
    var seuls = L.filter(function (d) { return !CORR.test(d.titre) || !L.some(function (x) { return x.titre === d.titre.replace(CORR, ''); }); });
    if (seuls.length) { var u = el('ul'); seuls.forEach(function (d) { u.appendChild(ligne(d, L)); }); liste.appendChild(u); }
    else if (!cadres.length) { var p = el('p', 'À venir.'); p.className = 'rien'; liste.appendChild(p); }
    cadres.forEach(function (d) { liste.appendChild(cadre(d)); });
    // L'onglet choisi reste visible dans la ligne
    var o = navT.querySelector('[aria-current]'), g = o.offsetLeft - 44, dr = o.offsetLeft + o.offsetWidth + 44 - navT.clientWidth;
    navT.scrollLeft = Math.min(g, Math.max(pos, dr)); bord();
  }
  navT.addEventListener('scroll', bord); addEventListener('resize', bord);
  addEventListener('hashchange', montrer); montrer();
})();
