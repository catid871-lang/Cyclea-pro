import type { SeedLesson } from './lessonSeedTypes.ts';

export const LESSONS_CAT_1_2: SeedLesson[] = [
  // =========================================================================
  // CATÉGORIE 1 : Comprendre le cycle menstruel (20 leçons)
  // =========================================================================
  {
    slug: 'phases-cycle',
    categorySlug: 'cycle-menstruel',
    title: 'Les 4 phases du cycle menstruel expliquées simplement',
    shortDescription:
      'Découvrir comment s’enchaînent règles, phase folliculaire, ovulation et phase lutéale.',
    introduction:
      'Le cycle menstruel est un processus biologique dynamique qui prépare l’organisme à une éventuelle grossesse tout en reflétant l’équilibre endocrinien général. Le découper en quatre phases facilite la compréhension des variations d’énergie, de flux et d’humeur.',
    sections: [
      {
        heading: 'La phase menstruelle et la phase folliculaire',
        body: 'Le cycle débute au premier jour des saignements francs, appelés règles. Pendant cette phase, la muqueuse utérine (endomètre) se détache en l’absence de fécondation. Parallèlement, la phase folliculaire démarre dès le jour 1 : l’hypophyse libère de la FSH pour stimuler la croissance de follicules ovariens et augmenter progressivement les œstrogènes.',
      },
      {
        heading: 'L’ovulation, point de bascule du cycle',
        body: 'Lorsque l’œstradiol atteint un seuil élevé et soutenu, un pic de LH déclenche l’ovulation : un ovocyte mature est libéré par l’ovaire vers la trompe de Fallope. Cet événement dure quelques heures, mais la fenêtre fertile s’étend sur environ cinq jours avant l’ovulation et le jour même en raison de la survie des spermatozoïdes.',
      },
      {
        heading: 'La phase lutéale et le retour au jour 1',
        body: 'Après l’ovulation, le follicule rompu se transforme en corps jaune et sécrète de la progestérone pour stabiliser l’endomètre. S’il n’y a pas d’implantation embryonnaire, le corps jaune régresse au bout d’environ 12 à 14 jours, entraînant la chute hormonale qui déclenche les règles suivantes.',
      },
    ],
    scientificNotes:
      'Le découpage en quatre phases constitue un consensus physiologique établi. En pratique, la durée de la phase folliculaire varie nettement d’une personne à l’autre et d’un cycle à l’autre, tandis que la phase lutéale est généralement plus stable.',
    keyTakeaways: [
      'Le jour 1 correspond toujours au premier jour de saignements menstruels francs.',
      'La phase folliculaire varie davantage que la phase lutéale.',
      'Les quatre phases interagissent via des signaux constants entre cerveau et ovaires.',
    ],
    whenToConsult:
      'Consultez un professionnel de santé si vos cycles deviennent durablement inférieurs à 21 jours ou supérieurs à 35 jours chez l’adulte, ou en cas d’absence de règles pendant plus de 3 mois.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_periods', 'owh_cycle', 'mlp_menstruation'],
  },
  {
    slug: 'duree-normale-du-cycle',
    categorySlug: 'cycle-menstruel',
    title: 'Quelle est la durée normale d’un cycle menstruel ?',
    shortDescription:
      'Comprendre les intervalles physiologiques normaux chez l’adulte et l’adolescente.',
    introduction:
      'Beaucoup de personnes s’inquiètent dès que leur cycle s’écarte de 28 jours. Pourtant, la médecine définit la normalité sur une plage large et tient compte de l’âge ainsi que de la régularité individuelle.',
    sections: [
      {
        heading: 'Les repères cliniques chez l’adulte',
        body: 'Chez une adulte en âge de procréer, un cycle menstruel normal dure entre 21 et 35 jours, avec des règles s’étendant généralement de 2 à 7 jours. Une variation de quelques jours d’un mois sur l’autre est tout à fait fréquente.',
      },
      {
        heading: 'Les repères spécifiques à l’adolescence',
        body: 'Au cours des deux à trois premières années suivant les premières règles (ménarche), l’axe cerveau–ovaires achève sa maturation. Des cycles compris entre 21 et 45 jours sont alors considérés comme physiologiques.',
      },
      {
        heading: 'Régularité personnelle plutôt que norme rigide',
        body: 'Un cycle régulier à 25 jours ou à 33 jours est tout aussi sain qu’un cycle à 28 jours. Ce qui attire l’attention médicale est surtout un changement brutal et durable de votre rythme habituel.',
      },
    ],
    scientificNotes:
      'Les grandes cohortes d’observation montrent que moins de 15 % des cycles durent exactement 28 jours ; l’écart-type intra-individuel reste toutefois modéré en dehors des transitions hormonales.',
    keyTakeaways: [
      'Chez l’adulte, un intervalle de 21 à 35 jours est considéré comme normal.',
      'Chez l’adolescente, l’intervalle physiologique s’étend jusqu’à 45 jours.',
      'Un écart de 2 à 4 jours d’un cycle à l’autre reste courant.',
    ],
    whenToConsult:
      'Demandez un avis médical si vos cycles passent brutalement sous 21 jours, dépassent 35 jours de façon répétée ou s’accompagnent de saignements abondants.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_periods', 'owh_cycle', 'nhs_irregular_periods'],
  },
  {
    slug: 'phase-menstruelle-renouvellement',
    categorySlug: 'cycle-menstruel',
    title: 'Que se passe-t-il dans l’utérus pendant les règles ?',
    shortDescription:
      'Comprendre la composition du flux menstruel et le renouvellement de l’endomètre.',
    introduction:
      'Les règles ne sont pas de simples pertes de sang : elles traduisent l’évacuation coordonnée de la couche superficielle de l’endomètre et le lancement immédiat de sa régénération pour le cycle suivant.',
    sections: [
      {
        heading: 'Desquamation et contraction vasculaire',
        body: 'Lorsque la progestérone chute en fin de phase lutéale, les artérioles spiralées de l’endomètre se contractent puis s’ouvrent, provoquant le détachement progressif de la muqueuse fonctionnelle. Les prostaglandines facilitent ce décollement par de légères contractions utérines.',
      },
      {
        heading: 'Composition du fluide menstruel',
        body: 'Le flux contient du sang, du tissu endométrial, du mucus cervical et des sécrétions vaginales. Il est donc normal d’observer de petits fragments muqueux ou de légers caillots lors des jours de flux plus abondants.',
      },
      {
        heading: 'Couleur du sang et vitesse d’écoulement',
        body: 'Un sang rouge vif reflète un écoulement récent et rapide, tandis qu’une teinte brunâtre ou foncée indique simplement que le sang a mis plus de temps à s’évacuer et s’est oxydé au contact de l’air.',
      },
    ],
    scientificNotes:
      'La perte sanguine moyenne par cycle est estimée entre 30 et 60 mL ; au-delà de 80 mL par cycle ou en présence de caillots volumineux répétés, on évoque des ménorragies.',
    keyTakeaways: [
      'Le flux menstruel mêle sang, muqueuse endométriale et sécrétions.',
      'La couleur rouge sombre ou marron vient surtout de l’oxydation naturelle.',
      'Dès la fin des règles, l’endomètre se reconstruit sous l’effet des œstrogènes.',
    ],
    whenToConsult:
      'Consultez si vous observez des règles durant plus de 7 jours, des caillots plus gros qu’une pièce de 2 euros de façon répétée, ou des signes d’anémie.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_periods', 'mlp_menstruation', 'nhs_heavy_periods'],
  },
  {
    slug: 'phase-folliculaire-maturation',
    categorySlug: 'cycle-menstruel',
    title: 'La phase folliculaire : maturation et préparation ovocytaire',
    shortDescription:
      'Suivre la sélection du follicule dominant et l’épaississement progressif de l’endomètre.',
    introduction:
      'Souvent moins connue que l’ovulation ou les règles, la phase folliculaire détermine pourtant la date de l’ovulation et explique la majorité des variations de longueur de cycle.',
    sections: [
      {
        heading: 'Recrutement des follicules ovariens',
        body: 'Sous l’impulsion de la FSH, plusieurs petits follicules entrent en croissance au début du cycle. Progressivement, un seul follicule devient dominant grâce à sa plus grande sensibilité hormonale, tandis que les autres cessent leur développement.',
      },
      {
        heading: 'Montée des œstrogènes et muqueuse utérine',
        body: 'Le follicule dominant produit des quantités croissantes d’œstradiol. Cette hormone épaissit l’endomètre afin de créer un tissu richement vascularisé et modifie la glaire cervicale pour la rendre plus fluide.',
      },
      {
        heading: 'Pourquoi sa durée change d’un mois à l’autre',
        body: 'Un événement stressant, une infection passagère ou une fatigue marquée peut ralentir momentanément le recrutement folliculaire. La phase folliculaire s’allonge alors, retardant l’ovulation et donc la date des prochaines règles.',
      },
    ],
    scientificNotes:
      'La durée de la phase folliculaire peut varier physiologiquement de 10 à plus de 20 jours selon les individus et les cycles, sans traduire nécessairement une pathologie.',
    keyTakeaways: [
      'La phase folliculaire commence dès le premier jour des règles.',
      'Un seul follicule devient généralement dominant à chaque cycle.',
      'C’est la phase qui explique la plupart des retards d’ovulation ponctuels.',
    ],
    whenToConsult: null,
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['owh_cycle', 'mlp_menstruation', 'mlp_hormones'],
  },
  {
    slug: 'phase-luteale-corps-jaune',
    categorySlug: 'cycle-menstruel',
    title: 'La phase lutéale : le rôle du corps jaune et sa stabilité',
    shortDescription:
      'Comprendre la seconde moitié du cycle, la progestérone et le léger décalage thermique.',
    introduction:
      'La phase lutéale débute juste après l’ovulation et se termine la veille des règles suivantes. Elle est dominée par la progestérone, une hormone clé pour l’endomètre et la sensation de calme ou de chaleur corporelle.',
    sections: [
      {
        heading: 'Naissance et fonction du corps jaune',
        body: 'Une fois l’ovocyte libéré, l’enveloppe du follicule se transforme en corps jaune (corpus luteum). Cette glande éphémère produit de la progestérone et un peu d’œstrogènes pour rendre l’endomètre réceptif.',
      },
      {
        heading: 'Effets perceptibles sur le corps',
        body: 'La progestérone agit sur l’hypothalamus en élevant la température basale de 0,2 à 0,5 °C. Elle peut aussi ralentir légèrement le transit intestinal et favoriser une légère tension mammaire en fin de cycle.',
      },
      {
        heading: 'Durée typique et repères d’équilibre',
        body: 'Chez la majorité des femmes, la phase lutéale dure entre 11 et 16 jours (souvent autour de 12 à 14 jours). Une phase lutéale très courte, inférieure à 10 jours de façon répétée, mérite un échange médical si un projet de grossesse existe.',
      },
    ],
    scientificNotes:
      'La stabilité relative de la durée lutéale permet, lorsqu’on identifie de manière fiable l’ovulation, d’estimer l’arrivée des règles avec plus de précision qu’à partir du seul calendrier.',
    keyTakeaways: [
      'Le corps jaune sécrète la progestérone après l’ovulation.',
      'La température corporelle au repos augmente légèrement durant cette phase.',
      'La phase lutéale dure généralement entre 11 et 16 jours.',
    ],
    whenToConsult:
      'Parlez-en à un médecin si vous observez des saignements systématiques quelques jours après l’ovulation ou une phase lutéale régulièrement inférieure à 10 jours lors d’un projet de conception.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['owh_cycle', 'nhs_periods', 'acog_fertility_awareness'],
  },
  {
    slug: 'cycle-de-28-jours-mythe',
    categorySlug: 'cycle-menstruel',
    title: 'Pourquoi le cycle de 28 jours n’est qu’une moyenne statistique',
    shortDescription:
      'Déconstruire le modèle théorique du jour 14 et éviter les erreurs d’interprétation.',
    introduction:
      'De nombreux schémas scolaires représentent un cycle idéal de 28 jours avec une ovulation au jour 14. Dans la réalité biologique, la majorité des personnes ont des rythmes différents et tout aussi physiologiques.',
    sections: [
      {
        heading: 'Une moyenne issue d’anciennes conventions',
        body: 'Le chiffre de 28 jours sert de modèle pédagogique pratique, mais les grandes études sur des centaines de milliers de cycles montrent une répartition centrée autour de 27 à 30 jours avec une dispersion importante.',
      },
      {
        heading: 'L’ovulation ne tombe pas toujours au jour 14',
        body: 'Sur un cycle de 32 jours avec une phase lutéale de 13 jours, l’ovulation se produit plutôt vers le jour 19. À l’inverse, sur un cycle de 24 jours, elle peut avoir lieu autour du jour 10 ou 11.',
      },
      {
        heading: 'Conséquences pour le suivi personnel',
        body: 'Se fier uniquement à une règle arithmétique fixe (« jour 14 ») expose à mal anticiper la fenêtre fertile comme la date des règles. L’observation de vos propres tendances sur plusieurs cycles est nettement plus fiable.',
      },
    ],
    scientificNotes:
      'La variabilité interindividuelle de la phase folliculaire rend toute prédiction exclusivement calendaire probabiliste, même sur des cycles jugés réguliers.',
    keyTakeaways: [
      'Un cycle différent de 28 jours n’est pas anormal en soi.',
      'La date d’ovulation varie selon la durée totale de votre cycle.',
      'Observer vos propres cycles remplace avantageusement les moyennes théoriques.',
    ],
    whenToConsult: null,
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['owh_cycle', 'nhs_periods', 'acog_fertility_awareness'],
  },
  {
    slug: 'variations-cycle-adolescence',
    categorySlug: 'cycle-menstruel',
    title: 'Le cycle à l’adolescence : irrégularités des premières années',
    shortDescription:
      'Comprendre pourquoi les premiers cycles mettent souvent du temps à se régulariser.',
    introduction:
      'Après les premières règles, il est courant que les cycles sautent un mois, durent plus de cinq semaines ou changent d’intensité. Cette transition correspond à l’apprentissage progressif de la communication hormonale.',
    sections: [
      {
        heading: 'Maturation progressive de l’axe reproducteur',
        body: 'Au début de la puberté, l’hypothalamus et l’hypophyse envoient encore des signaux irréguliers aux ovaires. Beaucoup de premiers cycles sont anovulatoires : l’endomètre s’épaissit puis saigne sans qu’une ovulation ait eu lieu.',
      },
      {
        heading: 'Délai habituel de stabilisation',
        body: 'Chez la majorité des adolescentes, les cycles gagnent en régularité dans les 2 à 3 ans suivant la ménarche, parfois jusqu’à 5 ans. Tant que la croissance, l’énergie et le flux restent équilibrés, cette variabilité est attendue.',
      },
      {
        heading: 'Signaux qui justifient un avis pédiatrique ou gynécologique',
        body: 'Des douleurs scolaires invalidantes, des saignements obligeant à changer de protection toutes les heures, ou une absence de règles au-delà de 15 ans (ou 3 ans après le développement mammaire) doivent être évalués.',
      },
    ],
    scientificNotes:
      'Les sociétés savantes pédiatriques et gynécologiques considèrent le cycle menstruel comme un marqueur de santé globale chez l’adolescente, utile pour dépister tôt anémie ou troubles endocriniens.',
    keyTakeaways: [
      'Des cycles espacés jusqu’à 45 jours sont fréquents durant les 2 à 3 premières années.',
      'Beaucoup de cycles précoces se déroulent sans ovulation complète.',
      'Des règles très douloureuses ou hémorragiques ne doivent jamais être banalisées.',
    ],
    whenToConsult:
      'Consultez si les règles n’ont pas débuté à 15 ans, si elles s’arrêtent plus de 3 mois après avoir été régulières, ou si la douleur empêche d’aller en cours.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_irregular_periods', 'nhs_period_problems', 'owh_cycle'],
  },
  {
    slug: 'variations-cycle-stress-voyage',
    categorySlug: 'cycle-menstruel',
    title: 'Décalage horaire, stress aigu et retards de règles',
    shortDescription:
      'Expliquer comment un choc émotionnel ou un voyage modifie temporairement l’ovulation.',
    introduction:
      'Il arrive qu’un cycle habituellement régulier prenne soudainement cinq à dix jours de retard lors d’un examen, d’un deuil ou d’un long vol. Ce phénomène illustre la sensibilité du cerveau aux signaux de l’environnement.',
    sections: [
      {
        heading: 'Comment le stress agit sur la GnRH',
        body: 'L’hypothalamus régule à la fois la réponse au stress et la sécrétion pulsatile de GnRH. En période de surcharge aiguë, la hausse de cortisol et de CRH peut freiner temporairement les pics hormonaux nécessaires à la maturation folliculaire.',
      },
      {
        heading: 'Effet du décalage horaire et des rythmes veilles-sommeil',
        body: 'Un changement brutal de fuseau horaire ou des nuits blanches répétées désynchronisent l’horloge circadienne. Si cette perturbation survient avant l’ovulation, celle-ci peut être différée de plusieurs jours.',
      },
      {
        heading: 'Pourquoi le test de grossesse reste le premier réflexe en cas de rapport',
        body: 'Parce qu’un retard de règles a des causes multiples, un test urinaire de grossesse reste indiqué dès lors qu’un rapport potentiellement fécondant a eu lieu, même sous stress intense.',
      },
    ],
    scientificNotes:
      'Les effets d’un stress ponctuel sont généralement réversibles dès le cycle suivant ; un stress chronique prolongé peut toutefois contribuer à une aménorrhée hypothalamique fonctionnelle.',
    keyTakeaways: [
      'Le stress avant l’ovulation décale surtout la phase folliculaire.',
      'Le rythme circadien influence la régularité hormonale.',
      'Un retard inhabituel impose d’écarter une grossesse s’il existe un risque.',
    ],
    whenToConsult:
      'Consultez si les retards se répètent sur plusieurs cycles consécutifs ou si vos règles disparaissent pendant plus de trois mois.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_missed_periods', 'mlp_stress', 'owh_cycle'],
  },
  {
    slug: 'cycles-courts-et-cycles-longs',
    categorySlug: 'cycle-menstruel',
    title: 'Cycles courts ou longs : quand parler de variabilité normale ?',
    shortDescription:
      'Distinguer un rythme constitutionnellement court ou long d’une irrégularité médicale.',
    introduction:
      'Certaines femmes ont toujours eu des cycles de 23 jours, d’autres de 34 jours. Comprendre la différence entre votre rythme de base et un raccourcissement ou allongement récent aide à éviter les inquiétudes inutiles.',
    sections: [
      {
        heading: 'Ce que signifie un cycle court',
        body: 'Un cycle compris entre 21 et 24 jours reste dans la norme physiologique s’il est stable chez vous. Au-dessous de 21 jours (polyménorrhée), l’intervalle rapproché peut favoriser une fatigue liée aux pertes de fer ou traduire une phase folliculaire ou lutéale écourtée.',
      },
      {
        heading: 'Ce que signifie un cycle long',
        body: 'Entre 32 et 35 jours, un cycle reste compatible avec une ovulation normale. Au-delà de 35 jours de façon répétée (oligoménorrhée), l’ovulation peut être plus rare ou retardée, comme dans le SOPK ou certains déséquilibres thyroïdiens.',
      },
      {
        heading: 'Comparer avec votre historique sur 6 mois',
        body: 'Les cliniciens observent l’écart entre votre cycle le plus court et le plus long sur six mois. Un écart modéré est bénin, alors qu’une grande amplitude ou une modification soudaine oriente vers un bilan.',
      },
    ],
    scientificNotes:
      'Les définitions médicales modernes regroupent sous le terme de cycles irréguliers les intervalles hors 21–35 jours ou présentant une variabilité d’un cycle à l’autre supérieure à 7–9 jours chez l’adulte.',
    keyTakeaways: [
      'Un cycle stable entre 21 et 35 jours reste dans les bornes habituelles.',
      'Des règles tous les 18 jours ou tous les 50 jours justifient une exploration.',
      'Le suivi sur plusieurs mois aide votre médecin à repérer un changement réel.',
    ],
    whenToConsult:
      'Prenez rendez-vous si vos cycles durent moins de 21 jours ou plus de 35 jours de manière répétée, ou si l’écart entre vos cycles dépasse 8 à 10 jours.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_irregular_periods', 'owh_problems', 'nhs_period_problems'],
  },
  {
    slug: 'amenorrhee-absence-regles',
    categorySlug: 'cycle-menstruel',
    title: 'Absence de règles (aménorrhée) : causes fréquentes et exploration',
    shortDescription:
      'Identifier les principales causes d’arrêt des règles, de la grossesse aux causes endocriniennes.',
    introduction:
      'L’aménorrhée désigne l’absence de règles. On la dit primaire si les premières règles ne sont jamais apparues à 15 ans, et secondaire lorsqu’un cycle déjà installé s’interrompt pendant au moins trois mois.',
    sections: [
      {
        heading: 'Causes physiologiques et contraceptives',
        body: 'Avant toute autre hypothèse, la grossesse, l’allaitement ou la périménopause sont envisagés. De plus, certaines contraceptions (pilule progestative en continu, implant, DIU hormonal) mettent délibérément l’endomètre au repos et suppriment les saignements sans danger.',
      },
      {
        heading: 'Causes fonctionnelles et hormonales fréquentes',
        body: 'Un déficit énergétique (alimentation insuffisante, sport intensif), un stress prolongé, le syndrome des ovaires polykystiques (SOPK), un trouble thyroïdien ou un excès de prolactine figurent parmi les causes courantes d’aménorrhée secondaire.',
      },
      {
        heading: 'Pourquoi ne pas laisser durer une aménorrhée inexpliquée',
        body: 'Une carence prolongée en œstrogènes fragilise la densité osseuse, tandis qu’une absence d’ovulation avec œstrogènes persistants peut épaissir l’endomètre. Le bilan repose souvent sur un test de grossesse, des dosages hormonaux et une échographie.',
      },
    ],
    scientificNotes:
      'Le diagnostic d’aménorrhée hypothalamique fonctionnelle est un diagnostic d’élimination qui nécessite d’écarter les causes organiques ou endocriniennes par un bilan médical structuré.',
    keyTakeaways: [
      'Trois mois sans règles hors contraception adaptée justifient une consultation.',
      'La première vérification médicale reste d’écarter une grossesse.',
      'L’absence prolongée d’œstrogènes a des conséquences sur la santé des os.',
    ],
    whenToConsult:
      'Consultez un médecin ou une sage-femme en cas d’absence de règles depuis plus de 3 mois (hors contraception supprimant les règles) ou après 15 ans sans premières règles.',
    readingMinutes: 5,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_missed_periods', 'owh_problems', 'mlp_menstruation'],
  },
  {
    slug: 'spotting-saignements-intermenstruels',
    categorySlug: 'cycle-menstruel',
    title: 'Saignements entre les règles (spotting) : comment les interpréter',
    shortDescription:
      'Différencier un léger spotting ovulatoire ou hormonal d’un saignement à explorer.',
    introduction:
      'Découvrir de légères traces rosées ou brunes en dehors des règles est fréquent. Si ce phénomène est souvent bénin, il mérite d’être contextualisé selon votre contraception, votre âge et les symptômes associés.',
    sections: [
      {
        heading: 'Causes bénignes les plus fréquentes',
        body: 'Certaines personnes présentent un très léger spotting autour de l’ovulation lié à la brève baisse transitoire d’œstrogènes. Les trois premiers mois d’une nouvelle contraception hormonale ou l’oubli d’un comprimé provoquent aussi fréquemment des métrorragies minimes.',
      },
      {
        heading: 'Causes infectieuses ou cervicales à vérifier',
        body: 'Une irritation du col de l’utérus (ectropion, polype cervical), une infection sexuellement transmissible comme la chlamydia, ou une sécheresse vaginale peuvent causer de petits saignements, notamment après les rapports sexuels.',
      },
      {
        heading: 'Autres situations nécessitant prudence',
        body: 'Un saignement léger peut parfois survenir au début d’une grossesse, lors de la périménopause, ou en présence de fibromes et de polypes endométriaux.',
      },
    ],
    scientificNotes:
      'Tout saignement survenant après les rapports sexuels ou après la ménopause confirmée requiert systématiquement un examen clinique pour écarter une lésion cervicale ou endométriale.',
    keyTakeaways: [
      'Un léger spotting ponctuel au démarrage d’une pilule ou d’un DIU est courant.',
      'Des saignements répétés entre les règles méritent un dépistage IST et un examen du col.',
      'Tout saignement après la ménopause doit conduire à consulter rapidement.',
    ],
    whenToConsult:
      'Consultez rapidement si les saignements intermenstruels persistent sur plus de deux cycles, surviennent après les rapports sexuels, s’accompagnent de douleurs pelviennes ou apparaissent après la ménopause.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_bleeding', 'nhs_period_problems', 'nhs_chlamydia'],
  },
  {
    slug: 'retour-de-couches-apres-grossesse',
    categorySlug: 'cycle-menstruel',
    title: 'Le retour de couches : reprise des cycles après un accouchement',
    shortDescription:
      'Distinguer les lochies du retour des règles et comprendre l’effet de l’allaitement.',
    introduction:
      'Après la naissance, le corps réorganise profondément ses hormones avant de relancer l’ovulation. Le délai du retour de couches varie fortement d’une femme à l’autre, surtout selon le mode d’alimentation du bébé.',
    sections: [
      {
        heading: 'Ne pas confondre lochies et premières règles',
        body: 'Les saignements des semaines suivant l’accouchement (lochies) correspondent à la cicatrisation utérine et diminuent progressivement. Le retour de couches désigne le vrai premier épisode menstruel, souvent entre 6 et 8 semaines après la naissance sans allaitement.',
      },
      {
        heading: 'Influence de l’allaitement via la prolactine',
        body: 'Les tétées fréquentes maintiennent une prolactine élevée qui freine la FSH et la LH. En cas d’allaitement exclusif à la demande, le retour des règles peut être retardé de plusieurs mois, parfois jusqu’au sevrage.',
      },
      {
        heading: 'L’ovulation précède toujours les premières règles',
        body: 'Un point crucial à retenir : la première ovulation post-partum survient avant le premier saignement menstruel. Il est donc possible de concevoir avant même d’avoir revu ses règles.',
      },
    ],
    scientificNotes:
      'L’effet contraceptif de l’allaitement (méthode MAMA) n’est validé que sous conditions strictes : allaitement exclusif jour et nuit, bébé de moins de 6 mois et absence totale de retour des règles.',
    keyTakeaways: [
      'Sans allaitement, les règles reviennent souvent entre 6 et 8 semaines après la naissance.',
      'Une première ovulation peut précéder le retour de couches.',
      'Les premiers cycles après un accouchement peuvent être plus abondants ou irréguliers.',
    ],
    whenToConsult:
      'Consultez sans tarder en post-partum en cas de saignements très abondants, de caillots volumineux, de fièvre ou de pertes malodorantes.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_postnatal', 'mlp_postpartum', 'nhs_breastfeeding'],
  },
  {
    slug: 'cycle-apres-arret-pilule',
    categorySlug: 'cycle-menstruel',
    title: 'Que devient le cycle après l’arrêt d’une contraception hormonale ?',
    shortDescription:
      'Anticiper la reprise de l’ovulation et comprendre les premiers mois post-contraception.',
    introduction:
      'Sous contraception hormonale combinée, les saignements mensuels ne sont pas de véritables règles mais des hémorragies de privation. À l’arrêt, le corps reprend ses propres commandes endocriniennes à un rythme propre à chacune.',
    sections: [
      {
        heading: 'Reprise rapide de l’axe cerveau–ovaires',
        body: 'Contrairement à une idée répandue, il n’est pas nécessaire d’attendre des mois pour que la fertilité revienne après l’arrêt de la pilule, de l’anneau ou du retrait d’un DIU ou implant : l’ovulation peut reprendre dès les deux à quatre semaines suivantes.',
      },
      {
        heading: 'Période transitoire possible jusqu’à 3 mois',
        body: 'Chez certaines personnes, les deux ou trois premiers cycles peuvent être légèrement irréguliers, plus longs ou accompagnés de crampes ou d’acné qui étaient auparavant masquées par les hormones contraceptives.',
      },
      {
        heading: 'Exception des injections progestatives',
        body: 'Seules les injections trimestrielles de progestatifs retardent parfois la reprise ovulatoire pendant plusieurs mois (jusqu’à 6 à 12 mois dans certains cas) en raison de leur libération prolongée.',
      },
    ],
    scientificNotes:
      'Les données cliniques montrent que l’usage antérieur de contraception hormonale n’altère pas la fertilité à long terme ; les irrégularités persistantes révèlent généralement un profil déjà présent avant la contraception.',
    keyTakeaways: [
      'L’ovulation peut revenir dès le premier mois suivant l’arrêt de la pilule ou le retrait d’un implant/DIU.',
      'Une irrégularité passagère durant 2 à 3 cycles reste fréquente.',
      'Si vous ne souhaitez pas de grossesse, prévoyez un relais contraceptif immédiat.',
    ],
    whenToConsult:
      'Consultez si vos règles ne sont toujours pas réapparues 3 mois après l’arrêt (après avoir écarté une grossesse), ou plus tôt si un trouble douloureux sévère réapparaît.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_contraception', 'nhs_missed_periods', 'cdc_contraception'],
  },
  {
    slug: 'cycle-sans-ovulation-anovulatoire',
    categorySlug: 'cycle-menstruel',
    title: 'Les cycles anovulatoires : pourquoi surviennent-ils parfois ?',
    shortDescription:
      'Comprendre comment un saignement peut apparaître sans qu’un ovocyte ait été libéré.',
    introduction:
      'Avoir des saignements ressemblant à des règles ne garantit pas à 100 % qu’une ovulation s’est produite. Les cycles anovulatoires sont occasionnels chez toute personne réglée et plus fréquents à certaines étapes de la vie.',
    sections: [
      {
        heading: 'Mécanisme d’un saignement sans ovulation',
        body: 'Lorsque les follicules produisent des œstrogènes sans parvenir au pic de LH déclenchant l’ovulation, il n’y a ni corps jaune ni progestérone. L’endomètre continue de s’épaissir puis finit par saigner de façon irrégulière par manque de soutien hormonal.',
      },
      {
        heading: 'Moments où ils sont plus fréquents',
        body: 'On observe souvent des cycles anovulatoires durant l’adolescence, après un accouchement, pendant la périménopause, ou lors de périodes de stress métabolique important. Le SOPK s’accompagne également souvent d’ovulations rares ou absentes.',
      },
      {
        heading: 'Indices courants à repérer',
        body: 'Des cycles très irréguliers (très courts ou très longs), l’absence de montée de température basale ou des saignements imprévisibles peuvent faire suspecter une anovulation, confirmée au besoin par un bilan médical.',
      },
    ],
    scientificNotes:
      'Une anovulation isolée sur un cycle ne signe pas une infertilité : des femmes parfaitement fertiles connaissent ponctuellement un ou deux cycles anovulatoires dans l’année.',
    keyTakeaways: [
      'Un saignement menstruel peut parfois survenir sans ovulation préalable.',
      'Sans progestérone, les saignements sont souvent moins prévisibles.',
      'Une anovulation répétée nécessite de rechercher un SOPK, un trouble thyroïdien ou un déficit énergétique.',
    ],
    whenToConsult:
      'Consultez si vos cycles sont régulièrement irréguliers ou si vous essayez de concevoir depuis plusieurs mois sans repérer de signes d’ovulation.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_irregular_periods', 'who_pcos', 'nhs_infertility'],
  },
  {
    slug: 'rythme-saisonnier-sommeil-cycle',
    categorySlug: 'cycle-menstruel',
    title: 'Sommeil, lumière et régularité menstruelle',
    shortDescription:
      'Explorer le dialogue entre horloge circadienne, mélatonine et horloge reproductive.',
    introduction:
      'Travail de nuit, dettes de sommeil chroniques et exposition tardive aux écrans ne fatiguent pas seulement l’esprit : ils interfèrent aussi avec les noyaux cérébraux qui rythment la sécrétion hormonale.',
    sections: [
      {
        heading: 'Une horloge centrale partagée dans l’hypothalamus',
        body: 'Le noyau suprachiasmatique, qui coordonne nos rythmes veille–sommeil selon la lumière du jour, communique directement avec les neurones produisant la GnRH. Une régularité lumineuse soutient ainsi la précision des signaux ovariens.',
      },
      {
        heading: 'Travail posté et variabilité menstruelle',
        body: 'Les études chez les travailleuses de nuit montrent un risque légèrement plus élevé de cycles irréguliers ou de douleurs menstruelles plus marquées lorsque le sommeil est chroniquement fragmenté.',
      },
      {
        heading: 'Habitudes simples de soutien circadien',
        body: 'S’exposer à la lumière naturelle le matin, garder des horaires de lever proches même le week-end et préserver une chambre fraîche et sombre aident à stabiliser le duo mélatonine–cortisol.',
      },
    ],
    scientificNotes:
      'Le lien entre perturbations circadiennes et irrégularités du cycle est documenté dans plusieurs études observationnelles, bien que la sensibilité individuelle varie fortement.',
    keyTakeaways: [
      'Horloge circadienne et axe reproducteur dialoguent dans l’hypothalamus.',
      'Le travail de nuit ou les dettes de sommeil peuvent rendre certains cycles plus irréguliers.',
      'Des horaires de sommeil réguliers soutiennent l’équilibre endocrinien global.',
    ],
    whenToConsult: null,
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_sleep', 'nhs_sleep', 'owh_cycle'],
  },
  {
    slug: 'observer-son-cycle-sans-pression',
    categorySlug: 'cycle-menstruel',
    title: 'Tenir un journal de cycle utile pour soi et son médecin',
    shortDescription:
      'Savoir quoi noter simplement au quotidien sans tomber dans l’hyper-contrôle anxieux.',
    introduction:
      'Suivre son cycle sert d’abord à mieux comprendre ses besoins et à repérer des schémas récurrents, pas à surveiller chaque sensation au microscope. Quelques repères clés suffisent largement.',
    sections: [
      {
        heading: 'Les informations réellement utiles à consigner',
        body: 'Noter la date de début et de fin des règles, l’intensité approximative du flux (léger, moyen, abondant), la présence de douleurs et tout saignement inhabituel suffit dans la grande majorité des cas.',
      },
      {
        heading: 'Ajouter le contexte de vie',
        body: 'Indiquer une maladie fébrile, un grand stress, un changement de traitement ou un voyage aide à comprendre a posteriori pourquoi un cycle s’est allongé ou raccourci.',
      },
      {
        heading: 'Préserver une relation sereine avec ses données',
        body: 'Si le suivi quotidien déclenche de l’anxiété, il est préférable de s’en tenir aux dates des règles et aux symptômes marquants. Les prédictions d’application restent indicatives et ne remplacent jamais un avis clinique.',
      },
    ],
    scientificNotes:
      'Les cliniciens soulignent la valeur diagnostique d’un calendrier menstruel prospectif sur 2 à 3 mois pour caractériser avec précision un trouble du cycle ou un syndrome prémenstruel.',
    keyTakeaways: [
      'Dates des règles, abondance du flux et douleurs forment la base la plus utile.',
      'Un journal simple sur 2 ou 3 mois facilite grandement l’anamnèse médicale.',
      'Le suivi doit rester un outil de clarté et de confort, jamais une contrainte.',
    ],
    whenToConsult: null,
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['owh_cycle', 'nhs_periods', 'acog_pms'],
  },
  {
    slug: 'premier-jour-du-cycle-calcul',
    categorySlug: 'cycle-menstruel',
    title: 'Comment compter exactement le premier jour de son cycle',
    shortDescription:
      'Ne plus hésiter entre spotting prémenstruel et vrai premier jour des règles.',
    introduction:
      'Une erreur fréquente consiste à compter un léger spotting brunâtre comme le premier jour du cycle. Savoir distinguer le démarrage réel des règles évite des décalages dans vos repères et vos examens médicaux.',
    sections: [
      {
        heading: 'Règle pratique du premier flux franc',
        body: 'Le jour 1 correspond au premier jour nécessitant une protection périodique pour un saignement rouge franc et continu. Une trace rosée ou brune isolée la veille fait encore partie de la fin du cycle précédent.',
      },
      {
        heading: 'Que faire si les règles commencent le soir ?',
        body: 'En pratique clinique (notamment pour des prises de sang hormonales à J2–J3), si un flux franc débute tard dans la soirée, de nombreux spécialistes proposent de compter le lendemain matin comme le jour 1.',
      },
      {
        heading: 'Calculer la durée totale d’un cycle',
        body: 'La durée d’un cycle se mesure du jour 1 d’un cycle jusqu’à la veille du jour 1 du cycle suivant. Par exemple, si vos règles démarrent le 1er puis le 29 du mois suivant, votre cycle a duré 28 jours.',
      },
    ],
    scientificNotes:
      'Standardiser la définition du jour 1 est essentiel lorsque des examens biologiques (FSH, LH, œstradiol) ou des protocoles médicaux dépendent d’un jour précis du cycle.',
    keyTakeaways: [
      'Un léger spotting prémenstruel ne compte pas encore comme le jour 1.',
      'Le jour 1 correspond au début d’un flux rouge franc.',
      'La durée d’un cycle s’arrête la veille des règles suivantes.',
    ],
    whenToConsult: null,
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_periods', 'owh_cycle', 'mlp_menstruation'],
  },
  {
    slug: 'cycles-et-activite-sportive-intense',
    categorySlug: 'cycle-menstruel',
    title: 'Sport intensif, déficit énergétique et perturbations du cycle',
    shortDescription:
      'Comprendre le déficit énergétique relatif (RED-S) et la préservation de l’axe hormonal.',
    introduction:
      'L’activité physique régulière est excellente pour la santé hormonale et réduit souvent les douleurs de règles. En revanche, un volume d’entraînement très élevé sans apports nutritionnels suffisants peut mettre le cycle en pause.',
    sections: [
      {
        heading: 'Quand la dépense dépasse les apports disponibles',
        body: 'Lorsque l’énergie apportée par l’alimentation ne couvre plus l’entraînement et les fonctions vitales de base, le corps économise ses ressources. Il ralentit la sécrétion de GnRH, ce qui allonge les cycles ou supprime les règles.',
      },
      {
        heading: 'Pourquoi c’est un signal d’alerte, pas un signe de forme',
        body: 'Contrairement à un vieux mythe sportif, perdre ses règles à l’entraînement n’est jamais normal ni souhaitable. La baisse prolongée d’œstrogènes fragilise la minéralisation osseuse et augmente le risque de fractures de fatigue.',
      },
      {
        heading: 'Rééquilibrer sans renoncer au sport',
        body: 'La reprise des cycles passe généralement par une augmentation progressive des apports énergétiques, une meilleure récupération et une adaptation temporaire de l’intensité avec l’aide d’un médecin du sport ou d’un nutritionniste.',
      },
    ],
    scientificNotes:
      'Le consensus international sur le syndrome RED-S (Relative Energy Deficiency in Sport) identifie l’aménorrhée fonctionnelle comme un indicateur clé de faible disponibilité énergétique, indépendamment du poids apparent.',
    keyTakeaways: [
      'L’arrêt des règles chez la sportive signale souvent un déficit énergétique relatif.',
      'Un déficit prolongé augmente le risque de fragilité osseuse et de blessures.',
      'Ajuster nutrition et récupération permet généralement de restaurer le cycle.',
    ],
    whenToConsult:
      'Consultez un médecin si vos règles s’espacent ou disparaissent avec l’intensification du sport, ou en cas de fracture de stress et de fatigue persistante.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_missed_periods', 'mlp_osteoporosis', 'mlp_exercise'],
  },
  {
    slug: 'poids-corporel-et-equilibre-ovulatoire',
    categorySlug: 'cycle-menstruel',
    title: 'Variations rapides de poids et régularité menstruelle',
    shortDescription:
      'Découvrir comment le tissu adipeux dialogue avec le cerveau et les ovaires.',
    introduction:
      'Le tissu adipeux n’est pas un simple réservoir passif : c’est un organe endocrinien actif. Une perte de poids rapide comme une prise de poids importante peuvent influencer l’ovulation par des mécanismes hormonaux distincts.',
    sections: [
      {
        heading: 'Rôle de la leptine et des réserves minimales',
        body: 'La leptine, sécrétée par les cellules graisseuses, informe l’hypothalamus de la disponibilité énergétique. En cas de perte de poids rapide ou de restriction calorique sévère, la chute de leptine freine la fonction reproductive.',
      },
      {
        heading: 'Surpoids, insuline et conversion périphérique',
        body: 'À l’opposé, un excès de tissu adipeux peut augmenter la résistance à l’insuline et la conversion périphérique d’androgènes en œstrogènes hors cycle, perturbant le rétrocontrôle qui déclenche l’ovulation.',
      },
      {
        heading: 'Viser la stabilité et la santé globale plutôt qu’un chiffre',
        body: 'Des variations douces, une alimentation variée et un bilan métabolique personnalisé sont bien plus protecteurs pour la fertilité et les règles que les régimes restrictifs extrêmes.',
      },
    ],
    scientificNotes:
      'Les troubles du cycle peuvent survenir à n’importe quel indice de masse corporelle si une variation pondérale brutale ou une restriction énergétique est présente.',
    keyTakeaways: [
      'Le tissu adipeux produit des signaux hormonaux comme la leptine.',
      'Les régimes restrictifs rapides peuvent interrompre l’ovulation.',
      'La résistance à l’insuline peut également espacer les cycles.',
    ],
    whenToConsult:
      'Parlez à un professionnel de santé si un changement récent de poids s’accompagne d’irrégularités menstruelles ou d’une absence de règles.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_irregular_periods', 'nhs_missed_periods', 'owh_problems'],
  },
  {
    slug: 'preparer-consultation-suivi-cycle',
    categorySlug: 'cycle-menstruel',
    title: 'Quelles données noter avant une consultation gynécologique ?',
    shortDescription:
      'Préparer efficacement votre rendez-vous avec un résumé clair de vos cycles et symptômes.',
    introduction:
      'Lors d’une consultation pour douleurs, retards de règles ou projet de grossesse, quelques données précises permettent au professionnel de santé de poser des hypothèses bien plus vite et d’éviter des examens inutiles.',
    sections: [
      {
        heading: 'Les repères de base des 3 à 6 derniers mois',
        body: 'Notez la date des dernières règles, la durée moyenne et les extrêmes de vos cycles récents, le nombre de jours de saignement et la quantité de protections utilisées les jours les plus abondants.',
      },
      {
        heading: 'Décrire symptômes, contexte et traitements',
        body: 'Précisez quand surviennent vos douleurs (avant, pendant les règles ou en continu), si les antalgiques vous soulagent, et apportez la liste complète de vos médicaments, compléments et antécédents familiaux pertinents.',
      },
      {
        heading: 'Formuler vos questions à l’avance',
        body: 'Écrire deux ou trois questions prioritaires avant le rendez-vous aide à ne rien oublier et favorise une décision partagée claire sur les examens ou options de soin.',
      },
    ],
    scientificNotes:
      'La précision de la date des dernières règles et de la fréquence des cycles réduit les erreurs d’orientation initiale face aux troubles hémorragiques ou ovulatoires.',
    keyTakeaways: [
      'Apportez la date de vos dernières règles et la durée habituelle de vos cycles.',
      'Quantifiez l’impact des douleurs ou du flux sur votre vie quotidienne.',
      'Mentionnez tout traitement ou complément pris récemment.',
    ],
    whenToConsult: null,
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_period_problems', 'owh_cycle', 'acog_heavy_bleeding'],
  },

  // =========================================================================
  // CATÉGORIE 2 : Hormones et fonctionnement du corps (20 leçons)
  // =========================================================================
  {
    slug: 'axe-hypothalamo-hypophyso-ovarien',
    categorySlug: 'hormones-corps',
    title: 'Le chef d’orchestre hormonal : axe cerveau–ovaires',
    shortDescription:
      'Comprendre la boucle de communication permanente entre hypothalamus, hypophyse et ovaires.',
    introduction:
      'Les ovaires ne fonctionnent pas de manière isolée : ils obéissent à un dialogue biochimique permanent avec le cerveau, appelé axe hypothalamo-hypophyso-ovarien.',
    sections: [
      {
        heading: 'Trois étages parfaitement coordonnés',
        body: 'L’hypothalamus libère par pulsations une hormone appelée GnRH. Cette impulsion stimule l’hypophyse, petite glande située à la base du cerveau, qui sécrète alors la FSH et la LH dans la circulation sanguine.',
      },
      {
        heading: 'Le rétrocontrôle exercé par les ovaires',
        body: 'En réponse à la FSH et à la LH, les ovaires produisent œstradiol et progestérone. Ces hormones informent en retour le cerveau pour freiner la sécrétion en début de cycle, puis déclencher le pic ovulatoire lorsque l’œstradiol reste élevé.',
      },
      {
        heading: 'Sensibilité à l’état global de l’organisme',
        body: 'Parce que l’hypothalamus intègre aussi le sommeil, le stress, la nutrition et l’état inflammatoire, cet axe reflète en temps réel l’équilibre général du corps.',
      },
    ],
    scientificNotes:
      'La pulsatilité de la GnRH (fréquence et amplitude des décharges) est indispensable : une sécrétion continue, à l’inverse, bloque l’axe hypophysaire — principe exploité par certains traitements médicaux.',
    keyTakeaways: [
      'Le cycle commence dans le cerveau via la GnRH, la FSH et la LH.',
      'Les ovaires ajustent en retour la réponse cérébrale par rétrocontrôle.',
      'Cet axe intègre l’énergie disponible, le stress et le rythme veille–sommeil.',
    ],
    whenToConsult: null,
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_hormones', 'mlp_endocrine', 'owh_cycle'],
  },
  {
    slug: 'oestrogenes-roles-multiples',
    categorySlug: 'hormones-corps',
    title: 'Les œstrogènes : bien plus que la reproduction',
    shortDescription:
      'Découvrir comment les œstrogènes protègent les os, le cœur, la peau et la muqueuse vaginale.',
    introduction:
      'Souvent réduits à la fertilité, les œstrogènes — dont le principal est l’œstradiol en période d’activité génitale — exercent des actions protectrices sur des dizaines de tissus dans tout l’organisme.',
    sections: [
      {
        heading: 'Action sur l’utérus, le col et les seins',
        body: 'Durant la phase folliculaire, l’œstradiol stimule la croissance de l’endomètre, fluidifie la glaire cervicale et favorise l’hydratation et l’élasticité des muqueuses urogénitales.',
      },
      {
        heading: 'Protection osseuse, vasculaire et cutanée',
        body: 'Les œstrogènes freinent la résorption osseuse en régulant les ostéoclastes, soutiennent la souplesse des parois artérielles et participent à la synthèse du collagène cutané.',
      },
      {
        heading: 'Influence sur l’énergie et la cognition',
        body: 'De nombreuses récepteurs aux œstrogènes sont présents dans le cerveau, où ils modulent les systèmes sérotoninergique et dopaminergique, expliquant souvent une sensation de clarté ou d’élan en fin de phase folliculaire.',
      },
    ],
    scientificNotes:
      'La chute durable des œstrogènes, par exemple lors d’une ménopause précoce ou d’une aménorrhée prolongée, augmente à terme le risque d’ostéoporose et modifie le profil cardiovasculaire.',
    keyTakeaways: [
      'L’œstradiol est l’œstrogène dominant entre la puberté et la ménopause.',
      'Il protège la solidité osseuse, la souplesse vasculaire et la lubrification vaginale.',
      'Ses fluctuations modulent aussi l’humeur et la vitalité perçue.',
    ],
    whenToConsult: null,
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_hormones', 'mlp_osteoporosis', 'who_menopause'],
  },
  {
    slug: 'progesterone-hormone-equilibre',
    categorySlug: 'hormones-corps',
    title: 'La progestérone : thermorégulation, calme et phase lutéale',
    shortDescription:
      'Comprendre le rôle protecteur de la progestérone sur l’endomètre et ses effets physiques.',
    introduction:
      'Produite en grande quantité uniquement après l’ovulation, la progestérone équilibre l’action proliférative des œstrogènes. Elle prépare le nid utérin et modifie de façon tangible la température et la sensibilité corporelle.',
    sections: [
      {
        heading: 'Protection indispensable de l’endomètre',
        body: 'Sans progestérone pour transformer l’endomètre puis provoquer sa desquamation ordonnée, une exposition prolongée aux seuls œstrogènes ferait épaissir excessivement la muqueuse utérine.',
      },
      {
        heading: 'Effet thermogénique et digestif',
        body: 'La progestérone élève légèrement la température corporelle au repos et détend les muscles lisses, y compris ceux de l’intestin, ce qui peut ralentir le transit en seconde partie de cycle.',
      },
      {
        heading: 'Métabolites neuroactifs et humeur',
        body: 'Certains dérivés de la progestérone interagissent avec les récepteurs GABA du cerveau, ayant un effet apaisant chez beaucoup de femmes, mais pouvant provoquer irritabilité ou sensibilité accrue chez les personnes sujettes au SPM ou au TDPM.',
      },
    ],
    scientificNotes:
      'Dans le trouble dysphorique prémenstruel (TDPM), les taux sanguins de progestérone sont généralement normaux : c’est la sensibilité cérébrale aux fluctuations de ses métabolites qui diffère.',
    keyTakeaways: [
      'La progestérone n’est sécrétée en abondance qu’après l’ovulation.',
      'Elle stabilise l’endomètre et augmente légèrement la température basale.',
      'Elle agit sur le système nerveux via des métabolites neuroactifs.',
    ],
    whenToConsult: null,
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_hormones', 'owh_cycle', 'nhs_pms'],
  },
  {
    slug: 'fsh-et-lh-dialogue-ovarien',
    categorySlug: 'hormones-corps',
    title: 'FSH et LH : les messagers hypophysaires du cycle',
    shortDescription:
      'Savoir ce que font l’hormone folliculo-stimulante et l’hormone lutéinisante.',
    introduction:
      'Souvent prescrites dans les bilans hormonaux, la FSH et la LH sont deux gonadotrophines produites par l’hypophyse. Elles orchestrent respectivement la croissance des follicules et le déclenchement de l’ovulation.',
    sections: [
      {
        heading: 'La FSH lance la croissance folliculaire',
        body: 'Au tout début du cycle, l’augmentation modérée de la FSH recrute une cohorte de petits follicules antraux. À mesure que l’œstradiol grimpe, la FSH redescend pour éviter la maturation simultanée de trop nombreux follicules.',
      },
      {
        heading: 'Le pic de LH libère l’ovocyte',
        body: 'Sous l’effet d’un plateau élevé d’œstradiol pendant environ 48 heures, l’hypophyse libère brutalement une vague de LH. Ce pic déclenche la maturation finale de l’ovocyte et sa libération 24 à 36 heures plus tard.',
      },
      {
        heading: 'Interpréter leurs taux avec prudence',
        body: 'Un taux élevé de FSH en début de cycle peut refléter une diminution de la réserve ovarienne ou l’approche de la ménopause, tandis qu’un rapport LH/FSH particulier se rencontre parfois dans le SOPK sans constituer un critère diagnostique suffisant à lui seul.',
      },
    ],
    scientificNotes:
      'Les tests urinaires d’ovulation détectent précisément le pic de LH dans les urines ; toutefois, chez certaines femmes (notamment en cas de SOPK), des élévations de LH peuvent se produire sans rupture folliculaire.',
    keyTakeaways: [
      'La FSH stimule la croissance des follicules en début de cycle.',
      'Le pic de LH provoque l’ovulation environ 24 à 36 heures après son début.',
      'Un dosage de FSH/LH s’interprète toujours avec le jour du cycle et l’œstradiol.',
    ],
    whenToConsult: null,
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_hormones', 'mlp_endocrine', 'acog_pcos'],
  },
  {
    slug: 'testosterone-et-androgenes-femme',
    categorySlug: 'hormones-corps',
    title: 'Testostérone et androgènes chez la femme : rôles et équilibre',
    shortDescription:
      'Comprendre que la testostérone est aussi une hormone féminine essentielle en petite quantité.',
    introduction:
      'Produits en quantités modérées par les ovaires et les glandes surrénales, les androgènes — testostérone, androstènedione et DHEA — contribuent à la vitalité musculaire, osseuse et sexuelle de la femme.',
    sections: [
      {
        heading: 'Des précurseurs indispensables des œstrogènes',
        body: 'Biochimiquement, les cellules ovariennes fabriquent d’abord des androgènes avant de les transformer en œstrogènes grâce à une enzyme appelée aromatase. Sans androgènes, il n’y aurait pas d’œstradiol.',
      },
      {
        heading: 'Rôles physiologiques et variations',
        body: 'À doses physiologiques, les androgènes soutiennent la masse musculaire, la densité osseuse, l’énergie et la libido. Ils fluctuent légèrement autour de l’ovulation et déclinent graduellement avec l’âge.',
      },
      {
        heading: 'Quand les androgènes sont en excès',
        body: 'Une production trop élevée ou une sensibilité accrue aux androgènes (hyperandrogénie) peut provoquer acné tenace, pilosité marquée (hirsutisme) ou chute de cheveux, signes fréquents dans le SOPK.',
      },
    ],
    scientificNotes:
      'La prescription de testostérone chez la femme n’est envisagée par certaines recommandations internationales que dans des indications très ciblées après la ménopause (trouble du désir hypoactif), jamais pour le confort général sans bilan.',
    keyTakeaways: [
      'Les ovaires et les surrénales produisent naturellement des androgènes.',
      'Ils servent notamment à fabriquer les œstrogènes.',
      'Une acné sévère ou une pilosité nouvelle justifie un bilan hormonal.',
    ],
    whenToConsult:
      'Consultez si vous constatez une apparition rapide d’acné sévère, d’une pilosité inhabituelle sur le visage ou le corps, ou d’un espacement net des règles.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_hormones', 'who_pcos', 'acog_pcos'],
  },
  {
    slug: 'prolactine-impact-sur-le-cycle',
    categorySlug: 'hormones-corps',
    title: 'La prolactine : allaitement et impact sur l’ovulation',
    shortDescription:
      'Découvrir comment cette hormone hypophysaire régule la lactation et peut freiner les règles.',
    introduction:
      'Connue pour déclencher la production de lait après l’accouchement, la prolactine est également sécrétée en dehors de la grossesse. Un excès durable (hyperprolactinémie) peut bloquer l’ovulation et interrompre les règles.',
    sections: [
      {
        heading: 'Rôle physiologique principal',
        body: 'Sécrétée par l’antéhypophyse et freinée par la dopamine, la prolactine prépare les glandes mammaires pendant la grossesse et maintient la lactation sous l’effet des tétées.',
      },
      {
        heading: 'Pourquoi un excès bloque les règles',
        body: 'Lorsque la prolactine reste élevée en dehors de l’allaitement, elle inhibe la libération pulsatile de GnRH. L’ovulation s’arrête et les règles deviennent irrégulières ou disparaissent, parfois avec un écoulement lacté des mamelons (galactorrhée).',
      },
      {
        heading: 'Causes fréquentes d’élévation',
        body: 'Certains médicaments (antipsychotiques, certains antiémétiques ou antidépresseurs), une hypothyroïdie non traitée ou un petit adénome bénin de l’hypophyse (prolactinome) peuvent augmenter la prolactine.',
      },
    ],
    scientificNotes:
      'Un dosage isolé de prolactine modérément élevé peut simplement refléter le stress d’une prise de sang ou une stimulation récente ; il est souvent contrôlé au repos avant toute conclusion.',
    keyTakeaways: [
      'La prolactine soutient l’allaitement et freine l’ovulation lorsqu’elle est élevée.',
      'Certains médicaments ou troubles thyroïdiens augmentent son taux.',
      'Un écoulement spontané des seins hors grossesse mérite un avis médical.',
    ],
    whenToConsult:
      'Consultez si vous avez des écoulements mammaires hors allaitement associés à une irrégularité ou un arrêt des règles, ou des maux de tête persistants avec troubles visuels.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_endocrine', 'mlp_hormones', 'nhs_missed_periods'],
  },
  {
    slug: 'thyroide-et-cycle-menstruel',
    categorySlug: 'hormones-corps',
    title: 'Glande thyroïde et cycle menstruel : un lien étroit',
    shortDescription:
      'Comprendre pourquoi hypothyroïdie et hyperthyroïdie dérèglent si souvent les règles.',
    introduction:
      'Située à la base du cou, la glande thyroïde règle la vitesse métabolique de presque toutes les cellules. Ses hormones interagissent directement avec les ovaires et les protéines transportant les hormones sexuelles.',
    sections: [
      {
        heading: 'Hypothyroïdie : flux abondants ou cycles espacés',
        body: 'Quand la thyroïde fonctionne au ralenti, la fatigue, la frilosité et la prise de poids modérée s’accompagnent parfois de règles plus abondantes et rapprochées, ou au contraire d’anovulation et de retards de règles.',
      },
      {
        heading: 'Hyperthyroïdie : cycles plus rares ou flux légers',
        body: 'Un excès d’hormones thyroïdiennes accélère le métabolisme, augmente les protéines liant les œstrogènes (SHBG) et conduit fréquemment à des règles très légères, espacées ou absentes, avec palpitations ou nervosité.',
      },
      {
        heading: 'Un dosage sanguin simple pour clarifier',
        body: 'La mesure de la TSH figure parmi les premiers examens demandés face à un trouble du cycle persistant, une infertilité ou une fatigue inexpliquée, notamment en post-partum.',
      },
    ],
    scientificNotes:
      'Corriger une dysthyroïdie avérée permet très souvent de normaliser spontanément les cycles menstruels et améliore la fertilité ainsi que le déroulement d’une future grossesse.',
    keyTakeaways: [
      'La thyroïde influence directement la fréquence et l’abondance des règles.',
      'Un bilan de TSH est un examen simple et courant devant des cycles déréglés.',
      'Les troubles thyroïdiens sont beaucoup plus fréquents chez les femmes.',
    ],
    whenToConsult:
      'Demandez un dosage de TSH si des troubles du cycle s’associent à une fatigue intense, une perte ou prise de poids inexpliquée, une frilosité marquée ou des palpitations.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_thyroid', 'mlp_endocrine', 'nhs_irregular_periods'],
  },
  {
    slug: 'cortisol-stress-et-hormones',
    categorySlug: 'hormones-corps',
    title: 'Cortisol et stress chronique : comment ils modulent le cycle',
    shortDescription:
      'Découvrir les interactions entre glandes surrénales, système nerveux et fertilité.',
    introduction:
      'Le cortisol est une hormone vitale qui nous aide à mobiliser de l’énergie le matin et face aux défis. Lorsqu’il reste chroniquement perturbé par un stress intense ou un épuisement, il peut modifier le cycle menstruel.',
    sections: [
      {
        heading: 'Priorité évolutive à la survie immédiate',
        body: 'Lorsque le cerveau perçoit une menace durable (stress psychologique sévère, manque de sommeil, surmenage physique), l’axe du stress (HPA) prend le pas sur l’axe reproducteur, considéré comme non urgent.',
      },
      {
        heading: 'Effets sur l’ovulation et les symptômes prémenstruels',
        body: 'Un cortisol déséquilibré peut retarder le pic de LH, intensifier la perception des douleurs pelviennes et accentuer l’anxiété ou les fringales en phase lutéale.',
      },
      {
        heading: 'Approches réalistes de régulation',
        body: 'Il ne s’agit pas de supprimer tout stress — impossible — mais d’offrir au système nerveux des plages de récupération quotidienne : respiration lente, marche, sommeil suffisant et soutien psychologique si besoin.',
      },
    ],
    scientificNotes:
      'Les analyses salivaires commerciales de cortisol libre sont rarement indiquées en médecine courante pour évaluer un cycle ; l’interrogatoire clinique reste l’outil principal.',
    keyTakeaways: [
      'L’axe du stress et l’axe reproducteur partagent des voies de régulation cérébrale.',
      'Un stress durable peut retarder l’ovulation ou amplifier le SPM.',
      'La récupération régulière aide le système nerveux autonome à revenir à l’équilibre.',
    ],
    whenToConsult: null,
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_stress', 'mlp_hormones', 'who_mental_health'],
  },
  {
    slug: 'insuline-et-fonction-ovarienne',
    categorySlug: 'hormones-corps',
    title: 'Sensibilité à l’insuline et équilibre hormonal ovarien',
    shortDescription:
      'Comprendre pourquoi la glycémie et l’insuline dialoguent directement avec les ovaires.',
    introduction:
      'L’insuline est connue pour réguler le passage du sucre du sang vers les cellules. On sait moins qu’elle agit aussi comme un co-signal sur les cellules de l’ovaire et le foie.',
    sections: [
      {
        heading: 'Ce qu’est la résistance à l’insuline',
        body: 'Lorsque les muscles et le foie répondent moins bien à l’insuline, le pancréas en sécrète davantage pour maintenir une glycémie normale. Ce surplus d’insuline circulante agit sur d’autres organes sensibles.',
      },
      {
        heading: 'Action directe sur la production d’androgènes',
        body: 'Dans les ovaires, une insulinémie élevée stimule la synthèse d’androgènes par les cellules thécales et réduit la protéine hépatique SHBG qui les lie, augmentant ainsi la fraction active d’androgènes — un mécanisme central dans le SOPK.',
      },
      {
        heading: 'Leviers simples sur la sensibilité à l’insuline',
        body: 'Associer fibres, protéines et bons lipides aux repas, pratiquer une activité physique régulière (y compris renforcement musculaire) et préserver le sommeil améliorent nettement la sensibilité à l’insuline.',
      },
    ],
    scientificNotes:
      'La résistance à l’insuline concerne de nombreuses femmes atteintes de SOPK, quel que soit leur poids, mais toutes les personnes présentant des cycles longs n’ont pas d’insulinorésistance.',
    keyTakeaways: [
      'Un excès d’insuline peut stimuler la production ovarienne d’androgènes.',
      'Ce mécanisme est fréquemment impliqué dans l’irrégularité du SOPK.',
      'Mouvement régulier, sommeil et repas équilibrés soutiennent la sensibilité à l’insuline.',
    ],
    whenToConsult:
      'Consultez si vous présentez des cycles espacés associés à une acné persistante, une fatigue post-prandiale ou des antécédents familiaux de diabète.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_pcos', 'acog_pcos', 'mlp_pcos'],
  },
  {
    slug: 'melatonine-et-rythme-endocrinien',
    categorySlug: 'hormones-corps',
    title: 'Mélatonine, obscurité et synchronisation hormonale',
    shortDescription:
      'Explorer le rôle de l’hormone de l’obscurité sur le sommeil et la protection cellulaire.',
    introduction:
      'Produite par la glande pinéale dès que la luminosité baisse, la mélatonine indique au corps qu’il est temps de passer en mode nuit. Elle influence aussi la qualité du sommeil tout au long des phases du cycle.',
    sections: [
      {
        heading: 'Sécrétion déclenchée par l’obscurité',
        body: 'La lumière bleue intense en soirée retarde le pic de mélatonine. À l’inverse, tamiser l’éclairage une heure avant le coucher facilite l’endormissement naturel.',
      },
      {
        heading: 'Interaction avec les phases du cycle',
        body: 'En phase lutéale tardive, la hausse de température nocturne rend parfois le sommeil plus léger chez certaines femmes, donnant l’impression d’un repos moins réparateur malgré une durée identique.',
      },
      {
        heading: 'Prudence sur l’automédication prolongée',
        body: 'La mélatonine en complément peut aider ponctuellement contre le décalage horaire, mais son usage quotidien prolongé mérite un avis médical afin de vérifier l’absence de cause sous-jacente aux insomnies.',
      },
    ],
    scientificNotes:
      'Bien que des récepteurs à la mélatonine existent dans les follicules ovariens avec un rôle antioxydant étudié en recherche, les recommandations actuelles ne préconisent pas la mélatonine pour réguler le cycle sans indication spécifique.',
    keyTakeaways: [
      'La mélatonine est l’hormone synchronisatrice de la nuit, freinée par la lumière vive.',
      'La température corporelle plus haute en phase lutéale peut alléger le sommeil.',
      'L’hygiène lumineuse reste plus sûre que la supplémentation systématique.',
    ],
    whenToConsult: null,
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_sleep', 'nhs_sleep', 'mlp_hormones'],
  },
  {
    slug: 'prostaglandines-contractions-uterines',
    categorySlug: 'hormones-corps',
    title: 'Les prostaglandines : pourquoi l’utérus se contracte',
    shortDescription:
      'Comprendre ces médiateurs locaux responsables des crampes et parfois du transit accéléré.',
    introduction:
      'Contrairement aux hormones qui voyagent loin dans le sang, les prostaglandines agissent surtout localement là où elles sont produites. Au moment des règles, elles orchestrent l’évacuation de l’endomètre.',
    sections: [
      {
        heading: 'Comment elles déclenchent les crampes menstruelles',
        body: 'Lorsque la progestérone chute, les cellules de l’endomètre libèrent des prostaglandines (notamment PGF2α). Elles provoquent des contractions rythmiques du muscle utérin (myomètre) et réduisent momentanément l’apport en oxygène local, générant la douleur.',
      },
      {
        heading: 'Pourquoi elles donnent aussi nausées ou selles molles',
        body: 'Une partie des prostaglandines passe dans les tissus voisins et stimule les muscles lisses de l’intestin. C’est pourquoi le premier jour des règles s’accompagne souvent de selles plus fréquentes ou de légères nausées.',
      },
      {
        heading: 'Cible directe des anti-inflammatoires et de la chaleur',
        body: 'Les anti-inflammatoires non stéroïdiens (AINS, comme l’ibuprofène, s’il n’y a pas de contre-indication) bloquent l’enzyme fabriquant les prostaglandines, surtout lorsqu’ils sont pris dès le début des douleurs.',
      },
    ],
    scientificNotes:
      'L’implication d’un excès local de prostaglandines dans la dysménorrhée primaire est solidement établie et explique l’efficacité supérieure des AINS par rapport au paracétamol seul chez de nombreuses patientes.',
    keyTakeaways: [
      'Les prostaglandines déclenchent les contractions utérines utiles à l’évacuation des règles.',
      'Elles peuvent stimuler l’intestin voisin en début de menstruation.',
      'Chaleur locale et AINS (sans contre-indication) réduisent leur effet douloureux.',
    ],
    whenToConsult:
      'Consultez si les douleurs résistent aux antalgiques simples, s’aggravent au fil des années ou persistent en dehors des règles.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['acog_dysmenorrhea', 'nhs_period_pain', 'mlp_period_pain'],
  },
  {
    slug: 'hormones-et-peau-sebum',
    categorySlug: 'hormones-corps',
    title: 'Fluctuations hormonales, sébum et imperfections cycliques',
    shortDescription:
      'Relier les poussées d’acné prémenstruelle aux variations d’œstrogènes et de progestérone.',
    introduction:
      'Beaucoup de personnes remarquent une peau plus lumineuse à l’approche de l’ovulation, suivie de petits boutons inflammatoires sur le bas du visage quelques jours avant les règles. Ce rythme suit directement celui des récepteurs cutanés.',
    sections: [
      {
        heading: 'Éclat folliculaire et sensibilité lutéale',
        body: 'Les œstrogènes favorisent l’hydratation cutanée et tempèrent l’activité des glandes sébacées. À l’approche des règles, lorsque œstrogènes et progestérone chutent, l’influence relative des androgènes sur le sébum augmente.',
      },
      {
        heading: 'Pourquoi les imperfections touchent souvent le menton et la mâchoire',
        body: 'Cette zone présente une densité plus élevée de récepteurs hormonaux dans les follicules pilo-sébacés. Le sébum devient plus épais et peut obstruer les pores.',
      },
      {
        heading: 'Soins doux plutôt que décapage',
        body: 'Les nettoyants agressifs altèrent la barrière cutanée et aggravent l’inflammation. Un nettoyage doux non comédogène et, si besoin, un avis dermatologique pour les acnés kystiques ou cicatricielles sont préférables.',
      },
    ],
    scientificNotes:
      'Une acné modérée prémenstruelle est fréquente ; en revanche, une acné sévère, résistante ou associée à une pilosité excessive doit faire rechercher une hyperandrogénie (comme dans le SOPK).',
    keyTakeaways: [
      'La chute d’œstrogènes avant les règles augmente la réactivité sébacée.',
      'Le tiers inférieur du visage est particulièrement sensible aux fluctuations.',
      'Évitez les produits abrasifs qui fragilisent la barrière cutanée.',
    ],
    whenToConsult:
      'Consultez un médecin ou dermatologue en cas d’acné douloureuse profonde laissant des cicatrices ou associée à des cycles très irréguliers.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_hormones', 'acog_pcos', 'owh_pms'],
  },
  {
    slug: 'hormones-et-transit-digestif',
    categorySlug: 'hormones-corps',
    title: 'Pourquoi le transit change avant et pendant les règles',
    shortDescription:
      'Expliquer l’alternance fréquente constipation lutéale et selles molles menstruelles.',
    introduction:
      'Ballonnements avant les règles puis accélération du transit dès le premier jour des saignements : ce contraste familier s’explique par la proximité anatomique de l’utérus et du côlon et par les récepteurs hormonaux digestifs.',
    sections: [
      {
        heading: 'Phase lutéale : ralentissement sous progestérone',
        body: 'En seconde partie de cycle, la progestérone relâche les fibres musculaires lisses. Le péristaltisme intestinal ralentit légèrement, favorisant constipation passagère, gaz et sensation de ventre gonflé.',
      },
      {
        heading: 'Début des règles : accélération par les prostaglandines',
        body: 'Lorsque la progestérone tombe et que les prostaglandines augmentent au jour 1, le côlon se contracte davantage. Le transit s’accélère parfois brutalement pendant un à deux jours.',
      },
      {
        heading: 'Repères alimentaires apaisants',
        body: 'Boire régulièrement, maintenir des fibres douces (légumes cuits, avoine, fruits) et limiter les repas très salés ou très gras en fin de cycle atténuent ces inconforts.',
      },
    ],
    scientificNotes:
      'Chez les personnes atteintes de syndrome de l’intestin irritable ou d’endométriose digestive, ces variations cycliques du transit peuvent être nettement amplifiées.',
    keyTakeaways: [
      'La progestérone tend à ralentir le transit avant les règles.',
      'Les prostaglandines accélèrent souvent les mouvements intestinaux au jour 1.',
      'Hydratation et fibres progressives limitent les ballonnements cycliques.',
    ],
    whenToConsult:
      'Consultez si les troubles digestifs s’accompagnent de douleurs intenses à la défécation pendant les règles, de sang dans les selles ou d’amaigrissement.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['owh_pms', 'nhs_endometriosis', 'mlp_period_pain'],
  },
  {
    slug: 'hormones-et-retention-hydrique',
    categorySlug: 'hormones-corps',
    title: 'Rétention d’eau et sensation de gonflement prémenstruel',
    shortDescription:
      'Comprendre les mouvements d’eau et de sodium en fin de cycle sans culpabiliser sur le poids.',
    introduction:
      'Prendre temporairement un à deux kilos sur la balance ou sentir ses bagues plus serrées la semaine précédant les règles est très courant. Il ne s’agit pas de prise de graisse, mais d’une rétention hydrique transitoire.',
    sections: [
      {
        heading: 'Dialogue entre hormones sexuelles et équilibre hydrosodé',
        body: 'Les fluctuations d’œstrogènes et de progestérone interagissent avec le système rénine–angiotensine–aldostérone, qui règle la réabsorption du sodium et de l’eau par les reins.',
      },
      {
        heading: 'Une disparition spontanée dès les règles',
        body: 'Dès les premiers jours du flux menstruel, la chute hormonale inverse ce mouvement : l’excès d’eau accumulé dans les tissus est naturellement éliminé par les urines.',
      },
      {
        heading: 'Gestes simples pour plus de confort',
        body: 'Modérer les aliments très salés et ultra-transformés, marcher régulièrement et continuer à bien boire — paradoxalement, manquer d’eau stimule la rétention — réduisent l’inconfort.',
      },
    ],
    scientificNotes:
      'La rétention hydrique prémenstruelle bénigne varie selon les cycles ; un œdème unilatéral, douloureux ou persistant hors phase lutéale relève d’une évaluation médicale rapide.',
    keyTakeaways: [
      'Les variations de poids juste avant les règles reflètent surtout de l’eau, pas de la masse grasse.',
      'La sensation de gonflement régresse généralement dans les premiers jours des règles.',
      'Bien s’hydrater et bouger doucement favorise le drainage naturel.',
    ],
    whenToConsult:
      'Consultez rapidement en cas de gonflement asymétrique d’une jambe, d’essoufflement ou d’œdèmes persistants tout au long du mois.',
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['owh_pms', 'nhs_pms', 'mlp_pms'],
  },
  {
    slug: 'hormones-et-seins-sensibilite',
    categorySlug: 'hormones-corps',
    title: 'Tension mammaire cyclique : mécanismes hormonaux bénins',
    shortDescription:
      'Savoir pourquoi les seins deviennent parfois sensibles ou plus denses avant les règles.',
    introduction:
      'La mastodynie cyclique — cette sensation de seins lourds, tendus ou sensibles au toucher durant la phase lutéale — touche une grande majorité de femmes à certains moments de leur vie.',
    sections: [
      {
        heading: 'Effet normal sur les glandes et canaux mammaires',
        body: 'Les œstrogènes stimulent les canaux galactophores tandis que la progestérone entraîne une légère rétention hydrique et un gonflement des lobules mammaires dans l’attente éventuelle d’une grossesse.',
      },
      {
        heading: 'Caractéristiques rassurantes d’une douleur cyclique',
        body: 'La douleur est généralement bilatérale (des deux côtés), diffuse surtout vers la partie externe des seins, et s’apaise franchement dès l’arrivée des règles.',
      },
      {
        heading: 'Soutien quotidien efficace',
        body: 'Un soutien-gorge bien ajusté sans compression excessive, une brassière douce la nuit lors des pics de sensibilité et parfois la réduction temporaire de la caféine soulagent nettement.',
      },
    ],
    scientificNotes:
      'Les mastodynies purement cycliques sont presque toujours bénignes ; toute douleur localisée persistante sur un seul sein, ou la perception d’une masse nouvelle ou d’une modification cutanée, nécessite un examen clinique.',
    keyTakeaways: [
      'La sensibilité mammaire bilatérale avant les règles est un effet hormonal normal.',
      'Elle diminue habituellement dès les premiers jours du flux menstruel.',
      'Une gêne localisée sur un seul point ou persistante hors cycle doit être examinée.',
    ],
    whenToConsult:
      'Consultez un médecin si la douleur reste localisée à un seul sein de manière permanente, ou si vous palpez une boule nouvelle, une rétraction cutanée ou un écoulement sanglant.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['owh_pms', 'nhs_pms', 'mlp_pms'],
  },
  {
    slug: 'hormones-et-libido-variations',
    categorySlug: 'hormones-corps',
    title: 'Variations naturelles du désir sexuel au fil du cycle',
    shortDescription:
      'Comprendre les facteurs hormonaux, relationnels et émotionnels qui modulent le désir.',
    introduction:
      'Il est parfaitement normal que le désir sexuel ne reste pas linéaire tout au long du mois. S’il répond aux hormones reproductives, il dépend tout autant du repos, de la sécurité émotionnelle et de l’absence de douleur.',
    sections: [
      {
        heading: 'Le pic fréquent autour de l’ovulation',
        body: 'À l’approche de l’ovulation, la combinaison d’œstrogènes élevés, d’une légère hausse de testostérone et d’une lubrification cervicale plus abondante s’associe souvent chez certaines personnes à un désir plus spontané.',
      },
      {
        heading: 'Pourquoi la phase lutéale ou menstruelle diffère',
        body: 'Sous l’effet de la fatigue prémenstruelle, du syndrome prémenstruel ou de crampes, le désir peut diminuer transitoirement. À l’inverse, certaines femmes ressentent un regain de désir pendant les règles grâce à la congestion pelvienne et l’absence de crainte de grossesse.',
      },
      {
        heading: 'Rôle des contraceptions et médicaments',
        body: 'Une contraception hormonale peut lisser les variations cycliques et parfois abaisser le désir chez certaines utilisatrices. Certains antidépresseurs agissent également sur la réponse sexuelle, ce qui peut être discuté pour ajustement.',
      },
    ],
    scientificNotes:
      'Les recherches soulignent que le désir féminin est largement « réactif » et contextuel autant que spontané : les hormones facilitent ou freinent un terrain déjà influencé par le bien-être global.',
    keyTakeaways: [
      'Les fluctuations du désir au fil du cycle sont physiologiques.',
      'Chaque femme vit un rythme propre, parfois plus marqué autour de l’ovulation.',
      'Une baisse durable et gênante peut être discutée avec un médecin (contraception, fatigue, douleur).',
    ],
    whenToConsult:
      'Consultez si une baisse de désir s’accompagne de sécheresse persistante, de douleurs pendant les rapports ou de détresse morale.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['owh_cycle', 'mlp_hormones', 'nhs_contraception'],
  },
  {
    slug: 'hormones-et-cerveau-neurotransmetteurs',
    categorySlug: 'hormones-corps',
    title: 'Sérotonine, GABA et modulation cérébrale par les hormones',
    shortDescription:
      'Comprendre comment œstrogènes et progestérone influencent nos neurotransmetteurs.',
    introduction:
      'Les variations d’humeur autour du cycle ne sont ni imaginaires ni une faiblesse psychologique : les hormones ovariennes franchissent la barrière hémato-encéphalique et dialoguent directement avec nos neurotransmetteurs.',
    sections: [
      {
        heading: 'Œstrogènes et système sérotoninergique',
        body: 'Les œstrogènes stimulent la synthèse de sérotonine et la sensibilité de certains de ses récepteurs. Leur chute rapide avant les règles ou en post-partum peut s’accompagner d’une baisse transitoire de l’humeur chez les personnes sensibles.',
      },
      {
        heading: 'Alloprégnanolone et récepteurs GABA-A',
        body: 'La progestérone est convertie en alloprégnanolone, un neurostéroïde qui module le GABA, principal messager apaisant du cerveau. Selon la sensibilité individuelle des récepteurs, cette modulation calme ou au contraire irrite.',
      },
      {
        heading: 'Une réactivité variable d’une personne à l’autre',
        body: 'Ce ne sont pas des taux « anormaux » d’hormones qui expliquent les symptômes émotionnels prémenstruels, mais une réponse neurobiologique différente aux variations normales du cycle.',
      },
    ],
    scientificNotes:
      'C’est cette interaction avec la sérotonine qui explique l’efficacité rapide des inhibiteurs sélectifs de la recapture de la sérotonine (ISRS) dans les formes sévères comme le TDPM.',
    keyTakeaways: [
      'Les hormones ovariennes agissent directement sur la sérotonine et le GABA cérébraux.',
      'Le ressenti émotionnel cyclique repose sur une base biologique réelle.',
      'Des approches ciblées existent lorsque l’impact psychologique devient lourd.',
    ],
    whenToConsult:
      'Parlez à un professionnel si la tristesse, l’anxiété ou l’irritabilité avant les règles perturbent vos relations, votre travail ou s’accompagnent d’idées noires.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_pms', 'acog_pms', 'who_mental_health'],
  },
  {
    slug: 'hormone-anti-mullerienne-amh',
    categorySlug: 'hormones-corps',
    title: 'Qu’est-ce que l’AMH et que mesure-t-elle vraiment ?',
    shortDescription:
      'Comprendre les limites et l’intérêt réel du dosage de l’hormone anti-müllérienne.',
    introduction:
      'De plus en plus souvent proposée ou recherchée en ligne, l’AMH suscite beaucoup d’interrogations et parfois d’angoisses injustifiées. Il est essentiel de savoir exactement ce que ce dosage indique — et ce qu’il ne prédit pas.',
    sections: [
      {
        heading: 'Un reflet quantitatif des petits follicules',
        body: 'L’hormone anti-müllérienne (AMH) est produite par les cellules entourant les petits follicules en croissance dans les ovaires. Son taux reflète le nombre de follicules disponibles à un instant donné (réserve ovarienne quantitative).',
      },
      {
        heading: 'Ce que l’AMH ne mesure pas',
        body: 'Une AMH basse ne signifie pas impossibilité de grossesse naturelle ni ménopause immédiate : elle ne mesure pas la qualité des ovocytes, qui dépend avant tout de l’âge. De même, une AMH très élevée peut se voir dans le SOPK sans garantir une ovulation régulière.',
      },
      {
        heading: 'Dans quels contextes les médecins la demandent',
        body: 'L’AMH est principalement utile pour adapter les doses lors d’une stimulation ovarienne en assistance médicale à la procréation (AMP) ou pour compléter un bilan de fertilité global.',
      },
    ],
    scientificNotes:
      'Les sociétés savantes rappellent que le dosage isolé d’AMH chez une femme jeune sans trouble du cycle ni projet d’AMP ne prédit pas de façon fiable ses chances de concevoir naturellement.',
    keyTakeaways: [
      'L’AMH estime la quantité de follicules mobilisables, pas leur qualité.',
      'Une AMH basse n’empêche pas nécessairement une grossesse spontanée.',
      'Ce dosage doit toujours être interprété par un médecin avec votre contexte clinique.',
    ],
    whenToConsult:
      'Discutez avec un gynécologue ou médecin spécialiste avant de faire doser votre AMH sans motif médical ou si un résultat vous inquiète.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_infertility', 'cdc_infertility', 'acog_pcos'],
  },
  {
    slug: 'dosages-hormonaux-quand-tester',
    categorySlug: 'hormones-corps',
    title: 'Bilans hormonaux sanguins : pourquoi le jour du cycle compte',
    shortDescription:
      'Savoir à quel moment réaliser FSH, œstradiol ou progestérone pour des résultats interprétables.',
    introduction:
      'Parce que les hormones sexuelles changent constamment d’un jour à l’autre du cycle, une prise de sang réalisée au mauvais moment peut donner un résultat trompeur. Respecter la fenêtre indiquée sur l’ordonnance est fondamental.',
    sections: [
      {
        heading: 'Début de cycle (J2 à J4) : bilan basal',
        body: 'FSH, LH, œstradiol et parfois testostérone sont classiquement prélevés entre le 2e et le 4e jour des règles. À ce stade, les ovaires sont au niveau de base, ce qui permet d’évaluer le dialogue initial avec l’hypophyse.',
      },
      {
        heading: 'Milieu de phase lutéale : confirmer l’ovulation',
        body: 'La progestérone est dosée environ 7 jours avant les règles attendues (souvent autour de J21 sur un cycle de 28 jours, ou plus tard si le cycle est long). Un taux élevé confirme qu’une ovulation a eu lieu.',
      },
      {
        heading: 'Dosages indépendants du jour du cycle',
        body: 'La TSH (thyroïde), l’AMH, la ferritine ou la prolactine (prélevée idéalement le matin au calme) peuvent en général être mesurées à n’importe quel moment, sauf précision contraire du laboratoire.',
      },
    ],
    scientificNotes:
      'Sous contraception hormonale combinée, les dosages d’œstradiol, FSH, LH et progestérone sont artificiellement abaissés par le traitement et ne reflètent pas le fonctionnement ovarien spontané.',
    keyTakeaways: [
      'FSH, LH et œstradiol s’interprètent selon le jour exact du prélèvement.',
      'La progestérone se dose idéalement 7 jours après l’ovulation supposée.',
      'Précisez toujours vos traitements hormonaux au laboratoire.',
    ],
    whenToConsult: null,
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_hormones', 'mlp_endocrine', 'nhs_infertility'],
  },
  {
    slug: 'perturbateurs-endocriniens-bases',
    categorySlug: 'hormones-corps',
    title: 'Environnement et système endocrinien : précautions raisonnables',
    shortDescription:
      'Réduire calmement l’exposition quotidienne aux perturbateurs endocriniens sans anxiété.',
    introduction:
      'Certaines substances chimiques présentes dans les plastiques, cosmétiques ou emballages peuvent imiter ou bloquer faiblement nos récepteurs hormonaux. Adopter quelques gestes simples permet de limiter l’exposition sans obsession.',
    sections: [
      {
        heading: 'Comment agissent ces substances',
        body: 'Les perturbateurs endocriniens (comme certains phtalates, bisphénols ou parabènes) peuvent interférer à faible dose avec les voies œstrogéniques, androgéniques ou thyroïdiennes, en particulier lors des périodes de vulnérabilité comme la grossesse.',
      },
      {
        heading: 'Gestes concrets à fort impact et faible contrainte',
        body: 'Éviter de réchauffer des aliments dans des contenants en plastique, privilégier le verre ou l’inox pour les boissons chaudes, aérer son logement chaque jour et choisir des cosmétiques sans parfum superflu réduisent sensiblement l’exposition.',
      },
      {
        heading: 'Garder une approche nuancée',
        body: 'Le corps dispose de mécanismes hépatiques et rénaux d’élimination. L’objectif est une réduction pragmatique des sources évitables, pas une crainte permanente de chaque objet du quotidien.',
      },
    ],
    scientificNotes:
      'La recherche toxicologique et épidémiologique progresse activement sur les effets cocktails à faible dose ; la prudence environnementale relève de la prévention raisonnable.',
    keyTakeaways: [
      'Ne pas chauffer d’aliments dans du plastique est l’un des gestes les plus efficaces.',
      'Aérer le logement limite les composés chimiques accumulés dans la poussière.',
      'Des choix simples au quotidien suffisent sans chercher une perfection irréaliste.',
    ],
    whenToConsult: null,
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_endocrine', 'mlp_hormones', 'owh_pregnancy'],
  },
];
