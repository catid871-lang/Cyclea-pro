import type {
  AppLanguage,
  DAILY_FLOW_LEVELS,
  MOOD_OPTIONS,
  SYMPTOM_OPTIONS,
} from '../shared/validation';
import type { MainTabId } from '../types/app';

export type LanguageCoverage = 'complete' | 'essential';

export interface LanguageMetadata {
  code: AppLanguage;
  nativeName: string;
  frenchName: string;
  coverage: LanguageCoverage;
  coverageLabelFr: string;
  coverageLabelEn: string;
  intlTag: string;
}

export const LANGUAGE_CATALOG: Record<AppLanguage, LanguageMetadata> = {
  fr: {
    code: 'fr',
    nativeName: 'Français',
    frenchName: 'Français',
    coverage: 'complete',
    coverageLabelFr: 'Complet',
    coverageLabelEn: 'Complete',
    intlTag: 'fr-FR',
  },
  ln: {
    code: 'ln',
    nativeName: 'Lingála',
    frenchName: 'Lingala',
    coverage: 'essential',
    coverageLabelFr: 'Base essentielle · Repli français',
    coverageLabelEn: 'Essential core · French fallback',
    intlTag: 'fr-FR',
  },
  en: {
    code: 'en',
    nativeName: 'English',
    frenchName: 'Anglais',
    coverage: 'complete',
    coverageLabelFr: 'Complet',
    coverageLabelEn: 'Complete',
    intlTag: 'en-US',
  },
  sw: {
    code: 'sw',
    nativeName: 'Kiswahili',
    frenchName: 'Swahili',
    coverage: 'essential',
    coverageLabelFr: 'Base essentielle · Repli français',
    coverageLabelEn: 'Essential core · French fallback',
    intlTag: 'sw-KE',
  },
  kg: {
    code: 'kg',
    nativeName: 'Kikongo',
    frenchName: 'Kikongo',
    coverage: 'essential',
    coverageLabelFr: 'Base essentielle · Repli français',
    coverageLabelEn: 'Essential core · French fallback',
    intlTag: 'fr-FR',
  },
  lua: {
    code: 'lua',
    nativeName: 'Tshiluba',
    frenchName: 'Tshiluba',
    coverage: 'essential',
    coverageLabelFr: 'Base essentielle · Repli français',
    coverageLabelEn: 'Essential core · French fallback',
    intlTag: 'fr-FR',
  },
};

export function normalizeAppLanguage(raw: unknown): AppLanguage {
  if (
    raw === 'fr' ||
    raw === 'ln' ||
    raw === 'en' ||
    raw === 'sw' ||
    raw === 'kg' ||
    raw === 'lua'
  ) {
    return raw;
  }
  return 'fr';
}

export type CyclePeriodDisplayKey =
  | 'period'
  | 'post_period'
  | 'probable_pregnancy'
  | 'pre_period'
  | 'unconfigured';

