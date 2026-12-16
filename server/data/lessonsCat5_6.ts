import type { SeedLesson } from './lessonSeedTypes.ts';

export const LESSONS_CAT_5_6: SeedLesson[] = [
  // =========================================================================
  // CATÉGORIE 5 : Ovulation et fertilité (20 leçons)
  // =========================================================================
  {
    slug: 'comprendre-ovulation-mecanisme',
    categorySlug: 'ovulation-fertilite',
    title: 'L’ovulation : ce qui se passe exactement heure par heure',
    shortDescription:
      'Suivre les étapes précises de la libération de l’ovocyte et son accueil par la trompe.',
    introduction:
      'L’ovulation n’est pas un mystère abstrait : c’est un événement biologique précis déclenché par une cascade hormonale millimétrée. Comprendre son déroulement aide à mieux saisir la fenêtre fertile comme les sensations ressenties au milieu du cycle.',
    sections: [
      {
        heading: 'Du seuil d’œstradiol au pic de LH',
        body: 'Lorsque le follicule dominant atteint environ 18 à 22 mm et maintient un taux élevé d’œstradiol pendant deux jours, l’hypophyse libère brutalement une grande quantité de LH. Ce signal active des enzymes qui fragilisent la paroi du follicule.',
      },
      {
        heading: 'Libération et capture par le pavillon tubaire',
        body: 'Environ 24 à 36 heures après le début du pic de LH, le follicule s’ouvre et expulse l’ovocyte entouré de cellules nourricières. Les franges de la trompe de Fallope balayent la surface ovarienne pour capter l’ovocyte.',
      },
      {
        heading: 'Un événement unique par cycle dans la grande majorité des cas',
        body: 'S’il arrive parfois que deux ovocytes soient libérés dans la même fenêtre de 24 heures (expliquant les faux jumeaux), il n’existe jamais deux ovulations séparées par plusieurs jours au sein d’un même cycle.',
      },
    ],
    scientificNotes:
      'La libération d’un deuxième ovocyte est bloquée par la montée immédiate de progestérone issue du corps jaune, qui inhibe tout nouveau pic de LH durant la phase lutéale.',
    keyTakeaways: [
      'L’ovulation survient environ 24 à 36 heures après le début du pic de LH.',
      'L’ovocyte est capté dans la trompe de Fallope où a lieu l’éventuelle fécondation.',
      'Deux ovulations distinctes espacées de plusieurs jours dans un même cycle ne se produisent pas.',
    ],
    whenToConsult: null,
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_trying_baby', 'owh_cycle', 'acog_fertility_awareness'],
  },
  {
    slug: 'fenetre-fertile-survie-gametes',
    categorySlug: 'ovulation-fertilite',
    title: 'Fenêtre fertile : pourquoi les spermatozoïdes comptent autant que l’ovocyte',
    shortDescription:
      'Comprendre les 6 jours les plus favorables à la conception dans un cycle.',
    introduction:
      'On imagine souvent qu’un rapport doit avoir lieu exactement à la minute de l’ovulation pour aboutir à une grossesse. En réalité, la survie prolongée des spermatozoïdes dans le col utérin élargit considérablement la fenêtre fertile.',
    sections: [
      {
        heading: 'Cinq jours de survie pour les spermatozoïdes',
        body: 'En présence d’une glaire cervicale fertile, les spermatozoïdes peuvent survivre et conserver leur pouvoir fécondant jusqu’à 5 jours dans les cryptes du col et les trompes, en attendant l’ovocyte.',
      },
      {
        heading: 'Les 6 jours de la fenêtre fertile',
        body: 'La fenêtre fertile s’étend ainsi des 5 jours précédant l’ovulation jusqu’au jour même de l’ovulation. Les probabilités maximales de conception se situent les 2 jours précédant l’ovulation et le jour de l’ovulation.',
      },
      {
        heading: 'Après l’ovulation, la fenêtre se referme vite',
        body: 'Dès que l’ovocyte a terminé sa courte durée de vie fertile (12 à 24 heures), la conception redevient impossible jusqu’au cycle suivant.',
      },
    ],
    scientificNotes:
      'Les études prospectives montrent qu’un rapport tous les 2 à 3 jours tout au long du cycle couvre efficacement la fenêtre fertile sans nécessiter de calcul obsessionnel.',
    keyTakeaways: [
      'Les spermatozoïdes peuvent survivre jusqu’à 5 jours dans une glaire fertile.',
      'Les jours précédant immédiatement l’ovulation sont les plus fertiles.',
      'Des rapports réguliers tous les 2–3 jours suffisent souvent en projet de grossesse.',
    ],
    whenToConsult: null,
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_trying_baby', 'acog_fertility_awareness', 'owh_cycle'],
  },
  {
    slug: 'glaire-cervicale-observer-evolutions',
    categorySlug: 'ovulation-fertilite',
    title: 'Glaire cervicale : observer ses changements tout au long du cycle',
    shortDescription:
      'Apprendre à lire les textures de la glaire pour repérer l’approche de l’ovulation.',
    introduction:
      'Produite par les glandes du col de l’utérus sous l’effet des hormones, la glaire cervicale change d’aspect au fil du mois. Ce marqueur biologique naturel indique en temps réel quand le corps approche de l’ovulation.',
    sections: [
      {
        heading: 'Après les règles : sensation sèche puis crémeuse',
        body: 'Juste après les règles, les œstrogènes sont bas : la vulve paraît plus sèche ou présente des pertes rares. À mesure que le follicule grandit, la glaire devient plus blanche, crémeuse ou opaque.',
      },
      {
        heading: 'Autour de l’ovulation : glaire filante « blanc d’œuf »',
        body: 'Sous l’effet du pic d’œstradiol, la glaire devient abondante, très fluide, transparente et élastique entre deux doigts (comme du blanc d’œuf cru). Son pH moins acide nourrit et guide les spermatozoïdes.',
      },
      {
        heading: 'Après l’ovulation : retour à une glaire épaisse',
        body: 'Dès que la progestérone monte, la glaire s’épaissit rapidement pour former un maillage dense qui ferme le passage du col. Attention : lubrifiants, sperme ou infections vaginales peuvent brouiller l’observation.',
      },
    ],
    scientificNotes:
      'Le dernier jour où la glaire présente un aspect fluide, transparent ou lubrifiant (jour sommet) coïncide généralement à plus ou moins un jour avec l’ovulation.',
    keyTakeaways: [
      'Une glaire transparente, fluide et filante signale la période la plus fertile.',
      'La progestérone assèche et épaissit rapidement la glaire après l’ovulation.',
      'Ne confondez pas glaire fertile et pertes malodorantes ou irritantes.',
    ],
    whenToConsult:
      'Consultez si les pertes s’accompagnent d’odeur forte, démangeaisons, brûlures ou teinte verdâtre/grisâtre.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['acog_fertility_awareness', 'nhs_discharge', 'nhs_trying_baby'],
  },
  {
    slug: 'temperature-basale-courbe-ovulation',
    categorySlug: 'ovulation-fertilite',
    title: 'Courbe de température basale : ce qu’elle montre vraiment',
    shortDescription:
      'Comprendre l’effet thermique de la progestérone et pourquoi la courbe confirme après coup.',
    introduction:
      'Prendre sa température au réveil est une méthode classique de suivi du cycle. Si elle confirme très bien qu’une ovulation a eu lieu, elle possède une limite importante à connaître avant de l’utiliser.',
    sections: [
      {
        heading: 'Le décrochage biphasique après l’ovulation',
        body: 'En phase folliculaire, la température basale oscille sur un plateau bas (souvent entre 36,1 et 36,5 °C). Dans les 24 à 48 heures suivant l’ovulation, la progestérone élève durablement ce plateau de 0,2 à 0,5 °C jusqu’aux règles suivantes.',
      },
      {
        heading: 'Pourquoi la courbe ne prédit pas l’ovulation à l’avance',
        body: 'Lorsque la température monte, l’ovulation est déjà passée ! La courbe seule ne sert donc pas à choisir le moment d’un rapport sur le cycle en cours, mais à comprendre rétrospectivement la durée de vos deux phases.',
      },
      {
        heading: 'Conditions rigoureuses de mesure',
        body: 'Elle doit être prise avec un thermomètre précis à deux décimales, chaque matin au réveil à heure régulière avant de poser le pied par terre. Fièvre, alcool la veille ou nuit écourtée faussent la mesure.',
      },
    ],
    scientificNotes:
      'Chez certaines femmes présentant une ovulation normale, la montée thermique peut être graduelle plutôt que brutale ; des capteurs nocturnes ou la combinaison avec la glaire réduisent les erreurs d’interprétation.',
    keyTakeaways: [
      'La hausse de température basale confirme que l’ovulation vient d’avoir lieu.',
      'Elle ne permet pas à elle seule d’anticiper l’ovulation avant qu’elle arrive.',
      'Fièvre, manque de sommeil ou décalage horaire modifient la lecture.',
    ],
    whenToConsult: null,
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['acog_fertility_awareness', 'nhs_trying_baby', 'owh_cycle'],
  },
  {
    slug: 'tests-ovulation-urinaires-mode-emploi',
    categorySlug: 'ovulation-fertilite',
    title: 'Tests d’ovulation urinaires (LH) : interprétation et pièges courants',
    shortDescription:
      'Bien utiliser les bandelettes LH pour repérer le pic pré-ovulatoire sans mauvaise lecture.',
    introduction:
      'Les tests d’ovulation vendus en pharmacie détectent l’élévation rapide de l’hormone lutéinisante (LH) dans les urines. Bien employés, ils repèrent les 24 à 36 heures précédant l’ovulation, à condition de connaître leurs limites.',
    sections: [
      {
        heading: 'Quand et comment réaliser le test',
        body: 'Contrairement aux tests de grossesse, beaucoup de tests de LH donnent de meilleurs résultats en milieu de journée ou en fin d’après-midi sans avoir bu excessivement dans les deux heures précédentes. Une ligne test aussi foncée ou plus foncée que la ligne contrôle indique un pic positif.',
      },
      {
        heading: 'Un pic de LH ne garantit pas à 100 % l’expulsion',
        body: 'Le test annonce le signal cérébral déclenchant l’ovulation imminente, mais ne prouve pas directement que l’ovocyte a été libéré. Dans certains profils comme le SOPK, plusieurs vagues de LH peuvent donner des faux positifs répétés.',
      },
      {
        heading: 'Éviter l’excès de tests coûteux',
        body: 'Commencer quelques jours avant la date estimée (en tenant compte de votre cycle le plus court) suffit largement, et il est inutile de continuer les bandelettes une fois le pic clairement positif.',
      },
    ],
    scientificNotes:
      'Certains tests digitaux mesurent à la fois l’œstrone-3-glucuronide (œstrogène urinaire) et la LH afin d’élargir le repérage aux jours précédant le pic.',
    keyTakeaways: [
      'Un test positif signifie que les 2 jours suivants sont les plus favorables pour concevoir.',
      'Une ligne pâle reste négative : la ligne test doit égaler ou dépasser la barre contrôle.',
      'En cas de SOPK, les tests de LH sont souvent moins fiables.',
    ],
    whenToConsult:
      'Consultez si vous n’observez jamais de pic de LH sur plusieurs cycles ou si vos cycles dépassent régulièrement 35 jours.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_trying_baby', 'acog_fertility_awareness', 'acog_pcos'],
  },
  {
    slug: 'methode-symptothermique-principes',
    categorySlug: 'ovulation-fertilite',
    title: 'Méthode symptothermique : croiser glaire et température',
    shortDescription:
      'Comprendre la double vérification des signes biologiques d’ouverture et de fermeture fertile.',
    introduction:
      'Contrairement aux calculs de calendrier comme la vieille méthode Ogino, la méthode symptothermique croise au moins deux marqueurs physiologiques quotidiens pour observer le cycle en temps réel.',
    sections: [
      {
        heading: 'Principe du double contrôle',
        body: 'L’ouverture de la fenêtre fertile repose principalement sur l’apparition de la glaire cervicale (ou une règle de début de cycle stricte), tandis que sa fermeture exige à la fois l’assèchement de la glaire et 3 températures hautes consécutives.',
      },
      {
        heading: 'Atouts en projet de conception',
        body: 'Apprendre à reconnaître ses propres signes rend le suivi plus autonome et aide à repérer rapidement une phase lutéale courte ou une anovulation répétée.',
      },
      {
        heading: 'Exigence en usage contraceptif',
        body: 'Si l’objectif est d’éviter une grossesse, la méthode demande une formation rigoureuse, une discipline quotidienne stricte et l’abstinence ou l’utilisation systématique du préservatif pendant toute la phase fertile.',
      },
    ],
    scientificNotes:
      'Selon l’OMS et le CDC, l’efficacité des méthodes basées sur l’observation de la fertilité passe de plus de 95–98 % en usage parfait à environ 76–88 % en usage courant selon la méthode et l’observance.',
    keyTakeaways: [
      'La symptothermie croise toujours glaire cervicale et température basale.',
      'Elle est très utile pour connaître son corps et optimiser un projet de grossesse.',
      'En contraception, toute approximation réduit nettement son efficacité réelle.',
    ],
    whenToConsult: null,
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['acog_fertility_awareness', 'cdc_contraception', 'who_contraception'],
  },
  {
    slug: 'duree-vie-ovocyte-24-heures',
    categorySlug: 'ovulation-fertilite',
    title: 'Pourquoi l’ovocyte ne vit que 12 à 24 heures après l’ovulation',
    shortDescription:
      'Comprendre la fenêtre biologique brève de l’ovocyte et l’importance des jours précédents.',
    introduction:
      'Beaucoup de personnes pensent encore que l’ovocyte attend plusieurs jours dans l’utérus. En réalité, sa fenêtre de fécondation est brève, ce qui explique pourquoi la présence préalable de spermatozoïdes est décisive.',
    sections: [
      {
        heading: 'Une cellule spécialisée à durée de vie courte',
        body: 'Une fois libéré de l’ovaire, l’ovocyte conserve sa capacité à être fécondé durant environ 12 à 24 heures dans le tiers externe de la trompe de Fallope. Passé ce délai sans rencontre avec un spermatozoïde, il se résorbe naturellement.',
      },
      {
        heading: 'Conséquence pratique pour concevoir',
        body: 'Attendre d’avoir la hausse de température du lendemain pour programmer un rapport risque souvent d’arriver trop tard. Les rapports les deux jours précédant l’ovulation placent déjà des spermatozoïdes prêts dans les trompes.',
      },
      {
        heading: 'Et l’implantation embryonnaire ?',
        body: 'S’il y a fécondation, l’embryon voyage ensuite pendant 5 à 6 jours dans la trompe puis s’implante dans l’endomètre entre 6 et 10 jours après l’ovulation, moment où commence la sécrétion de l’hormone hCG.',
      },
    ],
    scientificNotes:
      'C’est pourquoi un test urinaire de grossesse réalisé trop tôt (avant le retard de règles ou moins de 12–14 jours après l’ovulation) peut être faussement négatif malgré une conception récente.',
    keyTakeaways: [
      'L’ovocyte reste fécondable seulement 12 à 24 heures après sa libération.',
      'La nidation intervient environ une semaine après la fécondation.',
      'Faites un test de grossesse plutôt au premier jour de retard des règles pour éviter un faux négatif.',
    ],
    whenToConsult: null,
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_trying_baby', 'owh_cycle', 'mlp_pregnancy'],
  },
  {
    slug: 'position-du-col-uterin-cycle',
    categorySlug: 'ovulation-fertilite',
    title: 'Position et consistance du col de l’utérus au fil du cycle',
    shortDescription:
      'Savoir comment le col monte, s’assouplit et s’ouvre légèrement autour de l’ovulation.',
    introduction:
      'Comme la glaire, le col de l’utérus réagit aux variations d’œstrogènes et de progestérone. L’auto-observation du col reste facultative — la glaire suffit pour la plupart — mais peut intriguer lorsqu’on le sent changer au moment de placer une coupe ou un anneau.',
    sections: [
      {
        heading: 'En phase infertile : bas, ferme et fermé',
        body: 'Hors période ovulatoire, le col descend un peu plus bas dans le vagin, paraît ferme au toucher (un peu comme le bout du nez) et son orifice reste fermé.',
      },
      {
        heading: 'Autour de l’ovulation : haut, souple et entrouvert',
        body: 'Sous l’action des œstrogènes, le col remonte plus haut, devient mou (comme les lèvres) et s’entrouvre très légèrement pour laisser entrer les spermatozoïdes baignés de glaire.',
      },
      {
        heading: 'Précautions d’hygiène strictes',
        body: 'Si vous choisissez d’observer votre col, faites-le toujours avec des mains rigoureusement lavées à l’eau et au savon, ongles courts, à un moment calme, et abstenez-vous en cas d’infection vaginale ou de menace pendant une grossesse.',
      },
    ],
    scientificNotes:
      'L’observation du col est considérée comme un indice secondaire complémentaire : sa perception subjective demande plusieurs cycles d’apprentissage et reste moins standardisée que la glaire.',
    keyTakeaways: [
      'Le col remonte et s’assouplit brièvement autour de l’ovulation.',
      'Il est normal de sentir le col plus bas juste avant ou pendant les règles.',
      'Lavez toujours vos mains soigneusement avant toute exploration interne.',
    ],
    whenToConsult: null,
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['acog_fertility_awareness', 'owh_cycle', 'nhs_periods'],
  },
  {
    slug: 'spotting-et-douleur-ovulatoire',
    categorySlug: 'ovulation-fertilite',
    title: 'Léger saignement d’ovulation : mécanisme et limites d’interprétation',
    shortDescription:
      'Comprendre les traces rosées de milieu de cycle et quand vérifier un autre motif.',
    introduction:
      'Apercevoir une trace rosée mêlée à de la glaire filante au milieu du cycle touche une minorité de femmes de façon occasionnelle. Si l’explication hormonale est souvent bénigne, il ne faut pas attribuer automatiquement tout saignement à l’ovulation.',
    sections: [
      {
        heading: 'Le bref creux œstrogénique pré-ovulatoire',
        body: 'Juste au moment du pic de LH et de la rupture folliculaire, l’œstradiol marque une chute transitoire avant que le corps jaune ne prenne le relais. Chez certaines femmes, ce bref recul provoque un suintement minime de l’endomètre pendant quelques heures à un jour.',
      },
      {
        heading: 'Critères d’un spotting ovulatoire banal',
        body: 'Le saignement reste très discret (quelques traces rosées ou brunâtres diluées dans la glaire), dure moins de 48 heures et ne nécessite pas plusieurs protections pleines.',
      },
      {
        heading: 'Ne pas passer à côté d’une cause cervicale',
        body: 'Si le saignement survient après chaque rapport sexuel, dure plusieurs jours ou s’accompagne de pertes malodorantes ou de douleurs pelviennes, un examen du col et un dépistage IST s’imposent.',
      },
    ],
    scientificNotes:
      'Les saignements intermenstruels réguliers ne doivent être rattachés à l’ovulation qu’après vérification de l’absence de polype, d’infection à chlamydia ou de lésion du col.',
    keyTakeaways: [
      'Une légère trace rosée de 1 à 2 jours en milieu de cycle peut accompagner l’ovulation.',
      'Un flux rouge franc entre les règles n’est pas un simple spotting ovulatoire.',
      'Des saignements répétés après les rapports nécessitent un examen gynécologique.',
    ],
    whenToConsult:
      'Consultez si les saignements entre les règles sont abondants, durent plus de deux jours, se répètent chaque cycle ou suivent un rapport sexuel.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_bleeding', 'nhs_period_problems', 'nhs_chlamydia'],
  },
  {
    slug: 'fertilite-et-age-realites-biologiques',
    categorySlug: 'ovulation-fertilite',
    title: 'Âge et fertilité : repères objectifs sans alarmisme',
    shortDescription:
      'Comprendre l’évolution de la quantité et de la qualité ovocytaire au fil des décennies.',
    introduction:
      'Le discours sur l’horloge biologique oscille souvent entre tabou et anxiété excessive. Regarder les données biologiques avec nuance permet de faire des choix éclairés, sans culpabilité ni fausses promesses.',
    sections: [
      {
        heading: 'Une réserve fixée avant la naissance',
        body: 'Chaque personne née avec des ovaires possède son stock maximal de follicules avant sa naissance, puis ce stock décroît progressivement tout au long de la vie par un mécanisme naturel d’atrésie.',
      },
      {
        heading: 'Évolution progressive après 30 et 35 ans',
        body: 'La fertilité est maximale dans la vingtaine et au début de la trentaine, diminue modérément vers 32–35 ans, puis plus nettement après 37–40 ans en raison à la fois d’une baisse du nombre d’ovocytes et d’une hausse des anomalies chromosomiques ovocytaires.',
      },
      {
        heading: 'Des parcours possibles à chaque étape',
        body: 'Beaucoup de femmes conçoivent naturellement entre 35 et 40 ans ; simplement, le délai moyen s’allonge et le seuil recommandé pour consulter un spécialiste en cas de difficulté est abaissé à 6 mois d’essai dès 35 ans.',
      },
    ],
    scientificNotes:
      'L’âge maternel reste aujourd’hui le principal facteur prédictif des chances de naissance vivante, devant les marqueurs quantitatifs comme l’AMH ; l’âge paternel avancé (> 40–45 ans) exerce aussi un impact modéré.',
    keyTakeaways: [
      'La baisse de fertilité liée à l’âge est progressive, pas une coupure brutale à 35 ans.',
      'La qualité génétique des ovocytes évolue avec l’âge.',
      'À partir de 35 ans, il est recommandé de consulter dès 6 mois d’essai infructueux.',
    ],
    whenToConsult:
      'Consultez après 12 mois d’essai sans contraception avant 35 ans, ou après 6 mois dès 35 ans (et sans attendre en cas de trouble connu du cycle).',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_infertility', 'cdc_infertility', 'mlp_infertility'],
  },
  {
    slug: 'preparer-une-grossesse-bilan-preconceptionnel',
    categorySlug: 'ovulation-fertilite',
    title: 'Consultation préconceptionnelle : préparer sereinement une grossesse',
    shortDescription:
      'Faire le point sur vaccins, traitements chroniques et hygiène de vie avant d’essayer.',
    introduction:
      'Avant même d’arrêter sa contraception, une simple visite préconceptionnelle chez un médecin traitant, une sage-femme ou un gynécologue sécurise le tout début de grossesse, souvent avant même le retard de règles.',
    sections: [
      {
        heading: 'Vérifier vaccins et immunités',
        body: 'Le praticien vérifie notamment l’immunité contre la rubéole et la varicelle (dont les vaccins vivants se font avant la grossesse avec un mois de contraception), ainsi que le statut coqueluche ou hépatite B.',
      },
      {
        heading: 'Adapter les traitements chroniques en sécurité',
        body: 'Si vous suivez un traitement pour thyroïde, hypertension, épilepsie, migraine ou santé mentale, il ne faut jamais l’arrêter brutalement seule, mais vérifier avec votre médecin s’il est compatible avec la grossesse ou doit être relayé en amont.',
      },
      {
        heading: 'Prescrire la vitamine B9 et dépister les carences',
        body: 'La supplémentation en acide folique est démarrée dès le projet, et un bilan simple vérifie parfois ferritine, glycémie ou sérologies selon votre histoire.',
      },
    ],
    scientificNotes:
      'Les soins préconceptionnels réduisent significativement le risque de malformations du tube neural et les décompensations médicales précoces du premier trimestre.',
    keyTakeaways: [
      'Une visite préconceptionnelle se prévoit idéalement 1 à 3 mois avant l’arrêt contraceptif.',
      'Ne stoppez jamais seule un traitement chronique : adaptez-le avec votre médecin.',
      'C’est le meilleur moment pour mettre à jour vaccins et vitamine B9.',
    ],
    whenToConsult:
      'Prenez rendez-vous en amont si vous envisagez une grossesse et avez une maladie chronique, un traitement au long cours ou des antécédents obstétricaux complexes.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_trying_baby', 'owh_pregnancy', 'mlp_pregnancy'],
  },
  {
    slug: 'acide-folique-avant-conception',
    categorySlug: 'ovulation-fertilite',
    title: 'Acide folique (vitamine B9) : pourquoi commencer avant la grossesse',
    shortDescription:
      'Protéger la formation précoce du système nerveux embryonnaire dès les premières semaines.',
    introduction:
      'Le tube neural de l’embryon — future moelle épinière et futur cerveau — se referme dès la quatrième semaine suivant la conception, souvent au moment même où l’on découvre le test positif. Prendre de l’acide folique en amont est une prévention majeure.',
    sections: [
      {
        heading: 'Calendrier et dosage habituels',
        body: 'Les recommandations internationales conseillent 400 µg (0,4 mg) d’acide folique par jour dès l’arrêt de la contraception (idéalement au moins 1 mois avant la conception) et jusqu’à la fin du premier trimestre (12 semaines d’aménorrhée).',
      },
      {
        heading: 'Cas nécessitant un dosage plus élevé sur ordonnance',
        body: 'Un antécédent personnel ou familial d’anomalie de fermeture du tube neural, un diabète préexistant, certains traitements antiépileptiques ou une obésité sévère justifient parfois une dose adaptée prescrite par le médecin.',
      },
      {
        heading: 'Pourquoi l’alimentation seule ne suffit pas toujours',
        body: 'Même avec une alimentation riche en légumes verts à feuilles, légumineuses et noix, la forme synthétique en comprimé offre une biodisponibilité constante et garantie.',
      },
    ],
    scientificNotes:
      'La supplémentation périconceptionnelle en acide folique réduit jusqu’à 50–70 % l’incidence des anomalies de fermeture du tube neural comme le spina bifida.',
    keyTakeaways: [
      'Démarrez l’acide folique (400 µg/j) au moins 1 mois avant la conception si possible.',
      'Poursuivez-le tout au long du premier trimestre de grossesse.',
      'Certains antécédents médicaux nécessitent une dose spécifique prescrite.',
    ],
    whenToConsult:
      'Demandez un avis médical avant de concevoir pour vérifier la dose adaptée si vous prenez un traitement antiépileptique ou avez un antécédent familial.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_folic_acid', 'nhs_trying_baby', 'owh_pregnancy'],
  },
  {
    slug: 'hygiene-de-vie-et-fertilite-couple',
    categorySlug: 'ovulation-fertilite',
    title: 'Tabac, alcool, sommeil et fertilité : rôle des deux partenaires',
    shortDescription:
      'Mesurer l’impact des habitudes quotidiennes sur les ovocytes et les spermatozoïdes.',
    introduction:
      'La fertilité est un travail d’équipe biologique. Près d’un tiers des difficultés à concevoir impliquent un facteur masculin isolé ou mixte : les choix de vie des deux partenaires comptent dans les trois mois précédant la conception.',
    sections: [
      {
        heading: 'Tabac et vapotage : un frein démontré des deux côtés',
        body: 'Le tabagisme accélère la perte folliculaire ovarienne, altère la qualité embryonnaire et augmente le risque de fausse couche ou de grossesse extra-utérine. Chez l’homme, il réduit mobilité et intégrité de l’ADN des spermatozoïdes.',
      },
      {
        heading: 'Alcool, caféine et température testiculaire',
        body: 'Arrêter l’alcool dès le projet ou limiter fortement sa consommation avant conception protège la période précoce de grossesse. Modérer la caféine (≤ 200 mg/j) et éviter bains très chauds ou ordinateurs posés sur les genoux chez le partenaire masculin soutiennent la spermatogenèse.',
      },
      {
        heading: 'Sommeil et poids d’équilibre',
        body: 'Des nuits régulières et une activité physique modérée soutiennent à la fois l’ovulation et la qualité du sperme sans imposer de régime draconien.',
      },
    ],
    scientificNotes:
      'La maturation d’un cycle complet de spermatogenèse dure environ 74 jours : les améliorations d’hygiène de vie du partenaire se reflètent donc au bout de 2 à 3 mois.',
    keyTakeaways: [
      'Le tabac nuit nettement à la fertilité féminine comme masculine.',
      'L’abstinence d’alcool est recommandée dès le soupçon de grossesse et idéale dès les essais.',
      'La fertilité se prépare à deux environ 3 mois en amont.',
    ],
    whenToConsult: null,
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_trying_baby', 'cdc_infertility', 'who_infertility'],
  },
  {
    slug: 'delai-normal-pour-concevoir',
    categorySlug: 'ovulation-fertilite',
    title: 'Combien de temps faut-il en moyenne pour concevoir ?',
    shortDescription:
      'Comprendre les probabilités mensuelles réelles pour éviter de s’inquiéter trop vite.',
    introduction:
      'Même lorsque les deux partenaires sont en parfaite santé et ont des rapports bien placés, la conception reste un processus probabiliste. Connaître les statistiques réelles évite beaucoup d’inquiétudes durant les premiers mois.',
    sections: [
      {
        heading: 'Environ 20 à 25 % de chances par cycle à 25–30 ans',
        body: 'Chez un couple jeune sans trouble particulier, la probabilité d’obtenir une grossesse sur un cycle donné est d’environ 1 sur 4 ou 1 sur 5. Ne pas être enceinte au premier ou au troisième mois est donc statistiquement banal.',
      },
      {
        heading: 'Courbe cumulée sur 6 et 12 mois',
        body: 'Environ 60 à 70 % des couples conçoivent dans les 6 premiers mois et près de 80 à 85 % dans l’année suivant l’arrêt de la contraception.',
      },
      {
        heading: 'Savoir ne pas attendre trop longtemps non plus',
        body: 'En parallèle, si 12 mois passent avant 35 ans (ou 6 mois à partir de 35 ans), ou si un trouble du cycle est évident dès le départ, consulter permet d’agir efficacement sans perdre d’années précieuses.',
      },
    ],
    scientificNotes:
      'Parmi les couples n’ayant pas conçu au bout d’un an sans pathologie majeure identifiée, environ la moitié conçoit spontanément au cours de la deuxième année, mais un bilan initial reste recommandé à 12 mois.',
    keyTakeaways: [
      'Même en parfaite santé, chaque cycle offre environ 20–25 % de chances avant 30–32 ans.',
      'Plus de 8 couples sur 10 conçoivent dans les 12 mois d’essai.',
      'Le délai de patience recommandé avant bilan est de 12 mois (< 35 ans) ou 6 mois (≥ 35 ans).',
    ],
    whenToConsult:
      'Consultez sans attendre un an si vous avez des cycles très irréguliers, pas de règles, une endométriose connue ou plus de 35 ans après 6 mois d’essai.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_trying_baby', 'nhs_infertility', 'cdc_infertility'],
  },
  {
    slug: 'quand-consulter-pour-fertilite',
    categorySlug: 'ovulation-fertilite',
    title: 'Bilan d’infertilité : quand consulter selon son âge et son histoire',
    shortDescription:
      'Connaître les délais précis et les situations justifiant une évaluation précoce.',
    introduction:
      'L’infertilité se définit médicalement comme l’absence de grossesse après 12 mois de rapports réguliers non protégés. Certains contextes justifient toutefois de consulter plus tôt pour gagner du temps.',
    sections: [
      {
        heading: 'Règle générale selon l’âge',
        body: 'Avant 35 ans : après 12 mois d’essais réguliers (2 à 3 rapports par semaine). Entre 35 et 39 ans : dès 6 mois d’essai. À 40 ans et plus : dès le début du projet ou dans les 3 mois afin d’évaluer rapidement la situation.',
      },
      {
        heading: 'Situations justifiant un bilan d’emblée',
        body: 'Cycles très irréguliers ou aménorrhée, antécédent d’endométriose modérée/sévère, d’infection pelvienne (salpingite), de chirurgie ovarienne ou testiculaire, ou de chimiothérapie antérieure.',
      },
      {
        heading: 'Consulter en couple dès le premier rendez-vous',
        body: 'Le premier bilan implique les deux partenaires de manière équitable : un problème masculin est impliqué seul ou conjointement dans environ la moitié des cas.',
      },
    ],
    scientificNotes:
      'Selon l’OMS, environ 1 personne sur 6 dans le monde connaît une infertilité à un moment de sa vie ; il s’agit d’une affection médicale reconnue, jamais d’un échec personnel.',
    keyTakeaways: [
      'Consultez après 12 mois avant 35 ans, et après 6 mois dès 35 ans.',
      'Des règles absentes ou très irrégulières justifient de consulter sans attendre.',
      'Les deux partenaires doivent être évalués ensemble dès le bilan initial.',
    ],
    whenToConsult:
      'Prenez rendez-vous dès que vous dépassez les délais adaptés à votre âge ou si vous avez des antécédents pelviens ou hormonaux connus.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_infertility', 'nhs_infertility', 'cdc_infertility'],
  },
  {
    slug: 'premiers-examens-bilan-fertilite',
    categorySlug: 'ovulation-fertilite',
    title: 'Comment se déroule un premier bilan de fertilité ?',
    shortDescription:
      'Démystifier les examens de base : entretien, prise de sang, échographie, trompes et spermogramme.',
    introduction:
      'L’idée d’entrer dans un parcours de bilan de fertilité intimide souvent. En réalité, la première étape repose sur quelques examens simples et méthodiques visant à vérifier l’ovulation, les trompes, l’utérus et le sperme.',
    sections: [
      {
        heading: 'L’interrogatoire médical et le bilan hormonal',
        body: 'Le médecin recueille l’histoire des cycles, des grossesses ou fausses couches antérieures, des chirurgies et du mode de vie. Une prise de sang en début de cycle (FSH, LH, œstradiol, TSH, prolactine, parfois AMH) complète l’analyse.',
      },
      {
        heading: 'Échographie pelvienne et perméabilité des trompes',
        body: 'Une échographie pelvienne compte les petits follicules antraux et examine l’utérus (polypes, fibromes). Selon les cas, une hystérosalpingographie ou HyFoSy vérifie que les trompes sont bien perméables.',
      },
      {
        heading: 'Le spermogramme dès le premier temps',
        body: 'Simple et non invasif, le spermogramme évalue volume, concentration, mobilité et morphologie des spermatozoïdes avant même d’envisager des examens féminins plus techniques.',
      },
    ],
    scientificNotes:
      'Dans environ 15 à 25 % des bilans complets, aucune anomalie franche n’est retrouvée (« infertilité inexpliquée »), situation où des aides progressives offrent de bonnes perspectives.',
    keyTakeaways: [
      'Le bilan explore trois piliers : ovulation, trompes/utérus et spermogramme.',
      'Les premiers examens sont majoritairement non invasifs.',
      'Un résultat perturbé sur un seul examen est souvent recontrôlé avant conclusion.',
    ],
    whenToConsult: null,
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_infertility', 'mlp_infertility', 'cdc_infertility'],
  },
  {
    slug: 'facteur-masculin-fertilite-spermogramme',
    categorySlug: 'ovulation-fertilite',
    title: 'La fertilité concerne aussi le partenaire masculin : le spermogramme',
    shortDescription:
      'Comprendre l’importance du bilan masculin précoce et pourquoi un seul test ne suffit pas toujours.',
    introduction:
      'Trop souvent, les investigations commencent uniquement du côté féminin alors que la qualité spermatique pèse autant dans l’équation. Réaliser un spermogramme tôt évite mois d’attente et traitements inutiles.',
    sections: [
      {
        heading: 'Ce que mesure le spermogramme',
        body: 'Après 2 à 5 jours d’abstinence, l’analyse au laboratoire évalue le nombre total de spermatozoïdes, leur mobilité progressive (capacité à nager en avant) et leur forme typique selon les normes de l’OMS.',
      },
      {
        heading: 'Pourquoi contrôler à 3 mois si besoin',
        body: 'Une fièvre récente, un épisode infectieux, une période de grand stress ou un changement de rythme peuvent altérer transitoirement un spermogramme. Un second examen à 2–3 mois est donc souvent demandé avant de conclure.',
      },
      {
        heading: 'Causes courantes et prises en charge possibles',
        body: 'Varicocèle, infections génitales, déséquilibres hormonaux, exposition toxique ou facteurs génétiques peuvent être identifiés et parfois traités ou contournés efficacement.',
      },
    ],
    scientificNotes:
      'L’OMS estime qu’un facteur masculin contribue à environ 40 à 50 % des cas d’infertilité de couple, seul ou en association avec un facteur féminin.',
    keyTakeaways: [
      'Le bilan masculin est indispensable dès le début du bilan de fertilité.',
      'Une fièvre peut perturber les résultats pendant près de 3 mois.',
      'Un résultat anormal isolé doit toujours être confirmé par un second test.',
    ],
    whenToConsult:
      'Consultez un urologue ou médecin de fertilité en cas de spermogramme altéré ou d’antécédent de testicule non descendu, varicocèle ou traumatisme.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_infertility', 'nhs_infertility', 'cdc_infertility'],
  },
  {
    slug: 'sopk-et-ovulation-solutions',
    categorySlug: 'ovulation-fertilite',
    title: 'Ovulations rares ou SOPK : quelles options pour favoriser l’ovulation ?',
    shortDescription:
      'Savoir comment le syndrome des ovaires polykystiques affecte l’ovulation et quelles aides existent.',
    introduction:
      'Le SOPK est la première cause d’infertilité par trouble de l’ovulation — mais c’est aussi l’une de celles qui répondent le mieux aux prises en charge médicales simples.',
    sections: [
      {
        heading: 'Pourquoi l’ovulation tarde dans le SOPK',
        body: 'De nombreux follicules commencent leur croissance sans qu’un follicule dominant ne termine son parcours jusqu’au pic de LH, entraînant des cycles longs de 40 à 90 jours ou une absence d’ovulation.',
      },
      {
        heading: 'Première étape : mode de vie et équilibre métabolique',
        body: 'Activité physique régulière, alimentation à index glycémique modéré et, en cas de surpoids associé, une perte pondérale même modeste (5 à 10 %) suffisent souvent à restaurer des ovulations spontanées.',
      },
      {
        heading: 'Inducteurs d’ovulation sous suivi médical',
        body: 'Lorsque le mode de vie ne suffit pas, des comprimés inducteurs d’ovulation (létrozole ou citrate de clomifène selon protocole) suivis par échographie permettent fréquemment d’obtenir une ovulation efficace.',
      },
    ],
    scientificNotes:
      'Les recommandations internationales (2023) placent désormais le létrozole en première intention pharmacologique pour l’induction d’ovulation dans le SOPK, sous surveillance médicale stricte.',
    keyTakeaways: [
      'Avoir un SOPK ne signifie pas être stérile : beaucoup de femmes conçoivent naturellement ou avec un soutien léger.',
      'Une amélioration modeste de la sensibilité à l’insuline relance souvent l’ovulation.',
      'Les traitements inducteurs d’ovulation exigent un suivi échographique pour éviter les grossesses multiples.',
    ],
    whenToConsult:
      'Consultez dès le projet de grossesse si vous avez un SOPK ou des cycles très irréguliers, sans attendre 12 mois.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_pcos', 'acog_pcos', 'owh_pcos'],
  },
  {
    slug: 'fausse-couche-precoce-frequence-soutien',
    categorySlug: 'ovulation-fertilite',
    title: 'Fausse couche précoce : fréquence, causes habituelles et soutien',
    shortDescription:
      'Comprendre pourquoi les arrêts précoces de grossesse sont fréquents et rarement liés à un geste maternel.',
    introduction:
      'Une perte de grossesse avant 12–14 semaines touche environ 15 à 20 % des grossesses reconnues. Malgré sa fréquence, cet événement reste souvent vécu dans la solitude et une culpabilité injustifiée.',
    sections: [
      {
        heading: 'Cause la plus fréquente : anomalie chromosomique spontanée',
        body: 'Dans plus de la moitié des fausses couches du premier trimestre, il s’agit d’une erreur chromosomique aléatoire survenue lors de la division cellulaire initiale, empêchant le développement viable. Le stress quotidien, le travail ou le sport modéré n’en sont pas responsables.',
      },
      {
        heading: 'Suivi médical et récupération physique',
        body: 'Après confirmation échographique, la prise en charge peut être expectative, médicamenteuse ou chirurgicale douce selon votre choix et la situation clinique. Les règles reviennent habituellement en 4 à 6 semaines.',
      },
      {
        heading: 'Ne pas négliger le deuil émotionnel',
        body: 'Même précoce, une grossesse arrêtée peut susciter tristesse, colère ou vide important. En parler à votre médecin, une sage-femme ou un psychologue fait pleinement partie des soins.',
      },
    ],
    scientificNotes:
      'Une fausse couche isolée n’augmente pratiquement pas le risque lors d’une grossesse suivante ; en revanche, trois pertes consécutives (parfois dès deux selon l’âge) motivent un bilan spécifique des fausses couches répétées.',
    keyTakeaways: [
      'Les fausses couches précoces sont fréquentes et presque jamais causées par ce que vous avez fait.',
      'La grande majorité des femmes mènent ensuite une grossesse à terme normale.',
      'En cas de saignements abondants avec fièvre ou douleur vive, consultez en urgence.',
    ],
    whenToConsult:
      'Consultez immédiatement en cas de saignements abondants pendant la grossesse, douleur unilatérale ou fièvre ; demandez un bilan en cas de pertes répétées.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_pregnancy', 'owh_pregnancy', 'mlp_pregnancy'],
  },
  {
    slug: 'apres-arret-contraception-delai-fertilite',
    categorySlug: 'ovulation-fertilite',
    title: 'Délai de retour de la fertilité après chaque type de contraception',
    shortDescription:
      'Savoir combien de temps attendre selon qu’on arrête pilule, DIU, implant ou injection.',
    introduction:
      'À l’exception notable d’une méthode injectable particulière, la grande majorité des contraceptions réversibles n’altère pas la durée d’attente pour concevoir. Clarifier ce calendrier évite de fausses idées.',
    sections: [
      {
        heading: 'DIU cuivre, DIU hormonal et implant : retour immédiat',
        body: 'Dès le retrait d’un stérilet (au cuivre ou hormonal) ou d’un implant sous-cutané, les hormones résiduelles disparaissent en quelques jours et la fertilité retrouve aussitôt le niveau correspondant à votre âge.',
      },
      {
        heading: 'Pilules, patch et anneau : pas de période de « détox » nécessaire',
        body: 'Il n’est pas nécessaire d’attendre trois mois pour « nettoyer le corps » avant d’essayer de concevoir : une grossesse survenant dès le premier cycle après la pilule se déroule tout aussi normalement.',
      },
      {
        heading: 'Injection progestative trimestrielle : patience jusqu’à 6–12 mois',
        body: 'Le dépôt musculaire d’acétate de médroxyprogestérone met parfois 6 à 12 mois à s’éliminer complètement après la dernière injection ; il faut donc anticiper en conséquence si un projet de grossesse approche.',
      },
    ],
    scientificNotes:
      'Les méta-analyses montrent des taux de grossesse à 12 mois comparables entre anciennes utilisatrices de contraceptifs réversibles et femmes n’en ayant jamais utilisé.',
    keyTakeaways: [
      'Le retour à la fertilité est quasi immédiat après retrait de DIU ou d’implant.',
      'Aucune pause obligatoire n’est scientifiquement requise après l’arrêt de la pilule.',
      'Seule l’injection trimestrielle retarde fréquemment la reprise ovulatoire de plusieurs mois.',
    ],
    whenToConsult:
      'Consultez si vos règles ne reviennent pas 3 mois après l’arrêt d’une pilule ou d’un implant (hors grossesse) ou plus de 12 mois après la dernière injection.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_contraception', 'cdc_contraception', 'nhs_trying_baby'],
  },

  // =========================================================================
  // CATÉGORIE 6 : Contraception et prévention (20 leçons)
  // =========================================================================
  {
    slug: 'choisir-sa-contraception-criteres',
    categorySlug: 'contraception-prevention',
    title: 'Choisir sa contraception : efficacité, mode de vie et santé',
    shortDescription:
      'Identifier la méthode adaptée à vos priorités médicales, quotidiennes et personnelles.',
    introduction:
      'Il n’existe pas une « meilleure contraception universelle », mais une méthode la plus adaptée à vous à un instant donné de votre vie. Vos critères de confort comptent autant que l’efficacité théorique.',
    sections: [
      {
        heading: 'Les questions pratiques à se poser',
        body: 'Souhaitez-vous ne pas y penser tous les jours (DIU, implant) ou préférez-vous garder le contrôle quotidien/mensuel ? Voulez-vous conserver vos règles naturelles ou réduire flux et douleurs ? Avez-vous besoin d’une protection contre les IST ?',
      },
      {
        heading: 'Antécédents médicaux déterminants',
        body: 'Tabagisme, migraines avec aura, hypertension, antécédents personnels ou familiaux de thrombose ou allaitement orientent le professionnel grâce aux critères d’éligibilité médicale de l’OMS.',
      },
      {
        heading: 'Une décision toujours révisable',
        body: 'Une contraception mal tolérée (saignements gênants, baisse de moral, sécheresse) ne doit pas être subie en silence : changer de dosage ou de méthode fait partie d’un suivi normal.',
      },
    ],
    scientificNotes:
      'L’OMS propose une classification en 4 catégories d’éligibilité médicale pour garantir qu’aucune méthode hormonale ou mécanique n’expose une utilisatrice à un risque évitable.',
    keyTakeaways: [
      'La meilleure contraception est celle qui s’intègre facilement dans votre quotidien sans gêne.',
      'Vos antécédents médicaux guident le choix sûr avec votre médecin ou sage-femme.',
      'Seuls les préservatifs protègent simultanément des IST.',
    ],
    whenToConsult:
      'Consultez votre médecin ou sage-femme si votre contraception actuelle provoque des effets indésirables gênants après 3 mois d’adaptation.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_contraception', 'nhs_contraception', 'cdc_contraception'],
  },
  {
    slug: 'efficacite-theorique-vs-efficacite-reelle',
    categorySlug: 'contraception-prevention',
    title: 'Efficacité théorique et efficacité pratique : comprendre l’écart',
    shortDescription:
      'Pourquoi l’indice de Pearl diffère selon que l’utilisation est idéale ou dans la vraie vie.',
    introduction:
      'Sur les notices, la pilule affiche plus de 99 % d’efficacité, mais son efficacité en usage courant tourne autour de 91 à 93 %. Comprendre cette différence aide à choisir sans surprise.',
    sections: [
      {
        heading: 'Définition des deux mesures',
        body: 'L’efficacité théorique (usage parfait) mesure le risque de grossesse sur un an lorsqu’aucune erreur ni oubli n’arrive jamais. L’efficacité pratique (usage courant) reflète la vie réelle avec oublis occasionnels, retards de renouvellement ou troubles digestifs.',
      },
      {
        heading: 'Pourquoi DIU et implant réduisent cet écart à zéro',
        body: 'Les contraceptions réversibles de longue durée (LARC : implant et stérilets) ne dépendent d’aucun geste quotidien une fois posées : leur efficacité réelle dépasse 99 %, presque identique à leur efficacité théorique.',
      },
      {
        heading: 'Préservatifs : l’importance du geste correct',
        body: 'Bien utilisés à chaque rapport du début à la fin, les préservatifs externes atteignent 98 % d’efficacité théorique ; en usage courant (pose tardive, taille inadaptée, absence de lubrifiant adapté), l’efficacité pratique descend vers 85–87 %.',
      },
    ],
    scientificNotes:
      'Le taux d’échec contraceptif est calculé pour 100 femmes utilisant la méthode pendant un an (indice de Pearl ou analyse de survie sur 12 mois).',
    keyTakeaways: [
      'L’usage courant inclut les oublis et retards de la vie quotidienne.',
      'Implant et DIU conservent plus de 99 % d’efficacité dans la vraie vie.',
      'Associer méthode longue/hormonale + préservatif maximise à la fois sécurité et protection IST.',
    ],
    whenToConsult: null,
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['cdc_contraception', 'who_contraception', 'acog_larc'],
  },
  {
    slug: 'pilule-combinee-oestroprogestative',
    categorySlug: 'contraception-prevention',
    title: 'La pilule œstroprogestative : mode d’action, avantages et précautions',
    shortDescription:
      'Comprendre comment la pilule combinée bloque l’ovulation et quelles contre-indications vérifier.',
    introduction:
      'Associant un œstrogène et un progestatif, la pilule combinée reste très utilisée pour sa régularité et ses bénéfices sur les règles abondantes ou douloureuses. Son usage exige toutefois un bilan des contre-indications vasculaires.',
    sections: [
      {
        heading: 'Trois verrous contraceptifs complémentaires',
        body: 'Elle agit principalement en bloquant le pic de FSH/LH (donc pas d’ovulation), tout en épaississant la glaire cervicale et en amincissant l’endomètre.',
      },
      {
        heading: 'Bénéfices non contraceptifs courants',
        body: 'Réduction marquée des crampes menstruelles, règles plus légères et prévisibles (ou suppression des saignements en prise continue selon avis médical), et amélioration fréquente de l’acné hormonale.',
      },
      {
        heading: 'Contre-indications cardiovasculaires à dépister',
        body: 'Les œstrogènes augmentent légèrement le risque de caillot veineux (phlébite, embolie) ou artériel. Ils sont contre-indiqués en cas de migraine avec aura, d’hypertension non contrôlée, de tabagisme après 35 ans ou d’antécédent de thrombose.',
      },
    ],
    scientificNotes:
      'Le risque de thrombose veineuse sous pilule combinée reste faible en valeur absolue (environ 5 à 12 cas pour 10 000 femmes par an selon le progestatif, contre ~2 hors pilule et ~20 pendant la grossesse), d’où la nécessité d’un interrogatoire ciblé.',
    keyTakeaways: [
      'La pilule combinée bloque l’ovulation et réduit souvent douleurs et flux.',
      'Elle doit toujours être précédée d’un contrôle de tension et des facteurs de risque vasculaire.',
      'Les saignements sous plaquette placebo sont des saignements de privation, pas des règles naturelles.',
    ],
    whenToConsult:
      'Consultez en urgence en cas de douleur ou gonflement d’un mollet, douleur thoracique, essoufflement brutal ou mal de tête sévère inhabituel.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_contraception', 'who_contraception', 'mlp_birth_control'],
  },
  {
    slug: 'pilule-progestative-microdosee',
    categorySlug: 'contraception-prevention',
    title: 'La pilule progestative (sans œstrogènes) : pour qui et comment la prendre',
    shortDescription:
      'Découvrir cette option sûre en cas d’allaitement, de migraine avec aura ou de risque vasculaire.',
    introduction:
      'Ne contenant qu’un progestatif sans œstrogènes, la pilule progestative convient à de nombreuses femmes ayant une contre-indication aux pilules combinées, y compris en post-partum ou après 35 ans chez les fumeuses.',
    sections: [
      {
        heading: 'Mode d’action et prise continue sans pause',
        body: 'Elle épaissit la glaire cervicale pour bloquer les spermatozoïdes et, selon la molécule (désogestrel, drospirénone), inhibe aussi l’ovulation dans la grande majorité des cycles. Elle se prend tous les jours en continu, sans semaine d’arrêt.',
      },
      {
        heading: 'Tolérance horaire selon la génération',
        body: 'Les anciennes microprogestatives (lévonorgestrel) exigent une prise stricte à heure fixe (fenêtre de 3 heures maximum), alors que les plus récentes (désogestrel 12 h, drospirénone 24 h) offrent plus de marge.',
      },
      {
        heading: 'Effet fréquent sur les saignements',
        body: 'Le profil de saignement devient souvent imprévisible les premiers mois : règles absentes, très espacées ou petits spottings irréguliers, ce qui est médicalement bénin.',
      },
    ],
    scientificNotes:
      'Les pilules uniquement progestatives n’augmentent pas significativement le risque de thrombose veineuse profonde, expliquant leur large admissibilité dans les critères de l’OMS.',
    keyTakeaways: [
      'Elle ne contient pas d’œstrogènes et convient à l’allaitement ou aux migraines avec aura.',
      'Vérifiez sur votre notice la marge de retard autorisée (3 h, 12 h ou 24 h).',
      'L’absence de règles ou un léger spotting sont fréquents et sans gravité.',
    ],
    whenToConsult:
      'Consultez si des saignements irréguliers persistent et vous gênent au-delà de 3 à 6 mois.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_contraception', 'who_contraception', 'cdc_contraception'],
  },
  {
    slug: 'oubli-de-pilule-conduite-a-tenir',
    categorySlug: 'contraception-prevention',
    title: 'Oubli de pilule : les bons réflexes selon le délai et le type',
    shortDescription:
      'Savoir réagir immédiatement après un oubli pour éviter une grossesse non souhaitée.',
    introduction:
      'Un oubli de pilule peut arriver à tout le monde. La marche à suivre dépend du nombre d’heures de retard, de la molécule exacte et de la semaine de la plaquette. Avoir les repères essentiels évite la panique.',
    sections: [
      {
        heading: 'Vérifier la fenêtre de tolérance de votre pilule',
        body: 'Pour la plupart des pilules combinées (et le désogestrel), un retard inférieur à 12 heures (ou 24 h pour certaines notices récentes) conserve l’efficacité : prenez le comprimé oublié aussitôt et poursuivez normalement.',
      },
      {
        heading: 'Au-delà du délai maximal autorisé',
        body: 'Prenez immédiatement le dernier comprimé oublié (même si cela fait deux comprimés le même jour), poursuivez la plaquette et utilisez des préservatifs pendant les 7 jours suivants (ou selon la notice exacte de votre pilule).',
      },
      {
        heading: 'Quand recourir à la contraception d’urgence',
        body: 'Si vous avez eu des rapports non protégés dans les 5 jours précédant un oubli important (notamment en première semaine après la pause), demandez rapidement conseil en pharmacie pour une contraception d’urgence adaptée — attention, l’ulipristal acétate nécessite d’adapter la reprise de pilule.',
      },
    ],
    scientificNotes:
      'L’interaction pharmacologique entre l’ulipristal acétate (EllaOne) et les progestatifs impose d’attendre 5 jours avant de reprendre sa pilule avec préservatif en relais, contrairement au lévonorgestrel.',
    keyTakeaways: [
      'Prenez le comprimé oublié dès que vous vous en rendez compte et lisez la notice exacte.',
      'Utilisez le préservatif en sécurité pendant au moins 7 jours après un oubli hors délai.',
      'Demandez avis au pharmacien avant de prendre une pilule du lendemain sous contraception hormonale.',
    ],
    whenToConsult:
      'Contactez immédiatement un pharmacien, une sage-femme ou un centre de santé sexuelle en cas d’oubli multiple ou de rapport récent à risque.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_contraception', 'cdc_contraception', 'mlp_birth_control'],
  },
  {
    slug: 'implant-contraceptif-efficacite-saignements',
    categorySlug: 'contraception-prevention',
    title: 'L’implant contraceptif sous-cutané : fonctionnement et effets possibles',
    shortDescription:
      'Comprendre cette méthode discrète de 3 ans offrant la plus haute efficacité contraceptive.',
    introduction:
      'Petit bâtonnet souple de la taille d’une allumette placé sous anesthésie locale à la face interne du bras, l’implant libère en continu un progestatif (étonogestrel) pendant 3 ans.',
    sections: [
      {
        heading: 'Une efficacité supérieure à 99,9 %',
        body: 'En supprimant l’ovulation et en épaississant la glaire cervicale sans dépendre d’aucune prise quotidienne, l’implant présente le taux d’échec le plus bas des méthodes réversibles.',
      },
      {
        heading: 'Modification fréquente du profil des règles',
        body: 'Sans œstrogènes, l’implant modifie le rythme des saignements : environ une utilisatrice sur cinq n’a plus de règles, d’autres gardent des règles légères ou au contraire connaissent des saignements irréguliers imprévisibles.',
      },
      {
        heading: 'Pose et retrait rapides au cabinet',
        body: 'Le retrait s’effectue en quelques minutes sous anesthésie locale à tout moment dès que vous le souhaitez, avec retour immédiat de la fertilité.',
      },
    ],
    scientificNotes:
      'L’implant est compatible avec l’allaitement, le tabagisme et la plupart des profils médicaux contre-indiquant les œstrogènes ; certains inducteurs enzymatiques (comme la rifampicine ou le millepertuis) peuvent toutefois réduire son efficacité.',
    keyTakeaways: [
      'L’implant protège pendant 3 ans avec plus de 99,9 % d’efficacité.',
      'Des saignements irréguliers ou une absence de règles sont possibles.',
      'Son retrait restaure la fertilité en quelques jours.',
    ],
    whenToConsult:
      'Consultez si vous ne palpez plus l’implant sous la peau, si le site devient rouge et douloureux ou si des saignements continus vous fatiguent après 3 mois.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['acog_larc', 'nhs_contraception', 'cdc_contraception'],
  },
  {
    slug: 'diu-au-cuivre-sans-hormones',
    categorySlug: 'contraception-prevention',
    title: 'Le stérilet (DIU) au cuivre : contraception durable sans hormones',
    shortDescription:
      'Découvrir le fonctionnement du cuivre, sa durée d’action et son impact sur les règles.',
    introduction:
      'Le dispositif intra-utérin (DIU) au cuivre convient aux femmes souhaitant une contraception très fiable, de longue durée (5 à 10 ans selon le modèle) et entièrement dépourvue d’hormones, permettant de conserver son cycle ovulatoire naturel.',
    sections: [
      {
        heading: 'Comment le cuivre empêche la grossesse',
        body: 'Les ions cuivre libérés en quantité infime dans la cavité utérine immobilisent les spermatozoïdes et créent un environnement local défavorable à la fécondation, sans bloquer l’ovulation.',
      },
      {
        heading: 'Impact attendu sur le flux et les crampes',
        body: 'Dans les 3 à 6 premiers mois, les règles deviennent souvent un peu plus abondantes et parfois plus sensibles. Si vous avez déjà des règles hémorragiques ou très douloureuses, une autre option peut être plus confortable.',
      },
      {
        heading: 'Pose possible même sans avoir eu d’enfant',
        body: 'Contrairement à un vieux préjugé, les modèles courts ou standards de DIU sont utilisables chez les femmes jeunes et nullipares.',
      },
    ],
    scientificNotes:
      'Les recommandations de l’ACOG et de l’OMS confirment que le DIU au cuivre n’augmente pas le risque d’infertilité ultérieure et reste l’un des contraceptifs les plus sûrs pour tous les âges.',
    keyTakeaways: [
      'Le DIU au cuivre protège 5 à 10 ans sans aucune hormone.',
      'Il préserve le cycle naturel mais peut allonger ou intensifier les règles.',
      'Il est parfaitement accessible même sans grossesse antérieure.',
    ],
    whenToConsult:
      'Consultez en cas de fièvre, douleurs pelviennes inhabituelles après la pose, ou si vous pensez ressentir l’embout dur du DIU dans le vagin.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['acog_larc', 'nhs_contraception', 'who_contraception'],
  },
  {
    slug: 'diu-hormonal-progestatif',
    categorySlug: 'contraception-prevention',
    title: 'Le stérilet (DIU) hormonal : action locale et réduction des règles',
    shortDescription:
      'Comprendre le DIU au lévonorgestrel, très utilisé aussi contre les règles abondantes.',
    introduction:
      'Petit dispositif souple libérant localement de faibles doses de lévonorgestrel directement dans l’utérus, le DIU hormonal offre à la fois une contraception très efficace (3 à 8 ans selon dosage) et une réduction nette des saignements.',
    sections: [
      {
        heading: 'Une action essentiellement intra-utérine',
        body: 'Le progestatif épaissit la glaire cervicale et amincit fortement l’endomètre avec un passage sanguin très faible. La majorité des utilisatrices continuent d’ailleurs d’ovuler normalement, surtout après les premiers mois.',
      },
      {
        heading: 'Traitement reconnu des ménorragies et de l’adénomyose',
        body: 'Grâce à l’atrophie douce de la muqueuse utérine, le volume menstruel chute souvent de 80 à 90 % au bout de quelques mois, et les douleurs de règles diminuent nettement.',
      },
      {
        heading: 'Adaptation des 3 à 6 premiers mois',
        body: 'Un léger spotting irrégulier est fréquent les premières semaines avant que les règles deviennent très légères ou disparaissent complètement, sans danger pour l’organisme.',
      },
    ],
    scientificNotes:
      'Le DIU au lévonorgestrel à 52 mg figure en première ligne thérapeutique des recommandations NHS et ACOG pour les saignements menstruels abondants sans anomalie structurelle majeure.',
    keyTakeaways: [
      'Le DIU hormonal protège 3 à 8 ans avec plus de 99 % d’efficacité.',
      'Il réduit considérablement l’abondance et souvent la douleur des règles.',
      'Le passage hormonal dans la circulation générale reste très faible.',
    ],
    whenToConsult:
      'Consultez en cas de douleur vive, de fièvre dans les semaines suivant la pose ou de disparition brutale des fils accompagnée de douleurs.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['acog_larc', 'nhs_heavy_periods', 'nhs_contraception'],
  },
  {
    slug: 'anneau-vaginal-et-patch-contraceptif',
    categorySlug: 'contraception-prevention',
    title: 'Anneau vaginal et patch contraceptif : alternatives hebdomadaires ou mensuelles',
    shortDescription:
      'Connaître ces options combinées pratiques pour éviter la prise quotidienne de pilule.',
    introduction:
      'Pour les personnes appréciant les effets d’une pilule combinée mais oubliant souvent le comprimé quotidien, l’anneau vaginal mensuel et le patch cutané hebdomadaire proposent exactement les mêmes hormones sous une autre voie d’administration.',
    sections: [
      {
        heading: 'L’anneau vaginal : 3 semaines en place',
        body: 'Anneau souple et fin placé soi-même au fond du vagin (où il ne se sent pas s’il est bien positionné), il libère œstrogènes et progestatif pendant 21 jours puis se retire pour 7 jours de pause (ou se remplace en continu sur avis médical).',
      },
      {
        heading: 'Le patch cutané : changé une fois par semaine',
        body: 'Collé sur peau propre et sèche (fesse, abdomen, haut du bras ou dos, jamais sur les seins) pendant 3 semaines consécutives puis 1 semaine sans patch, il résiste à la douche et au sport.',
      },
      {
        heading: 'Mêmes précautions vasculaires que la pilule combinée',
        body: 'Contenant des œstrogènes, anneau et patch partagent les mêmes contre-indications (tabac > 35 ans, migraine avec aura, risque de thrombose). En revanche, ils gardent leur efficacité en cas de vomissements.',
      },
    ],
    scientificNotes:
      'En cas de décollement partiel du patch supérieur à 24 h ou d’expulsion de l’anneau hors du vagin pendant plus de 3 heures, il faut appliquer une procédure de rattrapage avec préservatif.',
    keyTakeaways: [
      'Anneau et patch évitent la prise quotidienne mais contiennent des œstrogènes.',
      'Ils ne sont pas affectés par les vomissements ou diarrhées passagères.',
      'Ils partagent exactement les mêmes contre-indications médicales que la pilule combinée.',
    ],
    whenToConsult:
      'Consultez si vous présentez les mêmes signes d’alerte vasculaire que sous pilule ou des irritations cutanées sous le patch.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_contraception', 'cdc_contraception', 'mlp_birth_control'],
  },
  {
    slug: 'preservatif-externe-et-interne-double-protection',
    categorySlug: 'contraception-prevention',
    title: 'Préservatifs externe et interne : seule protection contre les IST',
    shortDescription:
      'Maîtriser la pose, la lubrification et l’association avec d’autres contraceptifs.',
    introduction:
      'Qu’il soit porté sur le pénis (externe) ou placé à l’intérieur du vagin (interne), le préservatif est irremplaçable : c’est l’unique méthode protégeant efficacement contre les infections sexuellement transmissibles en plus d’éviter une grossesse.',
    sections: [
      {
        heading: 'Règles d’or pour ne pas rompre ou faire glisser',
        body: 'Vérifiez la date de péremption et la norme CE/ISO, pincez le réservoir pour chasser l’air à la pose, déroulez dès le début du contact génital, et utilisez exclusivement un lubrifiant à base d’eau ou de silicone avec le latex (jamais d’huile ou de vaseline, qui fragilisent le latex).',
      },
      {
        heading: 'L’atout du préservatif interne (féminin)',
        body: 'En nitrile ou polyuréthane (idéal en cas d’allergie au latex), il peut être mis en place plusieurs heures avant le rapport et offre une autonomie appréciée.',
      },
      {
        heading: 'La double protection avec un partenaire récent',
        body: 'Associer préservatif + pilule, DIU ou implant combine plus de 99 % de sécurité contraceptive et une barrière contre VIH, chlamydia, gonorrhée et hépatite B.',
      },
    ],
    scientificNotes:
      'Ne jamais superposer deux préservatifs (externe + externe ou externe + interne) : les frottements augmentent fortement le risque de déchirure.',
    keyTakeaways: [
      'Seul le préservatif protège des IST (VIH, chlamydia, gonocoque…).',
      'N’utilisez jamais de corps gras (huile, beurre, vaseline) avec un préservatif en latex.',
      'Ne superposez jamais deux préservatifs en même temps.',
    ],
    whenToConsult:
      'En cas de rupture ou glissement du préservatif, agissez vite : contraception d’urgence et bilan d’exposition IST si partenaire au statut inconnu.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_stis', 'nhs_contraception', 'cdc_sti'],
  },
  {
    slug: 'contraception-urgence-pilule-lendemain',
    categorySlug: 'contraception-prevention',
    title: 'Contraception d’urgence hormonale : délais et fonctionnement',
    shortDescription:
      'Comprendre la différence entre lévonorgestrel (3 jours) et ulipristal acétate (5 jours).',
    introduction:
      'Après un rapport non ou mal protégé (oubli de pilule, rupture de préservatif), la contraception d’urgence permet de réduire nettement le risque de grossesse en retardant l’ovulation — plus elle est prise tôt, plus elle est efficace.',
    sections: [
      {
        heading: 'Mécanisme : retarder l’ovulation, pas interrompre une grossesse',
        body: 'Ces comprimés agissent en différant ou bloquant le pic de LH de quelques jours afin que les spermatozoïdes perdent leur pouvoir fécondant avant l’arrivée de l’ovocyte. Ils ne sont pas abortifs et n’agissent plus si l’ovulation a déjà eu lieu.',
      },
      {
        heading: 'Lévonorgestrel (jusqu’à 72 h) vs ulipristal (jusqu’à 120 h)',
        body: 'Le lévonorgestrel doit être pris dans les 3 jours (72 h) et perd en efficacité après un poids corporel élevé (~75 kg). L’ulipristal acétate reste efficace jusqu’à 5 jours (120 h), notamment juste avant le pic de LH, mais interagit avec les pilules progestatives.',
      },
      {
        heading: 'Suites normales et contrôle par test de grossesse',
        body: 'Les règles suivantes peuvent être légèrement avancées ou retardées. En cas de retard supérieur à 5–7 jours ou 3 semaines après la prise si doute, faites un test de grossesse.',
      },
    ],
    scientificNotes:
      'En cas de vomissement dans les 3 heures suivant la prise du comprimé, une nouvelle dose doit être prise rapidement avec conseil pharmaceutique.',
    keyTakeaways: [
      'Prenez la contraception d’urgence le plus tôt possible après le rapport à risque.',
      'Elle retarde l’ovulation : si l’ovulation est déjà passée, seul un DIU cuivre en urgence reste très efficace.',
      'Faites un test de grossesse environ 3 semaines après en cas de doute ou de retard.',
    ],
    whenToConsult:
      'Consultez rapidement si vos règles suivantes ont plus de 7 jours de retard, sont anormalement faibles ou s’accompagnent de douleurs pelviennes.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_contraception', 'who_contraception', 'cdc_contraception'],
  },
  {
    slug: 'diu-cuivre-en-contraception-urgence',
    categorySlug: 'contraception-prevention',
    title: 'Le DIU au cuivre comme contraception d’urgence jusqu’à 5 jours',
    shortDescription:
      'Connaître la méthode d’urgence la plus efficace à plus de 99 %, même après ovulation.',
    introduction:
      'Peu de personnes le savent : le stérilet au cuivre est en réalité la contraception d’urgence la plus efficace qui existe. Posé jusqu’à 5 jours après un rapport à risque, il offre ensuite une protection durable sur plusieurs années.',
    sections: [
      {
        heading: 'Efficacité supérieure à 99 % même proche de l’ovulation',
        body: 'Contrairement aux comprimés d’urgence qui deviennent inefficaces une fois l’ovulation déclenchée, le cuivre empêche la fécondation et l’implantation précoce pendant les 5 jours suivant le rapport non protégé (ou jusqu’à 5 jours après la date estimée d’ovulation).',
      },
      {
        heading: 'Double avantage immédiat et à long terme',
        body: 'Sauf contre-indication infectieuse aiguë, une fois posé pour l’urgence par un médecin ou une sage-femme, le DIU peut être conservé comme contraception principale pour 5 à 10 ans — ou retiré après les règles suivantes.',
      },
      {
        heading: 'Organisation pratique sans délai',
        body: 'Prenez si possible un comprimé d’urgence en attendant le rendez-vous si la pose ne peut pas avoir lieu immédiatement le jour même.',
      },
    ],
    scientificNotes:
      'L’efficacité du DIU au cuivre en contraception d’urgence est estimée autour de 99,9 %, sans diminution liée au poids corporel ni aux interactions médicamenteuses.',
    keyTakeaways: [
      'Le DIU au cuivre peut être posé en urgence jusqu’à 5 jours après un rapport à risque.',
      'C’est la méthode d’urgence la plus efficace (> 99 %), quel que soit le poids.',
      'Il assure ensuite une contraception sans hormones durable si vous souhaitez le garder.',
    ],
    whenToConsult:
      'Contactez sans attendre un centre de santé sexuelle, une sage-femme ou un gynécologue en précisant qu’il s’agit d’une pose d’urgence.',
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['acog_larc', 'nhs_contraception', 'cdc_contraception'],
  },
  {
    slug: 'methodes-naturelles-limites-contraceptives',
    categorySlug: 'contraception-prevention',
    title: 'Méthodes d’observation du cycle en contraception : rigueur et risques',
    shortDescription:
      'Comprendre les conditions strictes requises pour éviter une grossesse sans dispositif ni hormone.',
    introduction:
      'Certaines femmes choisissent des méthodes basées sur la connaissance de la fertilité pour éviter une grossesse sans hormones ni DIU. Pour qu’une telle approche soit sérieuse, la différence entre calcul approximatif et observation rigoureuse doit être parfaitement claire.',
    sections: [
      {
        heading: 'Pourquoi le simple calendrier d’application ne suffit pas',
        body: 'Les algorithmes prédictifs basés uniquement sur vos anciennes dates de règles ne peuvent pas prévoir une ovulation soudainement avancée par un changement de rythme : c’est une cause fréquente de grossesse non prévue.',
      },
      {
        heading: 'Critères d’une méthode symptothermique sérieuse',
        body: 'Observer tous les jours glaire cervicale et température basale, appliquer des règles validées sans approximation, et utiliser systématiquement une protection barrière (ou l’abstinence) durant toute la période fertile potentielle.',
      },
      {
        heading: 'Périodes où ces méthodes deviennent inadaptées',
        body: 'En post-partum avant le retour de cycles réguliers, en périménopause, en cas de SOPK ou de cycles très irréguliers, l’interprétation devient beaucoup plus risquée.',
      },
    ],
    scientificNotes:
      'Selon les chiffres du CDC et de l’OMS, les méthodes naturelles présentent un taux d’échec courant de l’ordre de 12 à 24 % par an tous protocoles confondus, contre ~2 à 5 % pour la symptothermie stricte enseignée et appliquée rigoureusement.',
    keyTakeaways: [
      'Ne vous fiez jamais uniquement aux jours « verts » estimés par un calendrier simple.',
      'L’observation quotidienne rigoureuse exige motivation, régularité et adhésion du partenaire.',
      'En cas d’irrégularité hormonale, une contraception barrière ou médicale est nettement plus sûre.',
    ],
    whenToConsult: null,
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['acog_fertility_awareness', 'cdc_contraception', 'who_contraception'],
  },
  {
    slug: 'retrait-coit-interrompu-pourquoi-risque',
    categorySlug: 'contraception-prevention',
    title: 'Pourquoi le retrait (coït interrompu) reste peu fiable',
    shortDescription:
      'Comprendre pourquoi environ une personne sur cinq utilisant le retrait sur un an tombe enceinte.',
    introduction:
      'Retirer le pénis avant l’éjaculation est une pratique répandue, souvent considérée à tort comme suffisante « quand on fait attention ». Sur le plan médical, son taux d’échec en usage réel reste très élevé.',
    sections: [
      {
        heading: 'Le liquide pré-séminal peut contenir des spermatozoïdes',
        body: 'Le liquide émis avant l’éjaculation (liquide de Cowper) ne contient normalement pas de spermatozoïdes par lui-même, mais il entraîne fréquemment des spermatozoïdes viables restés dans l’urètre après une éjaculation précédente.',
      },
      {
        heading: 'Une maîtrise difficile au moment du pic d’excitation',
        body: 'Même avec de l’expérience, un léger retard d’une fraction de seconde suffit pour déposer du sperme à l’entrée du vagin, où les spermatozoïdes peuvent remonter via la glaire cervicale.',
      },
      {
        heading: 'Aucune protection contre les IST',
        body: 'Le contact direct des muqueuses transmet de toute façon la majorité des IST (herpès, HPV, chlamydia, syphilis, VIH).',
      },
    ],
    scientificNotes:
      'Les données épidémiologiques du CDC évaluent le taux de grossesse en usage courant de la méthode du retrait à environ 20 % sur 12 mois.',
    keyTakeaways: [
      'Environ 1 couple sur 5 utilisant uniquement le retrait conçoit dans l’année.',
      'Le liquide pré-éjaculatoire peut transporter des spermatozoïdes résiduels.',
      'Le retrait n’offre aucune protection contre les infections sexuellement transmissibles.',
    ],
    whenToConsult: null,
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['cdc_contraception', 'nhs_contraception', 'who_contraception'],
  },
  {
    slug: 'contraception-et-migraine-risques-vasculaires',
    categorySlug: 'contraception-prevention',
    title: 'Contraception, tabac après 35 ans et migraine avec aura : points de sécurité',
    shortDescription:
      'Identifier les situations où les œstrogènes doivent être remplacés par une méthode sans œstrogènes.',
    introduction:
      'La prescription d’une contraception hormonale évolue au fil de votre vie. Une pilule combinée tolérée à 22 ans peut devenir contre-indiquée à 36 ans si vous fumez, ou si apparaissent des migraines avec aura.',
    sections: [
      {
        heading: 'Reconnaître une migraine avec aura',
        body: 'Avant ou au début de la céphalée surviennent des symptômes neurologiques transitoires (souvent 5 à 60 minutes) : éclairs lumineux, tache aveugle en zigzag dans la vision, fourmillements d’une main ou difficulté transitoire à trouver ses mots.',
      },
      {
        heading: 'Pourquoi l’association tabac + œstrogènes + > 35 ans est risquée',
        body: 'Le tabac abîme la paroi des artères tandis que les œstrogènes de synthèse modifient les facteurs de coagulation : leur combinaison après 35 ans multiplie le risque d’infarctus et d’AVC.',
      },
      {
        heading: 'Des alternatives sûres existent',
        body: 'Dans toutes ces situations, DIU au cuivre, DIU hormonal, implant ou pilule purement progestative n’apportent pas d’œstrogènes et conservent une excellente sécurité vasculaire.',
      },
    ],
    scientificNotes:
      'Selon les critères d’éligibilité médicale de l’OMS et du CDC, la migraine avec aura relève de la catégorie 4 (risque inacceptable) pour toute contraception combinée œstroprogestative.',
    keyTakeaways: [
      'Signalez tout trouble visuel avant vos migraines avant une prescription contraceptive.',
      'Après 35 ans, fumer contre-indique les pilules, patchs et anneaux contenant des œstrogènes.',
      'Les méthodes sans œstrogènes restent sûres dans la grande majorité de ces cas.',
    ],
    whenToConsult:
      'Prenez rendez-vous pour adapter votre contraception si vous êtes fumeuse > 35 ans ou sujette à des migraines avec aura sous pilule combinée.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_contraception', 'cdc_contraception', 'nhs_contraception'],
  },
  {
    slug: 'interactions-medicaments-et-contraception',
    categorySlug: 'contraception-prevention',
    title: 'Médicaments, millepertuis et vomissements : ce qui baisse l’efficacité',
    shortDescription:
      'Connaître les vraies interactions médicamenteuses et les troubles digestifs qui réduisent la pilule.',
    introduction:
      'On craint parfois à tort tous les antibiotiques avec la pilule, alors que les véritables interactions viennent surtout de quelques molécules précises et des plantes comme le millepertuis — sans oublier les vomissements ou diarrhées sévères.',
    sections: [
      {
        heading: 'Vomissements et diarrhées sévères',
        body: 'Si vous vomissez dans les 2 à 3 heures suivant la prise d’une pilule, ou en cas de diarrhée liquide abondante durant plus de 24–48 heures, le comprimé n’est pas absorbé. Appliquez exactement la procédure d’oubli de pilule.',
      },
      {
        heading: 'Inducteurs enzymatiques et millepertuis',
        body: 'Certains antiépileptiques (carbamazépine, phénytoïne, topiramate), certains antituberculeux (rifampicine) et le millepertuis (plante en vente libre contre la baisse de moral) accélèrent la dégradation des hormones par le foie, réduisant fortement l’efficacité des pilules, patch, anneau et même de l’implant.',
      },
      {
        heading: 'Le cas des antibiotiques courants',
        body: 'Contrairement à une idée tenace, la majorité des antibiotiques usuels (amoxicilline, azithromycine…) n’altèrent pas directement la pilule, sauf la rifampicine/rifabutine ou si l’infection s’accompagne de vomissements.',
      },
    ],
    scientificNotes:
      'En cas de traitement prolongé par inducteur enzymatique, seuls le DIU au cuivre, le DIU hormonal (action locale) ou certaines injections restent pleinement fiables sans perte d’efficacité.',
    keyTakeaways: [
      'Vomissements dans les 2–3 h après la pilule = comprimé non absorbé, à reprendre.',
      'Le millepertuis réduit nettement l’efficacité des contraceptions hormonales systémiques.',
      'Signalez toujours votre contraception lorsque l’on vous prescrit un nouveau médicament.',
    ],
    whenToConsult:
      'Demandez avis à votre médecin ou pharmacien avant d’associer un complément de plantes ou un traitement chronique à une contraception hormonale.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_contraception', 'cdc_contraception', 'mlp_birth_control'],
  },
  {
    slug: 'contraception-apres-accouchement-allaitement',
    categorySlug: 'contraception-prevention',
    title: 'Quelle contraception choisir après un accouchement ou pendant l’allaitement ?',
    shortDescription:
      'Anticiper le retour de fertilité dès 3 semaines post-partum avec des méthodes compatibles.',
    introduction:
      'La fatigue des premières semaines avec un nouveau-né fait parfois repousser la question contraceptive. Pourtant, sans allaitement exclusif strict, une ovulation peut survenir dès 3 à 4 semaines après l’accouchement.',
    sections: [
      {
        heading: 'Pourquoi éviter les œstrogènes les premières semaines',
        body: 'Juste après l’accouchement, le risque de phlébite reste naturellement élevé pendant 6 semaines, et les œstrogènes peuvent aussi diminuer la production de lait maternel. On évite donc la pilule combinée, l’anneau et le patch au début.',
      },
      {
        heading: 'Méthodes compatibles dès le post-partum',
        body: 'Préservatifs, pilule uniquement progestative, implant ou DIU (posé parfois dès 48 h ou classiquement 4 à 6 semaines après l’accouchement) respectent l’allaitement et la sécurité vasculaire.',
      },
      {
        heading: 'Conditions strictes de la méthode MAMA (allaitement)',
        body: 'L’allaitement protège uniquement si les trois critères sont réunis : bébé âgé de moins de 6 mois, allaitement exclusif jour et nuit (pas plus de 4–6 h entre tétées) et aucune réapparition des règles.',
      },
    ],
    scientificNotes:
      'Dès qu’un seul des trois critères de la méthode MAMA cesse d’être rempli, une contraception complémentaire doit être instaurée sans attendre.',
    keyTakeaways: [
      'L’ovulation peut reprendre dès la 3e ou 4e semaine sans allaitement exclusif.',
      'Les méthodes sans œstrogènes (pilule progestative, implant, DIU) sont compatibles avec l’allaitement.',
      'Évitez les contraceptifs avec œstrogènes durant les premières semaines post-partum.',
    ],
    whenToConsult:
      'Abordez le choix contraceptif dès la grossesse ou lors du séjour en maternité / visite postnatale.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_contraception', 'cdc_contraception', 'who_breastfeeding'],
  },
  {
    slug: 'contraception-definitive-ligature-vasectomie',
    categorySlug: 'contraception-prevention',
    title: 'Contraception définitive (ligature tubaire, vasectomie) : choix réfléchi',
    shortDescription:
      'Comprendre ces méthodes permanentes pour les personnes ou couples sûrs de ne plus vouloir d’enfant.',
    introduction:
      'Lorsque le projet parental est achevé ou que l’on est certaine de ne jamais vouloir d’enfant, la contraception chirurgicale permanente offre une tranquillité définitive. Elle exige une décision mûrement réfléchie car elle est conçue pour être irréversible.',
    sections: [
      {
        heading: 'La ligature ou section des trompes chez la femme',
        body: 'Réalisée le plus souvent par cœlioscopie sous anesthésie, elle bloque mécaniquement le passage entre ovaires et utérus. Elle ne modifie ni les hormones, ni la libido, ni les règles, ni la date de la ménopause.',
      },
      {
        heading: 'La vasectomie chez le partenaire masculin',
        body: 'Beaucoup plus légère (anesthésie locale en ambulatoire), elle consiste à sectionner les canaux déférents. Elle ne modifie ni l’érection, ni le volume apparent du sperme, ni la testostérone. Un spermogramme de contrôle à 3 mois vérifie l’absence de spermatozoïdes (préservatif requis d’ici là).',
      },
      {
        heading: 'Délai de réflexion et absence d’effet contre les IST',
        body: 'Dans de nombreux cadres légaux (comme en France avec un délai de réflexion de 4 mois), un consentement libre et éclairé est encadré, sachant que le regret existe parfois si la décision est prise dans l’urgence ou une crise de couple.',
      },
    ],
    scientificNotes:
      'Les deux méthodes dépassent 99 % d’efficacité à long terme ; les tentatives chirurgicales de reperméabilisation restent complexes et incertaines, d’où leur caractère définitif.',
    keyTakeaways: [
      'Ligature des trompes et vasectomie sont des méthodes permanentes très efficaces.',
      'Elles ne modifient pas la production d’hormones sexuelles.',
      'La vasectomie est moins invasive et exige un contrôle de spermogramme avant d’arrêter les autres protections.',
    ],
    whenToConsult:
      'Prenez le temps d’en discuter avec un gynécologue, urologue ou centre de santé sexuelle pour comparer avantages et alternatives longues durées.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_contraception', 'cdc_contraception', 'mlp_birth_control'],
  },
  {
    slug: 'depistage-ist-apres-rapport-non-protege',
    categorySlug: 'contraception-prevention',
    title: 'Dépistage des IST : quand faire les tests après un rapport à risque ?',
    shortDescription:
      'Connaître les fenêtres sérologiques pour ne pas faire un test trop tôt et rassurer justement.',
    introduction:
      'Beaucoup d’infections sexuellement transmissibles évoluent longtemps sans aucun symptôme, notamment la chlamydia. Savoir à quel moment se faire dépister après un rapport non protégé garantit des résultats fiables.',
    sections: [
      {
        heading: 'Ne pas confondre bilan immédiat et contrôle après fenêtre d’incubation',
        body: 'Chlamydia et gonocoque se détectent par auto-prélèvement vaginal ou test urinaire environ 10 à 14 jours après l’exposition. VIH, syphilis et hépatites se dépistent par prise de sang fiable à 6 semaines pour le VIH (test ELISA de 4e génération) et jusqu’à 12 semaines pour certaines hépatites/syphilis.',
      },
      {
        heading: 'En cas de risque VIH dans les 48 heures : TPE en urgence',
        body: 'Si un rapport exposant potentiellement au VIH a eu lieu depuis moins de 48 heures, un traitement post-exposition (TPE) aux urgences ou en CeGIDD peut empêcher la contamination s’il est démarré très vite.',
      },
      {
        heading: 'Traiter les partenaires en parallèle',
        body: 'En cas de test positif (notamment chlamydia ou gonorrhée), les partenaires récents doivent être traités en même temps et les rapports protégés pendant le délai recommandé pour éviter toute réinfection.',
      },
    ],
    scientificNotes:
      'Selon l’OMS et le CDC, plus de 70 % des infections à Chlamydia trachomatis chez la femme sont asymptomatiques, mais peuvent provoquer une salpingite silencieuse si elles ne sont pas dépistées.',
    keyTakeaways: [
      'La majorité des IST ne donnent aucun symptôme au début : seul le test permet de savoir.',
      'Respectez les délais d’incubation (2 semaines pour chlamydia/gonocoque, 6 semaines pour le VIH).',
      'En cas de doute récent < 48 h pour le VIH, consultez aux urgences pour un TPE.',
    ],
    whenToConsult:
      'Faites-vous dépister après tout rapport non protégé avec un nouveau partenaire, avant d’arrêter le préservatif en couple, ou en cas de pertes/brûlures.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['cdc_sti', 'who_stis', 'nhs_chlamydia'],
  },
  {
    slug: 'vaccination-hpv-et-prevention-col',
    categorySlug: 'contraception-prevention',
    title: 'Vaccination HPV et prévention du cancer du col de l’utérus',
    shortDescription:
      'Associer vaccination précoce contre le papillomavirus et dépistage régulier du col.',
    introduction:
      'Presque tous les cancers du col de l’utérus sont dus à une infection persistante par certains papillomavirus humains (HPV) à haut risque. Nous disposons aujourd’hui d’une double prévention remarquablement efficace : vaccin et dépistage.',
    sections: [
      {
        heading: 'Comment fonctionne la vaccination anti-HPV',
        body: 'Administrée idéalement chez les filles et garçons dès 11–14 ans (avec rattrapage possible selon les recommandations nationales jusqu’à 19–26 ans), la vaccination protège contre les souches les plus impliquées dans les lésions précancéreuses, cancers du col, anaux, oropharyngés et verrues génitales.',
      },
      {
        heading: 'Pourquoi le dépistage du col reste indispensable même vaccinée',
        body: 'Le vaccin couvre la majorité des souches à haut risque mais pas la totalité : réaliser les frottis (examen cytologique puis test HPV selon l’âge, généralement de 25 à 65 ans) reste essentiel pour repérer tôt toute lésion traitable avant qu’elle n’évolue.',
      },
      {
        heading: 'Ne pas paniquer devant un test HPV positif',
        body: 'Avoir contracté un HPV au cours de sa vie sexuelle est presque universel et transitoire dans la majorité des cas grâce au système immunitaire. Un test positif déclenche une surveillance rapprochée adaptée, pas un diagnostic de cancer.',
      },
    ],
    scientificNotes:
      'Les registres nationaux (Écosse, Suède, Australie) démontrent une réduction spectaculaire de près de 80–90 % des lésions précancéreuses sévères et cancers du col chez les cohortes vaccinées tôt.',
    keyTakeaways: [
      'La vaccination HPV concerne filles et garçons pour bloquer la transmission.',
      'Même vaccinée, conservez un suivi régulier par frottis / test HPV entre 25 et 65 ans.',
      'Le préservatif réduit la transmission du HPV mais ne couvre pas toute la peau périnéale.',
    ],
    whenToConsult:
      'Parlez à votre médecin ou sage-femme si votre dernier dépistage cervical date de plus de 3 à 5 ans ou en cas de saignements après les rapports.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_cervical', 'cdc_sti', 'mlp_stis'],
  },
];
