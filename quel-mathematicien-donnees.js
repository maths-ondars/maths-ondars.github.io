// « Quel mathématicien es-tu ? » : toutes les données (axes, questions, pistes, portraits) et le calcul du résultat.
// Utilisé par quel-mathematicien.html (le questionnaire) et quel-mathematicien-recherches.html (les sources).
window.QM = (function () {
  // Six axes. Côté négatif (g) et côté positif (d). commun : « Vous avez en commun de… »
  var AXES = [
    { id: 'img', nom: 'Pour comprendre', g: 'des images', d: 'des calculs',
      G: { commun: 'penser avec des images', force: 'Tu vois la situation. Un schéma te donne souvent l’idée.', piege: 'Une figure montre un seul cas. Elle peut tromper, et elle ne suffit pas pour prouver.', essai: 'Sous chaque schéma, écris la phrase ou le calcul qui va avec. Et reste simple : un schéma aide plus qu’un beau dessin plein de détails.' },
      D: { commun: 'penser avec des calculs et des lettres', force: 'Les écritures ne te font pas peur : calculs, lettres, égalités.', piege: 'On peut calculer juste sans savoir de quoi on parle.', essai: 'Avant de calculer, fais un croquis en dix secondes. À la fin, regarde si ton résultat colle avec le croquis.' } },
    { id: 'gen', nom: 'Pour démarrer', g: 'des exemples', d: 'l’idée générale',
      G: { commun: 'partir des exemples', force: 'Tu te lances. Tu essaies, tu observes, et des pistes apparaissent.', piege: 'Cent exemples qui marchent ne font pas une preuve. Un seul qui rate suffit à tout faire tomber.', essai: 'Après trois exemples, écris une phrase qui commence par « Dans tous les cas… ». Puis cherche un exemple qui la contredit.' },
      D: { commun: 'chercher l’idée générale', force: 'Tu cherches ce qui relie les exercices entre eux.', piege: 'La règle semble claire, mais on se perd au moment de l’appliquer.', essai: 'Pour chaque règle, invente un exemple facile, un exemple bizarre et un cas où elle ne marche pas.' } },
    { id: 'int', nom: 'Pour décider', g: 'l’intuition', d: 'la vérification',
      G: { commun: 'faire confiance à l’intuition', force: 'Tu as vite une idée de la réponse, et tu oses la proposer.', piege: 'La première idée est parfois fausse. Une raquette et une balle coûtent 11 € ensemble. La raquette coûte 10 € de plus que la balle. Combien coûte la balle ? Pas 1 € !', essai: 'Garde ton idée, mais écris à côté : « Je vérifie en… »' },
      D: { commun: 'tout vérifier', force: 'Ton travail est solide. Tu justifies et tu contrôles.', piege: 'À vouloir que tout soit parfait, on peut ne pas oser commencer.', essai: 'Au brouillon, prends cinq minutes pour écrire toutes tes idées sans les juger. Tu feras le tri après.' } },
    { id: 'soc', nom: 'Pour chercher', g: 'de ton côté', d: 'avec les autres',
      G: { commun: 'chercher dans le calme', force: 'Tu sais te concentrer et chercher par toi-même.', piege: 'On peut rester une heure sur un détail que quelqu’un d’autre verrait tout de suite.', essai: 'Cherche d’abord de ton côté, puis compare ta méthode avec celle d’une autre personne. Laquelle est la plus rapide ? La plus sûre ?' },
      D: { commun: 'avancer en parlant avec les autres', force: 'Parler t’aide à penser, et tu fais avancer les autres.', piege: 'Comprendre l’explication de quelqu’un, ce n’est pas encore savoir faire.', essai: 'Cherche cinq minutes de ton côté avant d’en parler. Après le groupe, refais l’exercice sans aide.' } },
    { id: 'ryt', nom: 'Pour avancer', g: 'par déclics', d: 'au long cours',
      G: { commun: 'avancer par déclics', force: 'Tu as des déclics, et tu sais laisser reposer un problème.', piege: 'Le déclic vient surtout après un vrai temps de recherche. Sans recherche avant, la pause ne donne pas grand-chose.', essai: 'Cherche vraiment dix minutes et note où tu en es. Fais une pause, puis reviens le lendemain.' },
      D: { commun: 'chercher longtemps sans lâcher', force: 'Tu ne lâches pas, et c’est précieux en maths.', piege: 'On peut s’entêter longtemps dans une mauvaise direction.', essai: 'Après quinze minutes sans rien de nouveau, change de point de vue : un dessin, un cas plus simple, une question à quelqu’un.' } },
    { id: 'mot', nom: 'Ce qui te motive', g: 'le plaisir', d: 'l’utilité',
      G: { commun: 'aimer chercher pour le plaisir', force: 'La curiosité te porte : une énigme suffit à te mettre au travail.', piege: 'Les exercices ordinaires peuvent t’ennuyer, et tu y laisses des points faciles.', essai: 'Transforme un exercice banal en énigme : change un nombre et demande-toi si ça marche encore.' },
      D: { commun: 'vouloir que les maths servent à quelque chose', force: 'Tu relies les maths au monde réel, et ça te motive.', piege: 'Certaines notions ne montrent leur utilité que bien plus tard.', essai: 'Pour chaque chapitre, trouve une situation où il sert : sport, cuisine, argent, jeux vidéo.' } }
  ];

  var DOMAINES = { geo: 'la géométrie', nb: 'les nombres', alg: 'l’algèbre', log: 'les machines et les codes', data: 'le hasard et les données', phys: 'le mouvement et la physique' };

  // Questions. Chaque réponse : [texte, points sur les axes, domaine]. h : habitude de travail notée de 0 à 3.
  var PARTIES = ['Quand tu cherches', 'Ce qui te plaît', 'Quand tu travailles'];
  var QUESTIONS = [
    { p: 0, fig: 'bordure', q: 'Dans ce carré de 10 carreaux sur 10, combien de carreaux touchent le bord ? Quelle est ta première idée ?', r: [
      ['J’essaie d’abord avec un carré plus petit, de 3 sur 3, puis de 4 sur 4.', { gen: -2 }],
      ['Je vois un grand carré, et un carré plus petit à enlever au milieu.', { img: -2 }],
      ['J’écris un calcul, par exemple 4 × 10 − 4.', { img: 2 }],
      ['Je me demande déjà comment faire pour un carré de n’importe quelle taille.', { gen: 2 }],
      ['Je compte les carreaux du bord un par un.', { gen: -1, int: 1 }]] },
    { p: 0, q: 'Tu dois calculer 1 + 2 + 3 + … + 20. Comment commences-tu ?', r: [
      ['J’additionne dans l’ordre, tranquillement, pour ne pas me tromper.', { int: 2 }],
      ['Je calcule 1 + 2, puis 1 + 2 + 3… et je cherche ce qui se répète.', { gen: -2 }],
      ['Je regroupe les nombres : 1 + 20, 2 + 19…', { img: 2 }],
      ['J’imagine un escalier de petits carrés.', { img: -2 }]] },
    { p: 0, q: '« La somme de deux nombres impairs est toujours paire. » Qu’est-ce qui te convainc le mieux ?', r: [
      ['Un dessin : chaque nombre impair a un point tout seul, et les deux points seuls se mettent ensemble.', { img: -2 }],
      ['Je le sens, ça paraît logique.', { int: -2 }],
      ['Des essais : 3 + 5, 7 + 9, 11 + 1… Ça marche à chaque fois.', { gen: -2 }],
      ['Un calcul avec des lettres, qui marche pour tous les nombres impairs.', { img: 1, gen: 1, int: 1 }]] },
    { p: 0, q: 'On te donne un long énoncé de géométrie, sans figure. Que fais-tu en premier ?', r: [
      ['Je cherche à quelle propriété du cours il ressemble.', { gen: 2 }],
      ['Je dessine avant même d’avoir fini de lire.', { img: -2, int: -1 }],
      ['J’écris la liste des données et ce que je cherche.', { img: 1, int: 1 }],
      ['Je choisis des mesures au hasard, pour voir ce qui se passe.', { gen: -2 }]] },
    { p: 0, q: 'Tu cherches le même problème depuis dix minutes, sans résultat.', r: [
      ['J’en parle à quelqu’un.', { soc: 2 }],
      ['Je continue. Je ne lâche pas.', { ryt: 2 }],
      ['Je passe à autre chose. L’idée viendra plus tard.', { ryt: -2 }],
      ['Je reprends tout, ligne par ligne, pour trouver ce qui cloche.', { int: 2 }]] },
    { p: 0, q: 'Tu penses avoir trouvé la réponse.', r: [
      ['Je relis chaque étape avant d’y croire.', { int: 2 }],
      ['Je compare avec quelqu’un.', { soc: 2 }],
      ['Je le sens bien, je passe à la suite.', { int: -2 }],
      ['Je refais un dessin, pour voir si c’est possible.', { img: -1, int: 1 }]] },
    { p: 0, q: 'Tu dois expliquer ta solution à la classe.', r: [
      ['Je fais un dessin et je montre avec les mains.', { img: -2 }],
      ['Je donne l’idée. Les détails m’ennuient.', { int: -2 }],
      ['Je donne chaque étape, dans l’ordre.', { int: 2 }],
      ['J’écris les calculs au tableau.', { img: 2 }]] },
    { p: 0, q: 'Où as-tu tes meilleures idées ?', r: [
      ['Au calme, sans personne autour.', { soc: -2 }],
      ['En marchant, sous la douche, avant de dormir…', { ryt: -2 }],
      ['En discutant avec quelqu’un.', { soc: 2 }],
      ['À mon bureau, quand j’y reste assez longtemps.', { ryt: 2 }]] },
    { p: 0, q: 'Tu as une semaine pour résoudre un problème difficile.', r: [
      ['J’y reviens un peu chaque jour.', { ryt: 2 }],
      ['Je m’isole et je cherche sans aide.', { soc: -2 }],
      ['Je propose à d’autres de chercher avec moi.', { soc: 2 }],
      ['J’attends d’avoir une bonne idée, puis je fais tout d’un coup.', { ryt: -2 }]] },

    { p: 1, q: 'Un nouveau chapitre commence. Qu’est-ce qui t’aide le plus ?', r: [
      ['Savoir à quoi ça sert.', { mot: 2 }],
      ['Un exemple complet, puis un autre.', { gen: -2 }],
      ['La règle générale, bien écrite.', { gen: 2 }],
      ['Un schéma ou une animation.', { img: -2 }]] },
    { p: 1, q: 'Tu dois retenir une formule.', r: [
      ['Je l’essaie avec des nombres.', { gen: -2 }],
      ['Je l’apprends telle qu’elle est écrite.', { img: 2 }],
      ['Je cherche d’où elle vient.', { gen: 2, mot: -1 }],
      ['Je l’associe à une image.', { img: -2 }]] },
    { p: 1, q: 'Un problème te donne envie quand…', r: [
      ['on dirait une énigme ou un jeu.', { mot: -2 }],
      ['il parle d’une vraie situation.', { mot: 2 }],
      ['on peut deviner la réponse avant de la prouver.', { int: -2 }],
      ['il faut être très précis.', { int: 2 }]] },
    { p: 1, q: 'Ton meilleur moment en maths ?', r: [
      ['Réussir enfin, après y avoir passé longtemps.', { ryt: 2 }],
      ['Voir que ça sert dans la vraie vie.', { mot: 2 }],
      ['Le déclic : d’un coup, tout s’éclaire.', { ryt: -2, int: -1 }],
      ['Découvrir quelque chose d’étonnant, même inutile.', { mot: -2 }]] },
    { p: 1, q: 'On vous propose un travail de groupe en maths.', r: [
      ['Je préfère chercher de mon côté, puis comparer.', { soc: -2 }],
      ['Tant mieux : en parlant, j’ai plus d’idées.', { soc: 2 }],
      ['J’avance mieux sans groupe.', { soc: -2 }],
      ['Je veux bien, si le projet sert à quelque chose.', { mot: 2 }]] },
    { p: 1, q: 'Pour toi, une belle solution…', r: [
      ['marche aussi pour plein d’autres problèmes.', { gen: 2 }],
      ['règle un vrai problème.', { mot: 2 }],
      ['est solide : il ne manque rien.', { int: 2 }],
      ['est courte et surprenante.', { mot: -2, int: -1 }]] },
    { p: 1, q: 'Si tu faisais de la recherche en maths, tu choisirais…', r: [
      ['un seul grand mystère, pendant des années.', { ryt: 2, mot: -1 }],
      ['plein de petits problèmes très différents.', { gen: -1, ryt: -2 }],
      ['une grande théorie qui met tout en ordre.', { gen: 2 }],
      ['des calculs qui aident les gens tout de suite.', { mot: 2 }]] },
    { p: 1, q: 'Six ateliers, une seule place. Lequel choisis-tu ?', r: [
      ['Construire des figures étranges', {}, 'geo'], ['Percer les secrets des nombres premiers', {}, 'nb'],
      ['Découvrir la règle cachée derrière des tours de magie', {}, 'alg'], ['Programmer une machine et casser des codes', {}, 'log'],
      ['Enquêter avec des données et calculer ses chances', {}, 'data'], ['Calculer la trajectoire d’une fusée', {}, 'phys']] },
    { p: 1, q: 'Quelle question t’intrigue le plus ?', r: [
      ['Quel est le plus court chemin entre deux villes sur une planète ronde ?', {}, 'geo'], ['Pourquoi une toupie tient-elle debout ?', {}, 'phys'],
      ['Comment savoir si un médicament marche vraiment ?', {}, 'data'], ['Une machine peut-elle résoudre tous les problèmes ?', {}, 'log'],
      ['Y a-t-il une infinité de nombres premiers ?', {}, 'nb'], ['Que peut-on changer dans une figure sans que rien ne se voie ?', {}, 'alg']] },

    { p: 2, h: 'tester', q: 'Pour apprendre une leçon de maths, le plus souvent…', r: [
      ['je la relis.', 1], ['je la cache et j’essaie de la retrouver de mémoire.', 3], ['je surligne ou je recopie.', 1], ['j’écoute en classe, et c’est tout.', 0]] },
    { p: 2, h: 'espacer', q: 'Un contrôle est annoncé dans une semaine.', r: [
      ['Je révise un peu, sur plusieurs jours.', 3], ['Je révise la veille.', 1], ['Je fais une seule grosse séance.', 1], ['Je regarde mon cahier juste avant.', 0]] },
    { p: 2, h: 'melanger', q: 'Pour t’entraîner, tu fais plutôt…', r: [
      ['plusieurs exercices du même type, à la suite.', 1], ['une relecture des exercices déjà corrigés.', 0], ['un mélange d’exercices nouveaux et d’exercices plus anciens.', 3], ['seulement les exercices demandés.', 1]] },
    { p: 2, h: 'erreurs', q: 'On te rend un contrôle avec des erreurs.', r: [
      ['Je regarde la note et je range la copie.', 0], ['Je lis la correction.', 1], ['Je cherche ce qui m’a trompé.', 2], ['Je refais ce que j’ai raté, sans regarder la correction.', 3]] },
    { p: 2, h: 'expliquer', q: 'Pendant un exercice, te demandes-tu pourquoi on fait chaque étape ?', r: [
      ['Presque toujours.', 3], ['Seulement quand ça coince.', 2], ['Rarement : je suis la méthode.', 1], ['Non, je veux surtout trouver le résultat.', 0]] },
    { p: 2, h: 'demander', q: 'En classe, tu n’as pas compris quelque chose.', r: [
      ['Je laisse passer.', 0], ['Je pose la question tout de suite.', 3], ['J’en parle plus tard avec quelqu’un de la classe.', 2], ['J’essaie de comprendre à la maison.', 1]] }
  ];

  // Méthode de travail : ici, certaines habitudes marchent mieux que d'autres, et des études l'ont mesuré
  var PISTES = {
    tester: { titre: 'Teste-toi au lieu de relire', bien: 'Tu te testes de mémoire.', faire: 'Ferme le cahier. Réécris la propriété et un exemple de mémoire, puis ouvre et corrige.', pourquoi: 'Des chercheurs ont comparé dix façons d’apprendre. Se tester et réviser en plusieurs fois arrivent en tête. Relire et surligner sont parmi les moins utiles.' },
    espacer: { titre: 'Révise en plusieurs fois', bien: 'Tu révises en plusieurs fois.', faire: 'Trois fois quinze minutes dans la semaine, plutôt que quarante-cinq minutes la veille.', pourquoi: 'À durée égale, on retient plus longtemps quand les séances sont espacées.' },
    erreurs: { titre: 'Refais ce que tu as raté', bien: 'Tu refais ce que tu as raté.', faire: 'Choisis une erreur. Refais l’exercice sans regarder la correction, puis écris en une phrase ce qui t’a trompé.', pourquoi: 'On apprend beaucoup d’une erreur, à condition d’y revenir. Lire la correction donne souvent l’impression de savoir, sans plus.' },
    melanger: { titre: 'Mélange les exercices', bien: 'Tu mélanges les exercices.', faire: 'Quand tu as compris une méthode, fais un exercice de ce chapitre, un du chapitre d’avant et un plus ancien.', pourquoi: 'Aux États-Unis, 54 classes d’élèves de 12-13 ans ont fait l’essai. À un contrôle surprise, 61 % de réussite pour ceux qui avaient beaucoup mélangé, 38 % pour les autres.' },
    expliquer: { titre: 'Dis pourquoi', bien: 'Tu te demandes pourquoi on fait chaque étape.', faire: 'À chaque étape, complète la phrase : « Je fais ça parce que… »', pourquoi: 'S’expliquer les étapes aide à mieux comprendre et à réussir des exercices nouveaux.' },
    demander: { titre: 'Note ta question et pose-la', bien: 'Tu poses tes questions.', faire: 'Au moment où tu ne suis plus, écris ta question dans la marge. Pose-la avant la fin de la semaine, à ton prof ou à quelqu’un de la classe.', pourquoi: 'S’entraider entre élèves fait progresser en maths. C’est le résultat de la plupart des études sur le sujet, au collège comme au lycée.' }
  };
  var ORDRE = ['tester', 'espacer', 'erreurs', 'melanger', 'expliquer', 'demander'];

  // Portraits. v : position sur les axes, dans l'ordre de AXES, de −2 (côté g) à 2 (côté d). dom : domaine principal, puis second.
  // appui : ce qui justifie la place dans la grille ; doute : ce qui reste une interprétation (page des recherches).
  var P = [
    { id: 'archimede', nom: 'Archimède', dates: 'vers 287 – 212 avant J.-C.', lieu: 'Syracuse', v: [-2, -1, 0, -1, 0, 0], dom: ['geo', 'phys'], wiki: 'Archimède',
      bref: 'Il imagine des balances, puis il démontre.',
      facon: 'Pour trouver l’aire ou le volume d’une figure, il l’imagine posée sur une balance. Il devine ainsi le résultat, puis il le démontre avec soin par la géométrie.',
      savoir: 'Il a un jour glissé deux énoncés faux dans ses lettres, pour piéger ceux qui prétendaient avoir tout trouvé avant lui.',
      emprunt: 'Imagine la situation en vrai avant d’écrire : une balance, un objet, un mouvement.',
      appui: 'Dans La Méthode, il explique avoir trouvé des résultats par la mécanique avant de les démontrer par la géométrie.', doute: 'Son caractère n’est connu que par Plutarque, bien plus tard.' },
    { id: 'khwarizmi', nom: 'Al-Khwarizmi', dates: 'vers 780 – vers 850', lieu: 'Bagdad', v: [0, 1, 1, 1, 0, 2], dom: ['alg', 'log'], wiki: 'Al-Khwârizmî',
      bref: 'Il range les problèmes et donne une méthode pour chacun.',
      facon: 'Il range les équations en six modèles et donne une méthode claire pour chacun, avec des mots et des figures. Il pense à ceux qui s’en serviront : commerçants, arpenteurs, familles qui partagent un héritage.',
      savoir: 'Le mot « algorithme » vient de son nom, et le mot « algèbre » du titre d’un de ses livres.',
      emprunt: 'Range les exercices par modèles et écris la méthode de chacun avec tes mots.',
      appui: 'Son traité ramène les équations à six formes et annonce des usages pratiques : héritages, commerce, arpentage.', doute: 'On ne sait presque rien de sa vie. Le côté « avec les autres » vient seulement de son travail à la Maison de la sagesse.' },
    { id: 'pascal', nom: 'Blaise Pascal', dates: '1623 – 1662', lieu: 'France', v: [-1, -2, 0, 0, -2, 1], dom: ['data', 'geo'], wiki: 'Blaise Pascal',
      bref: 'Il part d’un cas concret et travaille par élans.',
      facon: 'Il part de cas concrets : une machine à calculer pour aider son père, un jeu de hasard interrompu dont il discute par lettres avec Fermat. Il travaille par grands élans, coupés par la maladie.',
      savoir: 'Son père lui avait interdit les maths avant 15 ans. À 12 ans, il a retrouvé tout seul que les angles d’un triangle font ensemble 180°.',
      emprunt: 'Pars d’une situation précise, avec de vrais nombres, et raconte-la par écrit à quelqu’un.',
      appui: 'Calculatrice née du travail de son père, probabilités nées d’un problème de jeu, périodes intenses puis interruptions.', doute: 'L’esprit « concret » est l’avis d’un historien, René Taton.' },
    { id: 'euler', nom: 'Leonhard Euler', dates: '1707 – 1783', lieu: 'Bâle, Berlin, Saint-Pétersbourg', v: [1, -2, -1, 1, 1, 1], dom: ['nb', 'phys'], wiki: 'Leonhard Euler',
      bref: 'Il calcule des exemples jusqu’à voir apparaître une règle.',
      facon: 'Il calcule beaucoup d’exemples, repère ce qui se répète, propose une formule, puis cherche à la prouver. Il s’intéresse à tout : la Lune, les bateaux, la musique, les nombres.',
      savoir: 'Il n’a pas appris les maths à l’école : on n’en faisait pas dans la sienne. Devenu aveugle, il a continué de tête, avec des assistants.',
      emprunt: 'Fais un tableau de cinq ou six exemples et cherche ce qui se répète.',
      appui: 'George Pólya le prend comme modèle de la découverte par l’observation d’exemples. Très nombreux travaux appliqués.', doute: 'Il a aussi démontré énormément : l’intuition n’est qu’un côté de son travail.' },
    { id: 'germain', nom: 'Sophie Germain', dates: '1776 – 1831', lieu: 'Paris', v: [1, 1, 0, -2, 2, -1], dom: ['nb', 'phys'], wiki: 'Sophie Germain',
      bref: 'Elle apprend seule et recommence jusqu’à réussir.',
      facon: 'Elle apprend seule, dans la bibliothèque de son père. Elle passe des années à chercher comment vibrent les plaques de métal et se présente trois fois au même concours avant de le gagner.',
      savoir: 'L’École polytechnique refusait les femmes. Elle envoyait donc ses travaux sous le nom de Monsieur LeBlanc.',
      emprunt: 'Reprends un exercice raté une deuxième fois, puis une troisième, à quelques jours d’écart.',
      appui: 'Autodidacte, près de dix ans sur les plaques vibrantes, passion constante pour la théorie des nombres.', doute: 'Travailler seule lui a surtout été imposé : elle écrivait beaucoup à Lagrange, Legendre et Gauss.' },
    { id: 'gauss', nom: 'Carl Friedrich Gauss', dates: '1777 – 1855', lieu: 'Göttingen', v: [1, -1, 2, -2, 1, 0], dom: ['nb', 'data'], wiki: 'Carl Friedrich Gauss',
      bref: 'Il ne montre son travail que lorsqu’il est parfait.',
      facon: 'Il calcule énormément et prépare ses exemples avec soin. Il ne publie que lorsque tout lui paraît parfait. Sa devise : « Peu, mais mûr ».',
      savoir: 'Cette exigence a eu un prix : d’autres ont publié avant lui des idées qu’il gardait dans ses tiroirs.',
      emprunt: 'Avant de rendre, relis en te demandant si chaque ligne est justifiée.',
      appui: 'Devise Pauca sed matura, résultats gardés pour lui, grande importance donnée aux exemples numériques (témoignage de Dedekind).', doute: 'Une bonne part de ses travaux étaient aussi très appliqués : cartes, astronomie, magnétisme.' },
    { id: 'galois', nom: 'Évariste Galois', dates: '1811 – 1832', lieu: 'Bourg-la-Reine, Paris', v: [1, 2, -1, -1, -2, -1], dom: ['alg', 'nb'], wiki: 'Évariste Galois',
      bref: 'Il saute des étapes pour voir plus loin.',
      facon: 'Il lit les grands auteurs sans attendre le cours. Il ne veut pas résoudre une équation, mais comprendre pourquoi certaines se résolvent et d’autres non. Il va vite et saute des étapes.',
      savoir: 'Un de ses professeurs trouvait qu’il manquait de méthode. Ses écrits, jugés peu clairs, n’ont été publiés que quatorze ans après sa mort. C’est son portrait qui est en haut du site.',
      emprunt: 'Demande-toi ce que trois exercices du chapitre ont en commun.',
      appui: 'Théorie générale des équations, bulletins (« pas assez de méthode »), mémoire jugé peu clair par Poisson.', doute: 'La nuit entière passée à écrire avant son duel est en grande partie une légende.' },
    { id: 'lovelace', nom: 'Ada Lovelace', dates: '1815 – 1852', lieu: 'Londres', v: [0, 1, 1, 0, -1, 1], dom: ['log', 'alg'], wiki: 'Ada Lovelace',
      bref: 'Elle mêle imagination et précision.',
      facon: 'Elle mêle imagination et précision. En étudiant une machine à calculer, elle comprend qu’une telle machine pourrait un jour composer de la musique. Et elle écrit, étape par étape, un calcul pour elle.',
      savoir: 'Elle a repéré une erreur dans un calcul de Babbage, l’inventeur de la machine. Son texte est souvent présenté comme le premier programme de l’histoire, et les historiens en discutent encore.',
      emprunt: 'Écris ta méthode comme un programme : une machine pourrait-elle la suivre ?',
      appui: 'Ses Notes de 1843 généralisent l’usage de la machine de Babbage et décrivent un calcul étape par étape.', doute: 'Sa part exacte et celle de Babbage sont discutées.' },
    { id: 'nightingale', nom: 'Florence Nightingale', dates: '1820 – 1910', lieu: 'Angleterre', v: [-2, -1, 1, 1, 1, 2], dom: ['data', 'geo'], wiki: 'Florence Nightingale',
      bref: 'Elle transforme des chiffres en image pour convaincre.',
      facon: 'Infirmière pendant une guerre, elle compte, elle classe, puis elle dessine. Ses diagrammes montrent d’un coup d’œil que les maladies tuent bien plus que les blessures. Les hôpitaux changent.',
      savoir: 'Sa mère ne voulait pas qu’elle étudie les maths. Elle a insisté. En 1858, elle est la première femme admise à la Société royale de statistique, à Londres.',
      emprunt: 'Transforme un tableau de nombres en graphique et regarde ce qui saute aux yeux.',
      appui: 'Collecte de données à Scutari, diagramme en secteurs de sa création, action pour réformer les hôpitaux.', doute: 'Elle est d’abord infirmière et statisticienne ; on l’ajoute ici pour représenter les données.' },
    { id: 'kovalevskaia', nom: 'Sofia Kovalevskaïa', dates: '1850 – 1891', lieu: 'Moscou, Stockholm', v: [2, 0, 2, 0, -1, -1], dom: ['phys', 'nb'], wiki: 'Sofia Kovalevskaïa',
      bref: 'Elle avance par raisonnements serrés.',
      facon: 'Elle avance par raisonnements serrés, sans se fier aux images. Elle s’attaque à des questions de physique : comment tourne une toupie, quelle forme ont les anneaux de Saturne.',
      savoir: 'Enfant, elle lisait un livre d’algèbre en cachette. Et les murs de sa chambre étaient tapissés des pages d’un cours de maths.',
      emprunt: 'Écris chaque étape avec sa raison : « car… », « donc… ».',
      appui: 'Poincaré la classe parmi les esprits logiciens. Elle résout en une semaine les problèmes que Weierstrass lui donne.', doute: 'Elle était aussi écrivaine : la logique n’est qu’un côté de sa personnalité.' },
    { id: 'poincare', nom: 'Henri Poincaré', dates: '1854 – 1912', lieu: 'Nancy, Paris', v: [-1, 1, -2, 0, -2, 0], dom: ['geo', 'phys'], wiki: 'Henri Poincaré',
      bref: 'Il cherche, il laisse reposer, l’idée arrive.',
      facon: 'Il cherche quatre heures par jour, puis il laisse reposer. Une de ses grandes idées lui est venue en montant dans un omnibus, mais après quinze jours d’efforts. Ensuite, il a tout vérifié.',
      savoir: 'Ce génie se disait « absolument incapable de faire une addition sans faute ».',
      emprunt: 'Cherche vraiment, fais une pause, reviens, puis vérifie.',
      appui: 'Il a raconté lui-même son travail dans L’Invention mathématique (1908) : recherche, repos, idée, vérification.', doute: 'C’est son propre récit, écrit longtemps après.' },
    { id: 'noether', nom: 'Emmy Noether', dates: '1882 – 1935', lieu: 'Erlangen, Göttingen', v: [1, 2, 1, 2, 0, -2], dom: ['alg', 'phys'], wiki: 'Emmy Noether',
      bref: 'Elle cherche la structure cachée, en discutant.',
      facon: 'Elle laisse de côté les longs calculs et cherche ce que des problèmes très différents ont en commun. Elle réfléchit à voix haute avec ses étudiants et leur donne ses idées sans compter.',
      savoir: 'L’université de sa ville n’inscrivait pas les femmes. Elle a commencé par suivre les cours sans y être inscrite.',
      emprunt: 'Explique ton idée à voix haute à quelqu’un, même si elle n’est pas finie.',
      appui: 'Algèbre abstraite, cours en forme de discussion, idées publiées par ses élèves et collègues.', doute: 'Sa motivation n’est écrite nulle part : elle est déduite de ses sujets.' },
    { id: 'ramanujan', nom: 'Srinivasa Ramanujan', dates: '1887 – 1920', lieu: 'Inde, Cambridge', v: [2, -2, -2, -1, 0, -2], dom: ['nb', 'alg'], wiki: 'Srinivasa Ramanujan',
      bref: 'Il devine des formules et en remplit des cahiers.',
      facon: 'Il remplit des cahiers entiers de formules, trouvées par l’intuition et le calcul, souvent sans démonstration. Beaucoup étaient justes, certaines étaient fausses.',
      savoir: 'Il a perdu sa bourse parce qu’il négligeait toutes les autres matières. À Cambridge, le mathématicien Hardy l’a aidé à démontrer ses résultats.',
      emprunt: 'Tiens un cahier de découvertes : régularités, formules, essais.',
      appui: 'Carnets de formules sans preuve, formation presque seul avec un recueil de résultats, travail avec Hardy ensuite.', doute: 'On ne sait pas vraiment comment il trouvait ses formules.' },
    { id: 'turing', nom: 'Alan Turing', dates: '1912 – 1954', lieu: 'Angleterre', v: [1, 0, 0, -1, 2, 2], dom: ['log', 'data'], wiki: 'Alan Turing',
      bref: 'Il découpe un problème en étapes minuscules.',
      facon: 'Il préfère ses propres méthodes à celles du cours. Pour savoir ce qu’on peut calculer, il imagine une machine très simple, qui avance case par case. Pendant la guerre, il casse des codes secrets, en équipe.',
      savoir: 'À l’école, il avait du mal en anglais et à l’écrit. C’était aussi un excellent coureur : cinquième du championnat de marathon d’Angleterre en 1947.',
      emprunt: 'Découpe le problème en étapes si petites que chacune devient facile.',
      appui: 'Goût pour ses propres méthodes dès l’école, machine de Turing (1936), déchiffrement à Bletchley Park.', doute: 'Solitaire à l’école, il a beaucoup travaillé en équipe ensuite.' },
    { id: 'erdos', nom: 'Paul Erdős', dates: '1913 – 1996', lieu: 'Budapest, puis partout', v: [0, -2, 1, 2, -1, -2], dom: ['nb', 'data'], wiki: 'Paul Erdős',
      bref: 'Il résout des énigmes avec des centaines d’amis.',
      facon: 'Il voyage sans cesse, de maison en maison, et résout des problèmes avec des centaines de collègues. Il aime les énoncés faciles à dire et difficiles à résoudre, et il cherche la preuve la plus belle.',
      savoir: 'À 18 ans, il a trouvé une preuve plus simple de ce résultat : entre un entier plus grand que 1 et son double, il y a toujours un nombre premier.',
      emprunt: 'Pose une énigme à quelqu’un et cherchez ensemble la solution la plus courte.',
      appui: 'Décrit comme un résolveur de problèmes, plus de 1 500 articles, collaborations constantes, goût des preuves élégantes.', doute: 'Certaines anecdotes sur lui ont été embellies.' },
    { id: 'grothendieck', nom: 'Alexandre Grothendieck', dates: '1928 – 2014', lieu: 'France', v: [1, 2, 1, 0, 2, -2], dom: ['alg', 'geo'], wiki: 'Alexandre Grothendieck',
      bref: 'Il laisse mûrir un problème jusqu’à ce qu’il s’ouvre.',
      facon: 'Il compare un problème à une noix : au lieu de la casser au marteau, il la laisse tremper jusqu’à ce qu’elle s’ouvre d’elle-même. Il construit une théorie si large que la question devient simple.',
      savoir: 'Au lycée, il était déçu que son livre ne dise pas ce qu’est vraiment une longueur, une aire ou un volume. Il a cherché sa propre définition.',
      emprunt: 'Avant l’exercice, relis lentement la définition : que veut dire chaque mot ?',
      appui: 'Image de la noix dans Récoltes et Semailles, théories très générales, énorme quantité de travail.', doute: 'Il a connu les deux : un séminaire très vivant, puis une vie très solitaire.' },
    { id: 'mirzakhani', nom: 'Maryam Mirzakhani', dates: '1977 – 2017', lieu: 'Iran, États-Unis', v: [-2, 0, -1, 1, 2, -1], dom: ['geo', 'alg'], wiki: 'Maryam Mirzakhani',
      bref: 'Elle dessine pendant des heures et prend son temps.',
      facon: 'Elle dessine pendant des heures sur de grandes feuilles posées par terre. Elle se dit lente, et elle reste des années sur le même problème, souvent avec un collègue.',
      savoir: 'Une année, au collège, elle a eu de mauvais résultats en maths et elle n’y croyait plus. En 2014, elle a été la première femme à recevoir la médaille Fields.',
      emprunt: 'Prends une grande feuille et dessine la situation de plusieurs façons.',
      appui: 'Entretien de 2014 : elle pense en dessinant, se dit lente, travaille plus de dix ans sur certains problèmes, collabore avec Alex Eskin.', doute: 'Son travail demandait aussi des preuves longues et très techniques.' },
    { id: 'johnson', nom: 'Katherine Johnson', dates: '1918 – 2020', lieu: 'États-Unis', v: [2, -1, 2, 2, 0, 2], dom: ['phys', 'geo'], wiki: 'Katherine Johnson',
      bref: 'Elle vérifie tout, et des vies en dépendent.',
      facon: 'À la NASA, elle calcule la trajectoire des vols spatiaux et vérifie tout, en équipe. En 1962, l’astronaute John Glenn demande qu’elle refasse à la main les calculs de l’ordinateur avant de décoller.',
      savoir: 'Les réunions étaient réservées aux hommes. Elle a posé tant de questions qu’elle a fini par y entrer.',
      emprunt: 'Refais le calcul par un autre chemin pour contrôler le résultat.',
      appui: 'Calcul des trajectoires, vérification avant le vol de Glenn, 21 articles cosignés.', doute: 'Les récits populaires ont un peu romancé l’épisode de 1962.' }
  ];

  // Répartition moyenne et écart type de chaque axe si l'on répondait au hasard : sert à mettre les axes à la même échelle
  var BASE = AXES.map(function (a) {
    var m = 0, v = 0;
    QUESTIONS.forEach(function (q) {
      if (q.h) return;
      var L = q.r.map(function (r) { return r[1][a.id] || 0; }), n = L.length, mo = L.reduce(function (s, x) { return s + x; }, 0) / n;
      m += mo; v += L.reduce(function (s, x) { return s + (x - mo) * (x - mo); }, 0) / n;
    });
    return { m: m, s: Math.sqrt(v) };
  });
  var POIDS_DOM = 0.55;

  function calculer(rep) {
    var brut = AXES.map(function () { return 0; }), dom = {}, hab = {};
    QUESTIONS.forEach(function (q, i) {
      var r = q.r[rep[i]];
      if (q.h) { hab[q.h] = r[1]; return; }
      AXES.forEach(function (a, k) { brut[k] += r[1][a.id] || 0; });
      if (r[2]) dom[r[2]] = (dom[r[2]] || 0) + 1;
    });
    // z : 0 = entre les deux ; au-delà de ±0,6 = tendance ; au-delà de ±1,5 = tendance nette
    var z = brut.map(function (b, k) { return (b - BASE[k].m) / BASE[k].s; });
    var classe = P.map(function (p) {
      var n = Math.sqrt(p.v.reduce(function (s, x) { return s + x * x; }, 0));
      var axe = p.v.reduce(function (s, x, k) { return s + x * z[k]; }, 0) / n;
      return { p: p, axe: axe, total: axe + POIDS_DOM * ((dom[p.dom[0]] || 0) + 0.5 * (dom[p.dom[1]] || 0)) + (CALE[p.id] || 0) };
    }).sort(function (a, b) { return b.total - a.total; });
    return { z: z, dom: dom, hab: hab, classe: classe };
  }
  // Petits réglages d'équilibre (recalculés par « node test/quel-mathematicien.mjs caler » si l'on change une question ou un portrait)
  var CALE = { archimede: -0.15, khwarizmi: 0.11, pascal: -0.11, euler: 0.01, germain: 0.01, gauss: 0.05, galois: 0.01, lovelace: 0.06, nightingale: 0.04, kovalevskaia: 0.17, poincare: -0.16, noether: 0.1, ramanujan: 0, turing: 0, erdos: 0.01, grothendieck: 0.04, mirzakhani: -0.19, johnson: 0.11 };

  // Figures : une par portrait, tirée de ses travaux (traits noirs, 120 × 120)
  function pt(a, r, x, y) { return [(x || 60) + r * Math.cos(a), (y || 60) + r * Math.sin(a)]; }
  function f(n) { return Math.round(n * 10) / 10; }
  function poly(L) { return 'M' + L.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join('L') + 'Z'; }
  function tr(d, x) { return '<path d="' + d + '"' + (x || '') + '/>'; }
  function rond(x, y, r, x2) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '"' + (x2 || '') + '/>'; }
  var PLEIN = ' fill="currentColor" stroke="none"', FIN = ' stroke-width="1"', TIRET = ' stroke-dasharray="4 4"';
  function txt(x, y, t, s) { return '<text x="' + x + '" y="' + y + '" font-size="' + (s || 13) + '" text-anchor="middle" fill="currentColor" stroke="none">' + t + '</text>'; }
  var FIG = {
    archimede: function () { return rond(60, 60, 38) + tr('M22 22V98M98 22V98') + '<ellipse cx="60" cy="22" rx="38" ry="9"/><path d="M22 98a38 9 0 0 0 76 0"/><path d="M22 98a38 9 0 0 1 76 0"' + TIRET + '/><path d="M22 60a38 9 0 0 0 76 0"/><path d="M22 60a38 9 0 0 1 76 0"' + TIRET + '/>'; },
    khwarizmi: function () { return tr('M16 16H72V72H16ZM72 16H104V72H72M16 72V104H72V72') + tr('M72 104H104V72', TIRET) + txt(44, 49, 'x²', 17) + txt(88, 49, '5x', 15) + txt(44, 93, '5x', 15) + txt(88, 93, '25', 15); },
    pascal: function () { var s = '', L = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1], [1, 5, 10, 10, 5, 1]]; L.forEach(function (l, i) { l.forEach(function (n, j) { s += txt(60 + (j - i / 2) * 19, 22 + i * 18, n, 13); }); }); return s; },
    euler: function () { var A = [30, 60], B = [92, 60], C = [38, 16], D = [38, 104]; return tr('M38 16Q14 34 30 60Q46 38 38 16M38 104Q14 86 30 60Q46 82 38 104M30 60H92M38 16Q80 22 92 60Q80 98 38 104') + [A, B, C, D].map(function (p) { return rond(p[0], p[1], 5, PLEIN); }).join(''); },
    germain: function () { // lignes nodales d'une plaque carrée : cos 5x cos 2y = cos 2x cos 5y
      var N = 44, d = '', g = function (i, j) { var x = Math.PI * i / N, y = Math.PI * j / N; return Math.cos(5 * x) * Math.cos(2 * y) - Math.cos(2 * x) * Math.cos(5 * y) + 1e-9; }, e = 88 / N;
      for (var i = 0; i < N; i++) for (var j = 0; j < N; j++) {
        var c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], v = c.map(function (p) { return g(p[0], p[1]); }), q = [];
        for (var k = 0; k < 4; k++) { var a = v[k], b = v[(k + 1) % 4]; if (a * b < 0) { var t = a / (a - b), p = c[k], r = c[(k + 1) % 4]; q.push([16 + e * (p[0] + t * (r[0] - p[0])), 16 + e * (p[1] + t * (r[1] - p[1]))]); } }
        for (k = 0; k + 1 < q.length; k += 2) d += 'M' + f(q[k][0]) + ' ' + f(q[k][1]) + 'L' + f(q[k + 1][0]) + ' ' + f(q[k + 1][1]);
      }
      return '<rect x="16" y="16" width="88" height="88"/>' + tr(d); },
    gauss: function () { var L = []; for (var i = 0; i < 17; i++) L.push(pt(-Math.PI / 2 + i * 2 * Math.PI / 17, 46)); return rond(60, 60, 46, FIN + ' opacity=".45"') + tr(poly(L)) + L.map(function (p) { return tr('M60 60L' + f(p[0]) + ' ' + f(p[1]), FIN + ' opacity=".45"'); }).join('') + L.map(function (p) { return rond(p[0], p[1], 2.2, PLEIN); }).join(''); },
    galois: function () { var L = [0, 1, 2].map(function (i) { return pt(-Math.PI / 2 + i * 2 * Math.PI / 3, 44, 60, 66); }), s = tr(poly(L)); L.forEach(function (p, i) { var o = pt(Math.PI / 2 + i * 2 * Math.PI / 3, 34, 60, 66); s += tr('M' + f(p[0]) + ' ' + f(p[1]) + 'L' + f(o[0]) + ' ' + f(o[1]), TIRET) + rond(p[0], p[1], 4.5, PLEIN); }); return s; },
    lovelace: function () { var s = tr('M20 14H88L100 26V106H20Z'), T = ['101101', '011010', '110011', '001110', '101001', '010111']; T.forEach(function (l, j) { l.split('').forEach(function (b, i) { s += '<rect x="' + (30 + i * 11) + '" y="' + (32 + j * 12) + '" width="5" height="8"' + (b === '1' ? PLEIN : FIN) + '/>'; }); }); return s; },
    nightingale: function () { var R = [18, 24, 30, 46, 52, 48, 40, 30, 24, 18, 14, 14], s = ''; R.forEach(function (r, i) { var a = Math.PI + i * Math.PI / 6, b = a + Math.PI / 6, p = pt(a, r), q = pt(b, r), u = pt(a, r * .5), w = pt(b, r * .5); s += tr('M60 60L' + f(p[0]) + ' ' + f(p[1]) + 'A' + r + ' ' + r + ' 0 0 1 ' + f(q[0]) + ' ' + f(q[1]) + 'Z') + tr('M60 60L' + f(u[0]) + ' ' + f(u[1]) + 'A' + f(r * .5) + ' ' + f(r * .5) + ' 0 0 1 ' + f(w[0]) + ' ' + f(w[1]) + 'Z', PLEIN); }); return s; },
    kovalevskaia: function () { return '<g transform="rotate(16 60 106)"><path d="M60 106L36 66Q60 78 84 66Z"/><ellipse cx="60" cy="64" rx="25" ry="8"/><path d="M60 64V24"/></g><ellipse cx="60" cy="25" rx="24" ry="7"' + TIRET + '/><path d="M60 106V14"' + TIRET + '/><path d="M28 106H92"/>'; },
    poincare: function () { // pavage du disque par des triangles « idéaux » : arcs de cercle perpendiculaires au bord
      var s = rond(60, 60, 48); function arc(a, b) { var p = pt(a, 48), q = pt(b, 48), r = 48 * Math.tan((b - a) / 2); s += tr('M' + f(p[0]) + ' ' + f(p[1]) + 'A' + f(r) + ' ' + f(r) + ' 0 0 0 ' + f(q[0]) + ' ' + f(q[1]), FIN); }
      function coupe(a, b, n) { arc(a, b); if (n) { coupe(a, (a + b) / 2, n - 1); coupe((a + b) / 2, b, n - 1); } }
      for (var i = 0; i < 3; i++) coupe(-Math.PI / 2 + i * 2 * Math.PI / 3, -Math.PI / 2 + (i + 1) * 2 * Math.PI / 3, 4); return s; },
    noether: function () { var s = ''; for (var i = 0; i < 8; i++) s += '<ellipse cx="60" cy="38" rx="11" ry="22" transform="rotate(' + i * 45 + ' 60 60)"/>'; return s + rond(60, 60, 50, TIRET); },
    ramanujan: function () { var s = ''; [[[4], 14, 14], [[3, 1], 70, 14], [[2, 2], 14, 46], [[2, 1, 1], 48, 46], [[1, 1, 1, 1], 88, 46]].forEach(function (d) { d[0].forEach(function (n, j) { for (var i = 0; i < n; i++) s += rond(d[1] + 6 + i * 12, d[2] + 6 + j * 13, 4, PLEIN); }); }); return s; },
    turing: function () { var s = ''; '0110100'.split('').forEach(function (c, i) { s += '<rect x="' + (4 + i * 16) + '" y="36" width="16" height="22"/>' + txt(12 + i * 16, 52, c, 13); }); return s + tr('M60 62L51 78H69Z', PLEIN) + tr('M42 78H78V98H42Z') + tr('M84 88H100M94 82L100 88L94 94'); },
    erdos: function () { var L = [0, 1, 2, 3, 4].map(function (i) { return pt(-Math.PI / 2 + i * 2 * Math.PI / 5, 46, 60, 64); }), s = tr(poly(L)); s += tr(poly([L[0], L[2], L[4], L[1], L[3]]), TIRET); return s + L.map(function (p) { return rond(p[0], p[1], 4.5, PLEIN); }).join(''); },
    grothendieck: function () { var s = '<ellipse cx="60" cy="52" rx="25" ry="20"/><path d="M35 52Q48 45 60 52T85 52"/><path d="M46 44Q52 38 58 43M64 61Q70 66 76 59M66 41Q72 39 76 44M44 60Q50 66 56 61"' + FIN + '/>'; [74, 88, 102].forEach(function (y) { var d = 'M8 ' + y; for (var i = 0; i < 4; i++) d += 'q6.5 -7 13 0t13 0'; s += tr(d); }); return s; },
    mirzakhani: function () { return tr('M60 44C48 30 12 26 10 60C12 94 48 90 60 76C72 90 108 94 110 60C108 26 72 30 60 44Z') + tr('M24 58Q35 70 46 58M28 61Q35 53 42 61M74 58Q85 70 96 58M78 61Q85 53 92 61') + tr('M35 42C54 42 56 76 35 77C14 76 14 43 35 42Z', TIRET); },
    johnson: function () { return rond(44, 68, 24) + '<ellipse cx="60" cy="60" rx="52" ry="38" transform="rotate(-27 60 60)"/>' + tr('M64 54Q84 46 96 26', TIRET) + rond(97, 25, 5, PLEIN) + '<ellipse cx="44" cy="68" rx="24" ry="8"' + FIN + '/><ellipse cx="44" cy="68" rx="9" ry="24"' + FIN + '/>'; }
  };
  function figure(id) { return '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" focusable="false">' + FIG[id]() + '</svg>'; }

  return { AXES: AXES, DOMAINES: DOMAINES, PARTIES: PARTIES, QUESTIONS: QUESTIONS, PISTES: PISTES, ORDRE: ORDRE, PORTRAITS: P, BASE: BASE, CALE: CALE, calculer: calculer, figure: figure };
})();