export interface CycleaDictionary {
  meta: LanguageMetadata;
  tabs: Record<MainTabId, string>;
  tabSubtitles: Record<MainTabId, string>;
  common: {
    save: string;
    saving: string;
    saved: string;
    cancel: string;
    deleteLabel: string;
    loading: string;
    retry: string;
    privacy: string;
    logout: string;
    back: string;
    previous: string;
    next: string;
    close: string;
    today: string;
    daysShort: string;
    nonMedicalNote: string;
  };
  ceMois: {
    greetingNamed: (name: string) => string;
    greetingUnnamed: string;
    headerTagline: string;
    notificationsOn: string;
    notificationsOff: string;
    orbSectionTitle: string;
    orbDayLabel: (day: number, cycleLen: number | null) => string;
    orbTapHint: string;
    orbUnconfiguredHeadline: string;
    orbUnconfiguredBody: string;
    orbConfigureCta: string;
    orbLogTodayCta: string;
    calendarOpenCta: string;
    calendarCloseCta: string;
    calendarTitle: string;
    calendarRecordedPeriod: string;
    calendarEstimatedPeriod: string;
    calendarEstimatedPregnancy: string;
    calendarLoggedFeeling: string;
    calendarSelectedEmpty: string;
    calendarEditDay: string;
    calendarAddDay: string;
    periods: Record<
      Exclude<CyclePeriodDisplayKey, 'unconfigured'>,
      {
        title: string;
        shortLabel: string;
        headline: string;
        explanation: string;
      }
    >;
    eventsTitle: string;
    eventsSubtitle: string;
    recordedState: string;
    estimatedState: string;
    eventsEmptyTitle: string;
    eventsEmptyBody: string;
    contraceptionNotice: string;
    statsTitle: string;
    statsSubtitle: string;
    avgCycleLabel: string;
    avgPeriodLabel: string;
    regularityLabel: string;
    regularityLabels: {
      insufficient: string;
      regular: string;
      variable: string;
      irregular: string;
    };
    notEnoughData: string;
    sixCyclesTitle: string;
    sixCyclesEmptyTitle: string;
    sixCyclesEmptyBody: string;
    sixCyclesNeedMore: (count: number) => string;
    addPastPeriodCta: string;
    pastPeriodTitle: string;
    pastPeriodSubtitle: string;
    pastPeriodStartLabel: string;
    pastPeriodEndLabel: string;
    pastPeriodSaveCta: string;
    pastPeriodSaved: string;
    pastPeriodOverlap: string;
    journalTitle: string;
    journalSubtitle: string;
    journalStepLabels: [string, string, string];
    journalDateLabel: string;
    journalFlowLabel: string;
    journalPainLabel: string;
    journalEnergyLabel: string;
    journalMoodLabel: string;
    journalSleepLabel: string;
    journalSleepHoursLabel: string;
    journalSleepQualityLabel: string;
    journalFeelingsLabel: string;
    journalNotesLabel: string;
    journalNotesPlaceholder: string;
    journalReviewHint: string;
    journalSaveCta: string;
    journalUpdateCta: string;
    journalDeleteCta: string;
    journalSavedFeedback: (dateLabel: string) => string;
    journalDeletedFeedback: string;
    flowLabels: Record<(typeof DAILY_FLOW_LEVELS)[number], string>;
    moodLabels: Record<(typeof MOOD_OPTIONS)[number], string>;
    feelingLabels: Record<(typeof SYMPTOM_OPTIONS)[number], string>;
    madovaTitle: string;
    madovaCta: string;
    madovaDefaultNote: string;
    loadErrorFallback: string;
    saveErrorFallback: string;
  };
  settings: {
    kicker: string;
    title: string;
    profilePrompt: string;
    groupAccount: string;
    groupExperience: string;
    groupPrivacy: string;
    rows: {
      profile: { title: string; subtitle: string };
      cycle: { title: string; subtitle: string };
      notifications: { title: string; subtitle: string };
      appearance: { title: string; subtitle: string };
      madova: { title: string; subtitle: string };
      language: { title: string; subtitle: string };
      privacy: { title: string; subtitle: string };
      security: { title: string; subtitle: string };
      support: { title: string; subtitle: string };
    };
    languageScreen: {
      kicker: string;
      title: string;
      subtitle: string;
      sectionLanguageTitle: string;
      sectionLanguageHint: string;
      coverageDisclaimer: string;
      dateFormatTitle: string;
      dateFormatHint: string;
      timeFormatTitle: string;
      timeFormatHint: string;
      livePreviewLabel: string;
      saveCta: string;
      saveSuccess: string;
      saveError: string;
    };
  };
}

