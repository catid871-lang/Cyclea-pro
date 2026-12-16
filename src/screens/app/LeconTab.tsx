import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  Bookmark,
  BookOpen,
  CheckCircle2,
  PlayCircle,
  Search,
} from 'lucide-react';
import { CYCLEA_LESSONS } from '../../data/lessons';
import { ApiError, cycleaApi } from '../../services/api';
import { useOnboarding } from '../../context/OnboardingContext';
import { CYCLEA_MOTION } from '../../design/tokens';
import type { LessonItem, LessonProgressEntry } from '../../types/app';
import { LessonVideoPlayer } from '../../components/app/LessonVideoPlayer';
import { GlassButton } from '../../components/ui/GlassButton';
import { GlassCard } from '../../components/ui/GlassCard';
import { IconBadge } from '../../components/ui/IconBadge';

type CategoryFilter = 'all' | string;

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'Toutes (200)' },
  { id: 'cycle-menstruel', label: 'Cycle' },
  { id: 'hormones-corps', label: 'Hormones' },
  { id: 'regles-hygiene', label: 'Règles' },
  { id: 'symptomes-douleurs', label: 'Symptômes' },
  { id: 'ovulation-fertilite', label: 'Ovulation' },
  { id: 'contraception-prevention', label: 'Contraception' },
  { id: 'sante-intime-vaginale', label: 'Santé intime' },
  { id: 'troubles-gynecologiques', label: 'Troubles' },
  { id: 'grossesse-post-partum', label: 'Grossesse' },
  { id: 'menopause-hormones', label: 'Ménopause' },
  { id: 'bien-etre-nutrition-mental', label: 'Bien-être' },
  { id: 'favorites', label: 'Favoris' },
];

