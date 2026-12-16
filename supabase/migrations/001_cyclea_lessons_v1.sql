-- =============================================================================
-- CYCLEA — ÉCRAN LEÇONS V1 : SCHÉMA SUPABASE (PostgreSQL + RLS)
-- Migration additive uniquement : ne supprime ni n'écrase aucune table existante.
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "unaccent";

-- 1. Catégories dynamiques de leçons
CREATE TABLE IF NOT EXISTS public.lesson_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_lesson_categories_order
  ON public.lesson_categories (display_order ASC, name ASC);

-- 2. Leçons éditoriales (aucun contenu en dur dans l'application mobile)
CREATE TABLE IF NOT EXISTS public.lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  category_id UUID NOT NULL REFERENCES public.lesson_categories(id) ON DELETE RESTRICT,
  title TEXT NOT NULL,
  short_description TEXT NOT NULL,
  introduction TEXT NOT NULL,
  sections JSONB NOT NULL DEFAULT '[]'::jsonb,
  scientific_notes TEXT NOT NULL DEFAULT '',
  key_takeaways JSONB NOT NULL DEFAULT '[]'::jsonb,
  when_to_consult TEXT,
  reading_minutes INTEGER NOT NULL CHECK (reading_minutes >= 1 AND reading_minutes <= 60),
  editorial_status TEXT NOT NULL DEFAULT 'draft'
    CHECK (editorial_status IN ('draft', 'in_review', 'approved', 'published', 'archived')),
  editorial_version INTEGER NOT NULL DEFAULT 1,
  verified_at DATE,
  published_at TIMESTAMPTZ,
  -- Champs médias futurs (masqués tant qu'aucun véritable média n'est renseigné)
  audio_url TEXT,
  video_url TEXT,
  transcript TEXT,
  media_duration_sec INTEGER CHECK (media_duration_sec IS NULL OR media_duration_sec > 0),
  search_vector TSVECTOR GENERATED ALWAYS AS (
    to_tsvector(
      'french',
      unaccent(coalesce(title, '') || ' ' || coalesce(short_description, '') || ' ' || coalesce(introduction, ''))
    )
  ) STORED,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_lessons_category_status
  ON public.lessons (category_id, editorial_status, published_at DESC);

CREATE INDEX IF NOT EXISTS idx_lessons_search_gin
  ON public.lessons USING GIN (search_vector);

-- 3. Sources scientifiques indépendantes du texte des leçons
CREATE TABLE IF NOT EXISTS public.lesson_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  source_title TEXT NOT NULL,
  organization TEXT NOT NULL,
  author TEXT NOT NULL DEFAULT '',
  publication_date TEXT NOT NULL DEFAULT '',
  source_url TEXT NOT NULL CHECK (source_url ~ '^https://'),
  source_type TEXT NOT NULL DEFAULT 'guideline'
    CHECK (source_type IN ('who', 'nhs', 'acog', 'cdc', 'owh', 'medlineplus', 'pubmed', 'guideline')),
  accessed_at DATE NOT NULL DEFAULT CURRENT_DATE,
  verification_status TEXT NOT NULL DEFAULT 'pending'
    CHECK (verification_status IN ('pending', 'verified', 'broken', 'replaced')),
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_lesson_sources_lesson
  ON public.lesson_sources (lesson_id, display_order ASC);

-- 4. Favoris privés par utilisatrice
CREATE TABLE IF NOT EXISTS public.lesson_favorites (
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, lesson_id)
);

CREATE INDEX IF NOT EXISTS idx_lesson_favorites_user
  ON public.lesson_favorites (user_id, created_at DESC);

-- 5. Progression privée par utilisatrice
CREATE TABLE IF NOT EXISTS public.lesson_progress (
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  progress_percent INTEGER NOT NULL DEFAULT 0 CHECK (progress_percent >= 0 AND progress_percent <= 100),
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  last_opened_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  PRIMARY KEY (user_id, lesson_id)
);

CREATE INDEX IF NOT EXISTS idx_lesson_progress_user
  ON public.lesson_progress (user_id, last_opened_at DESC);

-- 6. Validation éditoriale et historique des révisions
CREATE TABLE IF NOT EXISTS public.lesson_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  reviewer_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  editorial_version INTEGER NOT NULL,
  decision TEXT NOT NULL CHECK (decision IN ('submitted', 'approved', 'published', 'changes_requested', 'unpublished', 'archived')),
  notes TEXT NOT NULL DEFAULT '',
  reviewed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_lesson_reviews_lesson
  ON public.lesson_reviews (lesson_id, reviewed_at DESC);