const FR: CycleaDictionary = {
  meta: LANGUAGE_CATALOG.fr,
  tabs: {
    ce_mois: 'Ce mois',
    madova: 'Madova',
    lecon: 'Leçon',
    parametres: 'Paramètres',
  },
  tabSubtitles: {
    ce_mois: 'Mon cycle & mon journal',
    madova: 'Écoute & repères personnels',
    lecon: 'Apprendre à se connaître',
    parametres: 'Compte, langue & sécurité',
  },
  common: {
    save: 'Enregistrer',
    saving: 'Enregistrement…',
    saved: 'Enregistré',
    cancel: 'Annuler',
    deleteLabel: 'Supprimer',
    loading: 'Chargement…',
    retry: 'Réessayer',
    privacy: 'Confidentialité',
    logout: 'Se déconnecter',
    back: 'Retour',
    previous: 'Précédent',
    next: 'Suivant',
    close: 'Fermer',
    today: 'Aujourd’hui',
    daysShort: 'j',
    nonMedicalNote:
      'CYCLEA propose des repères basés uniquement sur vos saisies réelles et ne remplace jamais un avis médical.',
  },
  ceMois: {
    greetingNamed: (name) => `Bonjour ${name}`,
    greetingUnnamed: 'Bonjour',
    headerTagline: 'Mon cycle, simplement',
    notificationsOn: 'Rappels activés',
    notificationsOff: 'Rappels inactifs',
    orbSectionTitle: 'Mon cycle en ce moment',
    orbDayLabel: (day, cycleLen) =>
      cycleLen ? `Jour ${day} sur ${cycleLen}` : `Jour ${day} de mon cycle`,
    orbTapHint: 'Touchez une zone du cercle pour lire son explication simple.',
    orbUnconfiguredHeadline: 'Prenons un premier repère',
    orbUnconfiguredBody:
      'Indiquez quand vos dernières règles ont commencé pour suivre votre rythme sans approximation.',
    orbConfigureCta: 'Indiquer mes dernières règles',
    orbLogTodayCta: 'Noter aujourd’hui',
    calendarOpenCta: 'Voir le calendrier du mois',
    calendarCloseCta: 'Masquer le calendrier',
    calendarTitle: 'Calendrier du mois',
    calendarRecordedPeriod: 'Mes règles (enregistré)',
    calendarEstimatedPeriod: 'Prochaines règles (estimé)',
    calendarEstimatedPregnancy: 'Grossesse plus probable (estimé)',
    calendarLoggedFeeling: 'Ressenti noté',
    calendarSelectedEmpty: 'Aucune note enregistrée pour cette journée.',
    calendarEditDay: 'Modifier ce jour dans mon journal',
    calendarAddDay: 'Noter ce jour dans mon journal',
    periods: {
      period: {
        title: 'Mes règles',
        shortLabel: 'Règles',
        headline: 'Votre corps est dans la période des règles.',
        explanation:
          'C’est le moment où vos saignements ont lieu. Prenez soin de votre repos, notez votre flux et vos douleurs si vous en ressentez.',
      },
      post_period: {
        title: 'Après les règles',
        shortLabel: 'Après règles',
        headline: 'Les règles sont terminées, votre corps retrouve son élan.',
        explanation:
          'Entre la fin des règles et le milieu du cycle, l’énergie remonte souvent progressivement. Notez comment vous vous sentez au fil des jours.',
      },
      probable_pregnancy: {
        title: 'Jours où une grossesse est plus probable',
        shortLabel: 'Grossesse possible',
        headline: 'Vous êtes dans une période où une grossesse est plus probable.',
        explanation:
          'Cette plage est estimée à partir de vos dates enregistrées. Elle reste indicative et ne constitue pas une méthode contraceptive fiable.',
      },
      pre_period: {
        title: 'Avant les prochaines règles',
        shortLabel: 'Avant règles',
        headline: 'Votre cycle avance doucement vers vos prochaines règles.',
        explanation:
          'Pendant ces jours, la fatigue, la sensibilité ou les envies particulières peuvent changer. Vos notes aident à reconnaître votre propre rythme.',
      },
    },
    eventsTitle: 'Prochains événements',
    eventsSubtitle:
      'Chaque repère précise s’il vient d’une date déjà enregistrée ou d’une estimation.',
    recordedState: 'Enregistré',
    estimatedState: 'Estimé',
    eventsEmptyTitle: 'Pas encore assez de dates pour estimer la suite',
    eventsEmptyBody:
      'Dès que vous indiquez le début de vos dernières règles et la durée habituelle de votre cycle (ou au moins deux cycles), vos prochains repères apparaîtront ici.',
    contraceptionNotice:
      'Les dates prévues sont des estimations personnelles : elles ne garantissent pas un jour précis et ne remplacent aucune contraception.',
    statsTitle: 'Mes statistiques réelles',
    statsSubtitle:
      'Calculées uniquement à partir de ce que vous avez enregistré, sans moyenne inventée.',
    avgCycleLabel: 'Durée moyenne du cycle',
    avgPeriodLabel: 'Durée moyenne des règles',
    regularityLabel: 'Régularité observée',
    regularityLabels: {
      insufficient: 'À observer',
      regular: 'Plutôt régulier',
      variable: 'Légère variation',
      irregular: 'Variable d’un mois à l’autre',
    },
    notEnoughData: 'Données insuffisantes',
    sixCyclesTitle: 'Évolution des 6 derniers cycles',
    sixCyclesEmptyTitle: 'Encore trop tôt pour tracer votre historique',
    sixCyclesEmptyBody:
      'Il faut au moins deux débuts de règles enregistrés pour mesurer la durée réelle d’un cycle.',
    sixCyclesNeedMore: (count) =>
      `${count} cycle${count > 1 ? 's' : ''} mesuré${count > 1 ? 's' : ''} sur 6. Continuez votre suivi ou ajoutez d’anciennes règles pour affiner votre tendance.`,
    addPastPeriodCta: 'Ajouter d’anciennes règles',
    pastPeriodTitle: 'Enregistrer d’anciennes règles',
    pastPeriodSubtitle:
      'Indiquez quand vos règles ont commencé et, si vous vous en souvenez, quand elles se sont terminées.',
    pastPeriodStartLabel: 'Premier jour des règles',
    pastPeriodEndLabel: 'Dernier jour (facultatif)',
    pastPeriodSaveCta: 'Enregistrer ces règles',
    pastPeriodSaved: 'Anciennes règles ajoutées à votre historique réel.',
    pastPeriodOverlap: 'Une période très proche est déjà enregistrée autour de cette date.',
    journalTitle: 'Mon journal du jour',
    journalSubtitle: 'Comment vous sentez-vous aujourd’hui ?',
    journalStepLabels: [
      '1. Règles & énergie',
      '2. Humeur & ressenti',
      '3. Observations & notes',
    ],
    journalDateLabel: 'Jour choisi',
    journalFlowLabel: 'Mes règles aujourd’hui',
    journalPainLabel: 'Mes douleurs',
    journalEnergyLabel: 'Mon énergie',
    journalMoodLabel: 'Mon humeur',
    journalSleepLabel: 'Mon sommeil',
    journalSleepHoursLabel: 'Heures dormies',
    journalSleepQualityLabel: 'Qualité',
    journalFeelingsLabel: 'Ce que je ressens dans mon corps',
    journalNotesLabel: 'Mes notes personnelles (facultatif)',
    journalNotesPlaceholder: 'Vous avez remarqué quelque chose de différent ? Écrivez-le ici…',
    journalReviewHint:
      'Ajoutez une observation libre si vous le souhaitez, puis enregistrez votre journée.',
    journalSaveCta: 'Enregistrer ma journée',
    journalUpdateCta: 'Mettre à jour ma journée',
    journalDeleteCta: 'Effacer cette journée',
    journalSavedFeedback: (dateLabel) => `Journée du ${dateLabel} enregistrée.`,
    journalDeletedFeedback: 'Entrée supprimée.',
    flowLabels: {
      none: 'Pas de règles',
      light: 'Léger',
      medium: 'Moyen',
      heavy: 'Abondant',
    },
    moodLabels: {
      calm: 'Calme',
      happy: 'Bien / joyeuse',
      sensitive: 'Sensible',
      tired: 'Fatiguée',
      stressed: 'Tendue / stressée',
    },
    feelingLabels: {
      cramps: 'Crampes au bas-ventre',
      headache: 'Mal de tête',
      bloating: 'Ventre gonflé',
      backache: 'Mal au dos',
      tender_breasts: 'Poitrine sensible',
      acne: 'Boutons / peau',
      nausea: 'Nausées',
      cravings: 'Envies particulières',
    },
    madovaTitle: 'Madova vous accompagne',
    madovaCta: 'Parler avec Madova',
    madovaDefaultNote:
      'Une question sur votre rythme ou ce que vous ressentez ? Madova vous répond simplement et sans jugement.',
    loadErrorFallback: 'Impossible de charger vos données pour le moment.',
    saveErrorFallback: 'Impossible d’enregistrer cette saisie pour le moment.',
  },
  settings: {
    kicker: 'Paramètres · Centre de contrôle',
    title: 'Votre espace personnel',
    profilePrompt: 'Modifier la photo, l’identité et les coordonnées',
    groupAccount: 'Compte & suivi du cycle',
    groupExperience: 'Expérience & accompagnement',
    groupPrivacy: 'Confidentialité, sécurité & aide',
    rows: {
      profile: {
        title: 'Mon profil',
        subtitle: 'Photo, identité, date de naissance et e-mail',
      },
      cycle: {
        title: 'Mon cycle',
        subtitle: 'Durées habituelles, régularité et affichage du cercle',
      },
      notifications: {
        title: 'Notifications',
        subtitle: 'Rappels des règles, suivi quotidien, Madova et leçons',
      },
      appearance: {
        title: 'Apparence',
        subtitle: 'Thème clair, sombre ou auto, taille du texte et confort visuel',
      },
      madova: {
        title: 'Madova',
        subtitle: 'Accès aux données, ton des réponses, mémoire et discussions',
      },
      language: {
        title: 'Langue',
        subtitle: 'Français, Lingala, Anglais, Swahili, Kikongo, Tshiluba et formats',
      },
      privacy: {
        title: 'Confidentialité',
        subtitle: 'Consentements, export JSON complet et purge sélective',
      },
      security: {
        title: 'Sécurité',
        subtitle: 'Mot de passe, biométrie appareil, sessions et suppression',
      },
      support: {
        title: 'Aide & informations',
        subtitle: 'FAQ, contacter l’assistance et cadre non médical',
      },
    },
    languageScreen: {
      kicker: 'Paramètres · Langue & région',
      title: 'Langue de l’application',
      subtitle:
        'Choisissez votre langue préférée ainsi que l’affichage des dates et des heures.',
      sectionLanguageTitle: 'Langues disponibles',
      sectionLanguageHint:
        'Le français est sélectionné par défaut à la première ouverture. Votre choix reste enregistré sur votre compte.',
      coverageDisclaimer:
        'Pour les langues marquées « Base essentielle · Repli français », les repères principaux et boutons essentiels sont traduits ; les explications détaillées restent en français tant qu’une révision complète n’est pas terminée.',
      dateFormatTitle: 'Format de date',
      dateFormatHint: 'Appliqué à vos journaux et repères.',
      timeFormatTitle: 'Format d’heure',
      timeFormatHint: 'Cycle 24 heures ou 12 heures.',
      livePreviewLabel: 'Aperçu en direct',
      saveCta: 'Enregistrer la langue et les formats',
      saveSuccess: 'Langue et formats enregistrés sur votre compte.',
      saveError: 'Impossible d’enregistrer votre préférence de langue.',
    },
  },
};

