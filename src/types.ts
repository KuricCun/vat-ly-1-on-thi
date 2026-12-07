export type TopicId = 'thermo' | 'electrostatics' | 'magnetism';

export type NavTab = 'dashboard' | 'formulas' | 'exams' | 'studyhub' | 'flashcards' | 'calculator';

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
  subtopic: string;
  title: string;
  latex: string;
  variables: string[];
  tip?: string;
  frequency?: 'high' | 'medium';
}

export interface TheoryTrap {
  id: string;
  topic: TopicId;
  statement: string;
  truth: string;
  examRef: string;
}

export interface Question {
  id: string;
  number: number;
  topic: TopicId;
  lo?: string;
  text: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  diagramKey?: 'hk251-q5' | 'hk241-q29' | 'hk221-q12' | 'hk221-q25' | 'stirling';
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
}
