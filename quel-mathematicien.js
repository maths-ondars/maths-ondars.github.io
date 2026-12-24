// « Quel mathématicien es-tu ? » : accueil, une question à la fois, puis le résultat.
// Les réponses ne sont envoyées nulle part ; le résultat est écrit dans l'adresse de la page (#r=…) pour pouvoir le retrouver.
(function () {
  var Q = QM.QUESTIONS, page = document.getElementById('page'), rep = [], n = 0;
  function insec(t) { return t.replace(/ (?=[;:!?»€×%])/g, '\u00a0').replace(/« /g, '«\u00a0').replace(/(\d) (?=(?:minutes|ans|mois|€|%))/g, '$1\u00a0'); }
  function el(t, txt, cls) { var e = document.createElement(t); if (txt) e.textContent = insec(txt); if (cls) e.className = cls; return e; }
  function mettre(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function bouton(txt, cls, f) { var b = el('button', txt, cls); b.type = 'button'; b.onclick = f; return b; }
  function dessin(id) { var s = document.createElement('div'); s.innerHTML = QM.figure(id); return s.firstChild; }
  function para(gras, txt) { var p = el('p'); mettre(p, el('strong', gras + ' ')); p.appendChild(document.createTextNode(insec(txt))); return p; }
  function liste(L) { return L.length < 2 ? L.join('') : L.slice(0, -1).join(', ') + ' et ' + L[L.length - 1]; }
  function neuf(cls) { page.textContent = ''; var s = el('div', '', cls); page.appendChild(s); return s; }

  function accueil() {
    var s = neuf('accueil'), f = el('div', '', 'figures');
    QM.PORTRAITS.forEach(function (p) { f.appendChild(dessin(p.id)); });
    mettre(s, f, el('h1', 'Quel mathématicien es-tu ?'),
      el('p', 'Devant un problème, certains dessinent, d’autres calculent, d’autres en parlent à un ami ou vont marcher. Les grands mathématiciens et les grandes mathématiciennes aussi : ils ne travaillaient pas tous de la même façon.'),
      el('p', 'Réponds à ' + Q.length + ' questions pour mieux voir comment tu cherches. À la fin, tu découvres qui travaillait un peu comme toi, et tu repars avec des pistes pour ta méthode de travail.'),
      el('p', 'Choisis ce que tu fais vraiment, pas ce qu’il faudrait faire. Personne ne lit tes réponses : elles restent sur ton appareil.'),
      bouton('Commencer', 'plein', function () { rep = []; n = 0; question(); }));
    var a = el('a', 'D’où viennent ces questions ? (pour les parents et les professeurs)', 'gris petit'); a.href = 'quel-mathematicien-recherches.html';
    mettre(s, mettre(el('p'), a));
  }

  // Carré de 10 sur 10, bord grisé
  function bordure() {
    var s = '<svg viewBox="-1 -1 202 202" role="img" aria-label="Carré de 10 carreaux sur 10, les carreaux du bord sont grisés" stroke="#8c8c8c">';
    for (var i = 0; i < 100; i++) { var x = i % 10, y = Math.floor(i / 10); s += '<rect x="' + x * 20 + '" y="' + y * 20 + '" width="20" height="20" fill="' + (x % 9 && y % 9 ? '#fff' : '#cfcfcf') + '"/>'; }
    var d = el('div', '', 'carre'); d.innerHTML = s + '</svg>'; return d;
  }

  function question() {
    var q = Q[n], s = neuf('question'), av = el('div', '', 'avance'), b = el('div', '', 'barre'), t = el('span'), h = el('h1', q.q), c = el('div', '', 'choix');
    mettre(av, el('span', QM.PARTIES[q.p]), el('span', 'Question ' + (n + 1) + ' sur ' + Q.length));
    t.style.width = 100 * n / Q.length + '%'; b.appendChild(t);
    q.r.forEach(function (r, i) {
      var x = bouton(r[0], '', function () { rep[n] = i; n++; if (n < Q.length) question(); else location.hash = 'r=' + rep.join(''); });
      if (rep[n] !== undefined) x.setAttribute('aria-pressed', rep[n] === i); c.appendChild(x);
    });
    mettre(s, av, b, h, q.fig === 'bordure' && bordure(), c, bouton(n ? 'Question précédente' : 'Retour', 'lien', function () { if (n) { n--; question(); } else accueil(); }));
    h.tabIndex = -1; h.focus({ preventScroll: true }); scrollTo(0, 0);
  }

  function ouvrir(p) { var a = el('a', 'Sa vie sur Wikipédia'); a.href = 'https://fr.wikipedia.org/wiki/' + encodeURIComponent(p.wiki.replace(/ /g, '_')); a.target = '_blank'; a.rel = 'noopener'; return a; }
  function voisin(p, txt) { var d = el('div', '', 'voisin'), t = el('div'); mettre(t, el('h3', p.nom), el('p', txt, 'petit')); return mettre(d, dessin(p.id), t); }

  function resultat(R) {
    var z = R.z, p = R.classe[0].p, s = neuf('resultat'), po = el('div', '', 'portrait'), t = el('div');
    // Le portrait
    var commun = QM.AXES.map(function (a, k) { return { a: a, k: k, f: z[k] * p.v[k] }; }).filter(function (x) { return x.f > 0 && Math.abs(z[x.k]) >= .5; })
      .sort(function (x, y) { return y.f - x.f; }).slice(0, 3).map(function (x) { return x.a[z[x.k] < 0 ? 'G' : 'D'].commun; });
    var h = el('h1', p.nom); h.tabIndex = -1;
    mettre(t, el('p', 'En ce moment, ta façon de chercher fait penser à', 'gris'), h, el('p', p.dates + ' · ' + p.lieu, 'gris'), el('p', p.facon), el('p', p.savoir));
    if (commun.length) { var c = para('Votre point commun :', liste(commun) + '.'); if (commun.length > 1) c.firstChild.textContent = 'Vos points communs : '; c.className = 'commun'; t.appendChild(c); }
    mettre(t, mettre(el('p', '', 'petit gris ecran'), ouvrir(p))); mettre(s, mettre(po, dessin(p.id), t));

    // Les six curseurs
    mettre(s, el('h2', 'Tes tendances aujourd’hui'));
    QM.AXES.forEach(function (a, k) {
      var l = el('div', '', 'axe'), i = el('i'), pi = el('div', '', 'piste'), v = Math.max(-1, Math.min(1, z[k] / 2.2));
      var pl = el('span', '', 'rempli'); pl.style.left = 50 + 50 * Math.min(0, v) + '%'; pl.style.width = 50 * Math.abs(v) + '%';
      i.style.left = 50 + 50 * v + '%'; mettre(pi, pl, i);
      var g = el('span', '', 'g'), d = el('span', '', 'd'); g.appendChild(el(z[k] <= -.6 ? 'b' : 'span', a.g)); d.appendChild(el(z[k] >= .6 ? 'b' : 'span', a.d));
      pi.setAttribute('role', 'img'); pi.setAttribute('aria-label', Math.abs(z[k]) < .6 ? 'entre les deux' : (Math.abs(z[k]) < 1.5 ? 'plutôt ' : 'nettement ') + (z[k] < 0 ? a.g : a.d));
      mettre(s, mettre(l, el('span', a.nom, 'nom'), g, pi, d));
    });

    // Force, piège, essai : les deux tendances les plus marquées
    var forts = QM.AXES.map(function (a, k) { return { a: a, z: z[k] }; }).filter(function (x) { return Math.abs(x.z) >= .6; }).sort(function (x, y) { return Math.abs(y.z) - Math.abs(x.z); }).slice(0, 2);
    mettre(s, el('h2', forts.length ? 'Ce qui t’aide, ce qui te piège' : 'Un profil équilibré'));
    if (!forts.length) mettre(s, el('p', 'Aucune tendance ne domine : tu changes de façon de faire selon le problème. C’est un atout. Quand tu bloques, demande-toi quelle autre approche tu n’as pas encore essayée : un dessin, un exemple, une règle, une discussion.'));
    var dx = el('div', '', 'deux');
    forts.forEach(function (x) { var o = x.a[x.z < 0 ? 'G' : 'D']; mettre(dx, mettre(el('div'), el('h3', x.a.nom + ' : ' + (x.z < 0 ? x.a.g : x.a.d)), para('Ta force.', o.force), para('Ton piège.', o.piege), para('À essayer.', o.essai))); });
    if (forts.length) s.appendChild(dx);

    // Méthode de travail : les habitudes les moins installées, dans l'ordre d'efficacité
    var faibles = QM.ORDRE.filter(function (k) { return R.hab[k] < 3; }).sort(function (a, b) { return R.hab[a] - R.hab[b]; }).slice(0, 3), bien = QM.ORDRE.filter(function (k) { return R.hab[k] === 3; });
    mettre(s, el('h2', faibles.length ? (faibles.length > 1 ? ['', '', 'Deux', 'Trois'][faibles.length] + ' pistes' : 'Une piste') + ' pour ta méthode de travail' : 'Ta méthode de travail'));
    if (bien.length) mettre(s, para('Continue :', bien.map(function (k) { return QM.PISTES[k].bien; }).join(' ')));
    if (!faibles.length) mettre(s, el('p', 'Tu as déjà les habitudes les plus utiles. Prochaine étape : explique une notion à quelqu’un qui ne l’a pas comprise.'));
    else {
      if (faibles.length > 1) mettre(s, el('p', 'N’essaie pas tout à la fois. Choisis une seule piste et tiens-la deux semaines.'));
      var ol = el('ol', '', 'methode'); faibles.forEach(function (k) { var o = QM.PISTES[k]; mettre(ol, mettre(el('li'), el('h3', o.titre), el('p', o.faire), el('p', o.pourquoi, 'gris petit'))); }); s.appendChild(ol);
    }

    // Voisins et opposé
    var loin = R.classe.slice().sort(function (a, b) { return a.axe - b.axe; })[0].p, vo = el('div', '', 'deux ecran');
    mettre(vo, voisin(R.classe[1].p, R.classe[1].p.bref), voisin(R.classe[2].p, R.classe[2].p.bref));
    mettre(s, el('h2', 'Tu n’es pas loin non plus de', 'ecran'), vo, el('h2', 'Et pour changer, essaie une fois comme', 'ecran'), mettre(el('div', '', 'ecran'), voisin(loin, loin.bref + ' À lui emprunter : ' + loin.emprunt.charAt(0).toLowerCase() + loin.emprunt.slice(1))));

    // Recul
    var re = el('div', '', 'recul');
    mettre(s, mettre(re, el('h2', 'À lire avec du recul'),
      el('p', 'Ce résultat n’est ni une note, ni un niveau, ni une étiquette. Il parle de tes réponses d’aujourd’hui. On ne cherche pas de la même façon dans tous les chapitres, et on change en grandissant.'),
      el('p', 'Ne te dis pas « je suis comme ça, donc je n’y arriverai pas autrement ». C’est l’inverse : on comprend mieux quand on sait passer du dessin au calcul, de l’exemple à la règle, de l’idée à la preuve. Refais le questionnaire dans quelques mois et compare.')));

    mettre(s, mettre(el('div', '', 'actions'), bouton('Imprimer mon résultat', 'plein', function () { print(); }), bouton('Recommencer', 'lien', function () { rep = []; n = 0; history.pushState(null, '', location.pathname); accueil(); scrollTo(0, 0); })));
    var de = el('details'), ga = el('div', '', 'galerie'); de.appendChild(el('summary', 'Voir les ' + QM.PORTRAITS.length + ' portraits'));
    QM.PORTRAITS.forEach(function (x) { var b = el('div'); mettre(b, el('h3', x.nom), el('p', x.dates, 'gris'), el('p', x.facon), el('p', x.savoir), mettre(el('p', '', 'gris'), ouvrir(x))); mettre(ga, mettre(el('article'), dessin(x.id), b)); });
    mettre(s, mettre(de, ga));
    h.focus({ preventScroll: true }); scrollTo(0, 0);
  }

  function lire() {
    var m = /^#r=(\d+)$/.exec(location.hash), L = m && m[1].split('').map(Number);
    if (L && L.length === Q.length && L.every(function (x, i) { return x < Q[i].r.length; })) { rep = L; n = Q.length - 1; resultat(QM.calculer(L)); } else accueil();
  }
  addEventListener('hashchange', lire); lire();
})();