const EN: CycleaDictionary = {
  meta: LANGUAGE_CATALOG.en,
  tabs: {
    ce_mois: 'This Month',
    madova: 'Madova',
    lecon: 'Lessons',
    parametres: 'Settings',
  },
  tabSubtitles: {
    ce_mois: 'My cycle & daily journal',
    madova: 'Gentle personal guidance',
    lecon: 'Learn about your body',
    parametres: 'Account, language & security',
  },
  common: {
    save: 'Save',
    saving: 'Saving…',
    saved: 'Saved',
    cancel: 'Cancel',
    deleteLabel: 'Delete',
    loading: 'Loading…',
    retry: 'Try again',
    privacy: 'Privacy',
    logout: 'Sign out',
    back: 'Back',
    previous: 'Previous',
    next: 'Next',
    close: 'Close',
    today: 'Today',
    daysShort: 'd',
    nonMedicalNote:
      'CYCLEA shares personal insights based strictly on your real entries and never replaces medical advice.',
  },
  ceMois: {
    greetingNamed: (name) => `Hello ${name}`,
    greetingUnnamed: 'Hello',
    headerTagline: 'My cycle, made simple',
    notificationsOn: 'Reminders on',
    notificationsOff: 'Reminders off',
    orbSectionTitle: 'My cycle right now',
    orbDayLabel: (day, cycleLen) =>
      cycleLen ? `Day ${day} of ${cycleLen}` : `Cycle day ${day}`,
    orbTapHint: 'Tap any section of the circle for a plain-language explanation.',
    orbUnconfiguredHeadline: 'Let’s set a first marker',
    orbUnconfiguredBody:
      'Add the first day of your last period to follow your personal rhythm clearly.',
    orbConfigureCta: 'Set my last period',
    orbLogTodayCta: 'Log today',
    calendarOpenCta: 'Open monthly calendar',
    calendarCloseCta: 'Hide calendar',
    calendarTitle: 'Monthly calendar',
    calendarRecordedPeriod: 'My period (recorded)',
    calendarEstimatedPeriod: 'Next period (estimated)',
    calendarEstimatedPregnancy: 'Pregnancy more likely (estimated)',
    calendarLoggedFeeling: 'Journal logged',
    calendarSelectedEmpty: 'Nothing recorded for this day yet.',
    calendarEditDay: 'Edit this day in my journal',
    calendarAddDay: 'Log this day in my journal',
    periods: {
      period: {
        title: 'My period',
        shortLabel: 'Period',
        headline: 'Your body is in your period days.',
        explanation:
          'Bleeding occurs during these days. Take care of your rest and log your flow or pain if you feel any.',
      },
      post_period: {
        title: 'After my period',
        shortLabel: 'After period',
        headline: 'Your period has ended and energy often rises gently.',
        explanation:
          'Between the end of your period and mid-cycle, many women feel lighter or steadier. Keep noting how you feel day by day.',
      },
      probable_pregnancy: {
        title: 'Days pregnancy is more likely',
        shortLabel: 'Pregnancy likely',
        headline: 'You are in days when pregnancy is more likely.',
        explanation:
          'This window is an estimate from your saved dates. It is indicative only and is never a reliable contraception method.',
      },
      pre_period: {
        title: 'Before my next period',
        shortLabel: 'Before period',
        headline: 'Your cycle is gradually moving toward your next period.',
        explanation:
          'Energy, mood, or body comfort can shift during these days. Your own notes help reveal your personal pattern.',
      },
    },
    eventsTitle: 'Upcoming events',
    eventsSubtitle:
      'Every item shows clearly whether it comes from recorded history or an estimate.',
    recordedState: 'Recorded',
    estimatedState: 'Estimated',
    eventsEmptyTitle: 'Not enough dates yet to estimate upcoming days',
    eventsEmptyBody:
      'Once you add when your last period started and your usual cycle length (or two past periods), upcoming milestones appear here.',
    contraceptionNotice:
      'Predicted dates are personal estimates only: they do not guarantee exact timing and do not serve as contraception.',
    statsTitle: 'My real statistics',
    statsSubtitle:
      'Calculated strictly from what you actually logged — zero invented figures.',
    avgCycleLabel: 'Average cycle length',
    avgPeriodLabel: 'Average period length',
    regularityLabel: 'Observed regularity',
    regularityLabels: {
      insufficient: 'Need more cycles',
      regular: 'Fairly regular',
      variable: 'Slight variation',
      irregular: 'Varies month to month',
    },
    notEnoughData: 'Not enough data',
    sixCyclesTitle: 'Last 6 cycles trend',
    sixCyclesEmptyTitle: 'Too early to chart cycle history',
    sixCyclesEmptyBody:
      'At least two recorded period start dates are needed to measure an actual cycle length.',
    sixCyclesNeedMore: (count) =>
      `${count} of 6 cycles measured so far. Keep logging or add past periods to refine your personal trend.`,
    addPastPeriodCta: 'Add past period dates',
    pastPeriodTitle: 'Log a past period',
    pastPeriodSubtitle:
      'Enter when your period started and, if you remember, when it ended.',
    pastPeriodStartLabel: 'First day of period',
    pastPeriodEndLabel: 'Last day (optional)',
    pastPeriodSaveCta: 'Save past period',
    pastPeriodSaved: 'Past period added to your real history.',
    pastPeriodOverlap: 'A very close period is already saved around that date.',
    journalTitle: 'My daily journal',
    journalSubtitle: 'How are you feeling today?',
    journalStepLabels: [
      '1. Period & energy',
      '2. Mood & body',
      '3. Observations & notes',
    ],
    journalDateLabel: 'Selected day',
    journalFlowLabel: 'My period today',
    journalPainLabel: 'My pain',
    journalEnergyLabel: 'My energy',
    journalMoodLabel: 'My mood',
    journalSleepLabel: 'My sleep',
    journalSleepHoursLabel: 'Hours slept',
    journalSleepQualityLabel: 'Quality',
    journalFeelingsLabel: 'What I notice in my body',
    journalNotesLabel: 'Personal notes (optional)',
    journalNotesPlaceholder: 'Did you notice anything different today? Write it down here…',
    journalReviewHint: 'Add any personal note you want to keep, then save your day.',
    journalSaveCta: 'Save my day',
    journalUpdateCta: 'Update my day',
    journalDeleteCta: 'Clear this day',
    journalSavedFeedback: (dateLabel) => `Saved entry for ${dateLabel}.`,
    journalDeletedFeedback: 'Entry deleted.',
    flowLabels: {
      none: 'No bleeding',
      light: 'Light',
      medium: 'Medium',
      heavy: 'Heavy',
    },
    moodLabels: {
      calm: 'Calm',
      happy: 'Good / happy',
      sensitive: 'Sensitive',
      tired: 'Tired',
      stressed: 'Tense / stressed',
    },
    feelingLabels: {
      cramps: 'Lower belly cramps',
      headache: 'Headache',
      bloating: 'Bloating',
      backache: 'Back pain',
      tender_breasts: 'Tender breasts',
      acne: 'Skin breakouts',
      nausea: 'Nausea',
      cravings: 'Cravings',
    },
    madovaTitle: 'Madova is here for you',
    madovaCta: 'Chat with Madova',
    madovaDefaultNote:
      'Have a question about your rhythm or how you feel? Madova answers simply and thoughtfully.',
    loadErrorFallback: 'Unable to load your cycle data right now.',
    saveErrorFallback: 'Unable to save this entry right now.',
  },
  settings: {
    kicker: 'Settings · Control center',
    title: 'Your personal space',
    profilePrompt: 'Edit photo, name, and email',
    groupAccount: 'Account & cycle',
    groupExperience: 'Experience & guidance',
    groupPrivacy: 'Privacy, security & help',
    rows: {
      profile: {
        title: 'My profile',
        subtitle: 'Photo, identity, date of birth, and email',
      },
      cycle: {
        title: 'My cycle',
        subtitle: 'Usual lengths, regularity, and circle display',
      },
      notifications: {
        title: 'Notifications',
        subtitle: 'Period reminders, daily check-in, Madova, and lessons',
      },
      appearance: {
        title: 'Appearance',
        subtitle: 'Light, dark, or auto theme, text size, and contrast',
      },
      madova: {
        title: 'Madova',
        subtitle: 'Shared data, tone, personal memory, and threads',
      },
      language: {
        title: 'Language',
        subtitle: 'Français, Lingala, English, Swahili, Kikongo, Tshiluba & formats',
      },
      privacy: {
        title: 'Privacy',
        subtitle: 'Consents, JSON export, and selective clearing',
      },
      security: {
        title: 'Security',
        subtitle: 'Password, device lock, sessions, and account deletion',
      },
      support: {
        title: 'Help & info',
        subtitle: 'FAQ, contact support, and non-medical scope',
      },
    },
    languageScreen: {
      kicker: 'Settings · Language & region',
      title: 'App language',
      subtitle: 'Choose your preferred interface language as well as date and time formats.',
      sectionLanguageTitle: 'Available languages',
      sectionLanguageHint:
        'French is selected automatically on first launch. Your choice stays saved to your account.',
      coverageDisclaimer:
        'For languages marked "Essential core · French fallback", core navigation, buttons, and essential headings are translated while detailed prose remains cleanly in French until full editorial review is complete.',
      dateFormatTitle: 'Date format',
      dateFormatHint: 'Applied across journals and date previews.',
      timeFormatTitle: 'Time format',
      timeFormatHint: '24-hour or 12-hour clock.',
      livePreviewLabel: 'Live preview',
      saveCta: 'Save language and formats',
      saveSuccess: 'Language and regional preferences saved.',
      saveError: 'Unable to save your language preference.',
    },
  },
};

