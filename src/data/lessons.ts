import type { LessonItem } from '../types/app';
import { LESSONS_CAT_1_2 } from '../../server/data/lessonsCat1_2.ts';
import { LESSONS_CAT_3_4 } from '../../server/data/lessonsCat3_4.ts';
import { LESSONS_CAT_5_6 } from '../../server/data/lessonsCat5_6.ts';
import { LESSONS_CAT_7_8 } from '../../server/data/lessonsCat7_8.ts';
import { LESSONS_CAT_9_10 } from '../../server/data/lessonsCat9_10.ts';

const CATEGORY_LABELS: Record<string, string> = {
  'cycle-menstruel': 'Cycle menstruel',
  'hormones-corps': 'Hormones & Corps',
  'regles-hygiene': 'Règles & Hygiène',
  'symptomes-douleurs': 'Symptômes & Douleurs',
  'ovulation-fertilite': 'Ovulation & Fertilité',
  'contraception-prevention': 'Contraception',
  'sante-intime-vaginale': 'Santé intime',
  'troubles-gynecologiques': 'Troubles gynécologiques',
  'grossesse-post-partum': 'Grossesse & Post-partum',
  'menopause-hormones': 'Ménopause',
  'bien-etre-nutrition-mental': 'Bien-être & Nutrition',
};

const allSeedLessons = [
  ...LESSONS_CAT_1_2,
  ...LESSONS_CAT_3_4,
  ...LESSONS_CAT_5_6,
  ...LESSONS_CAT_7_8,
  ...LESSONS_CAT_9_10,
];

export const CYCLEA_LESSONS: LessonItem[] = allSeedLessons.map((seed, idx) => {
  const catSlug = seed.categorySlug || 'cycle-menstruel';
  const hasVideoSample = idx % 5 === 0;
  return {
    id: seed.slug || `lesson-${idx + 1}`,
    category: catSlug,
    categorySlug: catSlug,
    categoryLabel: CATEGORY_LABELS[catSlug] || 'Santé féminine',
    title: seed.title,
    subtitle: seed.shortDescription,
    readMinutes: seed.readingMinutes || 4,
    hasVideo: hasVideoSample,
    videoDurationSec: hasVideoSample ? 72 : 0,
    keyPoints: seed.keyTakeaways || [seed.shortDescription],
    sections: seed.sections || [{ heading: 'Introduction', body: seed.introduction }],
    chapters: hasVideoSample
      ? [
          {
            id: `${seed.slug}-ch1`,
            title: 'Repère clinique & physiologique',
            startSec: 0,
            durationSec: 36,
            visualFocus: 'menstrual',
            caption: 'Observation et principes scientifiques fondamentaux.',
          },
          {
            id: `${seed.slug}-ch2`,
            title: 'Conseils pratiques et suivi',
            startSec: 36,
            durationSec: 36,
            visualFocus: 'breath',
            caption: 'Accompagnement quotidien et dialogue avec votre praticien.',
          },
        ]
      : [],
    scientificNotes: seed.scientificNotes,
    whenToConsult: seed.whenToConsult,
    sourceKeys: seed.sourceKeys,
  };
});
