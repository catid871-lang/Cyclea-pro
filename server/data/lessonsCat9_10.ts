import type { SeedLesson } from './lessonSeedTypes.ts';

export const LESSONS_CAT_9_10: SeedLesson[] = [
  // =========================================================================
  // CATÉGORIE 9 : Grossesse et post-partum (20 leçons)
  // =========================================================================
  {
    slug: 'premiers-signes-grossesse-et-tests',
    categorySlug: 'grossesse-post-partum',
    title: 'Premiers signes de grossesse : retard, hCG et test urinaire fiable',
    shortDescription:
      'Savoir quand faire un test de grossesse pour éviter un faux négatif et confirmer sereinement.',
    introduction:
      'Fatigue soudaine, seins tendus ou petit retard de règles font parfois hésiter entre syndrome prémenstruel et début de grossesse. Seul le dosage de l’hormone hCG permet de trancher avec fiabilité.',
    sections: [
      {
        heading: 'Des symptômes précoces non spécifiques',
        body: 'Nausées matinales, sensibilité des seins, envies fréquentes d’uriner ou léger spotting d’implantation ressemblent beaucoup aux effets de la progestérone en fin de phase lutéale. Ils ne suffisent jamais à confirmer ou exclure une grossesse.',
      },
      {
        heading: 'Quand réaliser le test urinaire',
        body: 'L’hormone chorionique gonadotrope (hCG) apparaît après l’implantation embryonnaire. Faire le test dès le 1er jour de retard des règles (ou au moins 14 jours après un rapport à risque si les cycles sont irréguliers), idéalement avec les premières urines du matin, offre une fiabilité supérieure à 99 %.',
      },
      {
        heading: 'Que faire après un test positif',
        body: 'Prenez rendez-vous avec un médecin ou une sage-femme (si la grossesse est souhaitée, pour démarrer acide folique et suivi ; si vous hésitez ou ne souhaitez pas poursuivre, pour être accompagnée rapidement et en toute confidentialité).',
      },
    ],
    scientificNotes:
      'Un faux négatif survient surtout lorsque le test est effectué trop précocement avant que le taux urinaire de bêta-hCG atteigne le seuil de détection ; en cas de doute, répétez le test 48 à 72 heures plus tard.',
    keyTakeaways: [
      'Symptômes prémenstruels et début de grossesse se ressemblent beaucoup.',
      'Réalisez le test urinaire dès le premier jour de retard avec les urines du matin.',
      'Si un test négatif persiste sans retour des règles, retestez 3 jours après.',
    ],
    whenToConsult:
      'Consultez rapidement devant un test positif accompagné d’une douleur pelvienne d’un seul côté ou de saignements.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_pregnancy', 'owh_pregnancy', 'mlp_pregnancy'],
  },
  {
    slug: 'suivi-prenatal-etapes-cles',
    categorySlug: 'grossesse-post-partum',
    title: 'Suivi médical de grossesse : consultations, bilans et échographies',
    shortDescription:
      'Comprendre le rôle des rendez-vous réguliers pour protéger la santé de la mère et du fœtus.',
    introduction:
      'Qu’il soit assuré par une sage-femme, un médecin généraliste ou un gynécologue-obstétricien, le suivi prénatal régulier permet de dépister tôt les risques évitables et de préparer sereinement l’accouchement.',
    sections: [
      {
        heading: 'Suivi mensuel de la tension, des urines et de la croissance',
        body: 'À chaque visite, le praticien contrôle pression artérielle, bandelette urinaire (sucre et protéines), prise de poids adaptée et hauteur utérine ou rythme cardiaque fœtal.',
      },
      {
        heading: 'Bilans sanguins et échographies clés',
        body: 'Dès le premier trimestre, on vérifie groupe sanguin, sérologies (rubéole, toxoplasmose selon contexte, VIH, syphilis, hépatite B), glycémie et hémoglobine. Trois échographies principales (vers 12, 22 et 32 semaines d’aménorrhée) évaluent datation, morphologie et croissance.',
      },
      {
        heading: 'Vaccinations recommandées pendant la grossesse',
        body: 'La vaccination contre la coqueluche à chaque grossesse (généralement au 2e–3e trimestre), la grippe saisonnière et les recommandations vaccinales respiratoires en vigueur transfèrent des anticorps protecteurs précieux au nouveau-né.',
      },
    ],
    scientificNotes:
      'L’OMS souligne qu’un suivi prénatal précoce et continu réduit significativement les complications maternelles et néonatales évitables.',
    keyTakeaways: [
      'Prenez rendez-vous dès la confirmation de grossesse pour planifier le premier trimestre.',
      'Tension artérielle et analyse urinaire mensuelle préviennent les complications silencieuses.',
      'Signalez tout symptôme nouveau entre deux rendez-vous sans attendre.',
    ],
    whenToConsult:
      'Contactez votre maternité ou sage-femme entre deux visites en cas de fièvre, saignements, perte de liquide, maux de tête intenses ou baisse des mouvements fœtaux.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_pregnancy', 'owh_pregnancy', 'who_maternal'],
  },
  {
    slug: 'nausees-gravidiques-et-hyperemese',
    categorySlug: 'grossesse-post-partum',
    title: 'Nausées de grossesse vs hyperémèse gravidique : quand traiter',
    shortDescription:
      'Savoir soulager les nausées du premier trimestre et reconnaître une forme sévère déshydratante.',
    introduction:
      'Touchant près de 70 à 80 % des femmes enceintes entre la 6e et la 14e semaine, les nausées de grossesse restent généralement modérées. Lorsqu’elles empêchent toute alimentation ou hydratation, une prise en charge médicale est indispensable.',
    sections: [
      {
        heading: 'Mesures alimentaires pour les nausées modérées',
        body: 'Fractionner les repas en 5 ou 6 petites collations légères, manger un biscuit sec avant de se lever, éviter odeurs fortes ou aliments très gras et boire régulièrement par petites gorgées fraîches aide souvent à passer le cap.',
      },
      {
        heading: 'Traitements antiémétiques sûrs pendant la grossesse',
        body: 'Contrairement à une idée reçue, il n’est pas obligatoire de « souffrir sans rien prendre » : certains traitements validés pendant la grossesse (vitamine B6, doxylamine ou autres antiémétiques prescrits) soulagent efficacement.',
      },
      {
        heading: 'Reconnaître l’hyperémèse gravidique',
        body: 'Vomissements incoercibles plusieurs fois par jour, perte de poids supérieure à 5 %, urines rares très foncées, étourdissements et sécheresse buccale traduisent une déshydratation nécessitant réhydratation intraveineuse et soins rapides.',
      },
    ],
    scientificNotes:
      'Des travaux récents montrent l’implication majeure d’une hormone placentaire (GDF15) dans la sévérité des nausées gravidiques, confirmant leur base purement biologique.',
    keyTakeaways: [
      'Fractionner l’alimentation et s’hydrater par petites gorgées réduit les nausées modérées.',
      'Des traitements médicamenteux compatibles avec la grossesse existent.',
      'Incapacité à garder les liquides pendant 24 h ou perte de poids imposent une consultation rapide.',
    ],
    whenToConsult:
      'Consultez rapidement si vous vomissez tout liquide depuis plus de 12–24 heures, urinez peu/foncé, avez des vertiges ou perdez du poids.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_pregnancy', 'mlp_pregnancy', 'owh_pregnancy'],
  },
  {
    slug: 'fatigue-essoufflement-et-fer-grossesse',
    categorySlug: 'grossesse-post-partum',
    title: 'Fatigue et besoins en fer pendant la grossesse',
    shortDescription:
      'Comprendre l’augmentation du volume sanguin maternel et la prévention de l’anémie gravidique.',
    introduction:
      'Pendant la grossesse, le volume sanguin maternel augmente de près de 40 à 50 % pour irriguer le placenta et le fœtus. Cette adaptation majeure accroît fortement les besoins en fer et explique une part de la fatigue.',
    sections: [
      {
        heading: 'Fatigue physiologique vs anémie par carence en fer',
        body: 'La somnolence du premier trimestre s’explique surtout par la montée de progestérone et l’adaptation vasculaire. En revanche, une fatigue écrasante au 2e–3e trimestre avec pâleur, essoufflement rapide ou palpitations fait rechercher une anémie.',
      },
      {
        heading: 'Sources alimentaires et supplémentation encadrée',
        body: 'Viandes maigres, poissons bien cuits, œufs, lentilles et pois chiches associés à de la vitamine C (agrumes, poivron) optimisent l’absorption. Un bilan sanguin guide l’éventuelle prescription de fer oral (à prendre à distance du thé ou du calcium).',
      },
      {
        heading: 'Pourquoi corriger l’anémie avant l’accouchement',
        body: 'Arriver au terme avec de bonnes réserves en fer protège la mère face aux pertes sanguines physiologiques de la naissance et accélère la récupération post-partum.',
      },
    ],
    scientificNotes:
      'L’OMS classe l’anémie maternelle parmi les facteurs de risque importants de prématurité, de petit poids de naissance et de fatigue post-partum sévère.',
    keyTakeaways: [
      'Les besoins en fer augmentent fortement dès le deuxième trimestre.',
      'Associez le fer végétal à une source de vitamine C et évitez le thé pendant les repas.',
      'Ne prenez pas de fer sans bilan sanguin et avis prénatal.',
    ],
    whenToConsult:
      'Parlez à votre sage-femme ou médecin si vous ressentez un essoufflement marqué au moindre effort, des vertiges ou des palpitations fréquentes.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_anaemia', 'mlp_iron', 'nhs_pregnancy'],
  },
  {
    slug: 'saignements-debut-grossesse-orientation',
    categorySlug: 'grossesse-post-partum',
    title: 'Saignements en début de grossesse : consulter pour écarter une urgence',
    shortDescription:
      'Distinguer les saignements bénins fréquents des situations imposant une échographie rapide.',
    introduction:
      'Observer du sang au premier trimestre provoque toujours une vive inquiétude. Même si près de la moitié des grossesses avec léger saignement précoce évoluent normalement, tout saignement en cours de grossesse doit être évalué médicalement.',
    sections: [
      {
        heading: 'Causes possibles bénignes',
        body: 'Saignement d’implantation très léger tout au début, fragilité du col utérin très vascularisé après un rapport sexuel ou un examen, ou petit décollement trophoblastique qui se résorbe souvent avec du repos.',
      },
      {
        heading: 'Causes à vérifier rapidement par échographie',
        body: 'Menace ou début de fausse couche précoce, ou surtout grossesse extra-utérine (implantée hors de la cavité utérine, le plus souvent dans une trompe).',
      },
      {
        heading: 'Précaution particulière du groupe sanguin Rhésus négatif',
        body: 'Si votre groupe sanguin est Rhésus négatif (O-, A-, B-, AB-), tout saignement pendant la grossesse peut nécessiter une injection préventive d’immunoglobulines anti-D selon le terme.',
      },
    ],
    scientificNotes:
      'L’association dosage quantitatif de bêta-hCG + échographie pelvienne permet de localiser la grossesse dans l’utérus et d’écarter rapidement une grossesse extra-utérine.',
    keyTakeaways: [
      'Tout saignement pendant la grossesse justifie un contact médical.',
      'Un léger saignement n’implique pas forcément une fausse couche.',
      'Connaître votre groupe Rhésus est utile dès le début de grossesse.',
    ],
    whenToConsult:
      'Consultez immédiatement aux urgences en cas de saignements abondants, caillots, douleur vive d’un côté du bas-ventre, douleur à l’épaule ou malaise.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_pregnancy', 'mlp_pregnancy', 'mlp_bleeding'],
  },
  {
    slug: 'grossesse-extra-uterine-signes-alerte',
    categorySlug: 'grossesse-post-partum',
    title: 'Grossesse extra-utérine : reconnaître les signaux d’urgence vitale',
    shortDescription:
      'Connaître les symptômes précoces de l’implantation tubaire pour agir avant toute complication.',
    introduction:
      'Une grossesse extra-utérine (GEU) survient dans environ 1 à 2 % des grossesses lorsque l’œuf fécondé s’implante hors de l’utérus, généralement dans une trompe de Fallope. Dépistée tôt, elle se traite efficacement et en sécurité.',
    sections: [
      {
        heading: 'Pourquoi la GEU est une urgence',
        body: 'La trompe de Fallope n’est pas extensible comme l’utérus : en grandissant entre 5 et 8 semaines, l’embryon risque de rompre la paroi tubaire et de causer une hémorragie interne grave.',
      },
      {
        heading: 'La triade d’alerte classique',
        body: 'Retard de règles ou test de grossesse positif (même faiblement), douleur pelvienne localisée d’un seul côté (parfois ressentie vers le bas ou l’épaule droite/gauche en cas d’irritation du diaphragme par du sang), et petits saignements brunâtres (« couleur marc de café ») ou rouges.',
      },
      {
        heading: 'Facteurs de risque à signaler tôt',
        body: 'Antécédent de GEU, d’infection pelvienne (salpingite / chlamydia), de chirurgie tubaire, tabagisme ou grossesse survenue sous stérilet.',
      },
    ],
    scientificNotes:
      'Diagnostiquée précocement avant rupture, la grossesse extra-utérine peut souvent être traitée par méthotrexate (injection médicale ciblée) ou cœlioscopie conservatrice.',
    keyTakeaways: [
      'Test positif + douleur d’un seul côté + saignements brunâtres = urgences sans délai.',
      'Une douleur soudaine dans l’épaule ou un malaise évoque une hémorragie interne.',
      'Informez tôt votre médecin si vous avez un antécédent de salpingite ou un DIU avec retard de règles.',
    ],
    whenToConsult:
      'Appelez les secours ou rendez-vous aux urgences immédiatement devant toute douleur pelvienne unilatérale, malaise ou vertiges avec test positif ou retard de règles.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_pregnancy', 'nhs_pelvic_pain', 'mlp_pregnancy'],
  },
  {
    slug: 'hypertension-et-preeclampsie-signes',
    categorySlug: 'grossesse-post-partum',
    title: 'Tension artérielle et prééclampsie : signes à connaître en 2e moitié de grossesse',
    shortDescription:
      'Repérer maux de tête, troubles visuels et barre épigastrique après 20 semaines.',
    introduction:
      'Apparaissant le plus souvent après 20 semaines d’aménorrhée (et parfois jusqu’en post-partum précoce), la prééclampsie associe une hypertension artérielle et un dysfonctionnement placentaire ou rénal (protéines dans les urines).',
    sections: [
      {
        heading: 'Pourquoi le dépistage mensuel de tension et urines est crucial',
        body: 'Au tout début, la prééclampsie peut être silencieuse : seule la prise de tension artérielle et la bandelette urinaire lors des consultations prénatales la détectent précocement.',
      },
      {
        heading: 'Les signes d’alarme à connaître soi-même',
        body: 'Maux de tête violents et inhabituels ne cédant pas au repos, troubles visuels (« mouches volantes », flashs lumineux, vision floue), douleur en barre sous les côtes à droite (épigastrique), nausées soudaines au 3e trimestre ou gonflement brutal du visage et des mains.',
      },
      {
        heading: 'Prévention ciblée si facteur de risque',
        body: 'Chez les femmes ayant un antécédent de prééclampsie ou certains facteurs de risque (hypertension chronique, maladie rénale, grossesse gémellaire), une prescription précoce d’aspirine à faible dose dès la fin du 1er trimestre réduit le risque.',
      },
    ],
    scientificNotes:
      'La surveillance étroite se poursuit dans les semaines suivant l’accouchement, car environ un tiers des cas de prééclampsie ou d’hypertension sévère se manifestent ou s’aggravent en post-partum.',
    keyTakeaways: [
      'Ne manquez jamais vos contrôles mensuels de tension artérielle et d’urines.',
      'Maux de tête intenses, points lumineux devant les yeux ou douleur sous les côtes à droite = urgences maternité.',
      'Restez vigilante aussi durant les premiers jours après l’accouchement.',
    ],
    whenToConsult:
      'Consultez immédiatement à la maternité si vous présentez maux de tête sévères, troubles visuels, douleur haute abdominale ou gonflement soudain du visage.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_maternal', 'nhs_pregnancy', 'owh_pregnancy'],
  },
  {
    slug: 'diabete-gestationnel-depistage-equilibre',
    categorySlug: 'grossesse-post-partum',
    title: 'Diabète gestationnel : comprendre le dépistage et l’équilibre glycémique',
    shortDescription:
      'Savoir comment une adaptation alimentaire et un suivi simple protègent mère et bébé.',
    introduction:
      'Le diabète gestationnel est une intolérance transitoire au sucre qui apparaît durant la grossesse, sous l’effet d’hormones placentaires rendant l’organisme moins sensible à l’insuline. Bien suivi, il permet une grossesse tout à fait sereine.',
    sections: [
      {
        heading: 'Pourquoi et quand le dépiste-t-on',
        body: 'Un test glycémique (glycémie à jeun tôt puis hyperglycémie provoquée par voie orale vers 24–28 semaines selon facteurs de risque) vérifie la tolérance au glucose.',
      },
      {
        heading: 'Mesures alimentaires efficaces en première ligne',
        body: 'Dans la majorité des cas, fractionner les repas, privilégier les glucides complexes à index glycémique bas (légumineuses, céréales complètes, légumes) associés à des fibres et protéines, et marcher 15–20 minutes après les repas suffisent à équilibrer les glycémies.',
      },
      {
        heading: 'Suivi glycémique et contrôle après l’accouchement',
        body: 'Si les mesures alimentaires ne suffisent pas, l’insuline (sans danger pour le bébé, car elle ne passe pas le placenta) protège la croissance fœtale. Le diabète disparaît presque toujours à la naissance, mais nécessite un contrôle glycémique quelques mois après puis régulièrement au long cours.',
      },
    ],
    scientificNotes:
      'Un diabète gestationnel contrôlé réduit nettement les risques de macrosomie fœtale (bébé de poids élevé), de césarienne et d’hypoglycémie néonatale.',
    keyTakeaways: [
      'Le diabète gestationnel vient des hormones placentaires, pas d’une « faute » alimentaire.',
      'Alimentation équilibrée et marche douce suffisent souvent à normaliser les taux.',
      'N’oubliez pas le dépistage glycémique de contrôle 2 à 3 mois après la naissance.',
    ],
    whenToConsult:
      'Suivez attentivement le protocole d’autosurveillance glycémique proposé par votre maternité ou diabétologue.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_pregnancy', 'owh_pregnancy', 'mlp_pregnancy'],
  },
  {
    slug: 'sante-mentale-pendant-grossesse',
    categorySlug: 'grossesse-post-partum',
    title: 'Anxiété et moral pendant la grossesse : en parler sans tabou',
    shortDescription:
      'Reconnaître les troubles anxieux ou dépressifs prénatals qui touchent plus d’une future mère sur dix.',
    introduction:
      'On attend souvent de la grossesse qu’elle ne soit que joie et plénitude. Pourtant, bouleversements hormonaux, inquiétudes pour le bébé et fatigue rendent près de 10 à 15 % des femmes enceintes vulnérables à une anxiété ou dépression prénatale.',
    sections: [
      {
        heading: 'Des signes fréquents souvent tus par culpabilité',
        body: 'Tristesse persistante, perte de plaisir, insomnies anxieuses malgré la fatigue, ruminations constantes, crise de panique ou sentiment d’incapacité à se projeter méritent une écoute bienveillante sans aucun jugement.',
      },
      {
        heading: 'Pourquoi se faire accompagner avant la naissance',
        body: 'Soigner une fragilité psychique pendant la grossesse réduit fortement le risque de dépression du post-partum et soutient le lien précoce avec le bébé.',
      },
      {
        heading: 'Solutions thérapeutiques adaptées',
        body: 'Psychothérapies de soutien ou TCC, groupes de parole périnatals et, si nécessaire dans les formes modérées à sévères, certains traitements médicamenteux compatibles avec la grossesse discutés avec un spécialiste.',
      },
    ],
    scientificNotes:
      'Les sociétés d’obstétrique (ACOG, NHS) recommandent un dépistage systématique du bien-être psychique dès les visites prénatales et au post-partum.',
    keyTakeaways: [
      'Il est fréquent et légitime de ne pas ressentir que de l’euphorie pendant la grossesse.',
      'Parlez tôt de votre anxiété ou tristesse à votre sage-femme ou médecin.',
      'Soutien psychologique et traitements sûrs peuvent être adaptés pendant la grossesse.',
    ],
    whenToConsult:
      'Consultez rapidement votre sage-femme ou médecin si la détresse morale dure plus de 2 semaines, et immédiatement en urgence en cas d’idées noires.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['cdc_depression', 'acog_postpartum_dep', 'owh_postpartum_dep'],
  },
  {
    slug: 'mouvements-foetaux-surveillance',
    categorySlug: 'grossesse-post-partum',
    title: 'Mouvements du bébé : pourquoi une diminution nette doit faire consulter',
    shortDescription:
      'Connaître la vigilance simple autour des mouvements actifs fœtaux au 3e trimestre.',
    introduction:
      'À partir de 20–24 semaines, sentir le bébé bouger devient un repère quotidien rassurant. À mesure que la grossesse avance, l’amplitude des mouvements change (moins d’espace), mais leur fréquence ne doit jamais chuter brutalement.',
    sections: [
      {
        heading: 'Un mythe dangereux : « le bébé bouge moins avant d’accoucher »',
        body: 'Faux : un bébé en bonne santé continue de bouger activement jusqu’au jour de l’accouchement ! S’il a ses phases de sommeil de 20 à 40 minutes, vous devez continuer à percevoir son rythme habituel chaque jour.',
      },
      {
        heading: 'Comment vérifier en cas de doute',
        body: 'Allongez-vous au calme sur le côté gauche pendant une heure en posant la main sur le ventre. Si vous sentez nettement moins de mouvements que d’habitude ou aucun mouvement, n’attendez pas le lendemain.',
      },
      {
        heading: 'Aller directement à la maternité pour un contrôle',
        body: 'Les sages-femmes préfèrent mille fois vous rassurer après un enregistrement du rythme cardiaque fœtal (monitoring) normal que de vous voir attendre par peur de déranger.',
      },
    ],
    scientificNotes:
      'La diminution marquée des mouvements fœtaux perçus est un signe clinique important qui permet par un simple monitoring rapide de vérifier le bien-être fœtal.',
    keyTakeaways: [
      'Un bébé continue à bouger régulièrement jusqu’au jour de la naissance.',
      'Ne croyez pas au mythe qu’il manque de place et arrête de bouger en fin de grossesse.',
      'En cas de baisse nette des mouvements ressentis, appelez la maternité le jour même.',
    ],
    whenToConsult:
      'Contactez immédiatement la maternité si vous notez une diminution importante ou un arrêt des mouvements habituels de votre bébé.',
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_pregnancy', 'owh_pregnancy', 'mlp_pregnancy'],
  },
  {
    slug: 'signes-de-travail-vs-faux-travail',
    categorySlug: 'grossesse-post-partum',
    title: 'Contractions : distinguer travail réel, Braxton-Hicks et alerte prématurée',
    shortDescription:
      'Savoir quand partir à la maternité et reconnaître les contractions physiologiques de préparation.',
    introduction:
      'En deuxième moitié de grossesse, l’utérus s’entraîne parfois par de brefs durcissements indolores. Apprendre à les distinguer des vraies contractions de travail évite bien des allers-retours ou retards.',
    sections: [
      {
        heading: 'Contractions de Braxton-Hicks (préparation)',
        body: 'Elles sont irrégulières, durent moins d’une minute, ne deviennent pas de plus en plus rapprochées ni douloureuses, et s’estompent généralement avec le repos, un verre d’eau ou un bain tiède.',
      },
      {
        heading: 'Vrai travail à terme (≥ 37 semaines)',
        body: 'Les contractions deviennent régulières, gagnent progressivement en intensité et en durée (~45 à 60 secondes), et se rapprochent toutes les 5 minutes pendant au moins 1 à 2 heures (plus vite pour un deuxième bébé). La perte des eaux impose également de contacter la maternité même sans contraction.',
      },
      {
        heading: 'Avant 37 semaines : vigilance prématurité',
        body: 'Avant le terme, plus de 10 contractions douloureuses ou régulières par jour, une pesanteur basse nouvelle, des pertes liquides ou sanglantes nécessitent un contrôle rapide à la maternité.',
      },
    ],
    scientificNotes:
      'La rupture franche ou fissuration de la poche des eaux expose à un risque infectieux ascendant si le travail ne démarre pas, motivant une évaluation obstétricale rapide.',
    keyTakeaways: [
      'Les vraies contractions de travail s’intensifient, se régularisent et ne cèdent pas au repos.',
      'Perte des eaux claire ou teintée = appel et départ vers la maternité.',
      'Avant 37 semaines, toute contraction régulière douloureuse doit être vérifiée.',
    ],
    whenToConsult:
      'Appelez votre maternité en cas de perte des eaux, saignements, contractions régulières douloureuses ou contractions avant 37 semaines.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_pregnancy', 'mlp_pregnancy', 'owh_pregnancy'],
  },
  {
    slug: 'post-partum-immediat-lochies-uterus',
    categorySlug: 'grossesse-post-partum',
    title: 'Premières semaines après l’accouchement : lochies et récupération utérine',
    shortDescription:
      'Comprendre l’involution de l’utérus, les tranchées et l’évolution normale des pertes postnatales.',
    introduction:
      'Après la naissance, l’utérus passe en quelques semaines de la taille d’un melon à celle d’une poire. Ce processus physiologique s’accompagne de crampes et d’un écoulement progressif appelé lochies.',
    sections: [
      {
        heading: 'Tranchées et involution utérine',
        body: 'Des contractions utérines (souvent plus sensibles dès le deuxième enfant ou pendant les tétées sous l’effet de l’ocytocine) resserrent les vaisseaux de la zone placentaire pour limiter le saignement.',
      },
      {
        heading: 'Évolution normale des lochies sur 3 à 6 semaines',
        body: 'Rouge vif les premiers jours (comme des règles abondantes), elles deviennent rosées puis brunâtres vers la 2e semaine, puis blanc-jaunâtre avant de s’arrêter. Utilisez exclusivement des serviettes externes (jamais de tampon ni coupe durant cette phase) pour éviter toute infection.',
      },
      {
        heading: 'Signaux d’infection ou d’hémorragie tardive',
        body: 'Un retour brutal de sang rouge abondant saturant une grande serviette en moins d’une heure, des caillots énormes, une fièvre > 38 °C, une douleur utérine croissante ou des lochies à odeur fétide doivent faire consulter immédiatement.',
      },
    ],
    scientificNotes:
      'L’hémorragie du post-partum secondaire et l’endométrite restent des complications à dépister durant tout le premier mois suivant l’accouchement.',
    keyTakeaways: [
      'N’utilisez pas de tampons ni de coupe menstruelle durant les lochies.',
      'Les pertes doivent diminuer et s’éclaircir progressivement sur plusieurs semaines.',
      'Fièvre, odeur nauséabonde ou reprise d’un saignement massif = urgence.',
    ],
    whenToConsult:
      'Consultez en urgence en cas de fièvre post-partum, perte de sang très abondante, caillots volumineux ou douleurs pelviennes s’aggravant.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_postnatal', 'mlp_postpartum', 'who_maternal'],
  },
  {
    slug: 'perinee-cicatrisation-et-reeducation',
    categorySlug: 'grossesse-post-partum',
    title: 'Périnée, épisiotomie ou déchirure, et rééducation postnatale',
    shortDescription:
      'Prendre soin de la cicatrisation périnéale et retrouver confort musculaire et contrôle urinaire.',
    introduction:
      'Même après un accouchement sans cicatrice visible, le plancher pelvien a soutenu le poids de la grossesse puis s’est étiré au passage du bébé. Des soins doux précoces puis une rééducation adaptée préviennent les fuites et douleurs durables.',
    sections: [
      {
        heading: 'Premiers jours : confort et cicatrisation des points',
        body: 'Douchez doucement à l’eau tiède après les passages aux toilettes (en utilisant une petite bouteille d’eau tiède si uriner pique), séchez par tapotement propre, appliquez du froid enveloppé brièvement en cas d’œdème et évitez la constipation avec hydratation et fibres.',
      },
      {
        heading: 'À quoi sert la rééducation périnéale (souvent dès 6–8 semaines)',
        body: 'Réalisée avec une sage-femme ou un kinésithérapeute, elle évalue le tonus et d’éventuelles zones cicatricielles douloureuses avant de remuscler en douceur périnée et sangle abdominale profonde — jamais de grands « crunchs » abdominaux avant contrôle périnéal !',
      },
      {
        heading: 'Fuites urinaires ou de gaz : pas une fatalité',
        body: 'Une petite fuite à la toux ou au rire au tout début est fréquente mais ne doit pas rester définitive : la rééducation corrige la majorité des incontinences d’effort.',
      },
    ],
    scientificNotes:
      'Les exercices doux de contraction périnéale (Kegel), démarrés progressivement après disparition de la douleur aiguë puis guidés par un professionnel, réduisent nettement le risque d’incontinence à 1 an.',
    keyTakeaways: [
      'Préférez le rinçage à l’eau tiède et le séchage doux pour apaiser le périnée.',
      'Évitez les exercices abdominaux poussant vers le bas avant votre rééducation périnéale.',
      'Des douleurs sur une cicatrice ou des fuites persistantes doivent être signalées.',
    ],
    whenToConsult:
      'Consultez si une cicatrice périnéale devient très rouge, suintante, chaude, se rouvre ou s’accompagne de fièvre ou douleur croissante.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_postnatal', 'mlp_postpartum', 'owh_pregnancy'],
  },
  {
    slug: 'recuperation-apres-cesarienne',
    categorySlug: 'grossesse-post-partum',
    title: 'Après une césarienne : cicatrisation, douleur et reprise progressive',
    shortDescription:
      'Respecter les délais d’une vraie chirurgie abdominale tout en prévenant phlébite et douleurs.',
    introduction:
      'La césarienne est une intervention chirurgicale majeure qui permet de mettre au monde son enfant en sécurité mais demande du temps de cicatrisation. Savoir doser mobilisation douce et repos évite complications et surmenage.',
    sections: [
      {
        heading: 'Bouger tôt en douceur pour prévenir les phlébites',
        body: 'Dès les premières 24 heures avec le soutien de l’équipe et des antalgiques compatibles avec l’allaitement, se lever brièvement et marcher dans la chambre réduit le risque de caillot veineux et relance le transit.',
      },
      {
        heading: 'Protéger la cicatrice les 6 premières semaines',
        body: 'Gardez la cicatrice propre et sèche, portez des culottes taille haute souples ne frottant pas sur la ligne d’incision, et évitez de soulever plus lourd que votre bébé durant les 4 à 6 premières semaines.',
      },
      {
        heading: 'Signes infectieux ou thrombotiques à surveiller',
        body: 'Rougeur qui s’étend, écoulement purulent ou ouverture de la plaie, fièvre, douleur/gonflement d’un mollet ou essoufflement doivent amener à consulter sans attendre.',
      },
    ],
    scientificNotes:
      'Une insensibilité partielle ou de petits tiraillements autour de la cicatrice sont fréquents plusieurs mois en raison des petits nerfs cutanés sectionnés puis en régénération.',
    keyTakeaways: [
      'Prenez régulièrement les antalgiques prescrits : ils sont choisis compatibles si vous allaitez.',
      'Évitez le port de charges plus lourdes que votre bébé les 6 premières semaines.',
      'Surveillez tout signe local sur la cicatrice ou douleur dans un mollet.',
    ],
    whenToConsult:
      'Consultez en urgence en cas de fièvre, cicatrice rouge/chaude/suintante, mollet gonflé et douloureux ou essoufflement brutal.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_postnatal', 'mlp_postpartum', 'who_maternal'],
  },
  {
    slug: 'baby-blues-vs-depression-post-partum',
    categorySlug: 'grossesse-post-partum',
    title: 'Baby-blues ou dépression du post-partum : faire la différence',
    shortDescription:
      'Distinguer l’émotivité transitoire de la première semaine d’une vraie dépression périnatale.',
    introduction:
      'Pleurer sans raison apparente le 3e jour après l’accouchement est presque banal. Mais lorsque le découragement ou la tristesse s’installent au-delà de deux semaines ou apparaissent des mois après, il peut s’agir d’une dépression du post-partum.',
    sections: [
      {
        heading: 'Le baby-blues : normal, bref et résolutif',
        body: 'Déclenché par la chute vertigineuse des hormones placentaires vers J3–J5 et le manque de sommeil, le baby-blues touche 50 à 80 % des jeunes mères. Il mêle larmes faciles, irritabilité et émotivité, puis disparaît spontanément en quelques jours à moins de 2 semaines.',
      },
      {
        heading: 'La dépression du post-partum : durable et traitable',
        body: 'Touchant environ 1 mère sur 7 à 1 sur 8 dans l’année suivant la naissance, elle se manifeste par tristesse persistante, perte de plaisir, culpabilité écrasante (« je suis une mauvaise mère »), insomnie même quand bébé dort ou difficulté à créer le lien.',
      },
      {
        heading: 'Soutien sans jugement ni stigmatisation',
        body: 'Des psychothérapies, groupes de soutien et médicaments compatibles avec l’allaitement permettent une guérison complète. Personne ne doit rester isolée dans cette souffrance.',
      },
    ],
    scientificNotes:
      'Le dépistage systématique (souvent par l’échelle d’Édimbourg EPDS lors de la visite postnatale) améliore nettement la détection précoce des dépressions périnatales.',
    keyTakeaways: [
      'Le baby-blues dure moins de 15 jours et s’apaise avec du repos et du soutien.',
      'Au-delà de 2 semaines de tristesse ou d’angoisse intense, demandez de l’aide médicale.',
      'Des soins efficaces et compatibles avec l’allaitement existent.',
    ],
    whenToConsult:
      'Consultez rapidement si les symptômes durent plus de 2 semaines, et en urgence immédiate si apparaissent des idées noires ou des peurs envahissantes de faire du mal.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_postnatal_dep', 'acog_postpartum_dep', 'mlp_postpartum_dep'],
  },
  {
    slug: 'anxiete-post-partum-et-epuisement',
    categorySlug: 'grossesse-post-partum',
    title: 'Anxiété postnatale et charge mentale : quand demander de l’aide',
    shortDescription:
      'Reconnaître l’hypervigilance épuisante ou les pensées intrusives fréquentes après la naissance.',
    introduction:
      'On connaît la tristesse postnatale, mais on parle moins de l’anxiété du post-partum. Beaucoup de jeunes parents vivent pourtant une tension permanente, l’incapacité de dormir par peur pour le bébé ou des pensées intrusives effrayantes.',
    sections: [
      {
        heading: 'Au-delà de la sollicitude normale de jeune parent',
        body: 'Vérifier la respiration du bébé ou douter un peu est normal. En revanche, vérifier toutes les dix minutes toute la nuit, avoir des palpitations, des crises d’angoisse ou être incapable de confier le bébé même 30 minutes à son autre parent signale une anxiété postnatale.',
      },
      {
        heading: 'Comprendre les pensées intrusives sans paniquer',
        body: 'Des images ou pensées brusques de scénario catastrophe (obsessions phobiques postnatales) touchent fréquemment des parents anxieux qui n’ont aucune envie d’agir : les évoquer avec un professionnel soulage énormément et confirme leur nature anxieuse.',
      },
      {
        heading: 'Relais concret et accompagnement',
        body: 'Protéger au moins un bloc continu de 4 à 5 heures de sommeil grâce au relais du co-parent ou d’un proche et consulter un professionnel formé en périnatalité rompt le cercle d’épuisement.',
      },
    ],
    scientificNotes:
      'L’anxiété périnatale est au moins aussi fréquente que la dépression post-partum et répond très bien aux approches cognitivo-comportementales et à l’aménagement du sommeil.',
    keyTakeaways: [
      'L’anxiété postnatale peut se manifester sans tristesse, par agitation ou peur constante.',
      'Oser dire ses peurs à sa sage-femme ou son médecin enlève un immense poids.',
      'Le sommeil fragmenté chronique alimente directement l’anxiété : organisez des relais.',
    ],
    whenToConsult:
      'Consultez si l’anxiété vous empêche de dormir lorsque le bébé dort, provoque des attaques de panique ou entraîne une détresse quotidienne.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['cdc_depression', 'owh_postpartum_dep', 'acog_postpartum_dep'],
  },
  {
    slug: 'allaitement-demarrage-et-signes-efficacite',
    categorySlug: 'grossesse-post-partum',
    title: 'Allaitement maternel : mise en route et repères de bonne tétée',
    shortDescription:
      'Connaître les signes simples montrant que le bébé tète efficacement et reçoit assez de lait.',
    introduction:
      'Les premiers jours d’allaitement soulèvent presque toujours des questions : « Est-ce que j’ai assez de lait ? Est-ce qu’il prend bien ? » Quelques indicateurs objectifs simples permettent de vérifier au jour le jour que tout roule.',
    sections: [
      {
        heading: 'Colostrum des premiers jours puis montée laiteuse',
        body: 'Les deux à trois premiers jours, le colostrum jaune doré suffit amplement en toutes petites gorgées très concentrées à l’estomac minuscule du nouveau-né. La montée de lait survient généralement entre le 2e et le 5e jour.',
      },
      {
        heading: 'Les 3 repères objectifs d’une bonne hydratation',
        body: 'Après la montée de lait : au moins 5 à 6 couches bien mouillées d’urine claire par 24 h, des selles régulières jaune d’or les premières semaines, et une reprise du poids de naissance vers J10–J14.',
      },
      {
        heading: 'Une bonne prise du sein ne doit pas faire mal durablement',
        body: 'Un léger picotement les 20 premières secondes d’aspiration arrive au tout début, mais une douleur vive pendant toute la tétée signale presque toujours une position ou prise de bouche à corriger avec une conseillère ou sage-femme.',
      },
    ],
    scientificNotes:
      'L’OMS recommande l’allaitement maternel exclusif durant les 6 premiers mois lorsque la mère le souhaite et le peut, tout en rappelant l’importance d’un accompagnement bienveillant quel que soit le choix final.',
    keyTakeaways: [
      'Allaitement à l’éveil (souvent 8–12 tétées/24 h au début) stimule naturellement la production.',
      'Couches mouillées et courbe de poids sont les meilleurs indicateurs concrets.',
      'Une douleur persistante pendant la tétée mérite une observation rapide de la prise du sein.',
    ],
    whenToConsult:
      'Consultez rapidement un pédiatre, une sage-femme ou un consultant en lactation si bébé mouille peu ses couches, dort trop sans réclamer ou si vos mamelons blessent.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_breastfeeding', 'nhs_breastfeeding', 'cdc_breastfeeding'],
  },
  {
    slug: 'engorgement-crevasses-mastite',
    categorySlug: 'grossesse-post-partum',
    title: 'Seins douloureux en allaitement : engorgement, crevasses et mastite',
    shortDescription:
      'Savoir soulager l’engorgement et repérer à temps une mastite inflammatoire ou infectieuse.',
    introduction:
      'Seins tendus, mamelons fissurés ou plaque rouge douloureuse avec frissons sont des incidents fréquents mais traitables de l’allaitement. Agir dès les premiers signes évite l’abcès et préserve la poursuite de l’allaitement si vous le souhaitez.',
    sections: [
      {
        heading: 'Engorgement vs mastite',
        body: 'L’engorgement touche souvent les deux seins tendus et lourds lors de la montée de lait : chaleur douce avant tétée, expression douce si besoin pour assouplir l’aréole et tétées fréquentes soulagent vite. La mastite touche généralement un seul sein : zone rouge, chaude, dure, très douloureuse, accompagnée de fièvre ou syndrome grippal.',
      },
      {
        heading: 'Prise en charge moderne de la mastite',
        body: 'Sauf avis médical contraire, on n’arrête pas brutalement d’allaiter du côté atteint (la stase lactée aggrave l’inflammation) : poursuivez les tétées physiologiques sans sur-stimuler excessivement, appliquez du froid doux entre les tétées et reposez-vous. Si la fièvre persiste > 24 h, un antibiotique compatible est prescrit.',
      },
      {
        heading: 'Soigner les crevasses',
        body: 'Corriger la prise asymétrique du sein est le vrai traitement des crevasses, complété par une goutte de lait maternel étalée ou de lanoline/soin cicatrisant adapté.',
      },
    ],
    scientificNotes:
      'Les protocoles actuels (Academy of Breastfeeding Medicine) recommandent le repos, le froid doux anti-inflammatoire et les antalgiques compatibles plutôt que les massages profonds agressifs ou le vidage excessif au tire-lait.',
    keyTakeaways: [
      'Zone rouge chaude sur un sein + fièvre = suspecter une mastite.',
      'Continuez les tétées douces du côté atteint plutôt que d’interrompre brutalement.',
      'Si fièvre > 24 h ou aggravation rapide, consultez pour antibiotiques compatibles.',
    ],
    whenToConsult:
      'Consultez dans les 24 heures devant fièvre > 38 °C, frissons et zone rouge douloureuse du sein, ou si apparaît une boule fluctuante persistante.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_breastfeeding', 'mlp_breastfeeding', 'cdc_breastfeeding'],
  },
  {
    slug: 'visite-postnatale-6-semaines',
    categorySlug: 'grossesse-post-partum',
    title: 'La consultation postnatale des 6–8 semaines : un bilan essentiel',
    shortDescription:
      'Ne pas oublier ce rendez-vous centré sur votre propre récupération physique et psychique.',
    introduction:
      'Toute l’attention se porte souvent sur le nourrisson pendant les premières semaines, faisant parfois oublier la santé maternelle. La visite postnatale des 6 à 8 semaines est pourtant un rendez-vous clé pour vous.',
    sections: [
      {
        heading: 'Bilan physique complet',
        body: 'Le médecin ou la sage-femme vérifie la cicatrisation périnéale ou de césarienne, l’involution utérine, la tension artérielle (surtout en cas d’hypertension gravidique), l’absence d’anémie et l’état du périnée.',
      },
      {
        heading: 'Prescription de rééducation, contraception et dépistages',
        body: 'C’est le moment idéal pour lancer la rééducation périnéale, ajuster la contraception (ou poser un stérilet), contrôler la glycémie si diabète gestationnel et mettre à jour le frottis si nécessaire.',
      },
      {
        heading: 'Temps d’écoute sur votre vécu et votre moral',
        body: 'Exprimer votre ressenti de l’accouchement, votre niveau de fatigue ou d’anxiété permet d’orienter vers un soutien adapté avant l’épuisement.',
      },
    ],
    scientificNotes:
      'Une grande proportion de la morbidité maternelle évitable survient dans les 6 à 12 semaines suivant l’accouchement, justifiant ce bilan systématique.',
    keyTakeaways: [
      'Cette visite est dédiée à votre santé, pas uniquement à celle du bébé.',
      'Profitez-en pour aborder contraception, périnée, cicatrices, moral et douleurs.',
      'Préparez deux ou trois questions à l’avance sur votre téléphone.',
    ],
    whenToConsult:
      'N’attendez pas les 6 semaines si une complication physique ou psychologique survient plus tôt.',
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_postnatal', 'mlp_postpartum', 'who_maternal'],
  },
  {
    slug: 'reprise-sexualite-et-cycle-post-partum',
    categorySlug: 'grossesse-post-partum',
    title: 'Reprise du cycle, contraception et sexualité après une naissance',
    shortDescription:
      'Respecter son propre rythme sans pression et anticiper la sécheresse vaginale fréquente.',
    introduction:
      'Entre fatigue intense, bouleversements corporels et soins au bébé, la reprise de la sexualité après un accouchement prend souvent plus de temps que les « six semaines théoriques » parfois citées. Chaque couple avance à son rythme.',
    sections: [
      {
        heading: 'Sécheresse vaginale fréquente, surtout si allaitement',
        body: 'Sous l’effet de la prolactine qui maintient des œstrogènes bas, la muqueuse vaginale pendant l’allaitement est temporairement fine et sèche comme en ménopause : un bon lubrifiant à base d’eau ou de silicone (voire un hydratant vaginal) change radicalement le confort.',
      },
      {
        heading: 'Ne jamais forcer en cas de douleur',
        body: 'Si une cicatrice tire ou que l’entrée vaginale brûle, stoppez la pénétration et parlez-en à votre sage-femme : quelques séances de rééducation ou massage cicatriciel résolvent souvent le problème.',
      },
      {
        heading: 'Protéger contre une grossesse rapprochée non voulue',
        body: 'Dès la reprise des rapports, une contraception fiable évite une grossesse surprise dès la première ovulation avant même le retour de couches.',
      },
    ],
    scientificNotes:
      'Les études montrent qu’un grand nombre de femmes mettent plutôt 3 à 6 mois (parfois plus) avant de retrouver une sexualité confortable après l’accouchement.',
    keyTakeaways: [
      'Il n’existe aucune date obligatoire pour reprendre les rapports : écoutez votre désir et votre corps.',
      'L’allaitement entraîne une sécheresse vaginale transitoire banale ; utilisez du lubrifiant.',
      'Prévoyez une contraception dès la reprise des rapports même sans retour de règles.',
    ],
    whenToConsult:
      'Consultez votre sage-femme ou gynécologue si des douleurs persistent lors des tentatives de pénétration au-delà de 3 mois post-partum.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_postnatal', 'mlp_postpartum', 'nhs_contraception'],
  },

  // =========================================================================
  // CATÉGORIE 10 : Ménopause et changements hormonaux (20 leçons)
  // =========================================================================
  {
    slug: 'perimenopause-premiers-signes-hormonaux',
    categorySlug: 'menopause-hormones',
    title: 'Périménopause : pourquoi les cycles deviennent imprévisibles vers 45 ans',
    shortDescription:
      'Comprendre cette phase de montagnes russes hormonales précédant l’arrêt définitif des règles.',
    introduction:
      'La ménopause ne survient pas du jour au lendemain : elle est précédée par une transition de 2 à 8 ans appelée périménopause, marquée par des fluctuations hormonales parfois déroutantes bien que physiologiques.',
    sections: [
      {
        heading: 'Cycles d’abord raccourcis puis allongés',
        body: 'Au début de la périménopause, les ovaires répondent par des pics parfois très élevés d’œstradiol mais ovulent moins régulièrement (moins de progestérone). Les cycles se raccourcissent souvent (23–25 jours) avec des règles abondantes, avant de s’espacer sur 45–90 jours.',
      },
      {
        heading: 'Symptômes fréquents même avec des règles encore présentes',
        body: 'Bouffées de chaleur, réveils nocturnes, tension mammaire marquée, migraines, irritabilité ou sécheresse peuvent commencer bien avant l’arrêt complet des règles.',
      },
      {
        heading: 'Pourquoi les dosages hormonaux sont souvent inutiles à 45–50 ans',
        body: 'Parce que FSH et œstradiol varient énormément d’un jour à l’autre en périménopause, une prise de sang ponctuelle ne pose pas le diagnostic : celui-ci reste essentiellement clinique.',
      },
    ],
    scientificNotes:
      'L’âge moyen de la ménopause spontanée se situe autour de 50–51 ans, avec une plage physiologique habituelle entre 45 et 55 ans.',
    keyTakeaways: [
      'La périménopause peut commencer 4 à 8 ans avant les dernières règles.',
      'Des règles très rapprochées ou plus abondantes marquent souvent le début de cette transition.',
      'L’interrogatoire clinique prime sur les prises de sang après 45 ans.',
    ],
    whenToConsult:
      'Consultez si vos saignements deviennent très abondants, surviennent entre les règles ou si les symptômes gênent votre sommeil et votre quotidien.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_menopause', 'owh_menopause', 'who_menopause'],
  },
  {
    slug: 'menopause-definition-12-mois',
    categorySlug: 'menopause-hormones',
    title: 'Ménopause confirmée : que signifie la règle des 12 mois sans règles ?',
    shortDescription:
      'Savoir comment est définie rétrospectivement la ménopause et ce qu’elle change.',
    introduction:
      'La ménopause n’est ni une maladie ni une anomalie : c’est une étape physiologique normale correspondant à l’épuisement naturel des follicules ovariens et à l’arrêt définitif de la menstruation.',
    sections: [
      {
        heading: 'Une définition rétrospective après 12 mois consécutifs',
        body: 'On parle officiellement de ménopause une fois écoulés 12 mois consécutifs sans aucun saignement menstruel (hors grossesse ou contraception supprimant les règles). On ne peut donc dater sa ménopause qu’un an après les dernières règles.',
      },
      {
        heading: 'Différence selon l’âge de survenue',
        body: 'Entre 45 et 55 ans : ménopause physiologique habituelle. Entre 40 et 45 ans : ménopause précoce (ou « hâtive »). Avant 40 ans : insuffisance ovarienne prématurée nécessitant bilan et accompagnement hormonal protecteur.',
      },
      {
        heading: 'Nouvel équilibre endocrinien',
        body: 'Après la ménopause, la progestérone reste très basse et la production ovarienne d’œstradiol s’arrête ; une petite quantité d’œstrogènes faibles (œstrone) persiste à partir de la transformation périphérique d’androgènes.',
      },
    ],
    scientificNotes:
      'Sous contraception hormonale (pilule ou DIU hormonal masquant les règles), il est difficile de dater la ménopause sans protocole spécifique avec le médecin vers 50–55 ans.',
    keyTakeaways: [
      'La ménopause est confirmée après 12 mois consécutifs sans règles.',
      'Elle survient en moyenne autour de 50–51 ans.',
      'Tout saignement réapparaissant après ces 12 mois doit toujours être exploré.',
    ],
    whenToConsult:
      'Consultez si vos règles s’arrêtent avant 45 ans ou si un saignement réapparaît plus de 12 mois après vos dernières règles.',
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_menopause', 'nhs_menopause', 'mlp_menopause'],
  },
  {
    slug: 'bouffees-chaleur-et-sueurs-menopause',
    categorySlug: 'menopause-hormones',
    title: 'Bouffées de chaleur et sueurs nocturnes : mécanismes thermorégulateurs',
    shortDescription:
      'Comprendre les symptômes vasomoteurs et les moyens efficaces de les atténuer.',
    introduction:
      'Ressenties par près de 75 à 80 % des femmes durant la transition ménopausique, les bouffées de chaleur sont liées à un réajustement temporaire du thermostat cérébral dans l’hypothalamus.',
    sections: [
      {
        heading: 'Le rôle du thermostat hypothalamique',
        body: 'Privé de la régulation stable des œstrogènes, l’hypothalamus rétrécit sa zone de tolérance thermique : une variation infime de température interne déclenche aussitôt une alarme de « surchauffe », dilatant les vaisseaux du visage et du torse et déclenchant la transpiration.',
      },
      {
        heading: 'Durée et intensité très variables',
        body: 'Elles durent habituellement de 30 secondes à quelques minutes, parfois suivies d’un frisson. En moyenne elles persistent 4 à 7 ans autour de la ménopause, s’atténuant peu à peu.',
      },
      {
        heading: 'Mesures pratiques et traitements efficaces',
        body: 'Vêtements respirants en couches superposées, ventilation de la chambre, limitation de l’alcool, du café chaud le soir et des plats très épicés, arrêt du tabac, et selon l’intensité, traitement hormonal de la ménopause ou alternatives non hormonales validées.',
      },
    ],
    scientificNotes:
      'La découverte du rôle clé des neurones KNDy hypothalamiques dans les bouffées de chaleur a même conduit récemment à de nouvelles classes médicamenteuses ciblées non hormonales.',
    keyTakeaways: [
      'Les bouffées de chaleur proviennent d’un dérèglement transitoire du thermostat hypothalamique.',
      'Tabac, alcool, stress et chaleur ambiante augmentent leur fréquence.',
      'Si elles nuisent à votre sommeil ou travail, des traitements efficaces existent.',
    ],
    whenToConsult:
      'Consultez si les bouffées de chaleur et sueurs nocturnes dégradent votre sommeil, votre humeur ou votre activité quotidienne.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_menopause', 'acog_menopause', 'owh_menopause'],
  },
  {
    slug: 'sommeil-et-menopause-solutions',
    categorySlug: 'menopause-hormones',
    title: 'Sommeil fragmenté à la ménopause : facteurs hormonaux et apaisement',
    shortDescription:
      'Comprendre les réveils de 3 h du matin et ne pas passer à côté d’une apnée du sommeil.',
    introduction:
      'Réveils nocturnes répétés, sueurs obligeant à se découvrir puis sommeil difficile à retrouver : les troubles du sommeil figurent parmi les plaintes les plus fréquentes entre 45 et 60 ans.',
    sections: [
      {
        heading: 'Causes directes et indirectes des réveils',
        body: 'Sueurs nocturnes, baisse de progestérone (qui a un effet légèrement sédatif), anxiété de mi-vie ou envies d’uriner nocturnes fragmentent l’architecture du sommeil.',
      },
      {
        heading: 'Penser aussi au syndrome d’apnées du sommeil',
        body: 'Après la ménopause, la baisse hormonale fait augmenter le risque d’apnées du sommeil chez la femme (qui se manifeste souvent moins par de gros ronflements que par insomnie, maux de tête matinaux et fatigue diurne).',
      },
      {
        heading: 'Approches efficaces',
        body: 'Thérapie cognitivo-comportementale de l’insomnie (TCC-I), chambre fraîche avec draps respirants en coton ou lin, heures de lever stables et traitement des sueurs nocturnes si besoin améliorent nettement la récupération.',
      },
    ],
    scientificNotes:
      'La TCC de l’insomnie (TCC-I) est recommandée en première intention par les sociétés du sommeil et montre une efficacité durable y compris durant la transition ménopausique.',
    keyTakeaways: [
      'Traiter les sueurs nocturnes améliore souvent aussitôt le sommeil.',
      'Une fatigue persistante malgré 7–8 h au lit doit faire évoquer apnées du sommeil ou thyroïde.',
      'La TCC-I est plus sûre et durable que l’usage chronique de somnifères.',
    ],
    whenToConsult:
      'Consultez si l’insomnie dure plus d’un mois ou s’associe à une fatigue matinale intense, réveils essoufflés ou ronflements.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_menopause', 'mlp_sleep', 'nhs_sleep'],
  },
  {
    slug: 'syndrome-genito-urinaire-menopause',
    categorySlug: 'menopause-hormones',
    title: 'Syndrome génito-urinaire de la ménopause : muqueuses, confort et vessie',
    shortDescription:
      'Traiter durablement sécheresse vaginale, brûlures, douleurs aux rapports et cystites.',
    introduction:
      'Contrairement aux bouffées de chaleur qui finissent souvent par s’estomper, les effets du manque d’œstrogènes sur les muqueuses vaginales, vulvaires et urinaires tendent à s’installer durablement si l’on ne les soulage pas.',
    sections: [
      {
        heading: 'Des tissus très sensibles aux œstrogènes',
        body: 'Vagin, vulve, urètre et base de la vessie possèdent de nombreux récepteurs aux œstrogènes. Sans eux, la muqueuse devient plus fine, moins élastique, moins lubrifiée, avec un pH qui remonte et protège moins contre les germes urinaires.',
      },
      {
        heading: 'Symptômes fréquents souvent tus',
        body: 'Sécheresse au quotidien, tiraillements à la marche ou au vélo, douleurs ou petits saignements lors des rapports, brûlures urinaires sans infection ou cystites à répétition, envies pressantes.',
      },
      {
        heading: 'Œstrogènes vaginaux locaux : sûrs et très efficaces',
        body: 'En plus des hydratants et lubrifiants sans hormones, les œstrogènes locaux (ovules, crèmes ou anneau vaginal prescrits) restaurent l’épaisseur et la flore acide avec un passage sanguin infime.',
      },
    ],
    scientificNotes:
      'Les œstrogènes vaginaux à faible dose ne nécessitent pas d’ajout de progestatif chez la femme sans antécédent particulier et restent utilisables au long cours sous suivi médical.',
    keyTakeaways: [
      'Sécheresse, douleurs aux rapports et cystites fréquentes après la ménopause se soignent très bien.',
      'Les œstrogènes vaginaux locaux agissent directement sur le tissu sans dose systémique élevée.',
      'N’attendez pas par pudeur pour en parler à votre médecin ou sage-femme.',
    ],
    whenToConsult:
      'Consultez pour un bilan et un traitement local adapté (et systématiquement devant le moindre saignement post-ménopausique).',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_menopause', 'acog_menopause', 'nhs_uti'],
  },
  {
    slug: 'humeur-concentration-brouillard-mental',
    categorySlug: 'menopause-hormones',
    title: 'Humeur, anxiété et « brouillard cérébral » en transition ménopausique',
    shortDescription:
      'Comprendre les trous de mémoire passagers et la vulnérabilité émotionnelle de la périménopause.',
    introduction:
      'Chercher ses mots, oublier pourquoi on est entrée dans une pièce ou ressentir une anxiété nouvelle autour de 45–52 ans inquiète souvent beaucoup. Ce « brouillard cérébral » lié à la transition hormonale est fréquent et heureusement transitoire.',
    sections: [
      {
        heading: 'Impact de la fluctuation œstrogénique et du manque de sommeil',
        body: 'Les fluctuations brutales d’œstradiol affectent directement les neurotransmetteurs de la mémoire de travail et de la régulation émotionnelle, phénomène amplifié par les nuits hachées par les sueurs nocturnes.',
      },
      {
        heading: 'Rassurer sur l’évolution cognitive',
        body: 'Les études longitudinales montrent que les performances cognitives reviennent généralement à leur niveau antérieur après la stabilisation post-ménopausique : il ne s’agit pas d’une démence débutante.',
      },
      {
        heading: 'Ne pas banaliser un véritable épisode dépressif',
        body: 'Si une tristesse profonde, une perte totale d’élan ou une anxiété invalidante s’installent (en particulier s’il existe un passé de SPM sévère ou de dépression post-partum), une prise en charge ciblée — psychothérapie, parfois THM ou antidépresseur — aide rapidement.',
      },
    ],
    scientificNotes:
      'Les femmes ayant déjà présenté une sensibilité hormonale (SPM/TDPM ou dépression du post-partum) ont un risque accru de troubles de l’humeur durant la périménopause.',
    keyTakeaways: [
      'Oublis et difficultés de concentration sont courants et transitoires en périménopause.',
      'Améliorer le sommeil améliore souvent aussitôt clarté mentale et humeur.',
      'Une tristesse durable de plus de deux semaines mérite un soutien médical dédié.',
    ],
    whenToConsult:
      'Consultez si la baisse de moral ou l’anxiété pèse sur votre vie professionnelle ou personnelle, ou si des troubles mnésiques s’aggravent nettement.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_menopause', 'who_menopause', 'who_mental_health'],
  },
  {
    slug: 'sante-osseuse-osteoporose-menopause',
    categorySlug: 'menopause-hormones',
    title: 'Chute d’œstrogènes et capital osseux : prévenir l’ostéoporose',
    shortDescription:
      'Protéger la solidité de ses os dès la ménopause par le mouvement, le calcium et le dépistage.',
    introduction:
      'Silencieuse pendant des années, la perte de densité minérale osseuse s’accélère nettement au cours des cinq à sept années suivant la ménopause en raison de la disparition de l’effet protecteur des œstrogènes.',
    sections: [
      {
        heading: 'Pourquoi l’os devient plus fragile après la ménopause',
        body: 'L’os est un tissu vivant qui se détruit et se reconstruit en permanence. Privé d’œstrogènes, le rythme de résorption dépasse celui de reconstruction, rendant poignet, colonne vertébrale et col du fémur plus vulnérables aux fractures.',
      },
      {
        heading: 'Les 3 piliers quotidiens de la prévention',
        body: 'Activité physique en mise en charge et renforcement musculaire (marche rapide, montée d’escaliers, musculation adaptée — qui stimule directement l’os), apports suffisants en calcium (~1000–1200 mg/j idéalement via l’alimentation) et vitamine D adéquate, avec arrêt du tabac.',
      },
      {
        heading: 'Quand faire une ostéodensitométrie (DEXA)',
        body: 'Le médecin prescrit une ostéodensitométrie en présence de facteurs de risque : ménopause avant 45 ans, antécédent de fracture sans traumatisme majeur, faible poids, corticothérapie prolongée ou antécédent familial de fracture du col du fémur.',
      },
    ],
    scientificNotes:
      'Le traitement hormonal de la ménopause comme des traitements anti-ostéoporotiques spécifiques réduisent efficacement le risque de fracture lorsque l’indication est posée.',
    keyTakeaways: [
      'L’exercice contre résistance (musculation douce, marche dynamique) renforce activement les os.',
      'Privilégiez le calcium alimentaire (produits laitiers, eaux minérales calciques, légumes verts, amandes) et vérifiez la vitamine D.',
      'Parlez de vos facteurs de risque osseux à votre médecin dès la ménopause.',
    ],
    whenToConsult:
      'Consultez pour évaluer l’indication d’une ostéodensitométrie si vous avez des facteurs de risque ou si vous perdez plus de 3–4 cm de taille.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_osteoporosis', 'mlp_vitamin_d', 'who_menopause'],
  },
  {
    slug: 'sante-cardiovasculaire-apres-menopause',
    categorySlug: 'menopause-hormones',
    title: 'Cœur, tension et cholestérol après la ménopause : surveillance clé',
    shortDescription:
      'Comprendre pourquoi le risque cardiovasculaire féminin rattrape progressivement celui des hommes.',
    introduction:
      'Avant la ménopause, les œstrogènes naturels exercent une protection vasculaire précieuse. Après la ménopause, tension artérielle, LDL-cholestérol et glycémie ont tendance à monter — faisant de la santé cardiaque une priorité majeure.',
    sections: [
      {
        heading: 'Ce qui change dans les vaisseaux et le métabolisme',
        body: 'La baisse d’œstrogènes favorise une légère rigidification des artères, une hausse du LDL-cholestérol et parfois une répartition abdominale plus marquée des graisses, augmentant le risque cardiovasculaire au fil des décennies.',
      },
      {
        heading: 'Connaître les symptômes parfois atypiques chez la femme',
        body: 'Lors d’un accident cardiaque, la femme présente souvent une douleur thoracique typique mais parfois aussi un essoufflement inexpliqué, une fatigue brutale, des nausées ou une douleur irradiant au dos ou à la mâchoire.',
      },
      {
        heading: 'Prévention simple et rentable',
        body: 'Contrôler tension artérielle, bilan lipidique et glycémie régulièrement, privilégier une alimentation de type méditerranéen, marcher 150 minutes par semaine et arrêter le tabac protègent puissamment le cœur.',
      },
    ],
    scientificNotes:
      'Les maladies cardiovasculaires restent la première cause de mortalité chez la femme après la ménopause, bien devant le cancer du sein — un fait encore sous-estimé.',
    keyTakeaways: [
      'Après la ménopause, surveillez régulièrement tension, cholestérol et glycémie.',
      'Bouger chaque semaine et limiter sel et graisses saturées protège directement les artères.',
      'Ne banalisez jamais un essoufflement ou une douleur thoracique/dorsale nouvelle à l’effort.',
    ],
    whenToConsult:
      'Consultez en urgence (15 / 112) devant douleur thoracique oppressante, essoufflement brutal ou malaise.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_menopause', 'owh_menopause', 'acog_menopause'],
  },
  {
    slug: 'metabole-composition-corporelle-menopause',
    categorySlug: 'menopause-hormones',
    title: 'Composition corporelle et masse musculaire à la ménopause',
    shortDescription:
      'Expliquer pourquoi la silhouette change autour de la taille et comment préserver le muscle.',
    introduction:
      'Beaucoup de femmes constatent après 45–50 ans qu’elles prennent du ventre sans changer de régime alimentaire. Ce phénomène reflète une redistribution des graisses et une fonte musculaire naturelle appelée sarcopénie, qu’on peut contrer efficacement.',
    sections: [
      {
        heading: 'Redistribution viscérale et baisse de dépense de repos',
        body: 'La baisse d’œstrogènes modifie le stockage graisseux des hanches/cuisses vers la zone abdominale, tandis que la perte progressive de masse musculaire diminue légèrement la dépense calorique quotidienne.',
      },
      {
        heading: 'Pourquoi les régimes stricts aggravent la situation',
        body: 'Un régime très hypocalorique fait perdre encore plus de muscle précieux et d’os tout en favorisant la reprise de graisse dès l’arrêt.',
      },
      {
        heading: 'Stratégie gagnante : protéines + renforcement musculaire',
        body: 'Intégrer une source de protéines à chaque repas, pratiquer 2 à 3 séances hebdomadaires de renforcement musculaire (poids du corps, élastiques, charges légères à modérées) et marcher au quotidien préservent force et tour de taille.',
      },
    ],
    scientificNotes:
      'La préservation de la masse musculaire après 50 ans est fortement corrélée à l’autonomie fonctionnelle, à la sensibilité à l’insuline et à la solidité osseuse.',
    keyTakeaways: [
      'À 50 ans, le muscle se perd plus vite : le renforcement musculaire devient prioritaire.',
      'Évitez les régimes restrictifs drastiques qui fragilisent muscles et os.',
      'Veillez à un apport protéique suffisant réparti sur les trois repas.',
    ],
    whenToConsult: null,
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_menopause', 'nhs_eat_well', 'mlp_exercise'],
  },
  {
    slug: 'traitement-hormonal-menopause-thm-benefices',
    categorySlug: 'menopause-hormones',
    title: 'Traitement hormonal de la ménopause (THM) : bénéfices prouvés et indications',
    shortDescription:
      'Faire le point factuel sur le traitement le plus efficace contre les symptômes climatériques.',
    introduction:
      'Longtemps entouré de craintes après des études anciennes mal interprétées pour les femmes jeunes, le traitement hormonal de la ménopause (THM) a vu ses recommandations clarifiées : chez une femme symptomatique de moins de 60 ans sans contre-indication, la balance bénéfices/risques est très favorable.',
    sections: [
      {
        heading: 'Efficacité majeure sur bouffées de chaleur et qualité de vie',
        body: 'Le THM (œstradiol associé à un progestatif dès que l’utérus est présent, ou œstradiol seul après hystérectomie) reste de loin le traitement le plus efficace contre les bouffées de chaleur, sueurs nocturnes et troubles associés du sommeil.',
      },
      {
        heading: 'Protection osseuse démontrée',
        body: 'Pendant sa durée d’utilisation, le THM prévient la perte osseuse post-ménopausique et diminue significativement le risque de fractures vertébrales et du col fémoral.',
      },
      {
        heading: 'L’importance de la « fenêtre d’opportunité »',
        body: 'Démarrer le THM avant 60 ans ou dans les 10 ans suivant la ménopause offre les meilleurs bénéfices sans sur-risque cardiovasculaire initial, contrairement à un début très tardif après 65–70 ans.',
      },
    ],
    scientificNotes:
      'Les recommandations de l’OMS, du NHS et de l’ACOG soulignent que le choix du THM doit être individualisé après évaluation annuelle des symptômes et des facteurs de risque.',
    keyTakeaways: [
      'Le THM est le traitement le plus efficace pour les bouffées de chaleur gênantes.',
      'Il protège également la densité osseuse pendant sa prise.',
      'Son rapport bénéfices/risques est optimal lorsqu’il est initié près de la ménopause (< 60 ans).',
    ],
    whenToConsult:
      'Discutez avec votre médecin ou gynécologue de l’intérêt éventuel d’un THM si vos symptômes altèrent votre qualité de vie.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_menopause', 'acog_menopause', 'who_menopause'],
  },
  {
    slug: 'thm-risques-contre-indications-duree',
    categorySlug: 'menopause-hormones',
    title: 'THM : risques réels, voies d’administration et suivi médical',
    shortDescription:
      'Comprendre la différence entre voie cutanée et voie orale, et les précautions oncologiques.',
    introduction:
      'Une décision éclairée concernant le traitement hormonal de la ménopause nécessite de regarder les chiffres réels des risques — souvent bien inférieurs à ce que l’on croit — et de comprendre pourquoi la voie cutanée est souvent privilégiée.',
    sections: [
      {
        heading: 'Voie transdermique (gel ou patch) vs comprimé oral',
        body: 'Les œstrogènes appliqués sur la peau (gel ou patch) ne passent pas par le foie en premier passage : contrairement aux comprimés oraux, ils n’augmentent pas significativement le risque de phlébite ou d’embolie pulmonaire aux doses usuelles.',
      },
      {
        heading: 'Ce que montrent les données sur le cancer du sein',
        body: 'Avec un THM combiné classique pris au-delà de 5 ans, il existe une légère augmentation du risque de cancer du sein (quelques cas supplémentaires pour 1 000 femmes sur 5 ans), risque proche de celui lié à une consommation régulière d’alcool ou au surpoids, et plus faible avec certains schémas (œstradiol + progestérone micronisée) sur les premières années.',
      },
      {
        heading: 'Contre-indications absolues principales',
        body: 'Antécédent personnel de cancer du sein ou de l’endomètre hormonodépendant, saignement génital inexpliqué non exploré, ou accident thromboembolique évolutif. Dépistage mammographique à jour exigé avant et pendant le suivi.',
      },
    ],
    scientificNotes:
      'Il n’existe pas de limite d’arrêt arbitraire fixe (comme « maximum 5 ans ») : la poursuite du THM est réévaluée chaque année avec le médecin selon les symptômes et le bilan individuel.',
    keyTakeaways: [
      'Patchs et gels d’œstradiol évitent le sur-risque de caillot veineux des formes orales.',
      'Le dépistage du cancer du sein par mammographie reste indispensable pendant le THM.',
      'Le traitement est réévalué chaque année au cas par cas.',
    ],
    whenToConsult:
      'Signalez tout saignement imprévu sous THM après 6 mois de stabilisation ou toute anomalie palpée au niveau d’un sein.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_menopause', 'acog_menopause', 'mlp_menopause'],
  },
  {
    slug: 'alternatives-non-hormonales-validees',
    categorySlug: 'menopause-hormones',
    title: 'Alternatives sans hormones contre les bouffées de chaleur : ce qui fonctionne',
    shortDescription:
      'Connaître les solutions validées pour les femmes ne souhaitant pas ou ne pouvant pas prendre de THM.',
    introduction:
      'Que ce soit par choix personnel ou en raison d’un antécédent de cancer du sein contre-indiquant les hormones, il existe heureusement des approches non hormonales dont l’efficacité a été évaluée cliniquement.',
    sections: [
      {
        heading: 'Approches non médicamenteuses éprouvées',
        body: 'La thérapie cognitivo-comportementale ciblée (TCC) et certaines techniques de relaxation/respiration lente réduisent significativement la gêne perçue liée aux bouffées de chaleur. La perte d’un surpoids important et l’arrêt du tabac diminuent aussi leur fréquence.',
      },
      {
        heading: 'Médicaments non hormonaux sur prescription',
        body: 'Certains antidépresseurs à faible dose (ISRS/IRSN comme venlafaxine, paroxétine — hors tamoxifène — ou citalopram), la gabapentine le soir pour les sueurs nocturnes, ou les nouveaux antagonistes des récepteurs NK3 (fézolinétant) réduisent nettement les bouffées de chaleur.',
      },
      {
        heading: 'Attention à l’acupuncture et approches de confort',
        body: 'Certaines patientes ressentent un mieux-être avec le yoga ou l’acupuncture sur l’anxiété et le sommeil, même si les essais comparatifs contre placebo montrent des effets modestes sur le nombre pur de bouffées.',
      },
    ],
    scientificNotes:
      'En cas de traitement par tamoxifène après un cancer du sein, certains ISRS (comme la paroxétine ou la fluoxétine) interfèrent avec son activation enzymatique et doivent être évités au profit d’autres options.',
    keyTakeaways: [
      'Des traitements médicaux non hormonaux ciblés existent contre les bouffées de chaleur sévères.',
      'La TCC réduit concrètement l’impact émotionnel et nocturne des symptômes.',
      'Vérifiez toujours les interactions médicamenteuses si vous suivez un traitement oncologique.',
    ],
    whenToConsult:
      'Demandez à votre médecin ou oncologue une alternative non hormonale adaptée si le THM est contre-indiqué chez vous.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_menopause', 'acog_menopause', 'owh_menopause'],
  },
  {
    slug: 'phytoestrogenes-soja-prudence-nuance',
    categorySlug: 'menopause-hormones',
    title: 'Phyto-œstrogènes et compléments « ménopause » : ce que montrent les études',
    shortDescription:
      'Évaluer sans naïveté les promesses des compléments en vente libre à base de plantes.',
    introduction:
      'Isoflavones de soja, trèfle rouge, actée à grappes noires, huile d’onagre : les rayons de compléments alimentaires regorgent de produits estampillés « confort ménopause ». Leur efficacité et leur sécurité méritent un regard critique.',
    sections: [
      {
        heading: 'Efficacité modérée et inconstante dans les essais',
        body: 'Les méta-analyses montrent que certaines préparations standardisées en isoflavones de soja (riches en génistéine) procurent parfois une légère réduction des bouffées par rapport au placebo, mais nettement inférieure au THM et variable selon la flore intestinale de chacun.',
      },
      {
        heading: '« Naturel » ne veut pas dire sans contre-indication',
        body: 'Parce que les phyto-œstrogènes interagissent faiblement avec les récepteurs œstrogéniques, les compléments concentrés sont généralement déconseillés en vente libre sans avis oncologique après un cancer du sein hormonodépendant.',
      },
      {
        heading: 'Qualité hétérogène et interactions hépatiques',
        body: 'Contrairement aux médicaments, les compléments alimentaires n’ont pas de contrôle d’efficacité avant mise sur le marché ; certains extraits d’actée à grappes noires ont aussi donné de rares atteintes hépatiques.',
      },
    ],
    scientificNotes:
      'Le soja alimentaire complet (tofu, edamame, tempeh) consommé dans le cadre d’une alimentation équilibrée est considéré comme sûr, contrairement aux gélules concentrées prises sans avis médical.',
    keyTakeaways: [
      'L’effet des compléments à base de plantes reste modéré et inégal selon les personnes.',
      'Un antécédent de cancer du sein impose de demander l’avis du médecin avant tout phyto-œstrogène concentré.',
      'Les aliments à base de soja restent bien distincts des gélules fortement dosées.',
    ],
    whenToConsult:
      'Parlez toujours à votre médecin ou pharmacien avant de prendre des compléments ménopause si vous prenez d’autres médicaments ou avez un antécédent de cancer.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_menopause', 'owh_menopause', 'acog_menopause'],
  },
  {
    slug: 'contraception-en-perimenopause',
    categorySlug: 'menopause-hormones',
    title: 'A-t-on encore besoin d’une contraception pendant la périménopause ?',
    shortDescription:
      'Savoir jusqu’à quand maintenir une contraception malgré des cycles espacés vers 45–52 ans.',
    introduction:
      'Même si la fertilité est devenue très faible après 45 ans, des ovulations imprévues continuent de survenir ponctuellement durant toute la périménopause. Arrêter sa contraception trop tôt expose à une grossesse non planifiée.',
    sections: [
      {
        heading: 'La règle de sécurité selon l’âge',
        body: 'Les recommandations (FSRH / NHS) conseillent de maintenir une contraception jusqu’à : 12 mois consécutifs sans règles si vous avez 50 ans ou plus ; ou 24 mois sans règles si l’arrêt survient avant 50 ans. Jusqu’à 55 ans en l’absence de certitude sous contraception hormonale masquant les règles.',
      },
      {
        heading: 'Le THM n’est PAS un contraceptif',
        body: 'Point fondamental souvent mal compris : les doses d’œstrogènes et progestatifs d’un traitement hormonal de la ménopause ne bloquent pas l’ovulation ! Un DIU hormonal (Mirena) peut en revanche jouer le double rôle contraceptif + protection de l’endomètre si un THM œstrogénique est ajouté.',
      },
      {
        heading: 'Réévaluer la pilule combinée après 40–50 ans',
        body: 'Passé 50 ans, on remplace généralement la pilule combinée contenant des œstrogènes par une méthode sans œstrogènes (pilule progestative, DIU ou préservatif) plus sûre sur le plan vasculaire.',
      },
    ],
    scientificNotes:
      'Une grossesse après 45 ans s’accompagne d’un taux accru de fausses couches et de complications obstétricales, rendant l’information contraceptive en périménopause primordiale.',
    keyTakeaways: [
      'Tant que vous n’avez pas 1 an sans règles après 50 ans (ou 2 ans avant 50 ans), une grossesse reste possible.',
      'Le traitement hormonal de la ménopause (THM) ne protège pas contre une grossesse.',
      'À 50 ans, faites le point pour passer à une contraception sans œstrogènes si besoin.',
    ],
    whenToConsult:
      'Planifiez vers 45–50 ans un point contraceptif avec votre médecin ou sage-femme pour préparer la transition en toute sécurité.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_contraception', 'nhs_menopause', 'who_contraception'],
  },
  {
    slug: 'regles-abondantes-en-perimenopause',
    categorySlug: 'menopause-hormones',
    title: 'Saignements abondants vers 45–50 ans : quand explorer l’utérus',
    shortDescription:
      'Distinguer les règles irrégulières banales de périménopause des saignements à vérifier.',
    introduction:
      'À l’approche de la ménopause, des cycles anovulatoires entraînent souvent des règles plus abondantes ou espacées suivies de flux forts. Toutefois, c’est aussi l’âge où fibromes, polypes et hyperplasie endométriale deviennent plus fréquents.',
    sections: [
      {
        heading: 'Pourquoi les règles deviennent parfois hémorragiques en périménopause',
        body: 'Sans ovulation régulière, la muqueuse utérine continue de s’épaissir sous œstrogènes puis finit par saigner abondamment en l’absence de stabilisation progestative.',
      },
      {
        heading: 'Signes nécessitant une échographie pelvienne',
        body: 'Saignements obligeant à changer de protection toutes les heures, caillots volumineux répétés, règles durant plus de 7–10 jours, saignements entre les règles ou après les rapports, ou survenue après 45 ans de tout schéma anarchique.',
      },
      {
        heading: 'Des solutions très confortables existent',
        body: 'Après vérification échographique (et parfois biopsie rapide de l’endomètre), le DIU hormonal au lévonorgestrel, un traitement progestatif séquentiel ou l’acide tranexamique contrôlent souvent brillamment les saignements jusqu’à la ménopause.',
      },
    ],
    scientificNotes:
      'L’ACOG recommande une évaluation endométriale devant tout saignement utérin anormal dès 45 ans, ou avant 45 ans en présence de facteurs de risque d’exposition œstrogénique prolongée.',
    keyTakeaways: [
      'Ne mettez pas automatiquement des règles hémorragiques à 47 ans sur le seul compte de « la préménopause ».',
      'Une échographie pelvienne et un bilan de fer sont faciles à réaliser.',
      'Le DIU hormonal aide souvent à traverser cette transition sans anémie.',
    ],
    whenToConsult:
      'Consultez si vos saignements à 45–52 ans sont très abondants, imprévisibles entre les cycles ou provoquent une fatigue d’anémie.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['acog_heavy_bleeding', 'nhs_heavy_periods', 'mlp_bleeding'],
  },
  {
    slug: 'menopause-precoce-chirurgicale-ou-medicale',
    categorySlug: 'menopause-hormones',
    title: 'Ménopause induite (chirurgie, traitements) : accompagnement spécifique',
    shortDescription:
      'Comprendre la chute hormonale brutale après ablation des ovaires ou traitement oncologique.',
    introduction:
      'Lorsqu’une chirurgie retire les deux ovaires (ovariectomie bilatérale) ou que certains traitements (chimiothérapie, radiothérapie pelvienne, hormonothérapie) mettent les ovaires au repos, la ménopause survient brutalement sans transition progressive.',
    sections: [
      {
        heading: 'Des symptômes souvent plus intenses au début',
        body: 'La chute hormonale étant immédiate plutôt qu’étalée sur plusieurs années, bouffées de chaleur, sueurs nocturnes, sautes d’humeur et sécheresse muqueuse peuvent être plus vives.',
      },
      {
        heading: 'Protection osseuse et cardiovasculaire prioritaire si < 45–50 ans',
        body: 'Lorsqu’une ovariectomie est réalisée avant l’âge naturel de la ménopause pour motif bénin (sans cancer hormonodépendant), un traitement hormonal substitutif est recommandé au moins jusqu’à ~50 ans pour protéger os, cœur et cerveau.',
      },
      {
        heading: 'Solutions ciblées si les hormones sont contre-indiquées',
        body: 'En contexte de cancer du sein hormonodépendant, l’équipe d’oncologie et gynécologie combine hydratants vaginaux sans hormones, activité physique adaptée et traitements non hormonaux contre les bouffées.',
      },
    ],
    scientificNotes:
      'Note importante : une hystérectomie seule qui conserve les ovaires supprime les règles mais ne provoque pas de ménopause hormonale immédiate ; les ovaires continuent de sécréter leurs hormones jusqu’à leur arrêt naturel.',
    keyTakeaways: [
      'Retirer l’utérus seul (sans les ovaires) ne déclenche pas de ménopause hormonale brutale.',
      'Une ménopause chirurgicale avant 45–50 ans nécessite une protection osseuse attentive.',
      'Même si les œstrogènes sont contre-indiqués, des soins locaux et non hormonaux soulagent.',
    ],
    whenToConsult:
      'Préparez avec votre chirurgien ou oncologue la gestion des suites hormonales avant ou juste après l’intervention.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_menopause', 'nhs_menopause', 'acog_menopause'],
  },
  {
    slug: 'peau-cheveux-et-articulations-menopause',
    categorySlug: 'menopause-hormones',
    title: 'Peau sèche, cheveux plus fins et raideurs articulaires hormonales',
    shortDescription:
      'Reconnaître ces effets souvent peu rattachés à la baisse d’œstrogènes et adapter ses soins.',
    introduction:
      'Au-delà des bouffées de chaleur, beaucoup de femmes s’étonnent de ressentir vers 50 ans une peau soudain plus sèche, des cheveux moins denses ou des raideurs matinales dans les doigts et genoux. Les récepteurs aux œstrogènes présents dans ces tissus expliquent en partie ces changements.',
    sections: [
      {
        heading: 'Collagène cutané et densité capillaire',
        body: 'Les œstrogènes stimulent la synthèse du collagène et l’hydratation du derme : leur chute accélère l’amincissement cutané. Au niveau du cuir chevelu, l’équilibre relatif avec les androgènes peut affiner la fibre capillaire (en vérifiant aussi ferritine et thyroïde).',
      },
      {
        heading: 'Douleurs articulaires de la périménopause',
        body: 'Les œstrogènes ont un rôle modérateur sur l’inflammation articulaire et la lubrification cartilagineuse. Des raideurs passagères le matin sans gonflement articulaire franc sont fréquentes pendant la transition.',
      },
      {
        heading: 'Gestes concrets de soutien',
        body: 'Nettoyants doux surgras, protection solaire quotidienne, activité physique régulière fluide (natation, marche, yoga, renforcement progressif), apport suffisant en oméga-3 et protéines et bilan sanguin si chute de cheveux marquée.',
      },
    ],
    scientificNotes:
      'Des douleurs articulaires avec gonflement chaud, rougeur ou raideur matinale dépassant 30–60 minutes nécessitent un avis médical pour écarter une polyarthrite ou pathologie rhumatologique.',
    keyTakeaways: [
      'La baisse d’œstrogènes réduit l’hydratation cutanée et peut accentuer des raideurs articulaires.',
      'Devant une chute de cheveux importante, faites vérifier ferritine, TSH et vitamine D.',
      'Le mouvement doux régulier nourrit le cartilage et entretient la mobilité.',
    ],
    whenToConsult:
      'Consultez si vos articulations gonflent, deviennent rouges ou très douloureuses, ou en cas d’alopécie en plaques.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_menopause', 'owh_menopause', 'mlp_thyroid'],
  },
  {
    slug: 'sexualite-epanouie-apres-menopause',
    categorySlug: 'menopause-hormones',
    title: 'Préserver une sexualité confortable et épanouie après la ménopause',
    shortDescription:
      'Démystifier le vieillissement intime : traiter la sécheresse et entretenir le plaisir sans tabou.',
    introduction:
      'La ménopause marque la fin de la fertilité, jamais celle de la sensualité ou du plaisir sexuel. Libérées de la crainte d’une grossesse ou des contraintes de règles, beaucoup de femmes vivent une sexualité très épanouie dès lors que le confort muqueux est protégé.',
    sections: [
      {
        heading: 'Agir d’abord sur le confort physique des tissus',
        body: 'La principale cause d’éloignement sexuel après 50 ans est la douleur liée à la sécheresse et au manque d’élasticité vaginale — un problème hautement réversible avec hydratants réguliers, lubrifiants généreux et œstrogènes locaux ou prastérone sur avis médical.',
      },
      {
        heading: 'Stimulation vasculaire et temps de réponse plus lent',
        body: 'Avec l’âge, l’afflux sanguin pelvien lors de l’excitation prend simplement quelques minutes de plus. Accorder davantage de place aux préliminaires, à la tendresse et à la communication renouvelle souvent la complicité.',
      },
      {
        heading: 'Vérifier les facteurs généraux',
        body: 'Fatigue, anxiété, certains médicaments (antihypertenseurs, antidépresseurs) ou tensions de couple méritent aussi d’être pris en compte sans fatalisme.',
      },
    ],
    scientificNotes:
      'L’activité sexuelle régulière (en couple ou en solo) entretient la vascularisation et la souplesse des tissus vaginaux grâce au flux sanguin pelvien.',
    keyTakeaways: [
      'La douleur lors des rapports après la ménopause n’est pas une fatalité : elle se traite très bien.',
      'Hydratants réguliers + lubrifiants ou œstrogènes locaux restaurent le confort.',
      'Prenez plus de temps pour l’excitation et osez en parler à votre médecin.',
    ],
    whenToConsult:
      'Consultez si une douleur ou un saignement apparaît pendant ou après les rapports sexuels.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_menopause', 'acog_menopause', 'owh_menopause'],
  },
  {
    slug: 'exercice-resistance-et-vitamine-d',
    categorySlug: 'menopause-hormones',
    title: 'Renforcement musculaire, calcium et vitamine D : trio protecteur',
    shortDescription:
      'Construire une routine accessible pour protéger muscles, équilibre et squelette après 50 ans.',
    introduction:
      'À partir de la cinquantaine, la prévention de la perte osseuse et de la fragilité musculaire repose sur un trio simple : contrainte mécanique douce sur le squelette, apport calcique suffisant et statut optimal en vitamine D.',
    sections: [
      {
        heading: 'Pourquoi le renforcement contre résistance est irremplaçable',
        body: 'Natation et vélo sont excellents pour le cœur, mais ce sont les activités exerçant une traction musculaire et un appui au sol (marche dynamique, squats adaptés, haltères légers, élastiques, Pilates) qui stimulent les cellules constructrices de l’os.',
      },
      {
        heading: 'Calcium alimentaire avant tout',
        body: 'Viser 3 apports calciques variés par jour (yaourt, fromage, boissons végétales enrichies, sardines avec arêtes, amandes, brocoli, eaux riches en calcium) permet souvent d’atteindre 1 000–1 200 mg sans recourir à de fortes doses de pilules calciques.',
      },
      {
        heading: 'Rôle clé de la vitamine D',
        body: 'Sans vitamine D suffisante, l’intestin absorbe mal le calcium alimentaire. D’automne au printemps (ou toute l’année si faible exposition solaire), une supplémentation adaptée dosée avec votre médecin sécurise l’absorption et la force musculaire.',
      },
    ],
    scientificNotes:
      'Les recommandations nutritionnelles privilégient le calcium issu des aliments lorsque possible, les suppléments calciques à forte dose isolée n’étant prescrits qu’en cas d’apports insuffisants documentés.',
    keyTakeaways: [
      'Ajoutez 2 séances hebdomadaires de renforcement musculaire à vos marches.',
      'Privilégiez le calcium dans l’assiette et dans l’eau avant les compléments massifs.',
      'Vérifiez votre statut en vitamine D avec votre médecin traitant.',
    ],
    whenToConsult: null,
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_osteoporosis', 'mlp_vitamin_d', 'mlp_exercise'],
  },
  {
    slug: 'preparer-bilan-sante-50-ans',
    categorySlug: 'menopause-hormones',
    title: 'Le bilan médical de transition autour de la cinquantaine',
    shortDescription:
      'Faire le point complet sur dépistages, cœur, os, thyroïde et confort de vie à 50 ans.',
    introduction:
      'Passer le cap de la cinquantaine est l’occasion idéale d’organiser un bilan de santé global avec son médecin traitant et son gynécologue. Ce rendez-vous pose les bases d’une décennie active et sereine.',
    sections: [
      {
        heading: 'Les dépistages organisés à mettre à jour',
        body: 'Mammographie de dépistage du cancer du sein (généralement tous les 2 ans dès 50 ans ou selon protocole national/risques), test HPV/frottis du col de l’utérus (jusqu’à 65 ans) et test immunologique de dépistage du cancer colorectal dès 50 ans.',
      },
      {
        heading: 'Bilan métabolique, thyroïdien et osseux',
        body: 'Mesure de la tension artérielle, bilan lipidique complet, glycémie à jeun, TSH si symptômes évocateurs, vitamine D selon exposition, et évaluation des facteurs de risque d’ostéoporose.',
      },
      {
        heading: 'Parler qualité de vie sans minimiser',
        body: 'Sommeil, bouffées de chaleur, confort urinaire et intime, santé mentale et activité physique font partie intégrante de cette consultation.',
      },
    ],
    scientificNotes:
      'Un bilan structuré autour de la ménopause réduit le retard de prise en charge des facteurs cardiovasculaires et augmente nettement la participation aux dépistages précoces curables.',
    keyTakeaways: [
      'Profitez de vos 50 ans pour mettre à jour sein, col de l’utérus et dépistage colorectal.',
      'Faites évaluer ensemble santé cardiaque, os, sommeil et bien-être hormonal.',
      'Aucun inconfort intime ou urinaire n’est à taire lors de ce bilan.',
    ],
    whenToConsult:
      'Planifiez cette consultation de prévention avec votre médecin traitant ou gynécologue même si vous vous sentez en pleine forme.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_menopause', 'nhs_menopause', 'who_cervical'],
  },
];