/**
 * Helper building an honest essential-core dictionary for national languages
 * where core navigation, greetings, essential cycle labels, buttons, and language selector
 * use verified translations while detailed explanatory prose falls back cleanly to French
 * without mixing broken fragments inside the same sentence.
 */
function buildEssentialLocale(
  code: 'ln' | 'sw' | 'kg' | 'lua',
  overrides: {
    tabs: Record<MainTabId, string>;
    greetingNamed: (name: string) => string;
    greetingUnnamed: string;
    common: Partial<CycleaDictionary['common']>;
    ceMois: Omit<Partial<CycleaDictionary['ceMois']>, 'periods' | 'flowLabels' | 'moodLabels'> & {
      periods?: Partial<
        Record<
          Exclude<CyclePeriodDisplayKey, 'unconfigured'>,
          Partial<CycleaDictionary['ceMois']['periods']['period']>
        >
      >;
      flowLabels?: Partial<CycleaDictionary['ceMois']['flowLabels']>;
      moodLabels?: Partial<CycleaDictionary['ceMois']['moodLabels']>;
    };
    settingsTitle?: string;
    languageTitle?: string;
    saveLanguageCta?: string;
  }
): CycleaDictionary {
  return {
    meta: LANGUAGE_CATALOG[code],
    tabs: overrides.tabs,
    tabSubtitles: FR.tabSubtitles,
    common: {
      ...FR.common,
      ...overrides.common,
    },
    ceMois: {
      ...FR.ceMois,
      ...overrides.ceMois,
      greetingNamed: overrides.greetingNamed,
      greetingUnnamed: overrides.greetingUnnamed,
      periods: {
        period: { ...FR.ceMois.periods.period, ...(overrides.ceMois.periods?.period || {}) },
        post_period: {
          ...FR.ceMois.periods.post_period,
          ...(overrides.ceMois.periods?.post_period || {}),
        },
        probable_pregnancy: {
          ...FR.ceMois.periods.probable_pregnancy,
          ...(overrides.ceMois.periods?.probable_pregnancy || {}),
        },
        pre_period: {
          ...FR.ceMois.periods.pre_period,
          ...(overrides.ceMois.periods?.pre_period || {}),
        },
      },
      flowLabels: { ...FR.ceMois.flowLabels, ...(overrides.ceMois.flowLabels || {}) },
      moodLabels: { ...FR.ceMois.moodLabels, ...(overrides.ceMois.moodLabels || {}) },
    },
    settings: {
      ...FR.settings,
      title: overrides.settingsTitle || FR.settings.title,
      languageScreen: {
        ...FR.settings.languageScreen,
        title: overrides.languageTitle || FR.settings.languageScreen.title,
        saveCta: overrides.saveLanguageCta || FR.settings.languageScreen.saveCta,
      },
    },
  };
}