-- Contrainte métier : empêcher la publication d'une leçon sans au moins une source vérifiée
CREATE OR REPLACE FUNCTION public.enforce_lesson_verified_sources()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.editorial_status = 'published' THEN
    IF NEW.verified_at IS NULL THEN
      RAISE EXCEPTION 'Une leçon publiée doit avoir une date de vérification éditoriale.';
    END IF;
    IF NOT EXISTS (
      SELECT 1 FROM public.lesson_sources
      WHERE lesson_id = NEW.id AND verification_status = 'verified'
    ) THEN
      RAISE EXCEPTION 'Impossible de publier une leçon sans source scientifique vérifiée.';
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_enforce_lesson_verified_sources ON public.lessons;
CREATE TRIGGER trg_enforce_lesson_verified_sources
  BEFORE INSERT OR UPDATE OF editorial_status ON public.lessons
  FOR EACH ROW
  EXECUTE FUNCTION public.enforce_lesson_verified_sources();

-- =============================================================================
-- ROW LEVEL SECURITY (RLS)
-- =============================================================================

ALTER TABLE public.lesson_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_reviews ENABLE ROW LEVEL SECURITY;

-- Helper vérifiant le rôle administrateur éditorial dans le JWT / profil
CREATE OR REPLACE FUNCTION public.is_cyclea_editorial_admin()
RETURNS BOOLEAN AS $$
  SELECT COALESCE(
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'editorial_admin',
    FALSE
  );
$$ LANGUAGE sql STABLE;

-- Catégories : lecture publique, écriture admin uniquement
DROP POLICY IF EXISTS "lesson_categories_read" ON public.lesson_categories;
CREATE POLICY "lesson_categories_read" ON public.lesson_categories
  FOR SELECT USING (TRUE);

DROP POLICY IF EXISTS "lesson_categories_admin_write" ON public.lesson_categories;
CREATE POLICY "lesson_categories_admin_write" ON public.lesson_categories
  FOR ALL USING (public.is_cyclea_editorial_admin())
  WITH CHECK (public.is_cyclea_editorial_admin());

-- Leçons : uniquement les leçons publiées pour les utilisatrices ; tout pour editorial_admin
DROP POLICY IF EXISTS "lessons_read_published" ON public.lessons;
CREATE POLICY "lessons_read_published" ON public.lessons
  FOR SELECT USING (editorial_status = 'published' OR public.is_cyclea_editorial_admin());

DROP POLICY IF EXISTS "lessons_admin_write" ON public.lessons;
CREATE POLICY "lessons_admin_write" ON public.lessons
  FOR ALL USING (public.is_cyclea_editorial_admin())
  WITH CHECK (public.is_cyclea_editorial_admin());

-- Sources scientifiques : visibles pour les leçons publiées ou admins
DROP POLICY IF EXISTS "lesson_sources_read" ON public.lesson_sources;
CREATE POLICY "lesson_sources_read" ON public.lesson_sources
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.lessons l
      WHERE l.id = lesson_id AND (l.editorial_status = 'published' OR public.is_cyclea_editorial_admin())
    )
  );

DROP POLICY IF EXISTS "lesson_sources_admin_write" ON public.lesson_sources;
CREATE POLICY "lesson_sources_admin_write" ON public.lesson_sources
  FOR ALL USING (public.is_cyclea_editorial_admin())
  WITH CHECK (public.is_cyclea_editorial_admin());

-- Favoris : strictement privés par auth.uid()
DROP POLICY IF EXISTS "lesson_favorites_owner" ON public.lesson_favorites;
CREATE POLICY "lesson_favorites_owner" ON public.lesson_favorites
  FOR ALL USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Progression : strictement privée par auth.uid()
DROP POLICY IF EXISTS "lesson_progress_owner" ON public.lesson_progress;
CREATE POLICY "lesson_progress_owner" ON public.lesson_progress
  FOR ALL USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Historique de validation éditoriale : admins uniquement
DROP POLICY IF EXISTS "lesson_reviews_admin_only" ON public.lesson_reviews;
CREATE POLICY "lesson_reviews_admin_only" ON public.lesson_reviews
  FOR ALL USING (public.is_cyclea_editorial_admin())
  WITH CHECK (public.is_cyclea_editorial_admin());
