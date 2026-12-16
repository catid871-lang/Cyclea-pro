import { VERIFIED_SOURCES } from './verifiedSources.ts';
import type { LessonArticleSection } from '../../src/types/app.ts';

export type LessonSourceKey = keyof typeof VERIFIED_SOURCES;

export interface SeedCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  displayOrder: number;
}

export interface SeedLesson {
  slug: string;
  categorySlug: string;
  title: string;
  shortDescription: string;
  introduction: string;
  sections: LessonArticleSection[];
  scientificNotes: string;
  keyTakeaways: string[];
  whenToConsult: string | null;
  readingMinutes: number;
  verifiedAt: string;
  sourceKeys: LessonSourceKey[];
}

export const LESSON_CATEGORIES_SEED: SeedCategory[] = [
  {
    id: 'cat-cycle-menstruel',
    slug: 'cycle-menstruel',
    name: 'Comprendre le cycle menstruel',
    description:
      'Bases physiologiques, durée normale, variations individuelles et repères fiables pour observer son cycle.',
    displayOrder: 1,
  },
  {
    id: 'cat-hormones-corps',
    slug: 'hormones-corps',
    name: 'Hormones et fonctionnement du corps',
    description:
      'Rôle des œstrogènes, de la progestérone, de l’axe hypothalamo-hypophysaire, de la thyroïde et des rythmes biologiques.',
    displayOrder: 2,
  },
  {
    id: 'cat-regles-hygiene',
    slug: 'regles-hygiene',
    name: 'Règles et hygiène menstruelle',
    description:
      'Évaluation du flux, protections périodiques, prévention du syndrome du choc toxique et hygiène respectueuse.',
    displayOrder: 3,
  },
  {
    id: 'cat-symptomes-douleurs',
    slug: 'symptomes-douleurs',
    name: 'Symptômes et douleurs',
    description:
      'Dysménorrhée, syndrome prémenstruel, migraines hormonales, fatigue cyclique et signaux nécessitant un avis médical.',
    displayOrder: 4,
  },
  {
    id: 'cat-ovulation-fertilite',
    slug: 'ovulation-fertilite',
    name: 'Ovulation et fertilité',
    description:
      'Fenêtre fertile, glaire cervicale, température basale, tests d’ovulation et bilan de fertilité.',
    displayOrder: 5,
  },
  {
    id: 'cat-contraception-prevention',
    slug: 'contraception-prevention',
    name: 'Contraception et prévention',
    description:
      'Méthodes hormonales, DIU, méthodes barrières, contraception d’urgence, efficacité réelle et dépistage.',
    displayOrder: 6,
  },
  {
    id: 'cat-sante-intime-vaginale',
    slug: 'sante-intime-vaginale',
    name: 'Santé intime et vaginale',
    description:
      'Microbiote vaginal, pertes physiologiques, mycoses, vaginose bactérienne, infections urinaires et IST.',
    displayOrder: 7,
  },
  {
    id: 'cat-troubles-gynecologiques',
    slug: 'troubles-gynecologiques',
    name: 'Troubles gynécologiques',
    description:
      'Endométriose, SOPK, fibromes, kystes ovariens, saignements anormaux et dépistage du col de l’utérus.',
    displayOrder: 8,
  },
  {
    id: 'cat-grossesse-post-partum',
    slug: 'grossesse-post-partum',
    name: 'Grossesse et post-partum',
    description:
      'Suivi prénatal, symptômes courants, récupération après l’accouchement, allaitement et santé psychique périnatale.',
    displayOrder: 9,
  },
  {
    id: 'cat-menopause-hormones',
    slug: 'menopause-hormones',
    name: 'Ménopause et changements hormonaux',
    description:
      'Périménopause, bouffées de chaleur, protection osseuse et cardiovasculaire, et accompagnement thérapeutique.',
    displayOrder: 10,
  },
  {
    id: 'cat-bien-etre-nutrition-mental',
    slug: 'bien-etre-nutrition-mental',
    name: 'Bien-être, nutrition et santé mentale',
    description:
      'Apports en fer, sommeil, gestion du stress, activité physique adaptée et équilibre émotionnel au fil des phases.',
    displayOrder: 11,
  },
];
