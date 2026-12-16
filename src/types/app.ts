import type {
  DailyLogInput,
  MadovaMemoryCategory,
  MadovaPreferencesInput,
  SupportTicketInput,
} from '../shared/validation';

export type MainTabId = 'ce_mois' | 'madova' | 'lecon' | 'parametres';

export interface DailyLogEntry extends DailyLogInput {
  updatedAt: string;
}

export interface CycleHistoryRecord {
  id: string;
  startDate: string;
  endDate: string | null;
  periodLengthDays: number | null;
  cycleLengthDays: number | null;
  source: 'cycle_history' | 'daily_logs';
  notes?: string;
}

export interface MadovaMessage {
  id: string;
  role: 'user' | 'madova';
  content: string;
  createdAt: string;
  contextUsed?: string[];
  feedback?: 'up' | 'down' | null;
  aborted?: boolean;
}

export interface MadovaThread {
  id: string;
  userId?: string;
  title: string;
  archived?: boolean;
  createdAt: string;
  updatedAt: string;
  messages: MadovaMessage[];
}

export interface MadovaMemoryItem {
  id: string;
  userId: string;
  category: MadovaMemoryCategory;
  label: string;
  value: string;
  source: 'user' | 'madova_learned';
  createdAt: string;
  updatedAt: string;
}

export interface MadovaStateResponse {
  preferences: MadovaPreferencesInput;
  threads: MadovaThread[];
  memories: MadovaMemoryItem[];
}

export interface LessonProgressEntry {
  lessonId: string;
  favorite: boolean;
  completed: boolean;
  watchedSeconds: number;
  lastOpenedAt: string;
}

export interface SupportTicketRecord extends SupportTicketInput {
  id: string;
  reference: string;
  createdAt: string;
  status: 'received';
}

export interface LessonVideoChapter {
  id: string;
  title: string;
  startSec: number;
  durationSec: number;
  visualFocus: 'follicular' | 'ovulatory' | 'luteal' | 'menstrual' | 'breath' | 'sleep';
  caption: string;
}

export interface LessonArticleSection {
  heading: string;
  body: string;
}

export interface LessonItem {
  id: string;
  category: string;
  categorySlug?: string;
  categoryLabel: string;
  title: string;
  subtitle: string;
  readMinutes: number;
  hasVideo: boolean;
  videoDurationSec: number;
  keyPoints: string[];
  sections: LessonArticleSection[];
  chapters: LessonVideoChapter[];
  scientificNotes?: string;
  whenToConsult?: string | null;
  sourceKeys?: string[];
}

export type LessonEditorialStatus =
  | 'draft'
  | 'in_review'
  | 'approved'
  | 'published'
  | 'archived';

export type LessonSourceVerificationStatus =
  | 'pending'
  | 'verified'
  | 'broken'
  | 'replaced';

export interface LessonCategoryRecord {
  id: string;
  slug: string;
  name: string;
  description: string;
  displayOrder: number;
  publishedCount?: number;
}

export interface LessonSourceRecord {
  id: string;
  lessonId: string;
  sourceTitle: string;
  organization: string;
  author: string;
  publicationDate: string;
  sourceUrl: string;
  sourceType: 'who' | 'nhs' | 'acog' | 'cdc' | 'owh' | 'medlineplus' | 'pubmed' | 'guideline';
  accessedAt: string;
  verificationStatus: LessonSourceVerificationStatus;
  displayOrder: number;
}

export interface LessonSummaryItem {
  id: string;
  slug: string;
  categoryId: string;
  categorySlug: string;
  categoryName: string;
  title: string;
  shortDescription: string;
  readingMinutes: number;
  editorialStatus: LessonEditorialStatus;
  editorialVersion: number;
  verifiedAt: string | null;
  publishedAt: string | null;
}

export interface LessonFullRecord extends LessonSummaryItem {
  introduction: string;
  sections: LessonArticleSection[];
  scientificNotes: string;
  keyTakeaways: string[];
  whenToConsult: string | null;
  audioUrl: string | null;
  videoUrl: string | null;
  transcript: string | null;
  mediaDurationSec: number | null;
  sources: LessonSourceRecord[];
  similarLessons?: LessonSummaryItem[];
}

export interface LessonListResponse {
  items: LessonSummaryItem[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  totalPublished: number;
}

export interface LessonReviewRecord {
  id: string;
  lessonId: string;
  reviewerEmail: string;
  editorialVersion: number;
  decision:
    | 'submitted'
    | 'approved'
    | 'published'
    | 'changes_requested'
    | 'unpublished'
    | 'archived';
  notes: string;
  reviewedAt: string;
}