const LN = buildEssentialLocale('ln', {
  tabs: {
    ce_mois: 'Sanza oyo',
    madova: 'Madova',
    lecon: 'Mateya',
    parametres: 'Babongisi',
  },
  greetingNamed: (name) => `Mbote ${name}`,
  greetingUnnamed: 'Mbote',
  common: {
    save: 'Bomba',
    saving: 'Kobomba…',
    saved: 'Ebombami',
    cancel: 'Tika',
    deleteLabel: 'Longola',
    loading: 'Ezali koya…',
    retry: 'Meka lisusu',
    back: 'Zonga',
    previous: 'Ya liboso',
    next: 'Oyo elandi',
    close: 'Kanga',
    today: 'Lelo',
    logout: 'Bima',
  },
  ceMois: {
    headerTagline: 'Nzoto na ngai, polele',
    orbSectionTitle: 'Sanza na ngai sikoyo',
    calendarTitle: 'Manaka ya sanza',
    eventsTitle: 'Makambo ekoya',
    statsTitle: 'Mitango ya solo',
    journalTitle: 'Mokanda na ngai ya lelo',
    journalSubtitle: 'Ozali komiyoka ndenge nini lelo ?',
    journalPainLabel: 'Mpasi na ngai',
    journalEnergyLabel: 'Makasi na ngai',
    journalMoodLabel: 'Motema na ngai',
    journalSleepLabel: 'Pongi na ngai',
    journalSaveCta: 'Bomba mokolo ya lelo',
    madovaCta: 'Solola na Madova',
    periods: {
      period: { title: 'Makila ya sanza', shortLabel: 'Sanza' },
      post_period: { title: 'Nsima ya makila ya sanza', shortLabel: 'Nsima' },
      pre_period: { title: 'Liboso ya makila ekoya', shortLabel: 'Liboso' },
    },
  },
  settingsTitle: 'Esika na yo',
  languageTitle: 'Lokota ya esaleli',
  saveLanguageCta: 'Bomba lokota',
});