export function LeconTab() {
  const { authToken } = useOnboarding();
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');
  const [progressMap, setProgressMap] = useState<Record<string, LessonProgressEntry>>({});
  const [selectedLesson, setSelectedLesson] = useState<LessonItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const loadProgress = useCallback(async () => {
    if (!authToken) return;
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await cycleaApi.getLessonProgress(authToken);
      setProgressMap(res.progress);
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError
          ? err.message
          : 'Impossible de charger votre progression.'
      );
    } finally {
      setLoading(false);
    }
  }, [authToken]);

  useEffect(() => {
    loadProgress();
  }, [loadProgress]);

  const updateProgress = useCallback(
    async (
      lessonId: string,
      patch: { favorite?: boolean; completed?: boolean; watchedSeconds?: number }
    ) => {
      if (!authToken) return;
      try {
        const res = await cycleaApi.updateLessonProgress(authToken, {
          lessonId,
          ...patch,
        });
        setProgressMap(res.progress);
      } catch (err) {
        setErrorMsg(
          err instanceof ApiError
            ? err.message
            : 'Impossible de sauvegarder votre progression.'
        );
      }
    },
    [authToken]
  );

  const openLesson = (lesson: LessonItem) => {
    setSelectedLesson(lesson);
    updateProgress(lesson.id, {});
  };

  const stats = useMemo(() => {
    const completedCount = CYCLEA_LESSONS.filter((l) => progressMap[l.id]?.completed).length;
    const favoritesCount = CYCLEA_LESSONS.filter((l) => progressMap[l.id]?.favorite).length;
    const pct = Math.round((completedCount / CYCLEA_LESSONS.length) * 100);
    return { completedCount, favoritesCount, pct };
  }, [progressMap]);

  const filteredLessons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CYCLEA_LESSONS.filter((lesson) => {
      const prog = progressMap[lesson.id];
      if (category === 'favorites' && !prog?.favorite) return false;
      if (category !== 'all' && category !== 'favorites' && lesson.category !== category) {
        return false;
      }
      if (!q) return true;
      return (
        lesson.title.toLowerCase().includes(q) ||
        lesson.subtitle.toLowerCase().includes(q) ||
        lesson.categoryLabel.toLowerCase().includes(q) ||
        lesson.keyPoints.some((kp) => kp.toLowerCase().includes(q))
      );
    });
  }, [category, progressMap, query]);

  // READER VIEW FOR A SELECTED LESSON
  if (selectedLesson) {
    const prog = progressMap[selectedLesson.id];
    const isFav = Boolean(prog?.favorite);
    const isCompleted = Boolean(prog?.completed);

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={CYCLEA_MOTION.screenTransition}
        className="space-y-6"
      >
        <GlassCard className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setSelectedLesson(null)}
              className="inline-flex items-center gap-2 min-h-[42px] px-3.5 rounded-xl bg-[#EAF4FC] border border-[#B9DDF2] text-xs font-semibold text-[#20212B] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 opacity-100" />
              <span>Toutes les leçons</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => updateProgress(selectedLesson.id, { favorite: !isFav })}
                aria-pressed={isFav}
                className={`inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                  isFav
                    ? 'bg-[#FAECF4] border-[#EBA8D1] text-[#20212B]'
                    : 'bg-[#F8F7FC]/75 dark:bg-[#1B1E36] border-[#FFFFFF]/80 dark:border-[#F8F7FC]/20 text-[#20212B] dark:text-[#F8F7FC]'
                }`}
              >
                <Bookmark className="h-4 w-4 opacity-100" />
                <span>{isFav ? 'Dans vos favoris' : 'Ajouter aux favoris'}</span>
              </button>

              <button
                type="button"
                onClick={() => updateProgress(selectedLesson.id, { completed: !isCompleted })}
                aria-pressed={isCompleted}
                className={`inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                  isCompleted
                    ? 'bg-gradient-to-r from-[#B9DDF2] to-[#D9C9F0] border-[#FFFFFF] text-[#20212B]'
                    : 'bg-[#F8F7FC]/75 dark:bg-[#1B1E36] border-[#FFFFFF]/80 dark:border-[#F8F7FC]/20 text-[#20212B] dark:text-[#F8F7FC]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4 opacity-100" />
                <span>{isCompleted ? 'Leçon terminée' : 'Marquer terminée'}</span>
              </button>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
              {selectedLesson.categoryLabel} · {selectedLesson.readMinutes} min de lecture
              {selectedLesson.hasVideo ? ' · Vidéo interactive incluse' : ''}
            </p>
            <h1
              className="mt-1.5 font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#20212B] dark:text-[#F8F7FC]"
              style={{ textWrap: 'balance' }}
            >
              {selectedLesson.title}
            </h1>
            <p className="mt-2 text-base leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
              {selectedLesson.subtitle}
            </p>
          </div>

          {selectedLesson.hasVideo && (
            <LessonVideoPlayer
              title={selectedLesson.title}
              durationSec={selectedLesson.videoDurationSec}
              chapters={selectedLesson.chapters}
              initialSeconds={prog?.watchedSeconds || 0}
              onProgressSync={(secs, reachedEnd) =>
                updateProgress(selectedLesson.id, {
                  watchedSeconds: secs,
                  completed: reachedEnd ? true : undefined,
                })
              }
            />
          )}

          {/* Key Takeaways */}
          <GlassCard variant="inset" className="p-5 space-y-2.5">
            <h2 className="font-secondary text-lg font-semibold text-[#20212B] dark:text-[#F8F7FC]">
              Points essentiels à retenir
            </h2>
            <ul className="space-y-2 text-sm text-[#20212B] dark:text-[#F8F7FC]">
              {selectedLesson.keyPoints.map((kp) => (
                <li key={kp} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B6488] dark:bg-[#B9DDF2]"
                  />
                  <span>{kp}</span>
                </li>
              ))}
            </ul>
          </GlassCard>

          {/* Article Sections */}
          <div className="space-y-5 pt-2">
            {selectedLesson.sections.map((sec) => (
              <section key={sec.heading} className="space-y-1.5">
                <h2 className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC]">
                  {sec.heading}
                </h2>
                <p className="text-[15px] leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>

          {selectedLesson.scientificNotes && (
            <GlassCard variant="inset" className="p-4 space-y-1.5 bg-[#B9DDF2]/15">
              <h3 className="font-secondary text-sm font-semibold text-[#20212B] dark:text-[#B9DDF2]">
                Note scientifique officielle
              </h3>
              <p className="text-xs leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
                {selectedLesson.scientificNotes}
              </p>
            </GlassCard>
          )}

          {selectedLesson.whenToConsult && (
            <GlassCard variant="inset" className="p-4 space-y-1.5 bg-[#FAECF4]/60 border-[#EBA8D1]/50">
              <h3 className="font-secondary text-sm font-semibold text-[#6B3354] dark:text-[#F2C6DE]">
                Quand consulter un professionnel de santé
              </h3>
              <p className="text-xs leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
                {selectedLesson.whenToConsult}
              </p>
            </GlassCard>
          )}
        </GlassCard>
      </motion.div>
    );
  }

  // LIBRARY VIEW
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={CYCLEA_MOTION.screenTransition}
      className="space-y-6"
    >
      <GlassCard className="p-6 sm:p-7 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <IconBadge size="md" tone="glacier">
              <BookOpen className="h-5 w-5 opacity-100" aria-hidden="true" />
            </IconBadge>
            <div>
              <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
                Bibliothèque éducative CYCLEA
              </p>
              <h1 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#20212B] dark:text-[#F8F7FC]">
                Comprendre votre santé menstruelle
              </h1>
            </div>
          </div>

          {/* Real Progress Summary */}
          <div className="min-w-[200px] space-y-1.5">
            <div className="flex justify-between text-xs font-semibold tabular-nums text-[#20212B] dark:text-[#F8F7FC]">
              <span>
                {loading
                  ? 'Chargement…'
                  : `${stats.completedCount} / ${CYCLEA_LESSONS.length} lues`}
              </span>
              <span>{stats.pct}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#DCE2EC]/75 dark:bg-[#1B1E36] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#83B9E0] via-[#D9C9F0] to-[#EBA8D1] transition-all duration-300"
                style={{ width: `${stats.pct}%` }}
              />
            </div>
            <p className="text-[11px] text-[#4C5066] dark:text-[#DCE2EC] tabular-nums">
              {stats.favoritesCount} favorite{stats.favoritesCount > 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {/* Search & Interactive Category Filters */}
        <div className="space-y-3">
          <div className="relative flex items-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl bg-[#F8F7FC]/72 dark:bg-[#111322]/48 backdrop-blur-md border border-[#FFFFFF]/88 dark:border-[#F8F7FC]/24"
            />
            <Search
              className="pointer-events-none relative z-10 ml-3.5 h-4 w-4 shrink-0 opacity-100 text-[#20212B] dark:text-[#B9DDF2]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un sujet (douleur, sommeil, cycle, flux…)"
              aria-label="Rechercher dans les leçons"
              className="relative z-10 w-full min-h-[46px] rounded-2xl bg-transparent pl-3 pr-4 text-sm text-[#20212B] dark:text-[#F8F7FC] placeholder:text-[#4C5066]/70 dark:placeholder:text-[#DCE2EC]/55 focus:outline-none focus:ring-2 focus:ring-[#83B9E0]/75"
            />
          </div>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Catégories de leçons">
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`min-h-[38px] px-3.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#B9DDF2] via-[#D9C9F0] to-[#F2C6DE] border-[#FFFFFF] text-[#20212B] shadow-sm'
                      : 'bg-[#F8F7FC]/55 dark:bg-[#1B1E36]/60 border-[#FFFFFF]/80 dark:border-[#F8F7FC]/20 text-[#20212B] dark:text-[#F8F7FC]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-2xl border border-[#6B3354] dark:border-[#EBA8D1] bg-[#FAECF4] dark:bg-[#1B1E36] p-3 text-xs font-semibold text-[#6B3354] dark:text-[#F2C6DE]"
          >
            <AlertCircle className="h-4 w-4 opacity-100" />
            <span>{errorMsg}</span>
          </div>
        )}
      </GlassCard>

      {/* Lesson Cards Grid */}
      {filteredLessons.length === 0 ? (
        <GlassCard className="p-8 text-center space-y-3">
          <p className="font-secondary text-lg font-semibold text-[#20212B] dark:text-[#F8F7FC]">
            Aucune leçon trouvée
          </p>
          <p className="text-sm text-[#4C5066] dark:text-[#DCE2EC]">
            Essayez un autre mot-clé ou réinitialisez le filtre de catégorie.
          </p>
          <div className="flex justify-center">
            <GlassButton
              variant="secondary"
              onClick={() => {
                setCategory('all');
                setQuery('');
              }}
            >
              Afficher toutes les leçons
            </GlassButton>
          </div>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredLessons.map((lesson) => {
            const prog = progressMap[lesson.id];
            const isFav = Boolean(prog?.favorite);
            const isCompleted = Boolean(prog?.completed);

            return (
              <GlassCard key={lesson.id} className="p-6 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  {/* Quiet unboxed metadata line */}
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
                      {lesson.categoryLabel} · {lesson.readMinutes} min
                      {lesson.hasVideo ? ' · Vidéo' : ''}
                      {isCompleted ? ' · Terminée' : ''}
                    </p>

                    <button
                      type="button"
                      onClick={() => updateProgress(lesson.id, { favorite: !isFav })}
                      aria-label={
                        isFav
                          ? `Retirer ${lesson.title} des favoris`
                          : `Ajouter ${lesson.title} aux favoris`
                      }
                      aria-pressed={isFav}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                        isFav
                          ? 'bg-[#FAECF4] border-[#EBA8D1] text-[#20212B]'
                          : 'bg-[#EAF4FC] border-[#B9DDF2] text-[#20212B]'
                      }`}
                    >
                      <Bookmark
                        className="h-4 w-4 opacity-100"
                        fill={isFav ? '#EBA8D1' : 'none'}
                      />
                    </button>
                  </div>

                  <h2 className="font-secondary text-xl font-semibold text-[#20212B] dark:text-[#F8F7FC] leading-snug">
                    {lesson.title}
                  </h2>

                  <p className="text-sm leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
                    {lesson.subtitle}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between gap-3">
                  <GlassButton
                    fullWidth
                    variant={isCompleted ? 'secondary' : 'primary'}
                    onClick={() => openLesson(lesson)}
                    icon={
                      lesson.hasVideo ? (
                        <PlayCircle className="h-4 w-4" />
                      ) : (
                        <BookOpen className="h-4 w-4" />
                      )
                    }
                  >
                    {lesson.hasVideo ? 'Lire & voir le module' : 'Lire la fiche'}
                  </GlassButton>
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
