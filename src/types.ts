export type TopicId = 'thermo' | 'electrostatics' | 'magnetism';

export type NavTab =
  | 'dashboard'
  | 'roadmap'
  | 'theory'
  | 'oisp'
  | 'formulas'
  | 'exams'
  | 'studyhub'
  | 'flashcards'
  | 'calculator';

export type RoadmapTier = 'tier1' | 'tier2' | 'tier3';

export interface RoadmapTask {
  id: string;
  title: string;
  detail: string;
  targetTab?: NavTab;
  sbtRef?: string;
  audience: 'all' | 'vi' | 'oisp';
}

export interface RoadmapDay {
  day: number;
  tier: RoadmapTier;
  title: string;
  goal: string;
  estHours: string;
  tasks: RoadmapTask[];
}

export interface SbtSection {
  id: string;
  chapter: 4 | 5 | 6 | 7 | 8;
  chapterTitle: string;
  topic: TopicId;
  subtopic: string;
  rawRangeText: string;
  problems: number[];
}

export interface DriveResource {
  id: string;
  category: 'sbt' | 'finals' | 'oisp' | 'slides';
  title: string;
  description: string;
  url: string;
  badge: string;
  isFolder?: boolean;
}

export interface OispKeyword {
  term: string;
  vi: string;
  symbol?: string;
  note?: string;
}

export interface OispTranslationItem {
  id: string;
  topic: TopicId;
  source: string;
  enText: string;
  keywords: OispKeyword[];
  viTranslation: string;
  given: string[];
  find: string;
  keyFormulaLatex: string;
}

export interface OispGlossaryEntry {
  id: string;
  topic: TopicId;
  en: string;
  vi: string;
  symbol?: string;
  trap?: string;
}

export interface OispConfusablePair {
  id: string;
  leftEn: string;
  leftVi: string;
  rightEn: string;
  rightVi: string;
  examTrapNote: string;
}

export interface ConstantItem {
  symbol: string;
  name: string;
  valueLatex: string;
  unit: string;
  note?: string;
}

export interface FormulaItem {
  id: string;
  topic: TopicId;
  chapter: 4 | 5 | 6 | 7 | 8;
  subtopic: string;
  title: string;
  latex: string;
  variables: string[];
  tip?: string;
  frequency?: 'high' | 'medium';
  examRefs: string[];
}

export interface TheoryTrap {
  id: string;
  topic: TopicId;
  statement: string;
  truth: string;
  examRef: string;
}

export type TheoryRepeatTier = 'very-high' | 'high' | 'tested';

export interface TheoryQuestionItem {
  id: string;
  chapter: 4 | 5 | 6 | 7 | 8;
  topic: TopicId;
  repeatTier: TheoryRepeatTier;
  examRefs: string[];
  language: 'vi' | 'en';
  sourceLabel: string;
  question: Question;
}

export interface Question {
  id: string;
  number: number;
  topic: TopicId;
  chapter?: 4 | 5 | 6 | 7 | 8;
  examSource?: string;
  lo?: string;
  text: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  diagramKey?: 'hk251-q5' | 'hk241-q29' | 'hk221-q12' | 'hk221-q25' | 'stirling';
  imageUrl?: string;
  sbtKey?: string;
  figureCaption?: string;
}

export interface SbtQuestion extends Question {
  sbtKey: string;
  chapter: 4 | 5 | 6 | 7 | 8;
  figureRef?: string;
  sourcePdfPage?: number;
}

export type ExamMatchLevel = 'exact' | 'pattern';
export type ExamFrequency = 'very-high' | 'high' | 'medium';

export interface SbtExamMatch {
  sbtKey: string;
  level: ExamMatchLevel;
  patternTag: string;
  examRefs: string[];
  officialSnippet?: string;
  frequency: ExamFrequency;
}

export type ChapterBankSource = 'official-exam' | 'sbt';

export interface ChapterBankItem {
  id: string;
  chapter: 4 | 5 | 6 | 7 | 8;
  source: ChapterBankSource;
  sourceLabel: string;
  language: 'vi' | 'en';
  question: Question;
  sbtMatch?: SbtExamMatch;
}

export interface ExamSet {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  language: 'vi' | 'en';
  sourceNote: string;
  questions: Question[];
}

export interface Flashcard {
  id: string;
  topic: TopicId;
  front: string;
  back: string;
  formula?: string;
}

export interface ExamAttempt {
  id: string;
  examId: string;
  examTitle: string;
  dateIso: string;
  score10: number;
  correctCount: number;
  totalCount: number;
  durationSeconds: number;
  byTopic: Record<TopicId, { correct: number; total: number }>;
}

export interface UserProgress {
  examAttempts: ExamAttempt[];
  wrongQuestionIds: string[];
  bookmarkedQuestionIds: string[];
  masteredFlashcardIds: string[];
  examDateIso: string;
  completedRoadmapIds: string[];
  completedSbtIds: string[];
  oispBestQuizScore: number;
}

export interface QuestionTranslation {
  /** Language of the translated text ('en' when original is VI, 'vi' when original is EN) */
  lang: 'vi' | 'en';
  text: string;
  options: [string, string, string, string];
}