const SW = buildEssentialLocale('sw', {
  tabs: {
    ce_mois: 'Mwezi huu',
    madova: 'Madova',
    lecon: 'Masomo',
    parametres: 'Mipangilio',
  },
  greetingNamed: (name) => `Habari ${name}`,
  greetingUnnamed: 'Habari',
  common: {
    save: 'Hifadhi',
    saving: 'Inahifadhi…',
    saved: 'Imehifadhiwa',
    cancel: 'Ghairi',
    deleteLabel: 'Futa',
    loading: 'Inapakia…',
    retry: 'Jaribu tena',
    back: 'Rudi',
    previous: 'Iliyotangulia',
    next: 'Inayofuata',
    close: 'Funga',
    today: 'Leo',
    logout: 'Ondoka',
  },
  ceMois: {
    headerTagline: 'Mzunguko wangu kwa urahisi',
    orbSectionTitle: 'Mzunguko wangu sasa',
    calendarTitle: 'Kalenda ya mwezi',
    eventsTitle: 'Matukio yajayo',
    statsTitle: 'Takwimu halisi',
    journalTitle: 'Shajara yangu ya leo',
    journalSubtitle: 'Unajisikiaje leo?',
    journalPainLabel: 'Maumivu yangu',
    journalEnergyLabel: 'Nguvu zangu',
    journalMoodLabel: 'Hali yangu',
    journalSleepLabel: 'Usingizi wangu',
    journalSaveCta: 'Hifadhi siku ya leo',
    madovaCta: 'Zungumza na Madova',
    periods: {
      period: { title: 'Hedhi yangu', shortLabel: 'Hedhi' },
      post_period: { title: 'Baada ya hedhi', shortLabel: 'Baada' },
      probable_pregnancy: {
        title: 'Siku ambazo mimba inawezekana zaidi',
        shortLabel: 'Uwezekano',
      },
      pre_period: { title: 'Kabla ya hedhi ijayo', shortLabel: 'Kabla' },
    },
  },
  settingsTitle: 'Nafasi yako binafsi',
  languageTitle: 'Lugha ya programu',
  saveLanguageCta: 'Hifadhi lugha',
});

