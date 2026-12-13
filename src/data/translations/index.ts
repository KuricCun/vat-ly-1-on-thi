import { QuestionTranslation } from '../../types';
import { EXAMS_VI_TO_EN } from './examsViToEn';
import { EXAMS_EN_TO_VI } from './examsEnToVi';
import { THEORY_EXTRA_TRANS } from './theoryExtraTrans';
import { SBT_CH45_TO_EN } from './sbtCh45ToEn';
import { SBT_CH6_TO_EN } from './sbtCh6ToEn';
import { SBT_CH78_TO_EN } from './sbtCh78ToEn';

export const QUESTION_TRANSLATIONS: Record<string, QuestionTranslation> = {
  ...EXAMS_VI_TO_EN,
  ...EXAMS_EN_TO_VI,
  ...THEORY_EXTRA_TRANS,
  ...SBT_CH45_TO_EN,
  ...SBT_CH6_TO_EN,
  ...SBT_CH78_TO_EN,
};

export function getQuestionTranslation(questionId: string): QuestionTranslation | undefined {
  return QUESTION_TRANSLATIONS[questionId];
}
