import { ExamSet, SbtQuestion } from '../../types';
import { SBT_CH4_QUESTIONS } from './sbtCh4';
import { SBT_CH5_QUESTIONS } from './sbtCh5';
import { SBT_CH6A_QUESTIONS } from './sbtCh6a';
import { SBT_CH6B_QUESTIONS } from './sbtCh6b';
import { SBT_CH7_QUESTIONS } from './sbtCh7';
import { SBT_CH8_QUESTIONS } from './sbtCh8';
import { SBT_PROBLEM_KEY, SBT_SECTIONS } from '../sbtChecklist';

export const SBT_CH6_QUESTIONS: SbtQuestion[] = [
  ...SBT_CH6A_QUESTIONS,
  ...SBT_CH6B_QUESTIONS,
];

export const SBT_ALL_QUESTIONS: SbtQuestion[] = [
  ...SBT_CH4_QUESTIONS,
  ...SBT_CH5_QUESTIONS,
  ...SBT_CH6_QUESTIONS,
  ...SBT_CH7_QUESTIONS,
  ...SBT_CH8_QUESTIONS,
];

export const SBT_QUESTIONS_BY_KEY: Record<string, SbtQuestion> = Object.fromEntries(
  SBT_ALL_QUESTIONS.map((q) => [q.sbtKey, q])
);

export const SBT_CHAPTER_EXAMS: ExamSet[] = [
  {
    id: 'sbt-ch4',
    code: 'SBT CH.4',
    title: 'SBT A1 — Chương 4: Khí lý tưởng & Động học phân tử',
    subtitle: `${SBT_CH4_QUESTIONS.length} câu SBT đã ra thi • Đủ đáp án chuẩn sách + hình gốc`,
    durationMinutes: 60,
    language: 'vi',
    sourceNote: 'Sách Bài Tập Vật Lý Đại Cương A1 HCMUT — Chương 4 (lọc từ 27 đề thi)',
    questions: SBT_CH4_QUESTIONS,
  },
  {
    id: 'sbt-ch5',
    code: 'SBT CH.5',
    title: 'SBT A1 — Chương 5: Nguyên lý Nhiệt động lực học',
    subtitle: `${SBT_CH5_QUESTIONS.length} câu SBT đã ra thi • Nguyên lý I, II, Entropy, Máy nhiệt`,
    durationMinutes: 70,
    language: 'vi',
    sourceNote: 'Sách Bài Tập Vật Lý Đại Cương A1 HCMUT — Chương 5 (lọc từ 27 đề thi)',
    questions: SBT_CH5_QUESTIONS,
  },
  {
    id: 'sbt-ch6',
    code: 'SBT CH.6',
    title: 'SBT A1 — Chương 6: Điện trường tĩnh',
    subtitle: `${SBT_CH6_QUESTIONS.length} câu SBT đã ra thi • Coulomb, Gauss, Điện thế & Năng lượng`,
    durationMinutes: 105,
    language: 'vi',
    sourceNote: 'Sách Bài Tập Vật Lý Đại Cương A1 HCMUT — Chương 6 (lọc từ 27 đề thi)',
    questions: SBT_CH6_QUESTIONS,
  },
  {
    id: 'sbt-ch7',
    code: 'SBT CH.7',
    title: 'SBT A1 — Chương 7: Vật dẫn & Điện môi (chỉ lý thuyết)',
    subtitle: `${SBT_CH7_QUESTIONS.length} câu lý thuyết đã ra thi • Giảm tải bài tập & hiệu ứng Hall`,
    durationMinutes: 20,
    language: 'vi',
    sourceNote: 'Sách Bài Tập Vật Lý Đại Cương A1 HCMUT — Chương 7 (lọc từ 27 đề thi)',
    questions: SBT_CH7_QUESTIONS,
  },
  {
    id: 'sbt-ch8',
    code: 'SBT CH.8',
    title: 'SBT A1 — Chương 8: Từ trường tĩnh',
    subtitle: `${SBT_CH8_QUESTIONS.length} câu SBT đã ra thi • Biot-Savart, Ampère, Lorentz`,
    durationMinutes: 65,
    language: 'vi',
    sourceNote: 'Sách Bài Tập Vật Lý Đại Cương A1 HCMUT — Chương 8 (lọc từ 27 đề thi)',
    questions: SBT_CH8_QUESTIONS,
  },
];

export function getSbtQuestionsForSection(sectionId: string): SbtQuestion[] {
  const sec = SBT_SECTIONS.find((s) => s.id === sectionId);
  if (!sec) return [];
  return sec.problems
    .map((num) => SBT_QUESTIONS_BY_KEY[SBT_PROBLEM_KEY(sec.chapter, num)])
    .filter((q): q is SbtQuestion => Boolean(q));
}
