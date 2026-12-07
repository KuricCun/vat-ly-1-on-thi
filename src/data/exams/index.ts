import { ExamSet, Question } from '../../types';
import { EXAM_HK251 } from './exam01';
import { EXAM_HK241 } from './exam02';
import { EXAM_CURATED_VI } from './exam03';
import { EXAM_PHYSICS_A1_EN } from './examEn';
import { EXAM_BKEL_QUIZ } from './exam05Quiz';

export const ALL_EXAMS: ExamSet[] = [
  EXAM_HK251,
  EXAM_HK241,
  EXAM_CURATED_VI,
  EXAM_BKEL_QUIZ,
  EXAM_PHYSICS_A1_EN,
];

export const ALL_QUESTIONS: Question[] = ALL_EXAMS.flatMap((exam) => exam.questions);
