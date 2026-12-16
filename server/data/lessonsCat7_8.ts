import type { SeedLesson } from './lessonSeedTypes.ts';

export const LESSONS_CAT_7_8: SeedLesson[] = [
  // =========================================================================
  // CATÉGORIE 7 : Santé intime et vaginale (20 leçons)
  // =========================================================================
  {
    slug: 'microbiote-vaginal-lactobacilles-ph',
    categorySlug: 'sante-intime-vaginale',
    title: 'Flore vaginale et pH acide : comprendre son bouclier naturel',
    shortDescription:
      'Découvrir le rôle protecteur des lactobacilles dans l’équilibre intime quotidien.',
    introduction:
      'Loin d’être stérile, le vagin héberge un écosystème précieux dominé par des bactéries amies, les lactobacilles. Leur rôle est de maintenir une acidité protectrice empêchant l’installation de microbes indésirables.',
    sections: [
      {
        heading: 'Comment les lactobacilles protègent la muqueuse',
        body: 'Sous l’effet des œstrogènes, les cellules vaginales accumulent du glycogène dont se nourrissent les lactobacilles (notamment Lactobacillus crispatus). Ils produisent de l’acide lactique qui maintient le pH vaginal entre 3,8 et 4,5.',
      },
      {
        heading: 'Facteurs courants qui déséquilibrent la flore',
        body: 'Antibiotiques à large spectre, douches vaginales, savons alcalins ou antiseptiques, stress intense, tabagisme et parfois le sperme (au pH basique autour de 7,5) ou le sang des règles modifient transitoirement cet équilibre.',
      },
      {
        heading: 'Soutenir la flore sans sur-traiter',
        body: 'Une toilette exclusivement externe à l’eau claire ou au soin très doux sans parfum préserve bien mieux la flore vaginale que n’importe quel produit « assainissant ».',
      },
    ],
    scientificNotes:
      'Toutes les femmes en bonne santé n’ont pas exactement la même composition microbienne vaginale : certains profils avec moins de lactobacilles restent asymptomatiques, bien qu’un pH durablement supérieur à 4,5 favorise la vaginose.',
    keyTakeaways: [
      'Un vagin sain est acide (pH 3,8 à 4,5) grâce aux lactobacilles.',
      'Antibiotiques et lavages internes fragilisent directement cette flore.',
      'Moins on applique de produits parfumés sur la zone intime, mieux elle se porte.',
    ],
    whenToConsult:
      'Consultez si apparaissent démangeaisons, brûlures ou changement durable d’odeur et de couleur des pertes.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['acog_vaginitis', 'mlp_vaginal_diseases', 'nhs_discharge'],
  },
  {
    slug: 'pertes-blanches-physiologiques-evolution',
    categorySlug: 'sante-intime-vaginale',
    title: 'Pertes blanches normales : ce qui change selon l’âge et le cycle',
    shortDescription:
      'Reconnaître les leucorrhées physiologiques et comprendre pourquoi elles laissent parfois des traces.',
    introduction:
      'Avoir des pertes blanches ou transparentes chaque jour dans ses sous-vêtements est le signe que le vagin fonctionne et se renouvelle normalement. Leur aspect évolue constamment au fil des phases hormonales.',
    sections: [
      {
        heading: 'D’où viennent les pertes physiologiques',
        body: 'Elles associent des sécrétions des glandes du col utérin (glaire cervicale), le renouvellement des cellules de la paroi vaginale et la flore lactobacillaire. Leur volume augmente à l’approche de l’ovulation et pendant la grossesse.',
      },
      {
        heading: 'Pourquoi elles jaunissent légèrement au séchage',
        body: 'Des pertes blanches ou laiteuses parfaitement saines prennent souvent une teinte crème ou légèrement jaunâtre au contact de l’air en séchant sur le coton, et peuvent même décolorer légèrement les sous-vêtements foncés à cause de l’acidité normale du pH.',
      },
      {
        heading: 'Précaution avec les protège-slips quotidiens',
        body: 'Porter un protège-slip jetable tous les jours crée parfois une humidité occlusive qui entretient des irritations ; changer simplement de culotte en coton suffit généralement.',
      },
    ],
    scientificNotes:
      'Les pertes physiologiques sont inodores ou d’odeur discrète légèrement acidulée, sans prurit ni douleur vulvaire associée.',
    keyTakeaways: [
      'Des pertes blanches quotidiennes sans odeur forte ni gêne sont normales.',
      'L’acidité vaginale normale peut éclaircir la teinte du tissu des culottes foncées.',
      'Évitez les protège-slips parfumés portés en continu.',
    ],
    whenToConsult: null,
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_discharge', 'acog_vaginitis', 'mlp_vaginal_diseases'],
  },
  {
    slug: 'pertes-anormales-reperes-visuels',
    categorySlug: 'sante-intime-vaginale',
    title: 'Pertes jaunes, vertes, grisâtres ou malodorantes : savoir consulter',
    shortDescription:
      'Distinguer les grands types de pertes pathologiques afin d’éviter l’automédication à l’aveugle.',
    introduction:
      'Lorsque la texture, l’odeur ou la couleur des pertes vaginales change brusquement et s’accompagne d’inconfort, un diagnostic médical évite d’appliquer un mauvais traitement en vente libre.',
    sections: [
      {
        heading: 'Indices fréquents selon l’aspect',
        body: 'Des pertes épaisses, blanches et grumeleuses (« lait caillé ») avec vives démangeaisons évoquent une mycose. Des pertes fluides grisâtres avec forte odeur de poisson orientent vers une vaginose bactérienne.',
      },
      {
        heading: 'Pertes jaune-vert, mousseuses ou purulentes',
        body: 'Une coloration franchement jaune-verdâtre, parfois mousseuse ou malodorante, avec brûlures ou douleurs pelviennes, fait rechercher une trichomonase, une chlamydia ou une gonorrhée.',
      },
      {
        heading: 'Pourquoi ne pas traiter sans certitude',
        body: 'Utiliser des ovules antimycosiques sur une vaginose bactérienne ou une IST est inefficace et retarde le traitement ciblé. Un simple prélèvement vaginal au laboratoire tranche rapidement en cas de doute.',
      },
    ],
    scientificNotes:
      'Près d’une patiente sur deux qui s’auto-diagnostique une « mycose » présente en réalité une vaginose bactérienne, une irritation de contact ou une infection mixte.',
    keyTakeaways: [
      'Chaque modification nette d’odeur ou de couleur a une cause précise.',
      'Ne traitez pas systématiquement toute gêne comme une mycose sans confirmation.',
      'Un prélèvement vaginal simple permet un traitement ciblé rapide.',
    ],
    whenToConsult:
      'Consultez si les pertes sont jaune-vert, mousseuses, grisâtres malodorantes, mêlées de sang ou associées à des douleurs du bas-ventre et de la fièvre.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_discharge', 'acog_vaginitis', 'nhs_trichomoniasis'],
  },
  {
    slug: 'mycose-vulvovaginale-symptomes-traitement',
    categorySlug: 'sante-intime-vaginale',
    title: 'Mycose vaginale (candidose) : reconnaître et traiter sans récidive',
    shortDescription:
      'Identifier l’infection à Candida albicans, ses causes courantes et la prise en charge efficace.',
    introduction:
      'Très fréquente, la mycose vulvovaginale est due dans la majorité des cas au champignon microscopique Candida albicans, naturellement présent en petite quantité dans l’organisme mais qui prolifère lorsque l’équilibre change.',
    sections: [
      {
        heading: 'Symptômes caractéristiques',
        body: 'Démangeaisons intenses de la vulve et de l’entrée vaginale, sensation de brûlure à la miction lorsque l’urine touche la muqueuse irritée, rougeur, œdème des lèvres et pertes blanches épaisses sans odeur forte.',
      },
      {
        heading: 'Traitements efficaces',
        body: 'Un traitement antifongique local (ovule vaginal et crème apaisante vulvaire sur 1 à 3 jours selon la forme) ou un comprimé oral sur prescription guérit généralement l’épisode en quelques jours.',
      },
      {
        heading: 'Précautions pendant le traitement',
        body: 'Attention : les ovules et crèmes antifongiques contiennent des corps gras qui fragilisent les préservatifs en latex ! Abstenez-vous de pénétration le temps de la guérison muqueuse. Le partenaire sans symptôme n’a pas besoin d’être traité.',
      },
    ],
    scientificNotes:
      'La candidose vulvovaginale n’est pas classée comme une infection sexuellement transmissible, même si les rapports sur muqueuse enflammée majorent la douleur et l’irritation.',
    keyTakeaways: [
      'La mycose provoque démangeaisons intenses et pertes épaisses inodores.',
      'Les ovules gras altèrent le latex des préservatifs pendant plusieurs jours.',
      'Si c’est votre premier épisode ou si vous êtes enceinte, consultez avant tout traitement.',
    ],
    whenToConsult:
      'Consultez si les symptômes persistent après un traitement complet, si vous êtes enceinte, diabétique ou si vous avez moins de 16 ans.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_thrush', 'cdc_candidiasis', 'mlp_yeast'],
  },
  {
    slug: 'mycoses-recidivantes-facteurs-favorisants',
    categorySlug: 'sante-intime-vaginale',
    title: 'Mycoses à répétition : antibiotiques, sucre, humidité et vrai diagnostic',
    shortDescription:
      'Comprendre que faire lorsqu’on enchaîne quatre épisodes ou plus dans l’année.',
    introduction:
      'Subir des démangeaisons tous les mois avant les règles épuise physiquement et moralement. Lorsque les mycoses deviennent récidivantes, l’enjeu est d’abord de vérifier qu’il s’agit bien de Candida puis d’adopter un traitement de fond adapté.',
    sections: [
      {
        heading: 'Confirmer le diagnostic par prélèvement avant de re-traiter',
        body: 'En cas de récidives (≥ 4 épisodes par an), un prélèvement mycologique recherche la souche exacte (parfois Candida glabrata, moins sensible aux ovules classiques) et écarte d’autres diagnostics comme l’eczéma vulvaire ou le lichen scléreux.',
      },
      {
        heading: 'Facteurs de terrain fréquents',
        body: 'Cures répétées d’antibiotiques, diabète déséquilibré, grossesse, port de vêtements synthétiques humides ou utilisation de savons irritants entretiennent le terrain favorable.',
      },
      {
        heading: 'Protocole médical d’entretien',
        body: 'Plutôt que d’enchaîner des ovules en urgence chaque mois, le médecin prescrit parfois un traitement antifongique oral d’entretien espacé sur plusieurs mois pour casser durablement le cycle des rechutes.',
      },
    ],
    scientificNotes:
      'Les régimes anti-candida très restrictifs sans sucre ni levure n’ont pas démontré de preuve solide chez la femme non diabétique, au contraire d’un vrai bilan mycologique et métabolique.',
    keyTakeaways: [
      'Quatre épisodes ou plus par an justifient un prélèvement de laboratoire.',
      'Toutes les démangeaisons chroniques ne sont pas des mycoses.',
      'Des schémas médicaux préventifs sur plusieurs mois existent.',
    ],
    whenToConsult:
      'Consultez votre médecin ou gynécologue dès 3–4 épisodes par an ou en cas d’échec d’un traitement classique.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['cdc_candidiasis', 'nhs_thrush', 'acog_vaginitis'],
  },
  {
    slug: 'vaginose-bacterienne-comprendre',
    categorySlug: 'sante-intime-vaginale',
    title: 'Vaginose bactérienne : ce n’est pas une IST mais un déséquilibre de flore',
    shortDescription:
      'Reconnaître le déficit en lactobacilles, ses odeurs typiques et son traitement antibiotique ciblé.',
    introduction:
      'Cause la plus fréquente de pertes vaginales anormales chez la femme en âge de procréer, la vaginose bactérienne traduit un appauvrissement en lactobacilles au profit de bactéries anaérobies comme Gardnerella vaginalis.',
    sections: [
      {
        heading: 'Comment la reconnaître',
        body: 'Elle provoque des pertes fluides blanc-grisâtre et une odeur caractéristique de poisson, souvent plus marquée juste après les règles ou après un rapport sexuel sans préservatif (le pH alcalin du sang ou du sperme libérant les amines volatiles). Les démangeaisons sont généralement absentes ou légères.',
      },
      {
        heading: 'Facteurs déclenchants courants',
        body: 'Douches vaginales, tabagisme, changement récent de partenaire sexuel (bien qu’elle ne soit pas une IST classique), port d’un DIU parfois ou stress microbien favorisent la bascule du pH.',
      },
      {
        heading: 'Traitement ciblé et grossesse',
        body: 'La vaginose guérit grâce à un antibiotique ciblé (métronidazole ou clindamycine par voie orale ou vaginale sur ordonnance), pas avec des ovules antifongiques. Pendant la grossesse, il est important de la traiter rapidement sur avis médical.',
      },
    ],
    scientificNotes:
      'Le traitement des partenaires masculins n’a pas démontré réduire les récidives de vaginose dans les essais classiques ; en revanche, chez les couples de femmes, le dépistage et traitement conjoint peuvent être discutés.',
    keyTakeaways: [
      'La vaginose bactérienne vient d’une baisse des lactobacilles et d’une hausse du pH.',
      'Son signe principal est une perte fluide grisâtre avec odeur marquée.',
      'Elle se soigne par antibiotique prescrit, jamais par antifongique.',
    ],
    whenToConsult:
      'Consultez pour confirmer le diagnostic et recevoir un traitement adapté, surtout si vous êtes enceinte ou devez subir une pose de stérilet ou geste utérin.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_bv', 'cdc_bv', 'acog_vaginitis'],
  },
  {
    slug: 'secheresse-vaginale-causes-solutions',
    categorySlug: 'sante-intime-vaginale',
    title: 'Sécheresse vaginale à tout âge : causes fréquentes et hydratants adaptés',
    shortDescription:
      'Comprendre que la sécheresse ne touche pas seulement la ménopause et comment soulager.',
    introduction:
      'Brûlures, tiraillements quotidiens ou inconfort pendant les rapports liés à un manque d’hydratation vaginale peuvent survenir à 25 ans comme à 55 ans. De nombreuses causes sont faciles à corriger.',
    sections: [
      {
        heading: 'Causes fréquentes chez les femmes jeunes',
        body: 'Certaines pilules très faiblement dosées en œstrogènes, l’allaitement (chute d’œstrogènes sous prolactine), certains antihistaminiques ou antidépresseurs, le stress ou des produits lavants décapants assèchent la muqueuse.',
      },
      {
        heading: 'Périménopause et ménopause',
        body: 'La diminution durable d’œstrogènes amincit la paroi vaginale et réduit sa lubrification naturelle (syndrome génito-urinaire de la ménopause).',
      },
      {
        heading: 'Hydratants vaginaux vs lubrifiants',
        body: 'Les hydratants vaginaux (à l’acide hyaluronique ou polycarbophile, sans hormones) s’utilisent 2 à 3 fois par semaine pour restaurer le confort continu, tandis que les lubrifiants s’appliquent juste avant les rapports. En cas de déficit œstrogénique avéré, des œstrogènes locaux très faiblement dosés sont très efficaces.',
      },
    ],
    scientificNotes:
      'Les œstrogènes vaginaux locaux (ovules, crèmes, anneau) agissent localement avec un passage sanguin minime et sont considérés comme sûrs par les sociétés de ménopause pour traiter l’atrophie vulvovaginale.',
    keyTakeaways: [
      'Pilule microdosée, allaitement et stress peuvent provoquer une sécheresse à tout âge.',
      'Distinguez hydratants réguliers (confort quotidien) et lubrifiants (pour les rapports).',
      'Parlez-en à votre médecin ou sage-femme : il existe des solutions locales très efficaces.',
    ],
    whenToConsult:
      'Consultez si la sécheresse s’accompagne de saignements, démangeaisons chroniques ou douleurs persistantes aux rapports.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_menopause', 'acog_menopause', 'mlp_vaginal_diseases'],
  },
  {
    slug: 'lubrifiants-intimes-bien-choisir',
    categorySlug: 'sante-intime-vaginale',
    title: 'Lubrifiants intimes : eau, silicone, huile et compatibilité préservatif',
    shortDescription:
      'Choisir un gel respectueux du pH vaginal et sans risque de rupture de préservatif.',
    introduction:
      'Utiliser un lubrifiant intime augmente le confort et prévient les microlésions muqueuses pour toutes les femmes, quel que soit l’âge. Tous les gels ne se valent cependant pas pour la flore et les préservatifs.',
    sections: [
      {
        heading: 'Lubrifiants à base d’eau : les plus polyvalents',
        body: 'Compatibles avec tous les préservatifs (latex et sans latex) et les accessoires en silicone, ils se nettoient facilement. Privilégiez les formules simples sans glycérine élevée, parabènes ni parfums chauffants si vous êtes sujette aux mycoses ou irritations.',
      },
      {
        heading: 'Lubrifiants à base de silicone : tenue longue durée',
        body: 'Ils ne sèchent pas vite, résistent même sous la douche et sont compatibles avec les préservatifs en latex (à éviter uniquement sur certains sextoys en silicone pour ne pas altérer leur surface).',
      },
      {
        heading: 'Corps gras et huiles : jamais avec du latex',
        body: 'Huile de coco, huile d’amande, vaseline ou crèmes corporelles dissolvent le latex en quelques minutes et entraînent des ruptures de préservatifs.',
      },
    ],
    scientificNotes:
      'L’OMS recommande de vérifier l’osmolalité et le pH (proche de 3,8–4,5 pour usage vaginal) des lubrifiants commerciaux, car les gels trop hyperosmolaires peuvent irriter les cellules épithéliales.',
    keyTakeaways: [
      'N’utilisez jamais d’huile ou de vaseline avec un préservatif en latex.',
      'Choisissez des formules sans parfum, sans effet chauffant et à pH adapté en cas de muqueuse sensible.',
      'Les gels à base d’eau simples sont compatibles avec préservatifs et accessoires.',
    ],
    whenToConsult: null,
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_contraception', 'mlp_vaginal_diseases', 'acog_vaginitis'],
  },
  {
    slug: 'cystite-infection-urinaire-simple',
    categorySlug: 'sante-intime-vaginale',
    title: 'Infection urinaire (cystite) : symptômes, urgence relative et prévention',
    shortDescription:
      'Reconnaître rapidement une cystite aiguë et éviter qu’elle ne s’aggrave.',
    introduction:
      'Près d’une femme sur deux connaîtra au moins une infection urinaire dans sa vie, en raison d’un urètre court situé près des zones vaginale et anale. Reconnaître vite les symptômes permet un traitement court et efficace.',
    sections: [
      {
        heading: 'Les signes typiques d’une cystite simple',
        body: 'Brûlures vives en urinant, envie pressante permanente (pollakiurie) n’évacuant que quelques gouttes, pesanteur au-dessus du pubis et urines parfois troubles ou rosées, sans fièvre ni mal de dos.',
      },
      {
        heading: 'Pourquoi ne pas attendre trop longtemps',
        body: 'Boire abondamment aide à drainer la vessie en attendant l’avis médical ou pharmaceutique, mais une cystite bactérienne avérée nécessite généralement une dose unique ou un traitement court antibiotique ciblé sur prescription (ou protocole validé en pharmacie selon la législation locale).',
      },
      {
        heading: 'Réflexes préventifs efficaces',
        body: 'Boire 1,5 L d’eau par jour, ne jamais se retenir longtemps d’uriner, uriner peu après les rapports sexuels et s’essuyer toujours d’avant en arrière réduisent nettement les épisodes.',
      },
    ],
    scientificNotes:
      'Escherichia coli (bactérie digestive) est responsable de près de 80 % des cystites simples communautaires ; l’antibiorésistance croissante justifie d’éviter l’automédication par vieux restes d’antibiotiques.',
    keyTakeaways: [
      'Brûlures urinaires + envies fréquentes sans fièvre évoquent une cystite simple.',
      'Ne prenez jamais un reste d’antibiotique sans avis professionnel.',
      'Uriner après les rapports et bien s’hydrater réduit les risques.',
    ],
    whenToConsult:
      'Consultez dans la journée si vous avez des symptômes urinaires, et sans délai si vous êtes enceinte ou si apparaissent fièvre ou douleur lombaire.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_uti', 'mlp_uti', 'nhs_pregnancy'],
  },
  {
    slug: 'pyelonephrite-signes-alarme-rein',
    categorySlug: 'sante-intime-vaginale',
    title: 'Cystite vs pyélonéphrite : quand l’infection urinaire monte aux reins',
    shortDescription:
      'Repérer la fièvre et la douleur du flanc qui transforment une cystite en urgence médicale.',
    introduction:
      'Une infection limitée à la vessie (cystite) est bénigne mais inconfortable. Lorsque les bactéries remontent par l’uretère jusqu’au rein, on parle de pyélonéphrite aiguë — une infection grave exigeant un traitement antibiotique rapide.',
    sections: [
      {
        heading: 'Signes qui doivent alerter immédiatement',
        body: 'Fièvre élevée (> 38,5 °C), frissons intenses, douleur franche d’un seul côté dans le bas du dos ou le flanc, nausées, vomissements ou fatigue brutale (avec ou sans brûlures urinaires initiales).',
      },
      {
        heading: 'Cas particulier de la grossesse',
        body: 'Pendant la grossesse, les changements hormonaux et la compression des uretères favorisent la remontée silencieuse des germes vers le rein : toute infection urinaire ou bactériurie doit être traitée sans attendre.',
      },
      {
        heading: 'Prise en charge médicale rapide',
        body: 'Le médecin réalise un ECBU (analyse d’urine avec antibiogramme) avant de démarrer aussitôt un traitement antibiotique adapté, parfois complété d’une échographie rénale.',
      },
    ],
    scientificNotes:
      'Une pyélonéphrite non traitée à temps expose à un risque de bactériémie (passage des germes dans le sang) et, pendant la grossesse, à un risque d’accouchement prématuré.',
    keyTakeaways: [
      'Fièvre + frissons + douleur dans un flanc/bas du dos = possible pyélonéphrite.',
      'Il faut consulter en urgence le jour même pour démarrer un traitement adapté.',
      'Pendant la grossesse, toute gêne urinaire doit être signalée sans délai.',
    ],
    whenToConsult:
      'Consultez aux urgences ou un médecin le jour même devant fièvre, frissons, vomissements ou douleur lombaire unilatérale avec ou après des signes urinaires.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_uti', 'mlp_uti', 'nhs_pregnancy'],
  },
  {
    slug: 'cystites-recidivantes-habitudes-protectrices',
    categorySlug: 'sante-intime-vaginale',
    title: 'Infections urinaires à répétition : gestes validés et fausses pistes',
    shortDescription:
      'Comprendre comment prévenir les récidives urinaires et quand explorer le bilan médical.',
    introduction:
      'Enchaîner plus de trois ou quatre cystites en douze mois altère profondément la qualité de vie. Un examen complet vérifie d’abord qu’il s’agit bien d’infections bactériennes documentées puis cible les facteurs favorisants.',
    sections: [
      {
        heading: 'Documenter par ECBU plutôt que deviner',
        body: 'Toutes les brûlures urinaires ne viennent pas d’une bactérie : certaines cystites interstitielles, mycoses ou irritations urétrales donnent des sensations proches. Confirmer par ECBU avant traitement évite des antibiotiques inutiles.',
      },
      {
        heading: 'Mesures validées selon l’âge et les habitudes',
        body: 'Hydratation généreuse (+1,5 à 2 L/j), lutte contre la constipation (qui comprime la vessie et nourrit les germes), arrêt des spermicides ou diaphragmes si déclenchants, et après la ménopause, œstrogènes vaginaux locaux très protecteurs de la flore péri-urétrale.',
      },
      {
        heading: 'Que dit la science sur la canneberge (cranberry) ?',
        body: 'Les données récentes suggèrent un bénéfice modeste de certains extraits standardisés en proanthocyanidines (PAC) chez certaines femmes sujettes aux récidives simples, en complément — jamais en remplacement — d’un avis médical.',
      },
    ],
    scientificNotes:
      'En cas de cystites récidivantes documentées malgré les mesures d’hygiène, une stratégie d’antibioprophylaxie ciblée (par exemple post-coïtale) peut être encadrée par le médecin.',
    keyTakeaways: [
      'Faites confirmer vos récidives par une analyse d’urine (ECBU) avant traitement.',
      'Traiter une constipation chronique aide souvent à espacer les infections urinaires.',
      'Après la ménopause, les œstrogènes locaux réduisent nettement les cystites récidivantes.',
    ],
    whenToConsult:
      'Consultez si vous faites 3 infections ou plus par an, si du sang reste visible dans les urines après guérison ou en cas de douleur pelvienne persistante.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_uti', 'mlp_uti', 'nhs_menopause'],
  },
  {
    slug: 'chlamydia-infection-silencieuse',
    categorySlug: 'sante-intime-vaginale',
    title: 'Chlamydia : pourquoi cette IST passe souvent inaperçue chez la femme',
    shortDescription:
      'Comprendre l’importance du dépistage régulier pour prévenir les infections des trompes.',
    introduction:
      'La chlamydia est l’une des infections sexuellement transmissibles bactériennes les plus courantes chez les jeunes adultes. Sa particularité redoutable tient à son silence clinique dans la majorité des cas.',
    sections: [
      {
        heading: 'Asymptomatique dans 70 % des cas féminins',
        body: 'La plupart des femmes porteuses de Chlamydia trachomatis ne ressentent ni douleur ni perte particulière. Lorsqu’il existe des signes, ils restent discrets : légers saignements après les rapports, pertes inhabituelles ou brûlures urinaires.',
      },
      {
        heading: 'Pourquoi la dépister tôt protège la fertilité',
        body: 'Sans traitement antibiotique, la bactérie peut remonter silencieusement vers l’utérus et les trompes (salpingite / PID), provoquant des cicatrices tubaires qui augmentent le risque de douleurs pelviennes chroniques, de grossesse extra-utérine et d’infertilité.',
      },
      {
        heading: 'Dépistage simple et guérison complète',
        body: 'Un simple auto-prélèvement vaginal ou test urinaire suffit pour la détecter, et une courte cure d’antibiotiques (souvent 7 jours de doxycycline ou dose adaptée) la guérit totalement si le partenaire est traité simultanément.',
      },
    ],
    scientificNotes:
      'Les recommandations de santé publique préconisent un dépistage annuel systématique chez les femmes sexuellement actives de moins de 25 ans et à chaque changement de partenaire sans préservatif.',
    keyTakeaways: [
      'On peut porter la chlamydia pendant des mois sans le moindre symptôme.',
      'Un traitement antibiotique simple la guérit complètement s’il est pris tôt.',
      'Dépistez et traitez toujours les partenaires récents, avec abstinence ou préservatif pendant 7 jours.',
    ],
    whenToConsult:
      'Faites un dépistage après tout rapport non protégé avec un nouveau partenaire ou en cas de saignements après les rapports ou douleurs pelviennes.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_chlamydia', 'cdc_sti', 'who_stis'],
  },
  {
    slug: 'trichomonase-et-autres-vaginites',
    categorySlug: 'sante-intime-vaginale',
    title: 'Trichomonase : une cause fréquente d’irritation souvent confondue',
    shortDescription:
      'Identifier cette vaginite parasitaire traitable qui nécessite le soin du partenaire.',
    introduction:
      'Moins connue que la mycose, la trichomonase est due à un parasite microscopique (Trichomonas vaginalis) transmis lors de rapports sexuels. Souvent confondue avec une vaginose ou une infection urinaire, elle se guérit pourtant très bien.',
    sections: [
      {
        heading: 'Signes possibles chez la femme',
        body: 'Pertes abondantes jaune-vert ou mousseuses d’odeur désagréable, rougeurs et gonflement vulvaire, démangeaisons, brûlures en urinant ou gêne lors des rapports. Beaucoup de personnes (surtout les partenaires masculins) restent toutefois sans symptôme.',
      },
      {
        heading: 'Importance du prélèvement spécifique',
        body: 'Un prélèvement vaginal au laboratoire identifie le parasite (par examen ou test PCR) afin d’éviter des échecs répétés avec des crèmes achetées en pharmacie.',
      },
      {
        heading: 'Traitement simultané indispensable',
        body: 'Le traitement repose sur un antiparasitaire oral prescrit (métronidazole ou tinidazole) à prendre simultanément par les partenaires sexuels, avec évitement de l’alcool pendant la prise selon le médicament.',
      },
    ],
    scientificNotes:
      'La présence d’une trichomonase augmente la fragilité des muqueuses face à d’autres IST, justifiant de profiter de la consultation pour un dépistage élargi (VIH, chlamydia, gonocoque).',
    keyTakeaways: [
      'Des pertes jaune-verdâtres mousseuses évoquent souvent une trichomonase.',
      'Il faut traiter tous les partenaires actuels pour stopper les réinfections.',
      'Le préservatif protège efficacement contre sa transmission.',
    ],
    whenToConsult:
      'Consultez si vous présentez des pertes jaune-vert malodorantes ou une vaginite qui résiste aux traitements usuels.',
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_trichomoniasis', 'cdc_sti', 'acog_vaginitis'],
  },
  {
    slug: 'herpes-genital-poussees-prevention',
    categorySlug: 'sante-intime-vaginale',
    title: 'Herpès génital : comprendre les poussées et protéger son partenaire',
    shortDescription:
      'Déculpabiliser face à ce virus très fréquent et apprendre à gérer crises et grossesse.',
    introduction:
      'Causé par les virus HSV-1 ou HSV-2, l’herpès génital touche une part importante de la population adulte, souvent à son insu. Bien que le virus reste latent dans l’organisme, des traitements permettent de contrôler efficacement les poussées.',
    sections: [
      {
        heading: 'Reconnaître une première poussée et les récurrences',
        body: 'La primo-infection provoque souvent des picotements puis de petites vésicules douloureuses se transformant en ulcérations superficielles, parfois avec fièvre ou ganglions. Les récurrences suivantes sont généralement plus courtes et modérées.',
      },
      {
        heading: 'Traitements antiviraux rapides',
        body: 'Démarrer un antiviral oral (valaciclovir ou aciclovir sur ordonnance) dès les tout premiers picotements raccourcit nettement la poussée. Un traitement quotidien préventif réduit aussi la fréquence des récidives et le risque de transmission.',
      },
      {
        heading: 'Protéger son partenaire et prévenir le risque pendant l’accouchement',
        body: 'Évitez les rapports génitaux et oraux-génitaux dès les prodromes et jusqu’à cicatrisation complète des lésions. Si vous êtes enceinte avec antécédent d’herpès génital, informez toujours votre obstétricien ou sage-femme afin de protéger le nouveau-né.',
      },
    ],
    scientificNotes:
      'L’excrétion virale asymptomatique existe entre les poussées : l’utilisation du préservatif et, si souhaité en couple sérodiscordant, d’un traitement suppressif quotidien diminuent fortement la transmission.',
    keyTakeaways: [
      'Les antiviraux oraux sont d’autant plus efficaces qu’ils sont pris dès les premiers picotements.',
      'Abstenez-vous de contacts sexuels pendant toute poussée active jusqu’à cicatrisation.',
      'Signalez tout antécédent d’herpès génital dès le début d’une grossesse.',
    ],
    whenToConsult:
      'Consultez rapidement dès l’apparition de lésions ou vésicules vulvaires douloureuses pour réaliser un prélèvement avant cicatrisation et recevoir un antiviral.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_stis', 'cdc_sti', 'mlp_stis'],
  },
  {
    slug: 'bartholinite-et-kyste-glande-bartholin',
    categorySlug: 'sante-intime-vaginale',
    title: 'Glande de Bartholin : kyste bénin ou abcès douloureux',
    shortDescription:
      'Identifier une boule près de l’entrée vaginale et savoir quand consulter rapidement.',
    introduction:
      'De chaque côté de l’entrée du vagin se trouvent deux petites glandes, les glandes de Bartholin, qui participent à l’humidification intime. Si leur canal se bouche, un kyste peut se former et parfois s’infecter.',
    sections: [
      {
        heading: 'Du kyste indolore à la bartholinite aiguë',
        body: 'Un petit kyste non infecté ressemble à une petite bille souple indolore sur un côté de l’entrée vaginale. S’il s’infecte (bartholinite ou abcès), la zone devient rapidement très rouge, chaude, gonflée et extrêmement douloureuse à la marche ou en position assise.',
      },
      {
        heading: 'Ce qu’il ne faut surtout pas faire',
        body: 'Ne tentez jamais de percer, presser ou inciser un kyste ou abcès vous-même : cela aggrave l’infection et risque de diffuser les bactéries.',
      },
      {
        heading: 'Prise en charge médicale adaptée',
        body: 'Un petit kyste sans gêne se surveille simplement (parfois apaisé par des bains de siège tièdes). Un abcès douloureux nécessite un avis médical rapide pour antibiotiques ciblés et parfois drainage doux sous anesthésie.',
      },
    ],
    scientificNotes:
      'Chez les femmes de plus de 40 ans présentant un nodule persistant ou récidivant de la glande de Bartholin, un avis gynécologique vérifie par prudence sa nature bénigne.',
    keyTakeaways: [
      'Une petite boule soudaine et très douloureuse d’un seul côté à l’entrée vaginale évoque une bartholinite.',
      'Ne percez jamais un kyste ou abcès intime à domicile.',
      'Consultez rapidement si douleur vive, gonflement important ou fièvre.',
    ],
    whenToConsult:
      'Consultez rapidement si une boule vulvaire grossit, devient rouge, très douloureuse à la marche/assise ou s’accompagne de fièvre.',
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_vaginal_diseases', 'acog_vaginitis', 'nhs_pelvic_pain'],
  },
  {
    slug: 'lichen-sclereux-vulvaire-demangeaisons',
    categorySlug: 'sante-intime-vaginale',
    title: 'Démangeaisons vulvaires chroniques : penser aussi au lichen scléreux',
    shortDescription:
      'Ne pas laisser traîner une dermatose vulvaire traitable par peur d’une mycose éternelle.',
    introduction:
      'Lorsqu’une femme souffre depuis des mois de démangeaisons vulvaires nocturnes, de fissures à l’entrée vaginale ou d’aspect blanchâtre de la peau, on diagnostique parfois à tort des mycoses répétées alors qu’il s’agit d’une dermatose chronique comme le lichen scléreux.',
    sections: [
      {
        heading: 'Signes évocateurs d’une affection cutanée vulvaire',
        body: 'Démangeaisons intenses surtout la nuit, peau fine et blanchâtre d’aspect nacré ou froissé, petites déchirures douloureuses après les rapports et inefficacité totale des crèmes antifongiques.',
      },
      {
        heading: 'Une maladie inflammatoire non contagieuse',
        body: 'Le lichen scléreux vulvaire n’est ni une infection ni une IST : c’est une affection inflammatoire auto-immune localisée, bien contrôlée lorsqu’elle est prise en charge.',
      },
      {
        heading: 'Traitement ciblé protecteur',
        body: 'Un dermocorticoïde puissant prescrit et suivi par un gynécologue ou dermatologue calme l’inflammation, restaure la souplesse cutanée et prévient l’évolution cicatricielle.',
      },
    ],
    scientificNotes:
      'Un suivi médical régulier est important chez les patientes atteintes de lichen scléreux car le traitement d’entretien réduit les remaniements anatomiques et maintient la peau saine à long terme.',
    keyTakeaways: [
      'Des démangeaisons chroniques résistant aux antimycosiques imposent un examen visuel.',
      'Le lichen scléreux n’est pas contagieux et répond bien aux soins dermatologiques prescrits.',
      'Un diagnostic précoce évite fissures et douleurs persistantes.',
    ],
    whenToConsult:
      'Consultez un gynécologue ou dermatologue si vous constatez une dépigmentation blanchâtre, des fissures fréquentes ou des démangeaisons durant plus de 4 semaines.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_vaginal_diseases', 'acog_vaginitis', 'nhs_menopause'],
  },
  {
    slug: 'epilation-intime-et-sante-vulvaire',
    categorySlug: 'sante-intime-vaginale',
    title: 'Épilation du maillot : folliculites, poils incarnés et précautions',
    shortDescription:
      'Respecter son choix esthétique tout en prévenant micro-coupures et infections cutanées.',
    introduction:
      'Les poils pubiens jouent naturellement un rôle de coussin protecteur contre les frottements et les microbes. Que l’on choisisse de les garder, de les raccourcir ou de s’épiler, quelques précautions évitent brûlures et boutons.',
    sections: [
      {
        heading: 'Risques fréquents du rasoir et de la cire',
        body: 'Le rasage à sec ou avec une lame usée crée des micro-coupures qui favorisent poils incarnés, folliculites bactériennes et propagation de virus cutanés comme le molluscum ou l’herpès. Les crèmes dépilatoires chimiques sont quant à elles très irritantes près des muqueuses.',
      },
      {
        heading: 'Mesures simples si vous rasez ou tondez',
        body: 'Privilégiez la tondeuse courte (qui laisse 1 à 2 mm sans raser à blanc ni arracher le bulbe) ou, en cas de rasage, rasez dans le sens du poil sur peau ramollie à l’eau tiède avec une lame propre et sans mousse parfumée près des muqueuses.',
      },
      {
        heading: 'À éviter pendant une poussée ou irritation',
        body: 'Suspendez toute épilation en présence de boutons infectés, fissures, mycose ou lésions herpétiques actives pour ne pas disséminer les germes.',
      },
    ],
    scientificNotes:
      'Les études cliniques ne montrent pas de bénéfice sanitaire à l’épilation intégrale ; en revanche, les microtraumatismes cutanés répétés augmentent la vulnérabilité aux infections superficielles.',
    keyTakeaways: [
      'Les poils pubiens protègent naturellement la peau vulvaire des frottements.',
      'La tondeuse évite la plupart des poils incarnés et micro-coupures.',
      'N’appliquez jamais de crème dépilatoire chimique sur les petites lèvres.',
    ],
    whenToConsult:
      'Consultez si un poil incarné forme un abcès chaud, gonflé et très douloureux (furoncle) ou si des lésions persistent.',
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_vaginal_diseases', 'acog_vaginitis', 'cdc_sti'],
  },
  {
    slug: 'vetements-serres-piscine-et-equilibre-intime',
    categorySlug: 'sante-intime-vaginale',
    title: 'Sous-vêtements, maillots mouillés et macération : prévenir l’inconfort',
    shortDescription:
      'Petits ajustements vestimentaires qui soulagent les terrains sujets aux irritations intimes.',
    introduction:
      'Chaleur, frottements et humidité stagnante créent un microclimat propice aux dermites et aux mycoses. Quelques réflexes vestimentaires très simples suffisent souvent à espacer nettement les récidives.',
    sections: [
      {
        heading: 'Le coton respirant plutôt que les matières synthétiques serrées',
        body: 'Des sous-vêtements à fond en coton laissent circuler l’air et limitent la transpiration. La nuit, dormir sans culotte ou en pyjama ample en coton permet à la peau vulvaire de respirer.',
      },
      {
        heading: 'Changer rapidement de maillot ou tenue de sport humide',
        body: 'Après la piscine, la mer ou une séance de sport intense, rester plusieurs heures dans un maillot ou legging synthétique mouillé favorise macération et candidose.',
      },
      {
        heading: 'Lessive douce et rinçage sans parfum fort',
        body: 'Les adoucissants très parfumés laissent des résidus irritants sur les sous-vêtements : privilégier une lessive hypoallergénique limite les réactions de contact.',
      },
    ],
    scientificNotes:
      'Ces mesures d’hygiène textile ne guérissent pas à elles seules une infection déclarée mais réduisent l’irritation chronique chez les personnes sensibles.',
    keyTakeaways: [
      'Privilégiez des culottes en coton et évitez les jeans très serrés au quotidien.',
      'Enlevez maillot mouillé et legging de sport rapidement après l’activité.',
      'Évitez les adoucissants très parfumés pour laver vos sous-vêtements.',
    ],
    whenToConsult: null,
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_thrush', 'cdc_candidiasis', 'acog_vaginitis'],
  },
  {
    slug: 'probiotiques-vaginaux-ce-que-dit-la-science',
    categorySlug: 'sante-intime-vaginale',
    title: 'Probiotiques pour la flore intime : utilité réelle vs promesses marketing',
    shortDescription:
      'Faire le point avec nuance sur les données scientifiques concernant les probiotiques.',
    introduction:
      'Gélules orales, ovules de lactobacilles, yaourts : les probiotiques sont largement promus pour « rééquilibrer la flore intime ». Que montrent réellement les essais cliniques rigoureux à ce jour ?',
    sections: [
      {
        heading: 'Ce que disent les données actuelles',
        body: 'Certaines souches spécifiques de lactobacilles (notamment par voie vaginale après un traitement antibiotique pour vaginose bactérienne) montrent dans plusieurs essais une aide modérée pour réduire le taux de récidive, mais les résultats restent hétérogènes selon les souches et doses.',
      },
      {
        heading: 'Les probiotiques ne remplacent jamais un traitement médical',
        body: 'Face à une vaginose bactérienne avérée, une mycose symptomatique ou une IST, les probiotiques seuls ne guérissent pas l’infection et risquent de retarder la prise en charge.',
      },
      {
        heading: 'Attention aux remèdes maison dangereux',
        body: 'N’introduisez jamais d’aliments (yaourt, gousse d’ail) ni d’huiles essentielles pures dans le vagin : ces pratiques provoquent brûlures chimiques, déséquilibres et infections graves.',
      },
    ],
    scientificNotes:
      'Les recommandations cliniques CDC et ACOG soulignent qu’aucune preuve consensuelle ne permet encore de recommander un probiotique standardisé unique en traitement principal des vaginites.',
    keyTakeaways: [
      'Les probiotiques ne remplacent pas le traitement médical d’une vaginite ou d’une IST.',
      'Certaines cures de lactobacilles après traitement peuvent être discutées en prévention des rechutes.',
      'N’insérez jamais de remède alimentaire ou d’huile essentielle dans le vagin.',
    ],
    whenToConsult:
      'Demandez avis à votre médecin ou pharmacien avant d’acheter des compléments répétés si vos symptômes persistent.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['cdc_bv', 'acog_vaginitis', 'mlp_vaginal_diseases'],
  },
  {
    slug: 'auto-examen-vulvaire-connaitre-son-anatomie',
    categorySlug: 'sante-intime-vaginale',
    title: 'Connaître son anatomie vulvaire pour repérer tôt toute anomalie',
    shortDescription:
      'Comprendre la grande diversité normale des morphologies vulvaires et les signes à montrer.',
    introduction:
      'Beaucoup de femmes ignorent à quoi ressemble normalement leur propre vulve en bonne santé. Prendre le temps de connaître sa morphologie évite des complexes infondés et aide à repérer rapidement une lésion nouvelle.',
    sections: [
      {
        heading: 'Diversité anatomique parfaitement normale',
        body: 'Taille, symétrie, couleur rosée, beige ou foncée, plis des petites lèvres qui dépassent ou non des grandes lèvres : il existe une immense variété de vulves saines, et l’asymétrie gauche-droite est la règle plutôt que l’exception.',
      },
      {
        heading: 'Ne pas confondre papilles normales et lésions',
        body: 'De minuscules grains réguliers symétriques sur les lèvres (glandes sébacées de Fordyce ou papillomatose vestibulaire physiologique) sont parfaitement normaux et ne sont ni des verrues ni des IST.',
      },
      {
        heading: 'Signes qui méritent un avis médical',
        body: 'Une plaie ou ulcération qui ne cicatrise pas, une plaque blanche ou rouge persistante, une excroissance nouvelle (condylome/verrue) ou une masse douloureuse doivent être montrées.',
      },
    ],
    scientificNotes:
      'La normalisation de la diversité anatomique féminine réduit les demandes injustifiées d’interventions esthétiques et améliore la détection précoce des dermatoses vulvaires.',
    keyTakeaways: [
      'Asymétrie et diversité de forme ou de teinte sont tout à fait normales.',
      'Les petites glandes régulières sur les lèvres font partie de l’anatomie saine.',
      'Montrez au médecin toute plaie, verrue ou modification durable de la peau.',
    ],
    whenToConsult:
      'Consultez en cas de plaie persistante plus de 2 semaines, saignement cutané, verrue ou modification durable de couleur ou de relief.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_vaginal_diseases', 'acog_vaginitis', 'who_stis'],
  },

  // =========================================================================
  // CATÉGORIE 8 : Troubles gynécologiques (20 leçons)
  // =========================================================================
  {
    slug: 'endometriose-comprendre-symptomes',
    categorySlug: 'troubles-gynecologiques',
    title: 'Endométriose : mécanismes, symptômes clés et errance diagnostique',
    shortDescription:
      'Reconnaître tôt les signes évocateurs de cette maladie inflammatoire fréquente.',
    introduction:
      'Touchant environ 10 % des femmes en âge de procréer selon l’OMS, l’endométriose reste encore diagnostiquée avec un retard moyen de plusieurs années. Mieux connaître ses manifestations variées raccourcit ce parcours.',
    sections: [
      {
        heading: 'Ce qui se passe dans le bassin',
        body: 'Des fragments de tissu ressemblant à la muqueuse utérine (endomètre) se développent en dehors de l’utérus : sur le péritoine, les ovaires (endométriomes), les ligaments pelviens, parfois la vessie ou l’intestin. Sous l’effet du cycle hormonal, ils entretiennent une inflammation et des adhérences.',
      },
      {
        heading: 'Les 5 symptômes cardinaux à repérer',
        body: 'Douleurs de règles intenses et résistantes aux antalgiques simples, douleurs pelviennes chroniques hors règles, douleurs profondes pendant les rapports, douleurs rythmées à la selle ou à la miction, et parfois fatigue chronique ou difficultés à concevoir.',
      },
      {
        heading: 'Intensité des douleurs et stade des lésions',
        body: 'Fait important : l’intensité de la douleur ne dépend pas toujours de la taille visible des lésions. Des lésions minimes peuvent être très douloureuses tandis que certaines atteintes restent peu symptomatiques.',
      },
    ],
    scientificNotes:
      'Les mécanismes exacts de l’endométriose restent multifactoriels (menstruations rétrogrades, facteurs immunitaires, génétiques et inflammatoires) et font l’objet d’une recherche active.',
    keyTakeaways: [
      'L’endométriose touche environ 1 femme sur 10 en âge d’avoir ses règles.',
      'Des règles qui paralysent votre quotidien ne doivent jamais être banalisées.',
      'Troubles digestifs ou urinaires rythmés par les règles sont des indices majeurs.',
    ],
    whenToConsult:
      'Consultez un médecin ou un centre spécialisé si vos douleurs menstruelles résistent aux antalgiques usuels ou perturbent scolarité, travail ou sexualité.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_endometriosis', 'nhs_endometriosis', 'acog_endometriosis'],
  },
  {
    slug: 'endometriose-imagerie-et-parcours-soin',
    categorySlug: 'troubles-gynecologiques',
    title: 'Comment diagnostique-t-on l’endométriose aujourd’hui ?',
    shortDescription:
      'Comprendre la place de l’examen clinique, de l’échographie experte et de l’IRM pelvienne.',
    introduction:
      'Il n’est heureusement plus systématique de subir une opération chirurgicale pour suspecter et traiter une endométriose. La démarche diagnostique actuelle combine écoute clinique et imagerie ciblée.',
    sections: [
      {
        heading: 'L’interrogatoire et l’examen clinique respectueux',
        body: 'L’écoute détaillée des symptômes suffit souvent pour poser une forte suspicion clinique et démarrer sans attendre un traitement soulageant la douleur.',
      },
      {
        heading: 'Échographie pelvienne et IRM spécialisées',
        body: 'Une échographie pelvienne experte et/ou une IRM pelvienne lue par un radiologue formé à l’endométriose permettent de repérer les kystes ovariens (endométriomes), l’adénomyose et les nodules profonds.',
      },
      {
        heading: 'Limites de l’imagerie normale',
        body: 'Des lésions superficielles péritonéales peuvent rester invisibles à l’échographie et à l’IRM ! Une imagerie normale n’élimine donc jamais une endométriose si les symptômes sont typiques.',
      },
    ],
    scientificNotes:
      'Les recommandations internationales (ESHRE, ACOG) ne requièrent plus de cœlioscopie diagnostique systématique avant d’initier un traitement médical adapté.',
    keyTakeaways: [
      'Une échographie standard « normale » n’exclut pas une endométriose superficielle.',
      'Faites relire l’IRM ou réalisez l’échographie auprès d’un praticien habitué à l’endométriose.',
      'Le traitement de la douleur peut débuter dès la suspicion clinique.',
    ],
    whenToConsult:
      'Demandez une orientation vers un praticien ou une filière endométriose si vos douleurs persistent malgré une imagerie dite « sans anomalie ».',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['acog_endometriosis', 'owh_endometriosis', 'mlp_endometriosis'],
  },
  {
    slug: 'endometriose-traitements-globaux',
    categorySlug: 'troubles-gynecologiques',
    title: 'Endométriose : traitements hormonaux, douleur et prise en charge globale',
    shortDescription:
      'Découvrir comment freiner les poussées inflammatoires et améliorer durablement la qualité de vie.',
    introduction:
      'Bien qu’il n’existe pas encore de pilule qui « guérisse » définitivement la prédisposition à l’endométriose, la majorité des patientes trouvent un net apaisement grâce à une prise en charge combinée et personnalisée.',
    sections: [
      {
        heading: 'Mettre les lésions au repos hormonal',
        body: 'Pilules en prise continue, progestatifs ou DIU hormonal suppriment ou réduisent les saignements cycliques et l’inflammation locale, diminuant nettement la douleur tant que le traitement est adapté et bien toléré.',
      },
      {
        heading: 'Approches complémentaires de la douleur',
        body: 'Antalgiques ciblés, kinésithérapie périnéale pour relâcher les spasmes musculaires, activité physique douce, neurostimulation TENS et soutien psychologique agissent sur la sensibilisation pelvienne.',
      },
      {
        heading: 'Place raisonnée de la chirurgie',
        body: 'La chirurgie conservatrice (exérèse des lésions) reste réservée aux cas résistant au traitement médical bien conduit, aux atteintes menaçant un organe (uretère, intestin) ou à certaines situations d’infertilité, en tenant compte de la réserve ovarienne.',
      },
    ],
    scientificNotes:
      'Une approche multidisciplinaire (gynécologue, algologue, kinésithérapeute, diététicien, psychologue) réduit significativement l’absentéisme et l’errance thérapeutique.',
    keyTakeaways: [
      'Bloquer les règles en continu par traitement hormonal adapté apaise souvent les douleurs.',
      'La chirurgie n’est pas systématique et se discute au cas par cas.',
      'La kinésithérapie et la prise en charge globale de la douleur complètent efficacement les médicaments.',
    ],
    whenToConsult:
      'Consultez une équipe spécialisée si votre traitement actuel soulage peu ou provoque des effets indésirables mal tolérés.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_endometriosis', 'nhs_endometriosis', 'acog_endometriosis'],
  },
  {
    slug: 'adenomyose-endometriose-interne-uterus',
    categorySlug: 'troubles-gynecologiques',
    title: 'Adénomyose : règles abondantes, douleurs et solutions actuelles',
    shortDescription:
      'Comprendre cette affection proche de l’endométriose située dans la paroi musculaire utérine.',
    introduction:
      'Longtemps considérée comme un diagnostic purement tardif, l’adénomyose est aujourd’hui repérée plus tôt grâce aux progrès de l’échographie et de l’IRM. Elle explique de nombreux tableaux associant règles hémorragiques et crampes profondes.',
    sections: [
      {
        heading: 'Quand l’endomètre s’infiltre dans le muscle utérin',
        body: 'Dans l’adénomyose, des îlots de muqueuse endométriale pénètrent à l’intérieur du myomètre (paroi musculaire de l’utérus), rendant l’utérus parfois légèrement plus globuleux, inflammatoire et sensible au moment des règles.',
      },
      {
        heading: 'Symptômes les plus fréquents',
        body: 'Règles particulièrement abondantes et longues (ménorragies), crampes utérines intenses, sensation de pesanteur pelvienne et parfois douleurs aux rapports.',
      },
      {
        heading: 'Options conservatrices efficaces',
        body: 'Le DIU hormonal au lévonorgestrel, la pilule continue, certains progestatifs ou l’acide tranexamique pendant le flux réduisent très souvent saignements et douleurs sans recourir à la chirurgie.',
      },
    ],
    scientificNotes:
      'L’adénomyose coexiste fréquemment avec une endométriose pelvienne ou des fibromes ; son impact sur la fertilité varie selon qu’elle est focale ou diffuse.',
    keyTakeaways: [
      'L’adénomyose touche la paroi musculaire interne de l’utérus.',
      'Elle associe souvent règles très abondantes et douleurs pelviennes marquées.',
      'Le DIU hormonal et les traitements continus offrent fréquemment un bon soulagement.',
    ],
    whenToConsult:
      'Consultez si vous combinez règles abondantes épuisantes et crampes intenses qui s’accentuent avec le temps.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_heavy_periods', 'acog_heavy_bleeding', 'nhs_endometriosis'],
  },
  {
    slug: 'sopk-syndrome-ovaires-polykystiques',
    categorySlug: 'troubles-gynecologiques',
    title: 'Syndrome des ovaires polykystiques (SOPK) : critères et réalité clinique',
    shortDescription:
      'Clarifier le diagnostic du trouble hormonal le plus fréquent chez la femme jeune.',
    introduction:
      'Malgré son nom trompeur, le SOPK ne signifie pas que l’on a de « gros kystes » dangereux sur les ovaires : il s’agit de nombreux petits follicules immatures arrêtés dans leur maturation par un déséquilibre hormonal.',
    sections: [
      {
        heading: 'Comment le diagnostic est posé (critères de Rotterdam)',
        body: 'Après avoir écarté d’autres causes (thyroïde, prolactine, hyperplasie surrénalienne), le diagnostic requiert au moins 2 des 3 critères suivants : cycles longs/rares ou anovulation ; hyperandrogénie clinique (acné marquée, hirsutisme) ou biologique ; aspect d’ovaires multifolliculaires à l’échographie (ou AMH élevée selon critères récents chez l’adulte).',
      },
      {
        heading: 'À ne pas sur-diagnostiquer à l’adolescence',
        body: 'Chez l’adolescente dans les 8 ans après les premières règles, un aspect multifolliculaire à l’échographie est physiologique et ne suffit jamais à poser un diagnostic de SOPK.',
      },
      {
        heading: 'Un syndrome aux visages très variés',
        body: 'On peut avoir un SOPK en étant mince ou en surpoids, avec ou sans acné : la prise en charge est toujours ajustée à vos symptômes prioritaires et votre projet (régularisation des règles, peau, fertilité).',
      },
    ],
    scientificNotes:
      'Les recommandations internationales fondées sur les preuves (2023) soulignent l’importance de ne pas poser un diagnostic définitif hâtif d’après une seule échographie sans bilan hormonal complet.',
    keyTakeaways: [
      'Les « microkystes » du SOPK sont en réalité de petits follicules immatures.',
      'Deux critères sur trois suffisent après élimination des autres causes endocriniennes.',
      'Le SOPK ne se traite pas qu’en cas de projet de grossesse : protéger le cycle compte à tout âge.',
    ],
    whenToConsult:
      'Consultez si vos cycles dépassent régulièrement 35 jours, ou si s’y associent acné tenace et pilosité inhabituelle.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_pcos', 'acog_pcos', 'owh_pcos'],
  },
  {
    slug: 'sopk-risques-metaboliques-long-terme',
    categorySlug: 'troubles-gynecologiques',
    title: 'SOPK : suivi métabolique, glycémie et santé cardiovasculaire',
    shortDescription:
      'Comprendre pourquoi le suivi du SOPK dépasse la seule fertilité et inclut la santé globale.',
    introduction:
      'Le SOPK est à la fois un trouble endocrinien et métabolique. Prendre soin de sa sensibilité à l’insuline et protéger son endomètre dès la vingtaine ou trentaine protège durablement la santé future.',
    sections: [
      {
        heading: 'Surveillance métabolique recommandée',
        body: 'En raison d’une résistance fréquente à l’insuline, les recommandations préconisent un contrôle périodique de la glycémie (ou hyperglycémie provoquée selon profil), du bilan lipidique et de la tension artérielle.',
      },
      {
        heading: 'Protéger l’endomètre en cas d’absence prolongée de règles',
        body: 'Avoir moins de 3 ou 4 règles par an sous SOPK laisse l’endomètre exposé aux œstrogènes sans la protection périodique de la progestérone. Un progestatif cyclique ou une contraception hormonale protège la muqueuse utérine.',
      },
      {
        heading: 'Bien-être psychologique souvent négligé',
        body: 'Anxiété, baisse d’estime de soi et troubles du sommeil sont plus fréquents dans le SOPK : les aborder ouvertement avec l’équipe soignante améliore nettement le quotidien.',
      },
    ],
    scientificNotes:
      'L’exercice physique régulier (combinant endurance douce et renforcement musculaire) améliore la sensibilité à l’insuline dans le SOPK même sans perte de poids.',
    keyTakeaways: [
      'Un suivi périodique de la glycémie, du cholestérol et de la tension est conseillé dans le SOPK.',
      'Il est important d’avoir des règles ou une protection progestative au moins tous les 3 mois.',
      'Bouger régulièrement améliore directement le terrain insulinique.',
    ],
    whenToConsult:
      'Consultez pour mettre en place un suivi régulier si vous avez un SOPK et restez plus de 3 mois sans règles.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_pcos', 'mlp_pcos', 'acog_pcos'],
  },
  {
    slug: 'fibromes-uterins-symptomes-suivi',
    categorySlug: 'troubles-gynecologiques',
    title: 'Fibromes utérins : tumeurs bénignes fréquentes et surveillance',
    shortDescription:
      'Comprendre ces formations musculaires bénignes de l’utérus et quand elles deviennent gênantes.',
    introduction:
      'Les fibromes (ou myomes) utérins sont des excroissances bénignes — non cancéreuses — formées à partir du muscle utérin. Extrêmement fréquents après 30–35 ans, beaucoup passent inaperçus toute la vie.',
    sections: [
      {
        heading: 'Trois localisations aux effets différents',
        body: 'Les fibromes sous-muqueux (sous la cavité interne) provoquent surtout des règles abondantes ou des difficultés d’implantation. Les intramuraux (dans l’épaisseur du muscle) et sous-séreux (à l’extérieur) donnent plutôt une pesanteur, des envies fréquentes d’uriner s’ils compriment la vessie, ou restent totalement silencieux.',
      },
      {
        heading: 'Sensibilité aux hormones et évolution après la ménopause',
        body: 'Sensibles aux œstrogènes et à la progestérone, les fibromes peuvent grossir pendant la vie fertile ou parfois la grossesse, puis régressent spontanément après la ménopause.',
      },
      {
        heading: 'Ne pas opérer un fibrome qui ne gêne pas',
        body: 'Découvrir un petit fibrome asymptomatique lors d’une échographie ne demande généralement ni traitement ni intervention, juste un suivi si des symptômes apparaissent.',
      },
    ],
    scientificNotes:
      'Le risque qu’un fibrome typique soit une tumeur maligne (léiomyosarcome) est exceptionnel ; une croissance rapide après la ménopause motive toutefois toujours un bilan spécialisé.',
    keyTakeaways: [
      'Les fibromes sont des masses bénignes du muscle utérin, très fréquentes.',
      'Les symptômes dépendent surtout de leur position dans l’utérus plus que de leur nombre.',
      'Un fibrome sans symptôme ne nécessite habituellement qu’une simple surveillance.',
    ],
    whenToConsult:
      'Consultez si vous avez des règles abondantes avec caillots, une pesanteur pelvienne, des envies fréquentes d’uriner ou une anémie.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_fibroids', 'mlp_fibroids', 'owh_problems'],
  },
  {
    slug: 'fibromes-options-therapeutiques',
    categorySlug: 'troubles-gynecologiques',
    title: 'Fibromes utérins : traitements médicaux et options chirurgicales conservatrices',
    shortDescription:
      'Connaître l’éventail des solutions modernes permettant souvent de préserver l’utérus.',
    introduction:
      'Lorsque des fibromes provoquent saignements importants, anémie ou douleurs, l’ablation de l’utérus n’est plus la seule option. Plusieurs traitements médicaux et mini-invasifs permettent de contrôler les symptômes.',
    sections: [
      {
        heading: 'Traitements médicamenteux des saignements',
        body: 'Acide tranexamique pendant les règles, DIU hormonal (si la cavité n’est pas trop déformée), contraceptifs ou modulateurs hormonaux peuvent réduire nettement le flux et corriger l’anémie.',
      },
      {
        heading: 'Gestes conservant l’utérus',
        body: 'La myomectomie (retrait du seul fibrome par hystéroscopie, cœlioscopie ou voie classique) et l’embolisation des artères utérines (radiologie interventionnelle qui rétrécit le fibrome en coupant sa vascularisation) préservent l’utérus.',
      },
      {
        heading: 'Hystérectomie si désir parental achevé et gêne majeure',
        body: 'Pour certaines femmes ne souhaitant plus de grossesse et présentant de volumineux fibromes symptomatiques, l’hystérectomie reste une solution définitive discutée en décision partagée (sans nécessairement retirer les ovaires).',
      },
    ],
    scientificNotes:
      'Le choix entre myomectomie et embolisation dépend notamment d’un éventuel projet de grossesse futur, de la taille et de la cartographie IRM des fibromes.',
    keyTakeaways: [
      'Des traitements médicamenteux réduisent souvent saignements et anémie sans chirurgie.',
      'Myomectomie et embolisation permettent de traiter des fibromes en conservant l’utérus.',
      'Discutez toujours avec votre chirurgien de votre projet de grossesse avant de choisir.',
    ],
    whenToConsult:
      'Prenez avis auprès d’un gynécologue si vos fibromes altèrent votre quotidien ou entraînent une baisse de fer persistante.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_fibroids', 'mlp_fibroids', 'acog_heavy_bleeding'],
  },
  {
    slug: 'polypes-endometriaux-et-cervicaux',
    categorySlug: 'troubles-gynecologiques',
    title: 'Polypes utérins et cervicaux : une cause fréquente de petits saignements',
    shortDescription:
      'Comprendre ces petites excroissances muqueuses bénignes faciles à retirer.',
    introduction:
      'Un polype est une petite excroissance souple formée par la muqueuse du col de l’utérus ou de l’intérieur de la cavité utérine. Souvent bénin, il explique fréquemment des saignements inattendus entre les règles ou après les rapports.',
    sections: [
      {
        heading: 'Polype du col vs polype de l’endomètre',
        body: 'Un polype cervical s’aperçoit directement au spéculum lors d’un examen gynécologique, tandis qu’un polype endométrial est visualisé par échographie pelvienne ou hystéroscopie.',
      },
      {
        heading: 'Symptômes évocateurs',
        body: 'Spotting imprévisible entre les règles, saignements provoqués après un rapport sexuel, règles plus longues ou abondantes, ou parfois saignement après la ménopause.',
      },
      {
        heading: 'Traitement simple et analyse systématique',
        body: 'Lorsque le polype est symptomatique, gênant pour un projet de grossesse ou découvert après la ménopause, son retrait par hystéroscopie ambulatoire est rapide et permet une analyse histologique confirmant son caractère bénin.',
      },
    ],
    scientificNotes:
      'La grande majorité des polypes sont bénins, mais un petit pourcentage présente des atypies cellulaires — notamment après la ménopause — justifiant leur retrait et examen systématique.',
    keyTakeaways: [
      'Un polype explique souvent des saignements imprévus entre les règles ou post-rapports.',
      'Le retrait se fait généralement de façon simple et peu invasive.',
      'Tout polype retiré est analysé au laboratoire par sécurité.',
    ],
    whenToConsult:
      'Consultez en cas de saignements récurrents hors règles, après les rapports ou après la ménopause.',
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['mlp_bleeding', 'acog_heavy_bleeding', 'nhs_period_problems'],
  },
  {
    slug: 'kystes-ovariens-fonctionnels-vs-organiques',
    categorySlug: 'troubles-gynecologiques',
    title: 'Kyste ovarien : différence entre kyste fonctionnel et kyste organique',
    shortDescription:
      'Savoir pourquoi la majorité des kystes découverts chez la femme jeune disparaissent tout seuls.',
    introduction:
      'Entendre à l’échographie qu’on a un « kyste sur l’ovaire » fait souvent peur. Pourtant, avant la ménopause, presque tous les kystes ovariens sont des phénomènes normaux liés au cycle qui se résorbent spontanément.',
    sections: [
      {
        heading: 'Kystes fonctionnels : liés au follicule ou au corps jaune',
        body: 'Chaque mois, l’ovaire fabrique un petit sac rempli de liquide (follicule) qui atteint 2 cm avant l’ovulation. S’il ne se rompt pas ou si le corps jaune se remplit de liquide ou d’un peu de sang, un kyste fonctionnel de 3 à 5 cm apparaît et disparaît généralement en 1 à 3 cycles.',
      },
      {
        heading: 'Kystes organiques : à surveiller ou retirer selon l’aspect',
        body: 'Certains kystes ne dépendent pas du cycle (kystes dermoïdes, cystadénomes, endométriomes liés à l’endométriose). Leur aspect échographique (paroi fine ou cloisons, contenu) guide la surveillance ou l’exérèse cœlioscopique.',
      },
      {
        heading: 'Signes de complication à connaître',
        body: 'Douleur pelvienne brutale, malaise, nausées (rupture hémorragique ou torsion ovarienne) imposent un contrôle aux urgences.',
      },
    ],
    scientificNotes:
      'Une échographie de contrôle à 6–12 semaines en début de cycle permet généralement de confirmer la disparition spontanée d’un kyste fonctionnel sans geste invasif.',
    keyTakeaways: [
      'Chez la femme réglée, la plupart des kystes ovariens sont fonctionnels et transitoires.',
      'Une échographie de contrôle après 1 à 3 cycles vérifie s’il a disparu.',
      'Une douleur pelvienne soudaine et violente sur kyste connu est une urgence.',
    ],
    whenToConsult:
      'Consultez immédiatement en cas de douleur pelvienne brutale et intense avec nausées, vomissements ou malaise.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_ovarian_cyst', 'nhs_pelvic_pain', 'mlp_pelvic_pain'],
  },
  {
    slug: 'torsion-ovaire-urgence-gynecologique',
    categorySlug: 'troubles-gynecologiques',
    title: 'Torsion de l’ovaire : reconnaître cette urgence absolue',
    shortDescription:
      'Identifier les signes d’une torsion d’annexe afin de préserver la vascularisation ovarienne.',
    introduction:
      'Rare mais urgente, la torsion de l’ovaire survient lorsque l’ovaire — souvent alourdi par un kyste — pivote sur son axe ligamentaire et coupe sa propre arrivée de sang. Une prise en charge rapide permet de sauver l’ovaire.',
    sections: [
      {
        heading: 'Un tableau douloureux typiquement brutal',
        body: 'Douleur pelvienne soudaine, extrêmement violente et persistante d’un seul côté (parfois après un effort physique ou changement de position brusque), fréquemment accompagnée de nausées, vomissements et malaise.',
      },
      {
        heading: 'Pourquoi le temps compte',
        body: 'Plus la torsion reste serrée, plus les tissus ovariens souffrent d’ischémie (manque d’oxygène). Le diagnostic repose sur l’examen clinique et l’échographie Doppler en urgence, suivis d’une détorsion chirurgicale par cœlioscopie.',
      },
      {
        heading: 'Préservation fréquente si opérée tôt',
        body: 'Même lorsque l’ovaire paraît bleuâtre à l’intervention, le détordre rapidement permet dans la grande majorité des cas à l’ovaire de récupérer sa fonction hormonale et ovulatoire.',
      },
    ],
    scientificNotes:
      'Les études récentes confirment qu’une détorsion conservatrice est préférable à l’ablation ovarienne systématique dès que possible chez la femme jeune.',
    keyTakeaways: [
      'Douleur brutale d’un seul côté + vomissements = suspicion de torsion ovarienne.',
      'C’est une urgence chirurgicale où chaque heure compte.',
      'Ne prenez pas uniquement des antalgiques pour attendre chez vous.',
    ],
    whenToConsult:
      'Rendez-vous immédiatement aux urgences devant toute douleur pelvienne soudaine et intense avec nausées ou vomissements.',
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_ovarian_cyst', 'nhs_pelvic_pain', 'mlp_pelvic_pain'],
  },
  {
    slug: 'infection-pelvienne-haute-pid-salpingite',
    categorySlug: 'troubles-gynecologiques',
    title: 'Infection pelvienne (salpingite / PID) : prévenir les séquelles tubaires',
    shortDescription:
      'Reconnaître une infection de l’utérus et des trompes et la traiter rapidement par antibiotiques.',
    introduction:
      'Une infection génitale haute (Pelvic Inflammatory Disease ou salpingite) survient lorsque des bactéries remontent du vagin ou du col vers l’utérus, les trompes de Fallope et parfois les ovaires. Un traitement précoce prévient les complications durables.',
    sections: [
      {
        heading: 'Germes en cause et facteurs favorisants',
        body: 'Chlamydia et gonocoque non traités sont souvent impliqués, parfois associés à des bactéries de la flore vaginale. Le risque augmente après rapport non protégé ou rarement dans les semaines suivant un geste intra-utérin.',
      },
      {
        heading: 'Symptômes parfois discrets, parfois francs',
        body: 'Douleur sourde persistante dans le bas-ventre des deux côtés, douleurs profondes aux rapports, saignements anormaux, pertes jaune-vert malodorantes, brûlures urinaires ou fièvre.',
      },
      {
        heading: 'Antibiothérapie complète et soin du partenaire',
        body: 'Un traitement associant plusieurs antibiotiques pendant environ 14 jours doit être suivi jusqu’au bout même si la douleur s’estompe vite, avec traitement simultané du partenaire sexuel.',
      },
    ],
    scientificNotes:
      'Chaque épisode d’infection pelvienne haute non traité ou traité tardivement multiplie le risque d’obstruction tubaire, de grossesse extra-utérine et de douleurs pelviennes chroniques.',
    keyTakeaways: [
      'Une salpingite peut donner des signes discrets comme une douleur pelvienne avec pertes anormales.',
      'Prenez l’intégralité des antibiotiques prescrits pendant 14 jours.',
      'Traiter le partenaire protège contre une nouvelle contamination.',
    ],
    whenToConsult:
      'Consultez rapidement (ou aux urgences si fièvre élevée et douleur intense) devant douleur pelvienne persistante associée à des pertes anormales ou saignements.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_pid', 'cdc_sti', 'who_stis'],
  },
  {
    slug: 'hyperplasie-endometre-risques',
    categorySlug: 'troubles-gynecologiques',
    title: 'Épaississement de l’endomètre (hyperplasie) : pourquoi le surveiller',
    shortDescription:
      'Comprendre l’effet d’une exposition prolongée aux œstrogènes sans progestérone.',
    introduction:
      'L’hyperplasie de l’endomètre correspond à un épaississement excessif de la muqueuse interne de l’utérus. S’il est le plus souvent bénin et réversible, il nécessite une exploration rigoureuse pour écarter des lésions précancéreuses.',
    sections: [
      {
        heading: 'Mécanisme hormonal principal',
        body: 'Elle survient lorsque l’endomètre reçoit des œstrogènes de façon continue sans être contrebalancé par de la progestérone : anovulation prolongée (SOPK), périménopause, obésité (conversion périphérique d’œstrogènes) ou traitement œstrogénique seul chez une femme ayant encore son utérus.',
      },
      {
        heading: 'Signes d’alerte et exploration',
        body: 'Saignements abondants, anarchiques ou réapparition de saignements après la ménopause. L’échographie mesure l’épaisseur endométriale, complétée au besoin par une biopsie de l’endomètre.',
      },
      {
        heading: 'Prise en charge selon le type histologique',
        body: 'Une hyperplasie simple sans atypies se traite souvent efficacement par progestatif (oral ou DIU au lévonorgestrel). La présence d’atypies cellulaires justifie une prise en charge spécialisée plus rapprochée.',
      },
    ],
    scientificNotes:
      'Chez toute femme ayant encore son utérus, un traitement hormonal substitutif de la ménopause à base d’œstrogènes doit toujours être associé à un progestatif protecteur.',
    keyTakeaways: [
      'L’absence prolongée de progestérone expose l’endomètre à s’épaissir.',
      'Des saignements anarchiques en périménopause ou post-ménopause doivent être explorés.',
      'Des progestatifs locaux ou oraux corrigent la plupart des hyperplasies simples.',
    ],
    whenToConsult:
      'Consultez rapidement si vous saignez après la ménopause ou si vous avez des saignements irréguliers abondants autour de la quarantaine ou avec un SOPK.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['acog_heavy_bleeding', 'mlp_bleeding', 'who_menopause'],
  },
  {
    slug: 'frottis-et-test-hpv-interpreter',
    categorySlug: 'troubles-gynecologiques',
    title: 'Dépistage du col (frottis et test HPV) : comprendre son compte-rendu',
    shortDescription:
      'Savoir pourquoi les protocoles évoluent selon l’âge entre analyse cellulaire et test viral HPV.',
    introduction:
      'Le dépistage organisé du cancer du col de l’utérus repose sur un geste simple de quelques secondes au cabinet. Savoir ce que recherche exactement l’examen permet d’attendre les résultats avec calme.',
    sections: [
      {
        heading: 'Cytologie (frottis) avant 30 ans, test HPV ensuite',
        body: 'Avant 30 ans, le virus HPV étant très fréquent et presque toujours éliminé spontanément, on recherche directement d’éventuelles anomalies cellulaires au microscope (cytologie tous les 3 ans après deux premiers contrôles normaux). À partir de 30 ans, on privilégie le test HPV à haut risque tous les 5 ans s’il est négatif.',
      },
      {
        heading: 'Ce que signifie un résultat positif ou atypique',
        body: 'Avoir un test HPV positif ou des atypies légères (ASC-US, LSIL) ne veut absolument pas dire avoir un cancer : cela signale la nécessité d’un contrôle ciblé pour vérifier que les cellules restent saines ou régressent.',
      },
      {
        heading: 'Précautions la veille du prélèvement',
        body: 'Évitez de réaliser l’examen pendant un flux menstruel abondant, et abstenez-vous d’ovules vaginaux, crèmes ou douches internes les 48 heures précédentes.',
      },
    ],
    scientificNotes:
      'Le dépistage régulier permet de détecter et traiter les lésions précancéreuses de haut grade (CIN2/CIN3) des années avant toute transformation invasive.',
    keyTakeaways: [
      'Un test HPV positif ne signifie pas cancer, seulement présence virale à surveiller.',
      'Respectez les intervalles recommandés même si vous n’avez aucun symptôme.',
      'Le dépistage concerne aussi les personnes vaccinées contre le HPV.',
    ],
    whenToConsult:
      'Prenez rendez-vous pour mettre à jour votre dépistage si vous avez entre 25 et 65 ans sans examen récent.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_cervical', 'cdc_sti', 'mlp_stis'],
  },
  {
    slug: 'colposcopie-et-lesions-cin-col',
    categorySlug: 'troubles-gynecologiques',
    title: 'Frottis anormal et colposcopie : suivre sans paniquer',
    shortDescription:
      'Comprendre le déroulement d’une colposcopie et le suivi des dysplasies cervicales (CIN).',
    introduction:
      'Recevoir un courrier conseillant une colposcopie après un frottis anormal génère presque toujours un pic d’angoisse. En réalité, cet examen vise précisément à vous protéger en observant le col avec une loupe médicale.',
    sections: [
      {
        heading: 'Comment se déroule la colposcopie',
        body: 'Après pose d’un spéculum comme pour un frottis, le praticien regarde le col à l’aide d’un microscope grossissant (qui reste à l’extérieur) et applique deux colorants doux (acide acétique et lugol) pour repérer d’éventuelles zones à biopsier légèrement.',
      },
      {
        heading: 'CIN1, CIN2, CIN3 : ce que signifient ces grades',
        body: 'Ce sont des lésions précancéreuses de gravité croissante limitées à la couche superficielle. Les CIN1 régressent spontanément dans la majorité des cas sous simple surveillance ; les CIN2/CIN3 sont traités ou surveillés étroitement (conisation courte indolore sous anesthésie locale) pour stopper toute évolution.',
      },
      {
        heading: 'Rôle aggravant du tabac',
        body: 'Le tabagisme freine fortement l’élimination naturelle du HPV par les cellules immunitaires du col : réduire ou arrêter le tabac augmente les chances de régression spontanée.',
      },
    ],
    scientificNotes:
      'Les délais de transformation entre une lésion précancéreuse et un cancer invasif se comptent habituellement en 10 à 15 ans, offrant une large fenêtre d’intervention préventive efficace.',
    keyTakeaways: [
      'La colposcopie est un examen d’observation grossie très précis et rapide.',
      'Les lésions précancéreuses (CIN) ne sont pas des cancers et se guérissent très bien.',
      'Arrêter de fumer aide concrètement votre col à éliminer le virus HPV.',
    ],
    whenToConsult:
      'Ne manquez jamais la colposcopie ou le rendez-vous de contrôle prescrit après un dépistage anormal.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_cervical', 'mlp_stis', 'cdc_sti'],
  },
  {
    slug: 'ectropion-cervical-benign-saignements',
    categorySlug: 'troubles-gynecologiques',
    title: 'Ectropion du col utérin : une variation anatomique bénigne fréquente',
    shortDescription:
      'Comprendre pourquoi les cellules glandulaires du col peuvent saigner légèrement au contact.',
    introduction:
      'Apprendre lors d’un examen qu’on a un « ectropion » inquiète parfois à cause du terme médical. Il ne s’agit pourtant ni d’une infection ni d’un cancer, mais d’une particularité anatomique bénigne très fréquente chez la femme jeune.',
    sections: [
      {
        heading: 'Ce qu’est exactement un ectropion',
        body: 'Les cellules glandulaires rouges et fragiles normalement situées à l’intérieur du canal du col débordent légèrement sur la face externe visible du col. Sous l’influence des œstrogènes (adolescence, grossesse, pilule combinée), cette zone est plus exposée.',
      },
      {
        heading: 'Manifestations fréquentes',
        body: 'Beaucoup d’ectropions ne donnent aucun symptôme ; d’autres provoquent simplement une augmentation de pertes muqueuses transparentes ou de légers saignements après les rapports sexuels ou un frottis.',
      },
      {
        heading: 'Vérifier avant de rassurer',
        body: 'Parce qu’un saignement post-coïtal peut aussi venir d’une chlamydia ou d’une lésion cervicale, le médecin vérifie toujours que le dépistage du col et le test IST sont à jour avant de conclure à un simple ectropion.',
      },
    ],
    scientificNotes:
      'Un ectropion asymptomatique ne requiert aucun traitement et disparaît souvent spontanément avec l’âge ou le changement de statut hormonal.',
    keyTakeaways: [
      'L’ectropion est une variation bénigne de la muqueuse du col de l’utérus.',
      'Il peut favoriser un léger saignement après un rapport sexuel.',
      'Assurez-vous toujours que votre frottis et dépistage IST sont à jour devant tout saignement provoqué.',
    ],
    whenToConsult:
      'Consultez si vous saignez après les rapports sexuels afin d’écarter infection ou anomalie du col.',
    readingMinutes: 3,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_period_problems', 'mlp_bleeding', 'who_cervical'],
  },
  {
    slug: 'vaginisme-et-vestibulodynie-comprendre',
    categorySlug: 'troubles-gynecologiques',
    title: 'Vaginisme et douleurs vulvaires chroniques : briser le silence',
    shortDescription:
      'Comprendre les contractions périnéales involontaires et les solutions douces qui existent.',
    introduction:
      'Impossible d’insérer un tampon, douleur brûlante à la moindre tentative de pénétration ou appréhension insurmontable lors d’un examen gynécologique : vaginisme et vestibulodynie sont bien plus fréquents qu’on ne l’imagine et se soignent.',
    sections: [
      {
        heading: 'Une réaction involontaire, jamais un « blocage volontaire »',
        body: 'Dans le vaginisme, les muscles entourant l’entrée du vagin se contractent par réflexe protecteur dès qu’une pénétration approche, rendant l’insertion douloureuse ou impossible. La vestibulodynie correspond quant à elle à une hypersensibilité nerveuse localisée à l’entrée vulvaire.',
      },
      {
        heading: 'Facteurs déclencheurs multiples',
        body: 'Antécédents d’infections répétées douloureuses, appréhension ou éducation rigide, traumatisme, ou simplement boucle douleur–appréhension sans cause traumatique évidente.',
      },
      {
        heading: 'Rééducation douce et accompagnement bienveillant',
        body: 'L’arrêt immédiat des pénétrations douloureuses, la kinésithérapie périnéale de relâchement, des exercices progressifs avec dilatateurs à votre rythme et parfois un accompagnement sexologique permettent une grande majorité d’améliorations.',
      },
    ],
    scientificNotes:
      'Les professionnels formés pratiquent un examen gynécologique adapté (ou différé sur consentement), sans jamais forcer une pénétration ou un spéculum douloureux.',
    keyTakeaways: [
      'Le vaginisme est un réflexe musculaire involontaire, jamais une faute.',
      'Il se soigne avec patience grâce à des équipes bienveillantes (sage-femme, kiné, sexologue).',
      'Vous avez toujours le droit de demander un examen adapté et d’arrêter s’il fait mal.',
    ],
    whenToConsult:
      'Consultez un médecin, sage-femme ou sexologue bienveillant si toute pénétration (tampon, examen, rapport) reste douloureuse ou impossible.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_pelvic_pain', 'mlp_vaginal_diseases', 'acog_vaginitis'],
  },
  {
    slug: 'prolapsus-pelvien-descentes-organes',
    categorySlug: 'troubles-gynecologiques',
    title: 'Pesanteur pelvienne et prolapsus : comprendre et rééduquer tôt',
    shortDescription:
      'Identifier les premiers signes d’un relâchement du soutien pelvien après grossesse ou ménopause.',
    introduction:
      'Sentir une petite boule à l’entrée du vagin ou une pesanteur en fin de journée fait souvent craindre le pire, alors que le prolapsus des organes pelviens est fréquent et dispose aujourd’hui de solutions simples avant toute chirurgie.',
    sections: [
      {
        heading: 'Qu’est-ce qu’un prolapsus génital ?',
        body: 'Lorsque les ligaments et muscles du plancher pelvien s’étirent (après des accouchements, constipation chronique, port de charges lourdes répété ou baisse œstrogénique après la ménopause), la vessie, l’utérus ou le rectum peuvent descendre légèrement vers la paroi vaginale.',
      },
      {
        heading: 'Signes précoces fréquents',
        body: 'Sensation de boule ou de pesanteur vaginale augmentant le soir ou debout, gêne pour retenir un tampon, difficulté à vider complètement la vessie ou le rectum.',
      },
      {
        heading: 'Solutions conservatrices en première intention',
        body: 'La rééducation périnéale ciblée, la lutte contre la constipation et le port d’un pessaire (petit anneau souple en silicone médical invisible placé dans le vagin) soulagent efficacement la majorité des stades modérés.',
      },
    ],
    scientificNotes:
      'Les recommandations cliniques actuelles placent rééducation et pessaire en première intention pour les prolapsus modérés, réservant la chirurgie aux formes gênantes résistantes.',
    keyTakeaways: [
      'Une pesanteur vaginale en fin de journée mérite une évaluation périnéale.',
      'Rééducation et pessaire résolvent beaucoup de symptômes sans opération.',
      'Éviter de pousser fortement aux toilettes protège durablement le périnée.',
    ],
    whenToConsult:
      'Consultez si vous sentez une masse descendre à l’entrée du vagin ou si vous avez du mal à vider votre vessie.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_pelvic_pain', 'nhs_postnatal', 'mlp_vaginal_diseases'],
  },
  {
    slug: 'insuffisance-ovarienne-prematuree',
    categorySlug: 'troubles-gynecologiques',
    title: 'Insuffisance ovarienne prématurée (avant 40 ans) : diagnostic et suivi',
    shortDescription:
      'Comprendre l’arrêt précoce de l’activité ovarienne et l’importance de protéger os et cœur.',
    introduction:
      'Lorsque les ovaires cessent de fonctionner régulièrement avant 40 ans, on parle d’insuffisance ovarienne prématurée (IOP), touchant environ 1 % des femmes. Un diagnostic précoce change profondément la qualité de vie et la santé osseuse.',
    sections: [
      {
        heading: 'Des signes similaires à la ménopause, parfois fluctuants',
        body: 'Règles qui s’espacent ou s’arrêtent plus de 4 mois avant 40 ans, bouffées de chaleur, sueurs nocturnes et sécheresse vaginale. Fait particulier de l’IOP : une activité ovarienne intermittente peut réapparaître ponctuellement, rendant une grossesse spontanée rare mais possible (~5–10 %).',
      },
      {
        heading: 'Confirmation biologique et recherche de causes',
        body: 'Deux dosages de FSH élevés à au moins 4 semaines d’intervalle, associés à un œstradiol bas (après avoir exclu une grossesse), posent le diagnostic. Le médecin recherche parfois une origine génétique, auto-immune (thyroïde, surrénales) ou iatrogène (chimiothérapie).',
      },
      {
        heading: 'Traitement hormonal indispensable jusqu’à l’âge physiologique',
        body: 'Sauf contre-indication médicale rare, un traitement substitutif en œstrogènes + progestatif est fortement recommandé au moins jusqu’à l’âge normal de la ménopause (~50 ans) pour prévenir ostéoporose et risque cardiovasculaire précoce.',
      },
    ],
    scientificNotes:
      'En l’absence de souhait de grossesse sous IOP, une contraception reste nécessaire si une activité ovarienne intermittente persiste ou s’il existe un doute.',
    keyTakeaways: [
      'Un arrêt des règles avant 40 ans avec bouffées de chaleur impose un bilan.',
      'Le traitement hormonal substitutif protège os, cœur et cerveau jusqu’à ~50 ans.',
      'Des fluctuations ovariennes occasionnelles restent possibles dans l’IOP.',
    ],
    whenToConsult:
      'Consultez sans tarder si vos règles disparaissent plus de 3–4 mois avant 40 ans (hors contraception).',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['who_menopause', 'nhs_missed_periods', 'mlp_osteoporosis'],
  },
  {
    slug: 'saignements-apres-menopause-exploration',
    categorySlug: 'troubles-gynecologiques',
    title: 'Tout saignement après la ménopause doit être exploré rapidement',
    shortDescription:
      'Connaître la règle simple de vigilance devant toute perte de sang post-ménopausique.',
    introduction:
      'Une fois la ménopause installée (12 mois consécutifs sans règles), l’utérus entre au repos. Voir réapparaître un saignement, même une simple trace rosée d’un jour, impose systématiquement un examen médical rapide.',
    sections: [
      {
        heading: 'Causes fréquemment bénignes, mais urgence diagnostique',
        body: 'Dans près de 9 cas sur 10, l’origine est bénigne : atrophie sèche de l’endomètre ou du vagin, polype bénin, ou déséquilibre d’un traitement hormonal. Toutefois, environ 10 % des saignements post-ménopausiques révèlent une hyperplasie atypique ou un cancer de l’endomètre.',
      },
      {
        heading: 'Examens simples pour être rapidement fixée',
        body: 'Le médecin ou gynécologue examine le col et le vagin, vérifie l’épaisseur de l’endomètre par échographie pelvienne endovaginale et réalise si besoin un prélèvement (pipelle) au cabinet.',
      },
      {
        heading: 'Pourquoi consulter sans attendre augmente la sécurité',
        body: 'Détectée tôt devant le premier saignement minime, toute lésion endométriale bénéficie d’un pronostic excellent.',
      },
    ],
    scientificNotes:
      'Chez la femme sous traitement hormonal substitutif continu combiné au-delà des 6 premiers mois, des saignements imprévus doivent également être évalués par échographie.',
    keyTakeaways: [
      'Tout saignement — même très léger — après 12 mois sans règles doit motiver une consultation.',
      'La cause est majoritairement bénigne mais il faut toujours écarter une atteinte de l’endomètre.',
      'L’échographie pelvienne permet une première orientation rapide et indolore.',
    ],
    whenToConsult:
      'Consultez votre médecin ou gynécologue dans les meilleurs délais dès le moindre saignement après la ménopause.',
    readingMinutes: 4,
    verifiedAt: '2026-12-15',
    sourceKeys: ['nhs_menopause', 'mlp_bleeding', 'acog_menopause'],
  },
];
