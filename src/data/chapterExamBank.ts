import { ChapterBankItem, ExamSet, Question } from '../types';
import { OFFICIAL_FINAL_EXAMS } from './exams';
import { SBT_ALL_QUESTIONS } from './sbt';
import { SBT_EXAM_MATCH_BY_KEY } from './sbtExamMatches';

const CHAPTERS: readonly (4 | 5 | 6 | 7 | 8)[] = [4, 5, 6, 7, 8];

/**
 * Các câu thuộc phần giảm tải chương trình (Chương Nhiệt giảm tải máy bơm nhiệt;
 * Chương 7 chỉ ôn lý thuyết — giảm tải bài tập tính toán & hiệu ứng Hall).
 */
const SYLLABUS_EXCLUDED_OFFICIAL_IDS = new Set<string>([
  // Chương 5 — Máy bơm nhiệt (giảm tải)
  'hk251-7',
  'hk232-2231-12',
  'hk212-1001-10',
  // Chương 7 — Bài tập tính toán (chỉ giữ câu lý thuyết)
  'hk251-21',
  'hk241-21',
  'hk241-23',
  'hk241-24',
  'hk241-25',
  'hk241-27',
  'hk232-2231-18',
  'hk232-2231-19',
  'hk232-2231-24',
  'hk232-2231-25',
  'hk232-2231-36',
  'hk212-1001-31',
  'hk212-1001-32',
  'oisp-extra-20',
  'oisp-extra-22',
  'oisp-extra-23',
]);

/**
 * Phân loại chính xác Chương 4–8 cho các câu hỏi trong các bộ đề cũ
 * (exam01.ts, exam02.ts, exam03.ts, examEn.ts) chưa gắn trường `chapter`.
 */
const LEGACY_QUESTION_CHAPTER: Record<string, 4 | 5 | 6 | 7 | 8> = {
  // HK251 (exam01.ts)
  'hk251-1': 4,
  'hk251-2': 4,
  'hk251-3': 5,
  'hk251-4': 5,
  'hk251-5': 5,
  'hk251-6': 5,
  'hk251-7': 5,
  'hk251-8': 5,
  'hk251-9': 5,
  'hk251-10': 5,
  'hk251-11': 5,
  'hk251-12': 5,
  'hk251-13': 5,
  'hk251-14': 4,
  'hk251-15': 6,
  'hk251-16': 6,
  'hk251-17': 6,
  'hk251-18': 6,
  'hk251-19': 6,
  'hk251-20': 6,
  'hk251-21': 7,
  'hk251-22': 6,
  'hk251-23': 6,
  'hk251-24': 6,
  'hk251-25': 6,
  'hk251-26': 6,
  'hk251-27': 6,
  'hk251-28': 8,
  'hk251-29': 8,
  'hk251-30': 8,
  'hk251-31': 8,
  'hk251-32': 8,
  'hk251-33': 8,
  'hk251-34': 8,
  'hk251-35': 8,
  'hk251-36': 8,
  'hk251-37': 8,
  'hk251-38': 8,
  'hk251-39': 8,
  'hk251-40': 8,

  // HK241 (exam02.ts)
  'hk241-1': 4,
  'hk241-2': 4,
  'hk241-3': 5,
  'hk241-4': 5,
  'hk241-5': 5,
  'hk241-6': 5,
  'hk241-7': 5,
  'hk241-8': 5,
  'hk241-9': 5,
  'hk241-10': 5,
  'hk241-11': 5,
  'hk241-12': 5,
  'hk241-13': 5,
  'hk241-14': 5,
  'hk241-15': 6,
  'hk241-16': 6,
  'hk241-17': 6,
  'hk241-18': 6,
  'hk241-19': 6,
  'hk241-20': 6,
  'hk241-21': 7,
  'hk241-22': 6,
  'hk241-23': 7,
  'hk241-24': 7,
  'hk241-25': 7,
  'hk241-26': 6,
  'hk241-27': 7,
  'hk241-28': 8,
  'hk241-29': 8,
  'hk241-30': 8,
  'hk241-31': 8,
  'hk241-32': 8,
  'hk241-33': 8,
  'hk241-34': 8,
  'hk241-35': 8,
  'hk241-36': 8,
  'hk241-37': 8,
  'hk241-38': 8,
  'hk241-39': 8,
  'hk241-40': 8,

  // Tinh Hoa HK221–HK191 (exam03.ts)
  'cur-1': 4,
  'cur-2': 5,
  'cur-3': 5,
  'cur-4': 5,
  'cur-5': 5,
  'cur-6': 5,
  'cur-7': 6,
  'cur-8': 7,
  'cur-9': 6,
  'cur-10': 6,
  'cur-11': 7,
  'cur-12': 6,
  'cur-13': 7,
  'cur-14': 8,
  'cur-15': 8,
  'cur-16': 8,
  'cur-17': 8,
  'cur-18': 8,
  'cur-19': 8,
  'cur-20': 8,

  // Physics A1 English (examEn.ts)
  'en-1': 5,
  'en-2': 5,
  'en-3': 5,
  'en-4': 5,
  'en-5': 5,
  'en-6': 5,
  'en-7': 6,
  'en-8': 6,
  'en-9': 6,
  'en-10': 7,
  'en-11': 6,
  'en-12': 8,
  'en-13': 8,
  'en-14': 8,
  'en-15': 8,
};

