import type { SeedLesson } from './lessonSeedTypes.ts';

export const LESSONS_CAT_3_4: SeedLesson[] = [
  // =========================================================================
  // CATÉGORIE 3 : Règles et hygiène menstruelle (20 leçons)
  // =========================================================================
  {
    slug: 'evaluer-abondance-flux-menstruel',
    categorySlug: 'regles-hygiene',
    title: 'Comment évaluer objectivement l’abondance de son flux ?',
    shortDescription:
      'Repères pratiques avec serviettes, tampons ou coupes pour savoir si un flux est excessif.',
    introduction:
      'Chacune perçoit son flux à travers sa propre habitude, ce qui rend difficile de savoir quand des règles deviennent anormalement abondantes. Quelques critères concrets permettent d’évaluer la situation objectivement.',
    sections: [
      {
        heading: 'Repères cliniques d’un flux normal',
        body: 'Un flux menstruel habituel dure entre 2 et 7 jours, avec un pic durant les 2 premiers jours. Changer de protection toutes les 3 à 4 heures aux jours les plus forts est courant et ne traduit pas une hémorragie.',
      },
      {
        heading: 'Critères d’un flux abondant (ménorragies)',
        body: 'On parle médicalement de saignements excessifs lorsqu’il faut changer de serviette ou de tampon toutes les 1 à 2 heures pendant plusieurs heures d’affilée, utiliser deux protections simultanément par peur de fuite, ou se lever la nuit pour changer sa protection.',
      },
      {
        heading: 'Signes associés à surveiller',
        body: 'La présence répétée de caillots dépassant 2,5 cm de diamètre, des règles qui s’étirent au-delà de 7 jours ou un essoufflement inhabituel justifient un dosage de ferritine et d’hémoglobine.',
      },
    ],
    scientificNotes:
      'Le score pictural (score de Higham) utilisé en consultation gynécologique aide à objectiver une perte sanguine supérieure à 80 mL par cycle.',
    keyTakeaways: [
      'Changer de protection toutes les heures plusieurs fois de suite est un signal d’abondance excessive.',
      'Les caillots fréquents de grande taille méritent un avis médical.',
      'Des règles très abondantes favorisent l’épuisement des réserves en fer.',
    ],
    whenToConsult:
      'Consultez si vous traversez régulièrement une protection en moins de deux heures, si vos règles durent plus de 7 jours ou si vous ressentez vertiges et essoufflement.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_heavy_periods', 'acog_heavy_bleeding', 'mlp_bleeding'],
  },
  {
    slug: 'caillots-menstruels-quand-sinquieter',
    categorySlug: 'regles-hygiene',
    title: 'Caillots pendant les règles : normalité ou signal médical ?',
    shortDescription:
      'Comprendre pourquoi le sang coagule les jours de flux fort et repérer les seuils d’alerte.',
    introduction:
      'Apercevoir des caillots gélatineux rouge sombre au moment des règles peut impressionner. Dans bien des cas, il s’agit simplement d’un débordement passager des anticoagulants naturels de l’utérus.',
    sections: [
      {
        heading: 'Pourquoi des caillots se forment',
        body: 'Pendant les règles, l’endomètre libère des substances empêchant le sang de coaguler afin qu’il s’écoule facilement. Quand le flux s’accélère sur un court laps de temps, ces anticoagulants locaux sont dépassés et de petits caillots apparaissent.',
      },
      {
        heading: 'Taille et fréquence à observer',
        body: 'Des caillots occasionnels plus petits qu’une pièce de 50 centimes ou de 2 euros lors des deux premiers jours restent généralement sans gravité.',
      },
      {
        heading: 'Causes possibles si les caillots sont gros et répétés',
        body: 'Des fibromes utérins, des polypes, une adénomyose, un déséquilibre hormonal sans ovulation ou certains troubles de la coagulation peuvent entraîner des caillots volumineux et fréquents.',
      },
    ],
    scientificNotes:
      'L’association de caillots de plus de 2,5 cm à une pâleur ou une fatigue marquée oriente vers une carence martiale secondaire aux saignements.',
    keyTakeaways: [
      'De petits caillots ponctuels les jours de flux fort sont banals.',
      'Ils indiquent simplement que le débit a dépassé momentanément les anticoagulants locaux.',
      'Des caillots plus gros qu’une pièce de 2 euros à répétition doivent être évalués.',
    ],
    whenToConsult:
      'Consultez si vous évacuez de gros caillots à chaque cycle, si vous saturez vos protections très rapidement ou si une grossesse était possible.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_heavy_periods', 'acog_heavy_bleeding', 'nhs_fibroids'],
  },
  {
    slug: 'serviettes-jetables-et-lavables-choix',
    categorySlug: 'regles-hygiene',
    title: 'Serviettes hygiéniques jetables ou lavables : bien choisir',
    shortDescription:
      'Adapter l’absorption, la matière et la fréquence de change pour éviter irritations et macération.',
    introduction:
      'Protection externe la plus accessible, la serviette hygiénique existe aujourd’hui en versions jetables classiques, en coton biologique ou en modèles lavables réutilisables. Quelques règles simples optimisent confort et tolérance cutanée.',
    sections: [
      {
        heading: 'Limiter macération et irritations vulvaires',
        body: 'La chaleur et l’humidité prolongées irritent la peau délicate de la vulve. Changer de serviette toutes les 4 heures environ en journée (même si le flux est léger) préserve l’équilibre cutané et limite les odeurs.',
      },
      {
        heading: 'Choisir des matières respirantes et non parfumées',
        body: 'Les serviettes parfumées ou contenant des voiles plastifiés occlusifs déclenchent parfois des dermites de contact. Un voile supérieur doux en coton ou cellulose sans parfum est généralement mieux toléré.',
      },
      {
        heading: 'Entretien rigoureux des serviettes lavables',
        body: 'Les modèles lavables doivent être rincés à l’eau froide après usage puis lavés en machine à 40–60 °C avec une lessive douce sans adoucissant, ce dernier réduisant leur capacité d’absorption.',
      },
    ],
    scientificNotes:
      'Aucune protection externe n’expose au syndrome du choc toxique lié à la stagnation intravaginale, ce qui en fait une option sûre de nuit ou en cas de sensibilité pelvienne.',
    keyTakeaways: [
      'Changez de serviette externe environ toutes les 4 heures en journée.',
      'Privilégiez les protections sans parfum pour ménager la peau vulvaire.',
      'Évitez les adoucissants lors du lavage des serviettes réutilisables.',
    ],
    whenToConsult:
      'Consultez si vous développez démangeaisons, rougeurs ou brûlures persistantes à chaque cycle malgré un changement de marque.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_periods', 'mlp_menstruation', 'mlp_vaginal_diseases'],
  },
  {
    slug: 'culottes-menstruelles-utilisation-entretien',
    categorySlug: 'regles-hygiene',
    title: 'Culottes menstruelles : efficacité, durée de port et entretien',
    shortDescription:
      'Tirer le meilleur parti des culottes absorbantes tout en garantissant une hygiène irréprochable.',
    introduction:
      'Très appréciées pour leur confort discret, les culottes menstruelles intègrent plusieurs couches textiles absorbantes et imperméables. Leur bonne utilisation repose sur une capacité adaptée au flux et un lavage soigné.',
    sections: [
      {
        heading: 'Choisir le niveau d’absorption adapté au jour du cycle',
        body: 'Un modèle pour flux léger convient au début ou à la fin des règles, alors qu’un modèle flux abondant ou nuit est nécessaire les deux premiers jours. On peut les porter jusqu’à 8 à 12 heures selon l’intensité réelle du flux.',
      },
      {
        heading: 'Gestes d’hygiène et de lavage',
        body: 'Rincez la culotte à l’eau froide dès le retrait jusqu’à ce que l’eau soit claire (l’eau chaude fixe le sang), puis lavez-la en machine à 30 ou 40 °C. Séchez à l’air libre : sèche-linge et radiateur abîment la membrane imperméable.',
      },
      {
        heading: 'Quand changer plus souvent',
        body: 'Dès que vous ressentez une sensation d’humidité persistante ou lors de flux très abondants, changez de culotte pour éviter toute irritation vulvaire.',
      },
    ],
    scientificNotes:
      'Les textiles techniques utilisés varient selon les fabricants ; vérifier les certifications textiles indépendantes et éviter les traitements biocides irritants est une précaution pertinente.',
    keyTakeaways: [
      'Adaptez l’absorption de la culotte à l’intensité du jour du cycle.',
      'Rincez à l’eau froide et séchez à l’air libre pour préserver la membrane.',
      'Ne dépassez pas 12 heures de port et changez dès sensation d’humidité.',
    ],
    whenToConsult: null,
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_periods', 'mlp_menstruation', 'nhs_tss'],
  },
  {
    slug: 'tampons-utilisation-securisee',
    categorySlug: 'regles-hygiene',
    title: 'Tampons : choisir l’absorption minimale et limiter les risques',
    shortDescription:
      'Appliquer les règles strictes de durée de port et d’hygiène pour utiliser les tampons sereinement.',
    introduction:
      'Pratiques pour le sport ou la baignade, les tampons absorbent le flux directement dans le vagin. Parce qu’ils sont portés en interne, leur durée d’utilisation et le choix de leur capacité obéissent à des règles de sécurité précises.',
    sections: [
      {
        heading: 'Toujours choisir l’absorption la plus faible adaptée',
        body: 'Un tampon trop absorbant par rapport au flux assèche la muqueuse vaginale, crée des microlésions lors du retrait et favorise la multiplication bactérienne. Adaptez la taille à chaque jour du cycle.',
      },
      {
        heading: 'Durée maximale : 4 à 6 heures, jamais plus de 8 heures',
        body: 'Changez de tampon toutes les 4 à 6 heures et évitez d’en porter un pendant une longue nuit de sommeil dépassant 8 heures : privilégiez alors une serviette ou une culotte menstruelle.',
      },
      {
        heading: 'Hygiène des mains avant et après',
        body: 'Lavez-vous systématiquement les mains à l’eau et au savon avant d’insérer ou de retirer un tampon afin de ne pas introduire de bactéries cutanées dans la cavité vaginale.',
      },
    ],
    scientificNotes:
      'Les autorités sanitaires rappellent que le respect strict du délai de port et le choix de la plus petite absorption efficace réduisent drastiquement le risque de syndrome du choc toxique menstruel.',
    keyTakeaways: [
      'Lavez-vous les mains avant et après chaque pose ou retrait.',
      'Changez de tampon toutes les 4 à 6 heures, sans dépasser 8 heures.',
      'Utilisez une protection externe pour la nuit ou en cas de flux très faible.',
    ],
    whenToConsult:
      'Retirez immédiatement le tampon et consultez en urgence en cas de fièvre brutale, malaise, vomissements, vertiges ou éruption cutanée ressemblant à un coup de soleil.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_tss', 'nhs_periods', 'mlp_menstruation'],
  },
  {
    slug: 'coupe-menstruelle-et-disque-securite',
    categorySlug: 'regles-hygiene',
    title: 'Coupe menstruelle et disque : pose, stérilisation et précautions',
    shortDescription:
      'Utiliser les protections internes réutilisables avec une hygiène rigoureuse et sans gêne.',
    introduction:
      'Fabriquées en silicone médical ou élastomère souple, les coupes et disques menstruels recueillent le flux au lieu de l’absorber. Bien utilisés, ils offrent une autonomie confortable mais demandent une désinfection stricte.',
    sections: [
      {
        heading: 'Vider et rincer toutes les 4 à 6 heures',
        body: 'Même si la coupe peut contenir un volume supérieur à un tampon, les recommandations sanitaires actuelles conseillent de la vider et de la laver toutes les 4 à 6 heures, et de ne pas la garder plus de 6 à 8 heures d’affilée pour éviter la prolifération bactérienne.',
      },
      {
        heading: 'Nettoyage entre les poses et stérilisation entre cycles',
        body: 'Lavez-vous soigneusement les mains avant chaque manipulation, rincez la coupe à l’eau claire et au savon doux non parfumé dans la journée, puis faites-la bouillir 5 à 10 minutes entre deux cycles.',
      },
      {
        heading: 'Précaution particulière avec un DIU (stérilet)',
        body: 'Lors du retrait d’une coupe, il faut impérativement pincer sa base pour supprimer l’effet ventouse avant de tirer doucement, afin d’éviter d’exercer une traction sur les fils d’un dispositif intra-utérin.',
      },
    ],
    scientificNotes:
      'Des cas de syndrome du choc toxique ont également été décrits avec les coupes menstruelles, rappelant que toute protection intravaginale exige une vidange régulière et une propreté irréprochable.',
    keyTakeaways: [
      'Videz et lavez la coupe au moins toutes les 4 à 6 heures (max 6–8 h).',
      'Supprimez toujours l’effet ventouse avant de retirer une coupe, surtout avec un DIU.',
      'Stérilisez à l’eau bouillante au début et à la fin de chaque cycle.',
    ],
    whenToConsult:
      'Consultez en urgence en cas de fièvre soudaine, diarrhée, malaise ou éruption cutanée sous coupe, ou si vous sentez la tige dure d’un stérilet au niveau du col.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_tss', 'nhs_contraception', 'nhs_periods'],
  },
  {
    slug: 'syndrome-choc-toxique-prevention',
    categorySlug: 'regles-hygiene',
    title: 'Syndrome du choc toxique (SCT) : connaître les signes et prévenir',
    shortDescription:
      'Identifier cette complication rare mais grave liée aux protections internes et agir vite.',
    introduction:
      'Le syndrome du choc toxique menstruel est rare, mais chaque utilisatrice de tampon ou de coupe menstruelle doit savoir le prévenir et en reconnaître les premiers symptômes afin d’agir immédiatement.',
    sections: [
      {
        heading: 'Comment survient le SCT menstruel',
        body: 'Certaines souches de Staphylococcus aureus produisent une toxine (TSST-1) lorsque du sang stagne longtemps au contact d’une protection intravaginale dans un milieu riche en oxygène. Cette toxine passe ensuite dans la circulation sanguine.',
      },
      {
        heading: 'Les signaux d’alerte à ne jamais ignorer',
        body: 'Le début est brutal : fièvre élevée (≥ 38,9 °C), chute de tension ou étourdissements au lever, nausées, vomissements, diarrhée, douleurs musculaires intenses et rougeur diffuse de la peau évoquant un coup de soleil.',
      },
      {
        heading: 'Réflexe immédiat et prévention',
        body: 'En cas de doute, retirez aussitôt la protection interne, conservez-la si possible pour analyse et appelez les urgences en mentionnant que vous avez vos règles et portiez une protection interne.',
      },
    ],
    scientificNotes:
      'Une fraction importante des cas survient chez des jeunes femmes n’ayant pas encore développé d’anticorps protecteurs contre la toxine TSST-1, soulignant l’importance de l’information précoce.',
    keyTakeaways: [
      'Le SCT est rare mais constitue une urgence médicale absolue.',
      'Fièvre brutale + malaise + éruption cutanée pendant les règles = retirer la protection et consulter en urgence.',
      'Respecter 4–6 h de port maximal et utiliser une protection externe la nuit réduit fortement le risque.',
    ],
    whenToConsult:
      'Urgence médicale immédiate (15 / 112 / urgences) devant fièvre élevée soudaine, malaise ou vomissements pendant les règles avec port de tampon ou coupe.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_tss', 'mlp_menstruation', 'nhs_periods'],
  },
  {
    slug: 'hygiene-intime-quotidienne-sans-douche-vaginale',
    categorySlug: 'regles-hygiene',
    title: 'Hygiène intime pendant les règles : pourquoi éviter la douche vaginale',
    shortDescription:
      'Prendre soin de la vulve en douceur tout en laissant le vagin s’auto-nettoyer.',
    introduction:
      'Pendant les règles, la crainte des odeurs pousse parfois à multiplier les lavages ou à utiliser des produits parfumés à l’intérieur du vagin. En réalité, ces pratiques déséquilibrent la flore protectrice.',
    sections: [
      {
        heading: 'Le vagin est naturellement auto-nettoyant',
        body: 'Les sécrétions vaginales physiologiques et les lactobacilles maintiennent un pH acide (entre 3,8 et 4,5) qui protège contre les germes opportunistes. Laver l’intérieur du vagin avec de l’eau, du savon ou un antiseptique détruit cette barrière.',
      },
      {
        heading: 'Laver uniquement la vulve externe',
        body: 'Une toilette quotidienne à l’eau tiède — éventuellement avec un nettoyant doux sans savon, sans parfum et au pH adapté — appliquée sur la vulve (lèvres externes, plis) de l’avant vers l’arrière suffit amplement.',
      },
      {
        heading: 'Éviter lingettes parfumées et déodorants intimes',
        body: 'Ces produits contiennent alcool, conservateurs ou parfums sensibilisants qui irritent les muqueuses et augmentent paradoxalement le risque de mycoses et de vaginoses.',
      },
    ],
    scientificNotes:
      'Les études épidémiologiques associent régulièrement la pratique des douches vaginales à un risque accru de vaginose bactérienne et d’infections pelviennes hautes.',
    keyTakeaways: [
      'Ne lavez jamais l’intérieur du vagin (pas de douche vaginale).',
      'Nettoyez doucement la vulve externe à l’eau tiède ou avec un soin doux non parfumé.',
      'Essuyez toujours de l’avant vers l’arrière après les selles.',
    ],
    whenToConsult:
      'Consultez en cas d’odeur forte inhabituelle persistant après les règles, de démangeaisons ou de pertes anormales.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_discharge', 'cdc_bv', 'acog_vaginitis'],
  },
  {
    slug: 'odeur-du-flux-menstruel-realite',
    categorySlug: 'regles-hygiene',
    title: 'Odeur des règles : ce qui est normal et ce qui doit alerter',
    shortDescription:
      'Distinguer l’odeur métallique normale du sang d’un déséquilibre infectieux.',
    introduction:
      'S’inquiéter de l’odeur de ses règles est très fréquent. Pourtant, le flux menstruel possède naturellement une odeur discrète et spécifique qui ne signifie en rien un manque d’hygiène.',
    sections: [
      {
        heading: 'D’où vient l’odeur naturelle des règles',
        body: 'Le sang contient du fer (d’où une légère odeur métallique) et se mêle aux bactéries normales de la peau vulvaire et aux sécrétions vaginales au contact de l’air.',
      },
      {
        heading: 'Comment limiter naturellement la stagnation',
        body: 'Changer régulièrement de protection toutes les 4 heures et privilégier des sous-vêtements en coton respirant empêche la macération responsable des odeurs plus marquées.',
      },
      {
        heading: 'Quand une odeur signale une infection',
        body: 'Une odeur forte dite « de poisson » (liée à une vaginose bactérienne) ou une odeur fétide persistante après oubli d’un tampon dans le vagin nécessite un examen rapide.',
      },
    ],
    scientificNotes:
      'Les produits parfumés masquent temporairement les odeurs mais altèrent le pH local et irritent la muqueuse vulvaire ; traiter un éventuel déséquilibre microbien est bien plus efficace.',
    keyTakeaways: [
      'Une légère odeur métallique ou musquée pendant les règles est normale.',
      'Des changes réguliers suffisent à limiter les odeurs de macération.',
      'Une odeur très forte ou nauséabonde après les règles justifie une consultation.',
    ],
    whenToConsult:
      'Consultez si une odeur désagréable persiste après la fin des règles, si des pertes grisâtres apparaissent ou si vous suspectez un tampon oublié.',
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_bv', 'nhs_discharge', 'acog_vaginitis'],
  },
  {
    slug: 'regles-et-sommeil-eviter-fuites',
    categorySlug: 'regles-hygiene',
    title: 'Dormir sereinement pendant ses règles sans fuites ni inconfort',
    shortDescription:
      'Adapter sa protection nocturne et la position de confort pour préserver un bon sommeil.',
    introduction:
      'La peur de tacher les draps fragmente souvent le sommeil durant les deux premières nuits des règles. Quelques ajustements pratiques permettent de passer une nuit calme et hygiénique.',
    sections: [
      {
        heading: 'Protections adaptées à 8 heures de sommeil',
        body: 'Pour la nuit, privilégiez une serviette nuit longue avec ailettes arrière ou une culotte menstruelle à forte absorption, plutôt qu’un tampon si vous risquez de dormir plus de 6 à 8 heures.',
      },
      {
        heading: 'Position de repos et chaleur apaisante',
        body: 'Dormir sur le côté en chien de fusil avec un coussin entre les genoux détend la sangle abdominale et réduit la pression pelvienne. Une bouillotte tiède avant l’endormissement calme les crampes.',
      },
      {
        heading: 'En cas de réveils nocturnes obligatoires pour changer',
        body: 'Si vous devez systématiquement vous lever toutes les deux heures la nuit pour éviter de déborder malgré une protection nuit, cela constitue un signe clinique de règles abondantes.',
      },
    ],
    scientificNotes:
      'Le décubitus modifie légèrement l’orientation gravitaire de l’écoulement, expliquant un flux parfois plus abondant au lever matinal lorsque le sang accumulé dans le vagin s’évacue.',
    keyTakeaways: [
      'Privilégiez serviette nuit ou culotte menstruelle si la nuit dépasse 6–8 heures.',
      'Un flux abondant juste au lever est lié à la gravité et reste banal.',
      'Être réveillée toutes les nuits par des débordements mérite un avis médical.',
    ],
    whenToConsult:
      'Consultez si les fuites nocturnes vous obligent à changer de protection plusieurs fois par nuit à chaque cycle.',
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_heavy_periods', 'nhs_tss', 'nhs_sleep'],
  },
  {
    slug: 'regles-sport-et-baignade',
    categorySlug: 'regles-hygiene',
    title: 'Sport et baignade pendant les règles : idées reçues et conseils',
    shortDescription:
      'Continuer à nager ou bouger sans risque médical, en choisissant la protection adaptée.',
    introduction:
      'Contrairement à d’anciennes croyances, ni la piscine, ni la mer, ni l’exercice physique ne sont contre-indiqués pendant les règles. Il suffit d’adapter l’intensité à son niveau d’énergie et de choisir une protection fiable.',
    sections: [
      {
        heading: 'Se baigner en toute sécurité',
        body: 'Dans l’eau, la pression hydrostatique ralentit souvent l’écoulement externe, mais l’utilisation d’un tampon neuf, d’une coupe ou d’un maillot de bain menstruel reste recommandée pour la piscine ou la mer. Changez de protection juste après la baignade.',
      },
      {
        heading: 'Pourquoi le mouvement soulage souvent les crampes',
        body: 'Une activité modérée (marche rapide, natation douce, yoga, vélo) libère des endorphines et améliore la vascularisation pelvienne, atténuant fréquemment les douleurs modérées.',
      },
      {
        heading: 'Écouter son niveau d’énergie',
        body: 'Si la fatigue ou les saignements des deux premiers jours rendent l’effort intense pénible, alléger la séance sans culpabilité respecte la physiologie du moment.',
      },
    ],
    scientificNotes:
      'Aucun argument scientifique ne montre que la baignade bloque l’écoulement utérin ou provoque des infections si l’hygiène de change après le bain est respectée.',
    keyTakeaways: [
      'La baignade pendant les règles est sûre avec tampon, coupe ou maillot menstruel.',
      'Changez votre protection interne et rincez-vous après la sortie de l’eau.',
      'Le mouvement doux réduit souvent les crampes grâce aux endorphines.',
    ],
    whenToConsult: null,
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_periods', 'nhs_period_pain', 'mlp_exercise'],
  },
  {
    slug: 'rapports-sexuels-pendant-les-regles',
    categorySlug: 'regles-hygiene',
    title: 'Rapports sexuels pendant les règles : confort, contraception et IST',
    shortDescription:
      'Connaître les réalités médicales autour de la sexualité pendant la phase menstruelle.',
    introduction:
      'Avoir ou non des rapports sexuels pendant les règles relève uniquement du choix et du confort de chacun. Sur le plan médical, quelques points essentiels concernant l’hygiène, les IST et le risque de grossesse méritent d’être connus.',
    sections: [
      {
        heading: 'Une possibilité sûre et parfois apaisante',
        body: 'Il n’y a aucune contre-indication médicale aux rapports pendant les règles. La lubrification est plus abondante et les endorphines libérées lors du plaisir peuvent atténuer certaines crampes.',
      },
      {
        heading: 'Le risque de grossesse n’est pas nul',
        body: 'Chez les personnes ayant des cycles courts ou des règles longues, une ovulation précoce peut survenir peu après la fin des saignements : comme les spermatozoïdes survivent jusqu’à 5 jours, une grossesse reste possible sans contraception.',
      },
      {
        heading: 'Protection renforcée contre les IST',
        body: 'Le col de l’utérus étant légèrement plus ouvert et le sang pouvant transporter des agents infectieux, le préservatif reste particulièrement important pour prévenir la transmission des IST.',
      },
    ],
    scientificNotes:
      'Retirer un tampon ou une coupe avant tout rapport avec pénétration est impératif pour éviter qu’il ne soit repoussé au fond du vagin et ne blesse la muqueuse.',
    keyTakeaways: [
      'Retirez toujours tampon ou coupe avant un rapport avec pénétration.',
      'Un rapport pendant les règles peut parfois conduire à une grossesse si le cycle est court.',
      'Le préservatif protège efficacement contre les IST à toute phase du cycle.',
    ],
    whenToConsult:
      'Consultez en cas de douleurs inhabituelles pendant ou après les rapports, ou pour un dépistage IST si un rapport a eu lieu sans préservatif.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_periods', 'who_stis', 'cdc_sti'],
  },
  {
    slug: 'precarite-et-acces-protections-sures',
    categorySlug: 'regles-hygiene',
    title: 'Choisir des protections fiables à budget maîtrisé',
    shortDescription:
      'Repérer des solutions durables et saines sans compromettre son hygiène ni son budget.',
    introduction:
      'L’achat mensuel de protections jetables représente un coût cumulatif important. Garder ses protections trop longtemps par économie expose cependant aux irritations et au choc toxique. Des alternatives durables et sûres existent.',
    sections: [
      {
        heading: 'Ne jamais allonger le temps de port par économie',
        body: 'Prolonger un tampon au-delà de 6 heures ou garder une serviette humide toute la journée augmente les risques d’infection cutanée ou vaginale. Mieux vaut privilégier des protections simples mais changées à bonne fréquence.',
      },
      {
        heading: 'Comparer le coût à moyen terme',
        body: 'Une coupe menstruelle conforme aux normes de silicone médical ou quelques culottes ou serviettes lavables amortissent leur coût initial en quelques mois tout en restant utilisables plusieurs années avec un bon entretien.',
      },
      {
        heading: 'Points de vigilance sur la composition',
        body: 'Vérifiez que l’emballage mentionne la composition claire des matériaux et évitez les produits d’origine opaque achetés sans mention de conformité sanitaire.',
      },
    ],
    scientificNotes:
      'L’accès à des protections menstruelles sûres, à de l’eau propre et à des toilettes intimes est reconnu par l’OMS comme une composante essentielle de la santé reproductive et de la dignité.',
    keyTakeaways: [
      'Ne prolongez jamais le port d’un tampon ou d’une coupe au-delà des durées sûres.',
      'Les options réutilisables bien entretenues réduisent le budget sur l’année.',
      'Vérifiez la provenance et l’absence de parfums ou additifs irritants.',
    ],
    whenToConsult: null,
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_periods', 'nhs_tss', 'mlp_menstruation'],
  },
  {
    slug: 'composition-des-protections-periodiques',
    categorySlug: 'regles-hygiene',
    title: 'Composition des protections périodiques : lire les étiquettes avec discernement',
    shortDescription:
      'Comprendre les matériaux courants et distinguer les alertes sanitaires avérées des rumeurs.',
    introduction:
      'Cellulose, polyacrylate absorbant, coton, silicone médical, parfums : les étiquettes des protections périodiques deviennent de plus en plus détaillées. Savoir les décoder aide à choisir sereinement.',
    sections: [
      {
        heading: 'Matériaux usuels des protections jetables',
        body: 'Les serviettes et tampons combinent généralement de la cellulose blanchie sans chlore élémentaire (ECF ou TCF), du coton ou de la viscose (rayonne), et parfois un gel super-absorbant dans les serviettes.',
      },
      {
        heading: 'Ce que montrent les contrôles sanitaires',
        body: 'Les agences de sécurité sanitaire ont détecté parfois des traces infimes de résidus environnementaux dans certains lots, généralement sous les seuils toxicologiques, tout en recommandant aux fabricants de supprimer tout parfum et toute substance sensibilisante inutile.',
      },
      {
        heading: 'Critères pratiques de choix',
        body: 'Privilégier des protections non parfumées, transparentes sur leur composition, et changer régulièrement reste plus protecteur pour la santé que de se focaliser sur un label marketing isolé.',
      },
    ],
    scientificNotes:
      'À ce jour, aucun lien causal n’est établi entre l’usage de serviettes ou tampons conformes aux normes et des pathologies graves en dehors du SCT lié au temps de port excessif.',
    keyTakeaways: [
      'Évitez en priorité les protections contenant parfums ou lotions.',
      'La transparence sur les matériaux et le blanchiment sans chlore est un bon repère.',
      'La fréquence de changement prime sur le marketing de l’emballage.',
    ],
    whenToConsult: null,
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_periods', 'nhs_tss', 'mlp_menstruation'],
  },
  {
    slug: 'premiers-soins-irritations-vulvaires-regles',
    categorySlug: 'regles-hygiene',
    title: 'Irritations et frottements pendant les règles : comment soulager',
    shortDescription:
      'Identifier les dermites liées aux serviettes et apaiser la zone vulvaire en sécurité.',
    introduction:
      'Rougeurs, picotements ou sensation d’échauffement en fin de règles touchent de nombreuses femmes. Le frottement mécanique des protections humides en est la cause la plus banale.',
    sections: [
      {
        heading: 'Pourquoi la peau vulvaire s’irrite en fin de flux',
        body: 'Après quatre ou cinq jours de contact continu avec une serviette, surtout par temps chaud ou avec un jean serré, l’épiderme vulvaire déjà fin se fragilise et présente de micro-irritations.',
      },
      {
        heading: 'Gestes d’apaisement immédiats',
        body: 'Passez à des sous-vêtements amples 100 % coton, rincez doucement à l’eau tiède sans savon agressif, séchez par tapotement avec une serviette propre et alternez avec une protection sans parfum.',
      },
      {
        heading: 'Ne pas confondre irritation mécanique et mycose',
        body: 'Si les démangeaisons s’intensifient après la fin des règles et s’accompagnent de pertes blanches épaisses, une candidose vulvovaginale peut s’être installée.',
      },
    ],
    scientificNotes:
      'Appliquer des crèmes corticoïdes ou antifongiques sans examen préalable peut masquer ou aggraver une autre affection cutanée.',
    keyTakeaways: [
      'Le frottement humide des serviettes en fin de cycle provoque souvent des irritations bénignes.',
      'Aérez la zone avec des sous-vêtements en coton amples et rincez à l’eau claire.',
      'Consultez si les démangeaisons persistent une fois les règles terminées.',
    ],
    whenToConsult:
      'Consultez un médecin si apparaissent vésicules, fissures douloureuses, pertes anormales ou démangeaisons qui durent au-delà des règles.',
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_thrush', 'acog_vaginitis', 'mlp_vaginal_diseases'],
  },
  {
    slug: 'regles-en-voyage-gestion-pratique',
    categorySlug: 'regles-hygiene',
    title: 'Gérer ses règles en voyage ou en déplacement prolongé',
    shortDescription:
      'Anticiper vols, transports et accès limité aux sanitaires avec sérénité.',
    introduction:
      'Les longs trajets, festivals ou randonnées compliquent parfois le changement de protection. Une petite trousse préparée à l’avance évite stress et improvisations risquées.',
    sections: [
      {
        heading: 'Préparer un kit autonome et sûr',
        body: 'Glissez dans votre sac une pochette étanche avec quelques protections de secours, des mouchoirs non parfumés, un gel hydroalcoolique pour nettoyer vos mains avant de manipuler une protection si l’eau manque, et un sac de rechange.',
      },
      {
        heading: 'Adapter le choix de protection au trajet',
        body: 'Pour un vol long-courrier ou une journée sans toilettes fiables, une culotte menstruelle à forte absorption ou une serviette longue évite le dépassement risqué d’un tampon ou la manipulation d’une coupe sans eau potable.',
      },
      {
        heading: 'Hydratation et mouvement contre les crampes en transit',
        body: 'Rester assise longtemps majore la stase veineuse pelvienne : buvez de l’eau régulièrement, levez-vous toutes les deux heures et emportez si besoin vos antalgiques habituels avec leur notice.',
      },
    ],
    scientificNotes:
      'Dans les pays ou zones où la qualité de l’eau est incertaine, il est impératif de n’utiliser que de l’eau potable (bouillie ou en bouteille) pour rincer une coupe menstruelle.',
    keyTakeaways: [
      'En l’absence d’eau propre et de lavabo, préférez les protections externes.',
      'Désinfectez-vous soigneusement les mains avant tout changement de protection.',
      'Évitez les tampons sur des trajets dépassant 6 heures sans possibilité de change.',
    ],
    whenToConsult: null,
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_periods', 'nhs_tss', 'mlp_menstruation'],
  },
  {
    slug: 'flux-leger-ou-hypomenorrhee',
    categorySlug: 'regles-hygiene',
    title: 'Règles très courtes ou très légères : quand est-ce normal ?',
    shortDescription:
      'Comprendre les variations vers un flux léger selon la contraception, le stress ou l’âge.',
    introduction:
      'Si l’on parle beaucoup des règles abondantes, des règles soudainement très courtes ou peu abondantes (hypoménorrhée) suscitent aussi des questions. Leur signification dépend avant tout du contexte hormonal.',
    sections: [
      {
        heading: 'Effet attendu des contraceptions hormonales',
        body: 'Sous pilule œstroprogestative, pilule progestative, implant ou DIU hormonal, l’endomètre reste volontairement très fin. Avoir des saignements de deux jours à peine — voire aucun — est un effet attendu et protecteur.',
      },
      {
        heading: 'Causes physiologiques ou transitoires hors contraception',
        body: 'Chez certaines femmes, des règles naturelles durent seulement deux à trois jours depuis toujours. Un raccourcissement brutal peut aussi traduire une ovulation tardive, un début de grossesse (saignement d’implantation), un déficit énergétique ou l’approche de la périménopause.',
      },
      {
        heading: 'Cas plus rares après geste intra-utérin',
        body: 'Après un curetage ou une intervention utérine, une diminution brutale et durable des règles fait rechercher de rares adhérences (synéchies utérines).',
      },
    ],
    scientificNotes:
      'Un flux naturellement léger mais régulier ne diminue pas la fertilité s’il s’accompagne d’ovulations normales ; le critère clé est le changement soudain par rapport à votre norme.',
    keyTakeaways: [
      'Sous contraception hormonale, des règles très légères sont normales et sans danger.',
      'Un changement soudain hors contraception justifie d’abord d’écarter une grossesse.',
      'Consultez si le flux diminue durablement après une intervention utérine.',
    ],
    whenToConsult:
      'Consultez si vos règles deviennent brusquement minimes sur plusieurs cycles hors contraception, surtout si vous essayez de concevoir ou après un geste endo-utérin.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_period_problems', 'nhs_contraception', 'owh_problems'],
  },
  {
    slug: 'couleur-des-regles-nuancier-medical',
    categorySlug: 'regles-hygiene',
    title: 'Couleur du sang menstruel : rouge vif, brun, noir ou rosé',
    shortDescription:
      'Décoder ce que reflètent les changements de teinte au fil des jours de règles.',
    introduction:
      'Voir le flux passer du rose pâle au rouge cerise puis au brun foncé en quelques jours intrigue souvent. Dans l’immense majorité des cas, ces variations renseignent simplement sur la vitesse d’écoulement et l’oxydation.',
    sections: [
      {
        heading: 'Rouge vif : écoulement frais et actif',
        body: 'Le sang rouge vif sort rapidement de l’utérus sans avoir eu le temps de s’oxyder. C’est la teinte classique des jours les plus abondants.',
      },
      {
        heading: 'Brun ou presque noir : sang plus ancien oxydé',
        body: 'Au tout début ou en toute fin de règles, le flux ralentit. Le fer de l’hémoglobine réagit avec l’oxygène de l’air et des muqueuses, prenant une teinte marron ou brun foncé parfaitement normale.',
      },
      {
        heading: 'Rosé, orangé ou grisâtre : quand vérifier',
        body: 'Un sang rosé mêlé à de la glaire cervicale se voit en début de cycle ou lors de flux très légers. En revanche, des pertes grisâtres ou orangées associées à une odeur forte ou des démangeaisons évoquent une infection vaginale.',
      },
    ],
    scientificNotes:
      'La couleur seule du sang menstruel n’est pas un marqueur diagnostique autonome ; c’est son association avec l’odeur, la douleur, la durée ou des pertes inhabituelles qui guide le médecin.',
    keyTakeaways: [
      'Le sang brun en début ou fin de règles est du sang normal légèrement oxydé.',
      'Le rouge vif correspond aux jours où l’écoulement est le plus rapide.',
      'Une teinte grisâtre ou une odeur inhabituelle orientent vers une infection à traiter.',
    ],
    whenToConsult:
      'Consultez si vos pertes sont grisâtres, malodorantes, accompagnées de fièvre ou si vous saignez après la ménopause.',
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_periods', 'nhs_discharge', 'mlp_bleeding'],
  },
  {
    slug: 'diu-sterilet-et-protections-menstruelles',
    categorySlug: 'regles-hygiene',
    title: 'Porter un stérilet (DIU) et choisir ses protections périodiques',
    shortDescription:
      'Prendre les bonnes précautions avec tampons, coupes et disques quand on a un DIU.',
    introduction:
      'Le dispositif intra-utérin (au cuivre ou hormonal) est placé dans la cavité utérine, tandis que deux fils souples restent courts au niveau du col. Les protections menstruelles restent compatibles à condition de respecter quelques gestes simples.',
    sections: [
      {
        heading: 'Serviettes, culottes et tampons',
        body: 'Les protections externes sont sans aucune contrainte. Les tampons sont utilisables après la visite de contrôle post-pose (souvent conseillé d’attendre quelques jours juste après la pose) en veillant à un retrait doux.',
      },
      {
        heading: 'Précaution indispensable avec la coupe menstruelle',
        body: 'Plusieurs études ont observé un taux un peu plus élevé d’expulsion du DIU chez les utilisatrices de coupes lorsque l’effet ventouse n’est pas cassé avant de tirer. Pincez toujours la paroi de la coupe pour laisser entrer l’air avant le retrait.',
      },
      {
        heading: 'Vérifier les fils après la fin des règles',
        body: 'Un DIU au cuivre augmente souvent l’abondance des règles les premiers mois ; un DIU hormonal les réduit fortement. Après un épisode de flux intense, vérifiez si besoin en douceur la longueur habituelle des fils sans jamais tirer dessus.',
      },
    ],
    scientificNotes:
      'Une attention particulière pendant les 3 premiers mois suivant la pose du DIU réduit le risque d’expulsion mécanique non repérée.',
    keyTakeaways: [
      'Brisez impérativement l’effet ventouse de la coupe avant de la retirer avec un DIU.',
      'Ne tirez jamais sur les fils du stérilet.',
      'Les protections externes ne présentent aucun risque mécanique pour le DIU.',
    ],
    whenToConsult:
      'Consultez si vous ne sentez plus les fils, si vous touchez l’embout plastique du stérilet au niveau du col ou si des crampes inhabituelles apparaissent.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['acog_larc', 'nhs_contraception', 'cdc_contraception'],
  },
  {
    slug: 'flux-hemorragique-conduite-immediate',
    categorySlug: 'regles-hygiene',
    title: 'Saignement soudain très abondant : conduite immédiate à tenir',
    shortDescription:
      'Reconnaître une hémorragie aiguë nécessitant des soins rapides et adopter les bons réflexes.',
    introduction:
      'Un flux inhabituellement massif qui sature les protections en moins d’une heure ne doit pas être minimisé. Savoir repérer les signes d’alerte permet d’obtenir une prise en charge médicale adaptée sans retard.',
    sections: [
      {
        heading: 'Seuils cliniques d’un saignement aigu préoccupant',
        body: 'Imbiber complètement une serviette ou un tampon toutes les heures pendant deux heures consécutives, ou expulser de gros caillots à répétition, impose un avis médical le jour même.',
      },
      {
        heading: 'Premiers réflexes en attendant les soins',
        body: 'Asseyez-vous ou allongez-vous pour éviter un malaise en cas de chute de tension, notez l’heure de début et le nombre de protections saturées, et ne prenez pas d’aspirine qui fluidifie le sang.',
      },
      {
        heading: 'Situations imposant les urgences immédiates',
        body: 'Si vous ressentez vertiges importants, essoufflement au repos, palpitations, pâleur intense, douleur abdominale sévère ou si une grossesse est en cours ou suspectée, appelez les secours sans attendre.',
      },
    ],
    scientificNotes:
      'Les saignements utérins aigus peuvent provenir d’une fausse couche, d’un fibrome, d’une anomalie de coagulation ou d’une anovulation prolongée et relèvent d’un examen médical rapide.',
    keyTakeaways: [
      'Saturer une protection par heure sur 2 heures d’affilée nécessite un avis rapide.',
      'Vertiges, essoufflement ou grossesse possible constituent une urgence immédiate.',
      'Évitez l’aspirine devant un saignement abondant.',
    ],
    whenToConsult:
      'Consultez en urgence en cas de vertiges, malaise, douleur pelvienne intense, grossesse possible ou saignement massif ininterrompu.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['acog_heavy_bleeding', 'nhs_heavy_periods', 'mlp_bleeding'],
  },

  // =========================================================================
  // CATÉGORIE 4 : Symptômes et douleurs (20 leçons)
  // =========================================================================
  {
    slug: 'dysmenorrhee-primaire-vs-secondaire',
    categorySlug: 'symptomes-douleurs',
    title: 'Douleurs de règles : distinguer dysménorrhée primaire et secondaire',
    shortDescription:
      'Comprendre quand les crampes relèvent de contractions banales ou cachent une cause sous-jacente.',
    introduction:
      'Les crampes menstruelles (dysménorrhée) sont extrêmement fréquentes, mais toutes les douleurs ne se ressemblent pas. La médecine distingue deux grandes situations pour orienter efficacement la prise en charge.',
    sections: [
      {
        heading: 'Dysménorrhée primaire : mécanique et précoce',
        body: 'Elle apparaît généralement dès l’adolescence, peu après l’installation de cycles ovulatoires, dure 24 à 72 heures au début des règles et répond bien à la chaleur et aux antalgiques ou AINS. Elle est due à l’action normale des prostaglandines.',
      },
      {
        heading: 'Dysménorrhée secondaire : liée à une affection pelvienne',
        body: 'Elle survient souvent plus tardivement (ou s’aggrave progressivement avec l’âge), dure plus longtemps que les règles, résiste mal aux antalgiques simples et peut s’accompagner de douleurs pendant les rapports, la miction ou la défécation.',
      },
      {
        heading: 'Ne jamais normaliser la douleur invalidante',
        body: 'Une douleur qui oblige régulièrement à rester alitée, à manquer l’école ou le travail nécessite une évaluation clinique pour rechercher une endométriose, une adénomyose ou des fibromes.',
      },
    ],
    scientificNotes:
      'Les recommandations de l’ACOG et du NHS insistent sur le fait qu’une douleur menstruelle sévère réfractaire aux traitements de première ligne justifie une exploration gynécologique sans délai inutile.',
    keyTakeaways: [
      'La dysménorrhée primaire est liée aux prostaglandines et dure 1 à 3 jours.',
      'Une douleur qui s’aggrave ou dure hors règles évoque une cause secondaire.',
      'Une douleur qui empêche vos activités quotidiennes n’est pas « normale ».',
    ],
    whenToConsult:
      'Consultez si vos douleurs ne cèdent pas au paracétamol/ibuprofène, s’aggravent au fil des cycles ou apparaissent brutalement après 25 ans.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['acog_dysmenorrhea', 'nhs_period_pain', 'mlp_period_pain'],
  },
  {
    slug: 'soulager-crampes-menstruelles-preuves',
    categorySlug: 'symptomes-douleurs',
    title: 'Comment soulager les crampes menstruelles : ce qui est prouvé',
    shortDescription:
      'Tour d’horizon des solutions médicamenteuses et non médicamenteuses validées scientifiquement.',
    introduction:
      'Face aux crampes menstruelles, il existe heureusement plusieurs approches simples dont l’efficacité a été mesurée par des essais cliniques. Combiner mesures locales et traitement adapté dès le début des douleurs donne les meilleurs résultats.',
    sections: [
      {
        heading: 'Chaleur locale et mouvement doux',
        body: 'Appliquer une bouillotte ou un patch chauffant à environ 40 °C sur le bas-ventre détend les fibres musculaires utérines et améliore la microcirculation, avec une efficacité comparable à de faibles doses d’antalgiques dans certaines études.',
      },
      {
        heading: 'Anti-inflammatoires pris au bon moment',
        body: 'En l’absence de contre-indication (ulcère gastrique, maladie rénale, asthme sensible aux AINS), les AINS pris dès l’apparition des premières crampes bloquent la synthèse des prostaglandines bien plus efficacement qu’une prise tardive.',
      },
      {
        heading: 'Options hormonales si les douleurs restent fortes',
        body: 'Lorsque les AINS ne suffisent pas, un professionnel peut proposer une contraception hormonale (pilule, anneau ou DIU hormonal) pour amincir l’endomètre et réduire drastiquement la production de prostaglandines.',
      },
    ],
    scientificNotes:
      'L’exercice physique régulier tout au long du mois et certaines techniques comme la TENS (neurostimulation transcutanée) montrent également un bénéfice modéré sur la douleur menstruelle dans les essais contrôlés.',
    keyTakeaways: [
      'La chaleur sur le bas-ventre détend directement le muscle utérin.',
      'Les AINS (sans contre-indication) sont plus efficaces pris dès le tout début de la douleur.',
      'Un traitement hormonal peut être proposé si les antalgiques restent insuffisants.',
    ],
    whenToConsult:
      'Prenez avis médical avant tout AINS si vous avez des antécédents digestifs ou rénaux, ou si les douleurs restent sévères malgré la prise en charge.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_period_pain', 'acog_dysmenorrhea', 'mlp_period_pain'],
  },
  {
    slug: 'syndrome-premenstruel-spm-mecanismes',
    categorySlug: 'symptomes-douleurs',
    title: 'Syndrome prémenstruel (SPM) : symptômes physiques et émotionnels',
    shortDescription:
      'Reconnaître le SPM cyclique qui s’installe en phase lutéale et disparaît aux règles.',
    introduction:
      'Irritabilité, fatigue, sensibilité des seins, fringales ou ballonnements dans la semaine précédant les règles : le syndrome prémenstruel regroupe plus d’une centaine de manifestations possibles, avec une signature temporelle très précise.',
    sections: [
      {
        heading: 'La signature temporelle du SPM',
        body: 'Pour parler de syndrome prémenstruel, les symptômes doivent apparaître exclusivement durant la phase lutéale (entre l’ovulation et les règles) et disparaître complètement dans les quelques jours suivant le début du flux.',
      },
      {
        heading: 'Symptômes fréquents',
        body: 'Sur le plan physique : ballonnements, tension mammaire, maux de tête, fatigue. Sur le plan émotionnel : irritabilité, labilité de l’humeur, baisse de concentration ou hypersensibilité au stress.',
      },
      {
        heading: 'Mesures de première ligne efficaces',
        body: 'Sommeil régulier, exercice aérobie, limitation de l’alcool, de la caféine et du sel en phase lutéale, ainsi que gestion du stress atténuent les formes légères à modérées.',
      },
    ],
    scientificNotes:
      'Un journal prospectif sur au moins deux cycles consécutifs permet de distinguer un vrai SPM d’une anxiété ou d’un trouble dépressif présent tout au long du mois.',
    keyTakeaways: [
      'Le SPM apparaît après l’ovulation et s’efface dès les premiers jours de règles.',
      'Tenir un journal sur 2 cycles aide à poser un diagnostic fiable.',
      'Hygiène de sommeil, activité physique et réduction de caféine/alcool apportent souvent un réel soulagement.',
    ],
    whenToConsult:
      'Consultez si le SPM perturbe votre vie professionnelle, sociale ou familiale chaque mois malgré les ajustements d’hygiène de vie.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_pms', 'acog_pms', 'owh_pms'],
  },
  {
    slug: 'tdpm-trouble-dysphorique-premenstruel',
    categorySlug: 'symptomes-douleurs',
    title: 'Trouble dysphorique prémenstruel (TDPM) : reconnaître une forme sévère',
    shortDescription:
      'Distinguer le SPM ordinaire du TDPM et savoir qu’il existe des traitements reconnus.',
    introduction:
      'Chez environ 3 à 8 % des femmes réglées, les symptômes émotionnels prémenstruels atteignent une intensité sévère qui altère profondément le quotidien. Il ne s’agit pas d’un « gros caractère », mais d’un trouble neurobiologique reconnu : le TDPM.',
    sections: [
      {
        heading: 'Des symptômes psychiques au premier plan',
        body: 'Tristesse profonde, sentiment de désespoir, anxiété intense, crises de larmes, colère soudaine ou conflits relationnels majeurs surviennent dans la semaine précédant les règles et s’éteignent nettement après leur arrivée.',
      },
      {
        heading: 'Un diagnostic médical rigoureux',
        body: 'Le clinicien demande généralement deux mois de suivi quotidien des symptômes pour confirmer l’intervalle libre en phase folliculaire et éliminer une dépression ou un trouble thyroïdien sous-jacent.',
      },
      {
        heading: 'Des prises en charge efficaces existent',
        body: 'Outre la thérapie cognitivo-comportementale, des antidépresseurs sérotoninergiques (en continu ou uniquement en phase lutéale) ou certains schémas contraceptifs continus offrent souvent un soulagement majeur.',
      },
    ],
    scientificNotes:
      'Le TDPM figure dans le DSM-5 et la CIM-11 ; il résulte d’une vulnérabilité particulière des circuits sérotoninergiques et GABAergiques aux variations hormonales normales.',
    keyTakeaways: [
      'Le TDPM est une affection médicale reconnue, distincte du SPM léger.',
      'Les symptômes sévères disparaissent nettement après le début des règles.',
      'Ne restez pas seule : des traitements médicaux et psychothérapeutiques ciblés existent.',
    ],
    whenToConsult:
      'Consultez rapidement un médecin si votre humeur chute brutalement avant chaque cycle ou immédiatement en urgence en cas d’idées suicidaires.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_pms', 'acog_pms', 'who_mental_health'],
  },
  {
    slug: 'douleur-ovulatoire-mittelschmerz',
    categorySlug: 'symptomes-douleurs',
    title: 'Douleur d’ovulation (Mittelschmerz) : pourquoi un côté tire en milieu de cycle',
    shortDescription:
      'Comprendre ce pincement pelvien unilatéral transitoire autour de l’ovulation.',
    introduction:
      'De nombreuses femmes ressentent au milieu du cycle une pointe ou une pesanteur d’un seul côté du bas-ventre pendant quelques heures. Ce phénomène appelé Mittelschmerz (« douleur du milieu ») accompagne fréquemment l’ovulation.',
    sections: [
      {
        heading: 'Causes physiologiques probables',
        body: 'Juste avant la rupture folliculaire, le follicule grossit rapidement et étire la capsule de l’ovaire. Au moment de l’ovulation, une petite quantité de liquide folliculaire et parfois une goutte de sang peuvent irriter brièvement le péritoine voisin.',
      },
      {
        heading: 'Durée et localisation typiques',
        body: 'La sensation dure généralement de quelques minutes à 24–48 heures, change parfois de côté d’un mois à l’autre selon l’ovaire qui ovule, et reste d’intensité modérée.',
      },
      {
        heading: 'Ne pas passer à côté d’une autre cause',
        body: 'Une douleur brutale en fosse iliaque droite avec fièvre, nausées ou malaise n’est pas un Mittelschmerz banal : appendicite, torsion ovarienne ou kyste rompu doivent être écartés.',
      },
    ],
    scientificNotes:
      'Bien que bénigne, la douleur d’ovulation ne permet pas à elle seule de dater l’ovulation à l’heure près ni de servir de méthode contraceptive fiable.',
    keyTakeaways: [
      'Un pincement bref d’un côté en milieu de cycle est souvent lié à l’ovulation.',
      'Il disparaît habituellement en moins de 48 heures sans séquelle.',
      'Une douleur intense avec fièvre, vomissements ou malaise impose une évaluation urgente.',
    ],
    whenToConsult:
      'Consultez en urgence si la douleur est brutale, très intense, s’accompagne de fièvre, de vomissements, de vertiges ou dure plus de deux jours.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_pelvic_pain', 'nhs_ovarian_cyst', 'mlp_pelvic_pain'],
  },
  {
    slug: 'migraines-catameniales-hormonales',
    categorySlug: 'symptomes-douleurs',
    title: 'Migraines liées aux règles : mécanismes et prise en charge',
    shortDescription:
      'Comprendre le rôle de la chute d’œstrogènes dans les migraines menstruelles.',
    introduction:
      'Beaucoup de personnes migraineuses constatent que leurs crises les plus longues ou les plus tenaces surviennent deux jours avant ou pendant les premiers jours des règles. Cette sensibilité porte le nom de migraine cataméniale.',
    sections: [
      {
        heading: 'L’effet déclencheur de la chute œstrogénique',
        body: 'La baisse rapide du taux d’œstradiol juste avant les règles modifie la sensibilité des récepteurs trigéminaux et la régulation de la sérotonine, abaissant le seuil de déclenchement migraineux.',
      },
      {
        heading: 'Différence essentielle si migraine avec aura',
        body: 'Sur le plan de la sécurité cardiovasculaire, les migraines avec aura (troubles visuels scintillants, fourmillements avant la douleur) contre-indiquent les contraceptions contenant des œstrogènes (pilule combinée, anneau, patch).',
      },
      {
        heading: 'Stratégies de soulagement',
        body: 'Un agenda des crises sur 3 mois permet au médecin de prescrire un traitement de crise ciblé (AINS, triptans) ou parfois une prévention courte autour de la fenêtre menstruelle.',
      },
    ],
    scientificNotes:
      'Les recommandations de l’OMS (MEC) classent la contraception œstroprogestative en contre-indication absolue chez les patientes présentant une migraine avec aura, quel que soit l’âge.',
    keyTakeaways: [
      'La chute brutale d’œstrogènes avant les règles déclenche fréquemment des migraines.',
      'Signalez toujours l’existence d’une aura visuelle avant toute prescription de pilule.',
      'Tenir un calendrier des maux de tête aide à adapter précisément le traitement.',
    ],
    whenToConsult:
      'Consultez si vos migraines menstruelles vous handicapent, résistent aux traitements usuels, ou si apparaît un mal de tête brutal inhabituel « en coup de tonnerre ».',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_contraception', 'cdc_contraception', 'owh_pms'],
  },
  {
    slug: 'douleurs-lombaires-et-jambes-regles',
    categorySlug: 'symptomes-douleurs',
    title: 'Mal de dos et sensation de jambes lourdes pendant les règles',
    shortDescription:
      'Comprendre les douleurs projetées du bas du dos et des cuisses lors des contractions utérines.',
    introduction:
      'Pendant les règles, la douleur ne reste pas toujours cantonnée au bas-ventre : elle irradie très souvent dans les reins (lombaires) ou le haut des cuisses. L’anatomie nerveuse du bassin explique facilement ce phénomène.',
    sections: [
      {
        heading: 'Pourquoi la douleur irradie vers le dos et les cuisses',
        body: 'L’utérus partage des racines nerveuses pelviennes communes avec le bas du dos et la face antérieure des cuisses. Lors des fortes contractions utérines, le cerveau projette une partie du signal dans ces zones voisines.',
      },
      {
        heading: 'Congestion veineuse pelvienne',
        body: 'La vasodilatation pelvienne prémenstruelle et menstruelle peut donner une impression de pesanteur dans le bassin et les jambes, accentuée par la station debout prolongée.',
      },
      {
        heading: 'Gestes d’apaisement physique',
        body: 'Étirements lombaires doux, posture allongée jambes légèrement surélevées, marche tranquille et application de chaleur sur les reins soulagent fréquemment cette tension.',
      },
    ],
    scientificNotes:
      'Si la douleur lombaire cyclique s’accompagne de brûlures urinaires, de fièvre ou d’un point très douloureux sur un flanc, une infection rénale (pyélonéphrite) doit être recherchée sans délai.',
    keyTakeaways: [
      'Le partage nerveux pelvien explique l’irradiation vers le bas du dos et les cuisses.',
      'Chaleur lombaire et étirements doux détendent les tensions musculaires associées.',
      'Fièvre + douleur d’un flanc évoque une infection urinaire haute, pas des règles.',
    ],
    whenToConsult:
      'Consultez en urgence en cas de douleur lombaire unilatérale avec fièvre et frissons, ou si la douleur s’accompagne d’engourdissement dans les jambes.',
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_period_pain', 'acog_dysmenorrhea', 'nhs_uti'],
  },
  {
    slug: 'fatigue-cyclique-regles-et-phase-luteale',
    categorySlug: 'symptomes-douleurs',
    title: 'Fatigue avant et pendant les règles : causes hormonales et carence en fer',
    shortDescription:
      'Distinguer la baisse d’énergie normale de fin de cycle d’une anémie ou hypothyroïdie.',
    introduction:
      'Se sentir plus ralentie en fin de phase lutéale ou le premier jour des règles est courant. Mais lorsqu’un épuisement profond s’installe au fil des mois, il faut vérifier que les pertes menstruelles n’épuisent pas vos réserves de fer.',
    sections: [
      {
        heading: 'Facteurs hormonaux et qualité du sommeil',
        body: 'En fin de phase lutéale, la chute rapide d’œstrogènes et de progestérone, combinée à une température nocturne plus élevée et d’éventuelles crampes, fragmente le sommeil profond.',
      },
      {
        heading: 'Le rôle majeur des réserves en fer (ferritine)',
        body: 'Même sans anémie avérée, une ferritine basse due à des règles abondantes entraîne une fatigue persistante, une baisse d’endurance, une pâleur ou une chute de cheveux diffuse.',
      },
      {
        heading: 'Autres pistes médicales fréquentes',
        body: 'Une hypothyroïdie, un déficit en vitamine D ou en vitamine B12, ou un syndrome dépressif peuvent se superposer aux variations du cycle et méritent un bilan simple.',
      },
    ],
    scientificNotes:
      'L’OMS rappelle que les femmes en âge de procréer constituent l’un des groupes les plus exposés à la carence martiale, souvent sous-diagnostiquée tant que l’hémoglobine reste juste dans la norme.',
    keyTakeaways: [
      'Une fatigue légère quelques jours avant et pendant les règles est courante.',
      'Un épuisement durable doit faire doser ferritine, hémoglobine et TSH.',
      'Ne prenez pas de compléments de fer à forte dose sans dosage biologique préalable.',
    ],
    whenToConsult:
      'Consultez si la fatigue dure au-delà des règles, s’accompagne d’essoufflement à l’effort, de vertiges ou de règles très abondantes.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_anaemia', 'mlp_anemia', 'mlp_iron'],
  },
  {
    slug: 'nausees-vertiges-pendant-les-regles',
    categorySlug: 'symptomes-douleurs',
    title: 'Nausées, sueurs froides et vertiges pendant les règles : pourquoi ?',
    shortDescription:
      'Comprendre les réactions vagales et digestives lors de douleurs intenses ou de flux fort.',
    introduction:
      'Ressentir des nausées ou un malaise vagal le premier jour des règles impressionne beaucoup. Ces symptômes traduisent généralement l’intensité des prostaglandines ou une baisse passagère de tension liée à la douleur.',
    sections: [
      {
        heading: 'Réflexe vagal déclenché par la douleur utérine',
        body: 'Une contraction utérine aiguë ou une dilatation rapide du col (par exemple au passage d’un caillot) peut stimuler le nerf vague, provoquant ralentissement cardiaque, sueurs froides, pâleur et étourdissement.',
      },
      {
        heading: 'Action digestive des prostaglandines',
        body: 'Les prostaglandines circulantes ralentissent la vidange gastrique tout en accélérant le côlon, générant barbouillement et nausées.',
      },
      {
        heading: 'Réflexes immédiats en cas d’étourdissement',
        body: 'Allongez-vous immédiatement jambes surélevées pour favoriser le retour veineux vers le cerveau, hydratez-vous par petites gorgées et prenez en charge la douleur dès ses débuts.',
      },
    ],
    scientificNotes:
      'Des nausées ou malaises répétitifs au moment des règles justifient un avis médical pour vérifier l’absence d’anémie, d’endométriose ou de pathologie pelvienne.',
    keyTakeaways: [
      'Douleur aiguë et prostaglandines peuvent déclencher nausées et malaise vagal.',
      'Allongez-vous jambes surélevées dès les premiers signes de vertige.',
      'Des malaises fréquents ou un flux massif imposent une consultation.',
    ],
    whenToConsult:
      'Consultez rapidement en cas de perte de connaissance, de malaise avec fièvre, ou si une grossesse est possible (douleur pelvienne + malaise évoquant une grossesse extra-utérine).',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['acog_dysmenorrhea', 'nhs_period_pain', 'nhs_pelvic_pain'],
  },
  {
    slug: 'douleurs-pelviennes-chroniques-orientation',
    categorySlug: 'symptomes-douleurs',
    title: 'Douleurs pelviennes hors des règles : quelles pistes explorer ?',
    shortDescription:
      'Cartographier les causes gynécologiques, digestives et urinaires des douleurs du bas-ventre.',
    introduction:
      'Le bassin abrite l’utérus et les ovaires, mais aussi la vessie, le côlon et tout un plancher musculaire. Une douleur pelvienne persistante ou récurrente en dehors des règles exige une vision globale, jamais limitée à un seul organe.',
    sections: [
      {
        heading: 'Origines gynécologiques fréquentes',
        body: 'Endométriose, adénomyose, kyste ovarien fonctionnel ou organique, fibromes ou séquelles d’infection pelvienne (salpingite / PID) peuvent provoquer des douleurs continues ou intermittentes.',
      },
      {
        heading: 'Origines urinaires, digestives ou musculo-squelettiques',
        body: 'Une infection urinaire, un syndrome de l’intestin irritable, une constipation chronique ou une contracture des muscles du périnée produisent des douleurs pelviennes tout aussi réelles.',
      },
      {
        heading: 'Intérêt d’un bilan structuré',
        body: 'Décrire précisément si la douleur varie avec le cycle, la miction, le transit ou les rapports aide le médecin à choisir entre examen clinique, bandelette urinaire, dépistage infectieux ou échographie pelvienne.',
      },
    ],
    scientificNotes:
      'On parle de douleur pelvienne chronique lorsqu’une douleur du bas-ventre persiste depuis plus de 6 mois ; sa prise en charge associe souvent bilan organique et approche pluridisciplinaire de la douleur.',
    keyTakeaways: [
      'Une douleur du bas-ventre hors règles peut venir de l’appareil génital, urinaire, digestif ou musculaire.',
      'Notez ce qui déclenche ou soulage la douleur pour guider le diagnostic.',
      'Toute douleur pelvienne durable mérite un bilan complet.',
    ],
    whenToConsult:
      'Consultez en urgence en cas de douleur pelvienne brutale et intense, surtout avec fièvre, vomissements ou retard de règles.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_pelvic_pain', 'mlp_pelvic_pain', 'nhs_pid'],
  },
  {
    slug: 'dyspareunie-douleurs-pendant-rapports',
    categorySlug: 'symptomes-douleurs',
    title: 'Douleurs pendant les rapports sexuels (dyspareunie) : ne pas banaliser',
    shortDescription:
      'Distinguer douleur superficielle à l’entrée et douleur profonde pour trouver une solution adaptée.',
    introduction:
      'Avoir mal pendant ou après la pénétration n’est ni une fatalité ni quelque chose qu’il faut « endurer ». Comprendre où et quand la douleur apparaît oriente immédiatement vers des causes traitables.',
    sections: [
      {
        heading: 'Douleur superficielle (à l’entrée du vagin)',
        body: 'Elle évoque souvent une sécheresse vaginale (manque de préliminaires, post-partum, certaines pilules, ménopause), une mycose ou irritation vulvaire, une vestibulodynie ou une contraction réflexe des muscles pelviens (vaginisme).',
      },
      {
        heading: 'Douleur profonde (au fond du bassin)',
        body: 'Ressentie dans certaines positions profondes, elle doit faire rechercher une endométriose (notamment des ligaments utérosacrés), une infection pelvienne, un kyste ovarien ou des adhérences.',
      },
      {
        heading: 'Approches concrètes et bienveillantes',
        body: 'L’arrêt de toute pénétration douloureuse, l’utilisation d’un lubrifiant doux à base d’eau ou de silicone, une consultation gynécologique douce et parfois la rééducation périnéale avec un kinésithérapeute ou une sage-femme permettent de réels progrès.',
      },
    ],
    scientificNotes:
      'Persister dans des rapports douloureux entretient un cercle réflexe d’appréhension et d’hypertonie du plancher pelvien ; consulter tôt améliore le pronostic.',
    keyTakeaways: [
      'Une douleur pendant les rapports sexuels n’est jamais normale.',
      'Douleur à l’entrée et douleur profonde orientent vers des pistes différentes.',
      'Gynécologue, sage-femme et kinésithérapeute périnéal peuvent agir efficacement.',
    ],
    whenToConsult:
      'Consultez si une douleur pendant ou après les rapports se répète, surtout si elle est profonde ou accompagnée de saignements ou de pertes inhabituelles.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_pelvic_pain', 'nhs_endometriosis', 'acog_vaginitis'],
  },
  {
    slug: 'douleurs-miction-defecation-pendant-regles',
    categorySlug: 'symptomes-douleurs',
    title: 'Douleurs en urinant ou en allant à la selle pendant les règles',
    shortDescription:
      'Repérer des signaux souvent méconnus d’infection urinaire ou d’endométriose profonde.',
    introduction:
      'Ressentir des brûlures en urinant ou des coups de poignard rectaux exclusivement pendant les règles n’est pas un simple effet secondaire banal des crampes. Ce signe clinique précis mérite d’être signalé clairement à votre médecin.',
    sections: [
      {
        heading: 'Quand évoquer une infection urinaire',
        body: 'Brûlures à la miction, envies pressantes et fréquentes pour quelques gouttes d’urine ou urines troubles évoquent d’abord une cystite, dont les épisodes peuvent coïncider avec la phase menstruelle.',
      },
      {
        heading: 'Quand évoquer une endométriose vésicale ou digestive',
        body: 'Une douleur rythmée exactement par les règles lors de la défécation (dyschézie) ou une pesanteur vésicale cyclique avec parfois trace de sang dans les urines ou selles pendant les règles orientent vers des lésions d’endométriose profonde.',
      },
      {
        heading: 'Décrire le timing exact en consultation',
        body: 'Préciser « uniquement les 3 jours des règles » versus « en continu depuis deux jours » aide immédiatement le praticien à prescrire l’ECBU ou l’imagerie spécialisée appropriée.',
      },
    ],
    scientificNotes:
      'La dyschézie menstruelle (douleur vive à la selle durant les règles) est un symptôme sentinelle reconnu dans le dépistage clinique de l’endométriose profonde.',
    keyTakeaways: [
      'Des douleurs vives à la selle ou à la miction rythmées par les règles ne sont pas banales.',
      'Des brûlures urinaires typiques doivent faire pratiquer un test urinaire.',
      'Mentionnez ces symptômes précisément lors d’une consultation gynécologique.',
    ],
    whenToConsult:
      'Consultez rapidement si vous avez fièvre, douleur du dos unilatérale, sang dans les urines ou selles, ou douleurs rectales cycliques intenses.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_endometriosis', 'nhs_endometriosis', 'nhs_uti'],
  },
  {
    slug: 'fringales-et-variations-appetit-luteales',
    categorySlug: 'symptomes-douleurs',
    title: 'Fringales sucrées et hausse d’appétit avant les règles',
    shortDescription:
      'Comprendre les mécanismes métaboliques et sérotoninergiques de la faim prémenstruelle.',
    introduction:
      'Avoir plus d’appétit ou envie d’aliments sucrés ou réconfortants quelques jours avant les règles est une expérience extrêmement répandue. Loin d’être un manque de volonté, cette variation a des explications physiologiques.',
    sections: [
      {
        heading: 'Légère hausse de la dépense énergétique de repos',
        body: 'En phase lutéale, la progestérone augmente légèrement la température corporelle et le métabolisme basal (environ 100 à 200 kcal par jour selon les études), augmentant naturellement le besoin énergétique.',
      },
      {
        heading: 'Sérotonine et glucides',
        body: 'La baisse prémenstruelle des œstrogènes réduit transitoirement la disponibilité cérébrale de sérotonine. Les glucides facilitent le passage du tryptophane vers le cerveau, expliquant l’attrait naturel pour le sucré.',
      },
      {
        heading: 'Répondre intelligemment sans restriction punitive',
        body: 'Éviter les jeûnes stricts, intégrer des glucides complexes (avoine, pain complet, légumineuses), des protéines et du chocolat noir ou des fruits stabilise la glycémie et évite les fringales brutales.',
      },
    ],
    scientificNotes:
      'Les restrictions alimentaires sévères en phase lutéale amplifient généralement les compulsions et l’irritabilité sans bénéfice durable sur le poids.',
    keyTakeaways: [
      'Le métabolisme de repos augmente légèrement après l’ovulation.',
      'L’envie de sucré reflète aussi la modulation sérotoninergique prémenstruelle.',
      'Des repas complets associant protéines, fibres et glucides complexes apaisent les pics de faim.',
    ],
    whenToConsult:
      'Parlez à un professionnel si l’alimentation s’accompagne de crises de perte de contrôle fréquentes, de détresse émotionnelle ou d’un rapport douloureux au corps.',
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['owh_pms', 'nhs_eat_well', 'mlp_nutrition'],
  },
  {
    slug: 'acne-premenstruelle-et-gestion-douce',
    categorySlug: 'symptomes-douleurs',
    title: 'Poussées d’acné avant les règles : distinguer cycle normal et SOPK',
    shortDescription:
      'Savoir quand les boutons cycliques restent bénins et quand demander un avis dermatologique.',
    introduction:
      'Deux ou trois boutons douloureux sur le menton avant les règles traduisent une sensibilité normale des glandes sébacées. En revanche, une acné inflammatoire permanente ou résistante oriente parfois vers un bilan hormonal.',
    sections: [
      {
        heading: 'Acné cataméniale bénigne',
        body: 'Elle survient 5 à 7 jours avant les règles, reste modérée et régresse progressivement dès le début de la phase folliculaire suivante.',
      },
      {
        heading: 'Signes d’une acné nécessitant un avis médical',
        body: 'Des nodules profonds, des cicatrices, une extension au dos/thorax ou l’association avec des cycles irréguliers et une pilosité accrue justifient de consulter un médecin ou dermatologue.',
      },
      {
        heading: 'Bonnes pratiques quotidiennes',
        body: 'Ne pas percer les lésions (risque de marque pigmentaire ou cicatrice), utiliser une protection solaire non comédogène et privilégier des actifs validés conseillés en pharmacie ou en consultation.',
      },
    ],
    scientificNotes:
      'L’acné modérée à sévère de la femme adulte répond souvent mieux aux traitements topiques ciblés ou anti-androgènes encadrés médicalement qu’aux multiplications de cosmétiques irritants.',
    keyTakeaways: [
      'Quelques imperfections prémenstruelles ponctuelles sont physiologiques.',
      'Évitez de manipuler ou percer les boutons inflammatoires.',
      'Consultez si l’acné laisse des cicatrices ou s’associe à des cycles irréguliers.',
    ],
    whenToConsult:
      'Consultez un dermatologue ou gynécologue en cas d’acné kystique, cicatricielle ou associée à une irrégularité menstruelle.',
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['acog_pcos', 'who_pcos', 'owh_pms'],
  },
  {
    slug: 'anemie-ferriprive-et-regles-abondantes',
    categorySlug: 'symptomes-douleurs',
    title: 'Anémie et carence en fer liées aux règles : symptômes discrets',
    shortDescription:
      'Repérer tôt l’épuisement des réserves de fer causé par des pertes menstruelles répétées.',
    introduction:
      'Chaque cycle menstruel entraîne une perte de fer. Lorsque le flux est abondant ou que les apports alimentaires sont modestes, la réserve de fer (ferritine) s’épuise silencieusement avant même que l’anémie n’apparaisse.',
    sections: [
      {
        heading: 'Signes évocateurs souvent banalisés',
        body: 'Fatigue inhabituelle dès le matin, essoufflement rapide dans les escaliers, palpitations, mains et pieds froids, vertiges au lever, ongles cassants ou chute de cheveux doivent faire penser à une carence en fer.',
      },
      {
        heading: 'Comment le diagnostic est posé',
        body: 'Une simple prise de sang mesure la numération formule sanguine (hémoglobine) et surtout la ferritine sérique, reflet fidèle des réserves stockées dans l’organisme.',
      },
      {
        heading: 'Traiter la carence ET la cause du flux abondant',
        body: 'Complémenter en fer sans traiter des règles hémorragiques ne fait que vider le seau à nouveau : le médecin cherche parallèlement à réduire l’abondance du flux (acide tranexamique, traitement hormonal ou prise en charge d’un fibrome).',
      },
    ],
    scientificNotes:
      'Les essais cliniques montrent qu’une prise orale de fer un jour sur deux peut parfois être aussi efficace et mieux tolérée sur le plan digestif qu’une prise quotidienne chez certaines patientes carencées (selon prescription médicale).',
    keyTakeaways: [
      'La ferritine baisse souvent bien avant l’hémoglobine.',
      'Essoufflement, fatigue persistante et pâleur peuvent signaler un manque de fer.',
      'Il faut à la fois reconstituer le fer et évaluer la cause des règles abondantes.',
    ],
    whenToConsult:
      'Consultez si vous ressentez une fatigue persistante, des vertiges ou un essoufflement inhabituel, surtout avec des règles abondantes.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_anaemia', 'mlp_anemia', 'nhs_heavy_periods'],
  },
  {
    slug: 'bouffees-chaleur-sueurs-nocturnes-hors-menopause',
    categorySlug: 'symptomes-douleurs',
    title: 'Sueurs nocturnes et bouffées de chaleur : quelles causes possibles ?',
    shortDescription:
      'Explorer les variations hormonales, la thyroïde et autres causes selon votre âge.',
    introduction:
      'Se réveiller en sueur ou ressentir une vague de chaleur soudaine est souvent associé à la ménopause, mais ces symptômes peuvent aussi apparaître dès la phase prémenstruelle ou révéler une cause endocrinienne ou médicamenteuse.',
    sections: [
      {
        heading: 'Variations transitoires d’œstrogènes',
        body: 'Une baisse rapide d’œstradiol avant les règles, en post-partum ou durant la périménopause élargit ou rétrécit la zone de confort thermique de l’hypothalamus, déclenchant une dilatation vasculaire cutanée soudaine.',
      },
      {
        heading: 'Causes non ovariennes à ne pas oublier',
        body: 'Une hyperthyroïdie, certains médicaments (antidépresseurs, traitements hormonaux), une infection fébrile ou un stress nocturne intense peuvent provoquer des sueurs nocturnes similaires.',
      },
      {
        heading: 'Mesures simples de confort',
        body: 'Superposer des vêtements légers en fibres naturelles, aérer la chambre avant de dormir et limiter alcool ou plats très épicés le soir diminuent la fréquence des épisodes.',
      },
    ],
    scientificNotes:
      'Des sueurs nocturnes abondantes obligeant à changer les draps, accompagnées de fièvre ou de perte de poids inexpliquée, justifient toujours un bilan médical rapide.',
    keyTakeaways: [
      'La chute prémenstruelle ou post-partum d’œstrogènes peut causer de brèves sueurs nocturnes.',
      'La thyroïde et certains traitements médicaux peuvent aussi être en cause.',
      'Des sueurs profuses inexpliquées avec fièvre ou amaigrissement exigent un avis médical.',
    ],
    whenToConsult:
      'Consultez si les bouffées de chaleur surviennent avant 40 ans avec arrêt des règles, ou si les sueurs nocturnes s’accompagnent de fièvre ou perte de poids.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_menopause', 'mlp_thyroid', 'who_menopause'],
  },
  {
    slug: 'troubles-sommeil-avant-regles',
    categorySlug: 'symptomes-douleurs',
    title: 'Insomnie et réveils nocturnes avant les règles : comprendre et agir',
    shortDescription:
      'Relier thermorégulation lutéale, sensibilité au stress et hygiène du sommeil ciblée.',
    introduction:
      'Dormir plus mal les trois à cinq nuits précédant les règles est un motif fréquent de consultation. Comprendre les mécanismes physiques en jeu permet d’ajuster son environnement nocturne sans anxiété.',
    sections: [
      {
        heading: 'Une température corporelle basale plus élevée',
        body: 'Sous l’effet de la progestérone, la température interne augmente légèrement, alors que l’endormissement profond nécessite normalement un léger refroidissement du corps.',
      },
      {
        heading: 'Chute hormonale et micro-éveils',
        body: 'La baisse rapide de progestérone juste avant les règles réduit le sommeil lent profond et rend plus sensible aux bruits, à la douleur ou aux ruminations nocturnes.',
      },
      {
        heading: 'Ajustements ciblés pour cette fenêtre',
        body: 'Abaisser la température de la chambre (18–19 °C), prendre une douche tiède — pas brûlante — avant le coucher pour favoriser la baisse thermique réflexe et éviter la caféine après 14 h facilitent le sommeil.',
      },
    ],
    scientificNotes:
      'Si l’insomnie dure tout le mois ou s’associe à des ronflements et somnolence diurne, une évaluation spécifique des troubles du sommeil est nécessaire.',
    keyTakeaways: [
      'La hausse thermique en phase lutéale peut gêner la profondeur du sommeil.',
      'Rafraîchir la chambre et coucher les écrans tôt aide le refroidissement nocturne.',
      'Consultez si les troubles du sommeil deviennent chroniques tout au long du cycle.',
    ],
    whenToConsult:
      'Parlez à un médecin si l’insomnie dure plus de 3 semaines par mois ou entraîne une somnolence diurne dangereuse.',
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_sleep', 'nhs_sleep', 'nhs_pms'],
  },
  {
    slug: 'douleur-pelvienne-brutale-signaux-urgence',
    categorySlug: 'symptomes-douleurs',
    title: 'Douleur pelvienne brutale : reconnaître les signaux d’urgence',
    shortDescription:
      'Savoir distinguer une crampe menstruelle forte d’une urgence chirurgicale ou obstétricale.',
    introduction:
      'Une douleur pelvienne soudaine « en coup de poignard » est très différente des crampes habituelles. Connaître les signes d’alerte aide à consulter aux urgences sans perte de temps quand cela est vital.',
    sections: [
      {
        heading: 'Les grandes urgences pelviennes féminines',
        body: 'Une grossesse extra-utérine rompue, une torsion d’ovaire (souvent sur kyste), une appendicite aiguë ou une infection pelvienne sévère nécessitent une prise en charge rapide pour préserver santé et fertilité.',
      },
      {
        heading: 'Signaux qui imposent une consultation urgente',
        body: 'Douleur brutale et intense d’un seul côté, douleur résistante à tout repos, fièvre > 38 °C, vomissements incoercibles, malaise ou perte de connaissance, ou saignement inhabituel chez une femme pouvant être enceinte.',
      },
      {
        heading: 'Ce qu’il faut préciser dès l’arrivée aux urgences',
        body: 'Indiquez immédiatement la date de vos dernières règles, la possibilité même faible d’une grossesse, votre contraception et l’heure exacte de début de la douleur.',
      },
    ],
    scientificNotes:
      'Toute femme en âge de procréer présentant une douleur pelvienne aiguë bénéficie en priorité d’un test de grossesse pour écarter une grossesse extra-utérine.',
    keyTakeaways: [
      'Une douleur brutale d’un seul côté qui ne cède pas n’est pas une crampe ordinaire.',
      'Fièvre, vomissements, malaise ou retard de règles + douleur = urgence.',
      'N’attendez pas que « ça passe » devant une douleur aiguë inhabituelle.',
    ],
    whenToConsult:
      'Urgence médicale immédiate en cas de douleur pelvienne soudaine et sévère, surtout avec malaise, fièvre, vomissements ou retard de règles.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_pelvic_pain', 'nhs_ovarian_cyst', 'mlp_pelvic_pain'],
  },
  {
    slug: 'differencier-spm-anxiete-depression',
    categorySlug: 'symptomes-douleurs',
    title: 'Humeur cyclique : différencier SPM, TDPM et trouble anxio-dépressif',
    shortDescription:
      'Utiliser la temporalité du cycle pour ne pas passer à côté d’un trouble de l’humeur chronique.',
    introduction:
      'Lorsque tristesse, fatigue mentale ou anxiété pèsent lourdement, il est parfois difficile de savoir si tout vient du cycle ou si une souffrance psychique continue s’accentue simplement avant les règles.',
    sections: [
      {
        heading: 'L’importance de la semaine post-menstruelle',
        body: 'Dans le SPM et le TDPM purs, la semaine suivant la fin des règles est marquée par un net retour à la sérénité. Si l’anxiété ou l’abattement restent présents toute cette semaine-là, on évoque plutôt une pathologie persistante ou une aggravation prémenstruelle d’un trouble existant.',
      },
      {
        heading: 'La méthode simple des deux mois',
        body: 'Noter chaque soir pendant deux cycles son niveau d’humeur, d’irritabilité et de fatigue sur une échelle de 1 à 5 offre un graphique objectif extrêmement précieux pour votre médecin.',
      },
      {
        heading: 'Dans les deux cas, vous méritez du soutien',
        body: 'Qu’il s’agisse de TDPM ou d’un épisode anxio-dépressif exacerbé avant les règles, des traitements psychothérapeutiques et médicaux efficaces existent.',
      },
    ],
    scientificNotes:
      'L’exacerbation prémenstruelle d’une dépression ou d’un trouble anxieux sous-jacent est fréquente et impose une évaluation globale plutôt qu’une approche purement hormonale.',
    keyTakeaways: [
      'Comparez votre humeur entre la semaine avant les règles et la semaine juste après.',
      'Si la détresse persiste tout le mois, ce n’est pas uniquement le cycle.',
      'Deux mois de notes simples éclairent nettement le diagnostic médical.',
    ],
    whenToConsult:
      'Consultez votre médecin ou un professionnel de santé mentale si votre humeur altère votre quotidien ou immédiatement si apparaissent des idées suicidaires.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_pms', 'who_mental_health', 'mlp_mental'],
  },
  {
    slug: 'tensions-plancher-pelvien-et-crampes',
    categorySlug: 'symptomes-douleurs',
    title: 'Tensions du plancher pelvien et douleurs menstruelles',
    shortDescription:
      'Comprendre comment les muscles périnéaux réagissent à la douleur pelvienne chronique.',
    introduction:
      'Face à des crampes répétées, les muscles profonds du bassin et du périnée se contractent par réflexe de protection. Avec le temps, cette crispation musculaire peut devenir elle-même source de douleur.',
    sections: [
      {
        heading: 'Le cercle douleur utérine – contraction musculaire',
        body: 'Tout comme l’épaule se raidit en cas de douleur cervicale, le plancher pelvien se contracte lors de douleurs gynécologiques répétées. Cette hypertonie entretient une sensation de pesanteur ou de brûlure même entre les règles.',
      },
      {
        heading: 'Signes fréquents d’un périnée trop contracté',
        body: 'Difficulté à détendre le bas-ventre, gêne à l’insertion d’un tampon, douleur en position assise prolongée ou impression de devoir forcer pour uriner peuvent orienter vers une hypertonie pelvienne.',
      },
      {
        heading: 'Intérêt de la rééducation périnéale douce',
        body: 'Contrairement aux idées reçues, la rééducation avec un kinésithérapeute ou une sage-femme formés ne sert pas qu’à muscler : elle apprend surtout à relâcher, respirer avec le diaphragme et détendre le bassin.',
      },
    ],
    scientificNotes:
      'La composante myofasciale est désormais reconnue dans la prise en charge globale des douleurs pelviennes chroniques comme l’endométriose ou les dyspareunies.',
    keyTakeaways: [
      'Un périnée trop tendu peut amplifier les douleurs pelviennes.',
      'La respiration diaphragmatique favorise la détente du plancher pelvien.',
      'Des séances de kinésithérapie pelvienne ciblent spécifiquement le relâchement.',
    ],
    whenToConsult:
      'Parlez-en à votre médecin ou sage-femme si des tensions pelviennes persistent entre les règles ou gênent les rapports ou l’examen.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_pelvic_pain', 'mlp_pelvic_pain', 'nhs_endometriosis'],
  },
];
