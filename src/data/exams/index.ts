import { ExamSet, Question } from '../../types';
import { EXAM_HK251 } from './exam01';
import { EXAM_HK241 } from './exam02';
import { EXAM_CURATED_VI } from './exam03';
import { EXAM_PHYSICS_A1_EN } from './examEn';
import { EXAM_BKEL_QUIZ } from './exam05Quiz';
import { EXAM_HK232_2231 } from './examHk232';
import { EXAM_HK212_1001 } from './examHk212';
import { EXAM_OISP_EXTRA } from './examOispExtra';

export { EXAM_HK232_2231, EXAM_HK212_1001, EXAM_OISP_EXTRA };

export const ALL_EXAMS: ExamSet[] = [
  EXAM_HK251,
  EXAM_HK241,
  EXAM_HK232_2231,
  EXAM_HK212_1001,
  EXAM_OISP_EXTRA,
  EXAM_CURATED_VI,
  EXAM_PHYSICS_A1_EN,
  EXAM_BKEL_QUIZ,
];

export const OFFICIAL_FINAL_EXAMS: ExamSet[] = [
  EXAM_HK251,
  EXAM_HK241,
  EXAM_HK232_2231,
  EXAM_HK212_1001,
  EXAM_OISP_EXTRA,
  EXAM_CURATED_VI,
  EXAM_PHYSICS_A1_EN,
];

export const ALL_QUESTIONS: Question[] = ALL_EXAMS.flatMap((exam) => exam.questions);
