import type { AppLanguage } from '../shared/validation';
import type { MainTabId } from '../types/app';

export interface CycleaDictionary {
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
    nonMedicalNote: string;
  };
}

const FR: CycleaDictionary = {
  tabs: {
    ce_mois: 'Ce mois',
    madova: 'Madova',
    lecon: 'Leçon',
    parametres: 'Paramètres',
  },
  tabSubtitles: {
    ce_mois: 'Cycle & journal quotidien',
    madova: 'Écoute & repères personnels',
    lecon: 'Bibliothèque & modules vidéo',
    parametres: 'Profil, sécurité & préférences',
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
    nonMedicalNote:
      'CYCLEA fournit des repères basés uniquement sur vos saisies réelles et ne remplace jamais un avis médical.',
  },
};

const EN: CycleaDictionary = {
  tabs: {
    ce_mois: 'This Month',
    madova: 'Madova',
    lecon: 'Lessons',
    parametres: 'Settings',
  },
  tabSubtitles: {
    ce_mois: 'Cycle & daily journal',
    madova: 'Guidance & personal insights',
    lecon: 'Library & video guides',
    parametres: 'Profile, security & privacy',
  },
  common: {
    save: 'Save',
    saving: 'Saving…',
    saved: 'Saved',
    cancel: 'Cancel',
    deleteLabel: 'Delete',
    loading: 'Loading…',
    retry: 'Retry',
    privacy: 'Privacy',
    logout: 'Sign out',
    nonMedicalNote:
      'CYCLEA reflects only your actual entries and never replaces professional medical advice.',
  },
};

export function getCycleaDict(lang: AppLanguage = 'fr'): CycleaDictionary {
  return lang === 'en' ? EN : FR;
}