function resolveQuestionChapter(q: Question): 4 | 5 | 6 | 7 | 8 {
  if (q.chapter) return q.chapter;
  const mapped = LEGACY_QUESTION_CHAPTER[q.id];
  if (mapped) return mapped;
  if (q.topic === 'thermo') return 5;
  if (q.topic === 'electrostatics') return 6;
  return 8;
}

function normalizeTextForFingerprint(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/^\([^)]+\)\s*/, '')
    .replace(/\\text\{constant\}/g, 'const')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\$|\\left|\\right/g, '')
    .replace(/[^a-z0-9à-ỹ]+/g, '');
}

function questionFingerprint(q: Question): string {
  const stem = normalizeTextForFingerprint(q.text);
  const opts = [...q.options].map(normalizeTextForFingerprint).sort().join('|');
  return `${stem}::${opts}`;
}

function extractSourceTags(examId: string, q: Question): string[] {
  if (examId === 'hk251') return ['HK251'];
  if (examId === 'hk241') return ['HK241'];
  if (examId === 'hk232-2231') return ['HK232 (2231)'];
  if (examId === 'hk212-1001') return ['HK212 (1001)'];
  if (examId === 'physics-a1-en') return ['Physics A1 (EN)'];
  if (examId === 'curated-hk221-191') {
    const match = q.text.match(/^\((HK[^)]+)\)/);
    return match ? [match[1]] : ['HK221–191'];
  }
  if (q.examSource) {
    return q.examSource
      .split('/')
      .map((part) => part.trim().replace(/^HK(\d{3})-(\d{4})$/, 'HK$1 ($2)'))
      .filter(Boolean);
  }
  return [examId.toUpperCase()];
}

function formatMergedSourceLabel(tags: string[]): string {
  const unique = Array.from(new Set(tags));
  return `Đề ${unique.join(' & ')}`;
}

interface OfficialGroup {
  item: ChapterBankItem;
  sourceTags: string[];
}

const officialByFingerprint = new Map<string, OfficialGroup>();
const orderedOfficialGroups: OfficialGroup[] = [];

for (const exam of OFFICIAL_FINAL_EXAMS) {
  for (const q of exam.questions) {
    if (SYLLABUS_EXCLUDED_OFFICIAL_IDS.has(q.id)) continue;
    const fp = questionFingerprint(q);
    const tags = extractSourceTags(exam.id, q);
    const existing = officialByFingerprint.get(fp);

    if (existing) {
      for (const t of tags) {
        if (!existing.sourceTags.includes(t)) {
          existing.sourceTags.push(t);
        }
      }
      const mergedLabel = formatMergedSourceLabel(existing.sourceTags);
      existing.item.sourceLabel = mergedLabel;
      existing.item.question = {
        ...existing.item.question,
        examSource: mergedLabel,
        imageUrl: existing.item.question.imageUrl ?? q.imageUrl,
        diagramKey: existing.item.question.diagramKey ?? q.diagramKey,
      };
    } else {
      const chapter = resolveQuestionChapter(q);
      const sourceLabel = formatMergedSourceLabel(tags);
      const group: OfficialGroup = {
        sourceTags: [...tags],
        item: {
          id: q.id,
          chapter,
          source: 'official-exam',
          sourceLabel,
          language: exam.language,
          question: {
            ...q,
            chapter,
            examSource: sourceLabel,
          },
        },
      };
      officialByFingerprint.set(fp, group);
      orderedOfficialGroups.push(group);
    }
  }
}

const OFFICIAL_BANK_ITEMS: ChapterBankItem[] = orderedOfficialGroups.map((g) => g.item);