const KG = buildEssentialLocale('kg', {
  tabs: {
    ce_mois: 'Ngonda yayi',
    madova: 'Madova',
    lecon: 'Malongi',
    parametres: 'Nsobolo',
  },
  greetingNamed: (name) => `Mbote ${name}`,
  greetingUnnamed: 'Mbote',
  common: {
    save: 'Lunda',
    saving: 'Kulunda…',
    saved: 'Lundamene',
    cancel: 'Bika',
    deleteLabel: 'Katula',
    loading: 'Kuzibuka…',
    retry: 'Meka diaka',
    back: 'Vutuka',
    previous: 'Ya ntete',
    next: 'Ya landa',
    close: 'Kanga',
    today: 'Bubu yayi',
    logout: 'Basika',
  },
  ceMois: {
    orbSectionTitle: 'Ngonda na munu bubu',
    calendarTitle: 'Manaka ya ngonda',
    eventsTitle: 'Mambu me kwiza',
    statsTitle: 'Ntalu ya kieleka',
    journalTitle: 'Mukanda ya bubu yayi',
    journalPainLabel: 'Mpasi na munu',
    journalEnergyLabel: 'Ngolo na munu',
    journalSaveCta: 'Lunda kilumbu yayi',
    madovaCta: 'Solola ti Madova',
  },
  languageTitle: 'Ndinga ya app',
  saveLanguageCta: 'Lunda ndinga',
});

const LUA = buildEssentialLocale('lua', {
  tabs: {
    ce_mois: 'Ngondo eu',
    madova: 'Madova',
    lecon: 'Malongesha',
    parametres: 'Biakutekesha',
  },
  greetingNamed: (name) => `Moyo ${name}`,
  greetingUnnamed: 'Moyo',
  common: {
    save: 'Lama',
    saving: 'Kulama…',
    saved: 'Bilamibue',
    cancel: 'Lekela',
    deleteLabel: 'Umbusha',
    loading: 'Kubuela…',
    retry: 'Teta kabidi',
    back: 'Pingana',
    previous: 'Ya kumpala',
    next: 'Idi ilonda',
    close: 'Kanga',
    today: 'Lelu',
    logout: 'Patuka',
  },
  ceMois: {
    orbSectionTitle: 'Ngondo wanyi mpindieu',
    calendarTitle: 'Manaka a ngondo',
    eventsTitle: 'Bidi bilua',
    statsTitle: 'Bungi bulelela',
    journalTitle: 'Mukanda wanyi wa lelu',
    journalPainLabel: 'Bisama bianyi',
    journalEnergyLabel: 'Bukole buanyi',
    journalSaveCta: 'Lama dituku dia lelu',
    madovaCta: 'Yukila ne Madova',
  },
  languageTitle: 'Muakulu wa app',
  saveLanguageCta: 'Lama muakulu',
});

const DICTIONARIES: Record<AppLanguage, CycleaDictionary> = {
  fr: FR,
  ln: LN,
  en: EN,
  sw: SW,
  kg: KG,
  lua: LUA,
};

export function getCycleaDict(lang: AppLanguage = 'fr'): CycleaDictionary {
  return DICTIONARIES[normalizeAppLanguage(lang)] || FR;
}