const SBT_BANK_ITEMS: ChapterBankItem[] = SBT_ALL_QUESTIONS.map((q) => ({
  id: q.id,
  chapter: q.chapter,
  source: 'sbt',
  sourceLabel: 'SBT Vật Lý 1',
  language: 'vi',
  question: {
    ...q,
    chapter: q.chapter,
    examSource: 'SBT Vật Lý 1',
  },
  sbtMatch: SBT_EXAM_MATCH_BY_KEY[q.sbtKey],
}));

export const CHAPTER_BANK_ITEMS: ChapterBankItem[] = [
  ...OFFICIAL_BANK_ITEMS,
  ...SBT_BANK_ITEMS,
];

export const CHAPTER_BANK_BY_CHAPTER: Record<4 | 5 | 6 | 7 | 8, ChapterBankItem[]> = {
  4: CHAPTER_BANK_ITEMS.filter((it) => it.chapter === 4),
  5: CHAPTER_BANK_ITEMS.filter((it) => it.chapter === 5),
  6: CHAPTER_BANK_ITEMS.filter((it) => it.chapter === 6),
  7: CHAPTER_BANK_ITEMS.filter((it) => it.chapter === 7),
  8: CHAPTER_BANK_ITEMS.filter((it) => it.chapter === 8),
};

const CHAPTER_BANK_META: Record<4 | 5 | 6 | 7 | 8, { title: string; subtitle: string }> = {
  4: {
    title: 'Tổng ôn Chương 4: Khí lý tưởng & Động học phân tử',
    subtitle: 'Đề thi chính thức (HK251, HK241, OISP) + SBT đã ra thi',
  },
  5: {
    title: 'Tổng ôn Chương 5: Nguyên lý Nhiệt động lực học',
    subtitle: 'Nguyên lý I & II, Chu trình Carnot/Stirling, Máy lạnh & Entropy (giảm tải bơm nhiệt)',
  },
  6: {
    title: 'Tổng ôn Chương 6: Điện trường tĩnh & Định lý Gauss',
    subtitle: 'Coulomb, Thông lượng, Vật mang điện phân bố đều & Điện thế',
  },
  7: {
    title: 'Tổng ôn Chương 7: Vật dẫn, Tụ điện & Điện môi (chỉ lý thuyết)',
    subtitle: 'Chỉ ôn lý thuyết cân bằng tĩnh điện, tụ & điện môi (giảm tải bài tập & Hall)',
  },
  8: {
    title: 'Tổng ôn Chương 8: Từ trường & Cảm ứng điện từ',
    subtitle: 'Biot-Savart, Ampère, Lực Lorentz, Cyclotron & Suất điện động cảm ứng',
  },
};

export const CHAPTER_BANK_EXAMS: ExamSet[] = CHAPTERS.map((ch) => {
  const items = CHAPTER_BANK_BY_CHAPTER[ch];
  const officialCount = items.filter((it) => it.source === 'official-exam').length;
  const sbtCount = items.filter((it) => it.source === 'sbt').length;
  const meta = CHAPTER_BANK_META[ch];
  return {
    id: `bank-ch${ch}`,
    code: `ÔN CH.${ch}`,
    title: meta.title,
    subtitle: `${items.length} câu (${officialCount} đề thi thật + ${sbtCount} SBT ra thi) • ${meta.subtitle}`,
    durationMinutes: Math.max(30, Math.ceil(items.length * 1.5)),
    language: 'vi',
    sourceNote: 'Tổng hợp Đề thi Cuối kỳ HCMUT (Đại trà + OISP) & SBT đã ra thi (Ch. 4–8)',
    questions: items.map((it) => it.question),
  };
});

const rawOfficialTotal = OFFICIAL_FINAL_EXAMS.reduce((sum, e) => sum + e.questions.length, 0);

export const CHAPTER_BANK_STATS = {
  total: CHAPTER_BANK_ITEMS.length,
  officialCount: OFFICIAL_BANK_ITEMS.length,
  sbtCount: SBT_BANK_ITEMS.length,
  rawOfficialCount: rawOfficialTotal,
  dedupedMergedCount: rawOfficialTotal - OFFICIAL_BANK_ITEMS.length,
  byChapter: CHAPTERS.map((ch) => {
    const items = CHAPTER_BANK_BY_CHAPTER[ch];
    const officialCount = items.filter((it) => it.source === 'official-exam').length;
    const sbtCount = items.filter((it) => it.source === 'sbt').length;
    const viCount = items.filter((it) => it.language === 'vi').length;
    const enCount = items.filter((it) => it.language === 'en').length;
    return {
      chapter: ch,
      total: items.length,
      officialCount,
      sbtCount,
      viCount,
      enCount,
    };
  }),
};
