import {
  ChapterBankItem,
  ExamSet,
  Question,
  TheoryQuestionItem,
  TheoryRepeatTier,
} from '../types';
import { CHAPTER_BANK_ITEMS } from './chapterExamBank';
import { THEORY_EXTRA_ITEMS } from './theoryExtra';

const CHAPTERS: readonly (4 | 5 | 6 | 7 | 8)[] = [4, 5, 6, 7, 8];

/**
 * Danh sách whitelist các câu hỏi lý thuyết thuần túy (không tính toán số liệu)
 * trong `CHAPTER_BANK_ITEMS` (Đề thi chính thức & SBT Vật lý 1 đã đối chiếu đề thi).
 */
const WHITELIST_CB_IDS: ReadonlySet<string> = new Set([
  // === Official Exam pure-theory items ===
  // Ch. 4
  'hk251-14',
  'hk232-2231-9',
  'oisp-extra-1',
  // Ch. 5
  'hk251-4',
  'hk241-6',
  'hk241-9',
  'hk232-2231-1',
  'hk232-2231-2',
  'hk232-2231-5',
  'hk232-2231-6',
  'hk232-2231-13',
  'hk212-1001-23',
  'oisp-extra-6',
  'oisp-extra-14',
  'cur-2',
  // Ch. 6
  'hk251-22',
  'hk232-2231-20',
  'hk232-2231-22',
  'hk232-2231-29',
  'hk232-2231-37',
  'hk212-1001-19',
  'oisp-extra-18',
  // Ch. 7
  'hk232-2231-16',
  'oisp-extra-17',
  'cur-8',
  'cur-13',
  'en-10',
  // Ch. 8
  'hk251-32',
  'hk251-33',
  'hk232-2231-14',
  'hk232-2231-28',
  'hk232-2231-32',
  'hk232-2231-34',
  'hk232-2231-39',
  'hk212-1001-36',
  'oisp-extra-15',
  'oisp-extra-26',
  'cur-14',
  'en-13',

  // === SBT pure-theory items (đã đối chiếu xuất hiện trong 27 đề thi) ===
  // Ch. 4
  'sbt-ch4-1',
  'sbt-ch4-6',
  'sbt-ch4-12',
  'sbt-ch4-14',
  'sbt-ch4-43',
  'sbt-ch4-44',
  'sbt-ch4-47',
  'sbt-ch4-54',
  'sbt-ch4-76',
  'sbt-ch4-77',
  'sbt-ch4-78',
  // Ch. 5
  'sbt-ch5-2',
  'sbt-ch5-8',
  'sbt-ch5-9',
  'sbt-ch5-12',
  'sbt-ch5-25',
  'sbt-ch5-26',
  'sbt-ch5-31',
  'sbt-ch5-32',
  'sbt-ch5-37',
  'sbt-ch5-38',
  'sbt-ch5-39',
  'sbt-ch5-40',
  'sbt-ch5-41',
  // Ch. 6
  'sbt-ch6-3',
  'sbt-ch6-4',
  'sbt-ch6-5',
  'sbt-ch6-6',
  'sbt-ch6-7',
  'sbt-ch6-8',
  'sbt-ch6-13',
  'sbt-ch6-17',
  'sbt-ch6-18',
  'sbt-ch6-19',
  'sbt-ch6-20',
  'sbt-ch6-21',
  'sbt-ch6-22',
  'sbt-ch6-28',
  'sbt-ch6-30',
  'sbt-ch6-38',
  'sbt-ch6-40',
  'sbt-ch6-41',
  'sbt-ch6-49',
  'sbt-ch6-50',
  'sbt-ch6-51',
  'sbt-ch6-52',
  'sbt-ch6-75',
  'sbt-ch6-76',
  'sbt-ch6-83',
  'sbt-ch6-88',
  'sbt-ch6-103',
  'sbt-ch6-117',
  'sbt-ch6-119',
  'sbt-ch6-123',
  'sbt-ch6-124',
  'sbt-ch6-138',
  'sbt-ch6-154',
  'sbt-ch6-160',
  'sbt-ch6-161',
  'sbt-ch6-162',
  'sbt-ch6-164',
  'sbt-ch6-179',
  // Ch. 7
  'sbt-ch7-1',
  'sbt-ch7-2',
  'sbt-ch7-3',
  'sbt-ch7-4',
  'sbt-ch7-5',
  'sbt-ch7-12',
  'sbt-ch7-13',
  'sbt-ch7-17',
  'sbt-ch7-19',
  'sbt-ch7-20',
  'sbt-ch7-22',
  'sbt-ch7-23',
  'sbt-ch7-24',
  'sbt-ch7-25',
  'sbt-ch7-53',
  // Ch. 8
  'sbt-ch8-1',
  'sbt-ch8-19',
  'sbt-ch8-26',
  'sbt-ch8-35',
  'sbt-ch8-37',
  'sbt-ch8-40',
  'sbt-ch8-52',
  'sbt-ch8-55',
  'sbt-ch8-58',
  'sbt-ch8-59',
  'sbt-ch8-60',
  'sbt-ch8-61',
  'sbt-ch8-62',
  'sbt-ch8-63',
  'sbt-ch8-69',
  'sbt-ch8-71',
  'sbt-ch8-72',
  'sbt-ch8-74',
  'sbt-ch8-75',
  'sbt-ch8-82',
  'sbt-ch8-94',
  'sbt-ch8-95',
  'sbt-ch8-118',
]);

/**
 * Bổ sung đối chiếu số đề thi xuất hiện trong Tuyển tập 23 đề (bên cạnh 4 đề OISP)
 * cho các câu hỏi đề thi chính thức trong `CHAPTER_BANK_ITEMS`.
 */
const OFFICIAL_PDF_EXTRA_REFS: Record<string, string[]> = {
  'hk251-14': [
    'HK251 Câu 14',
    'HK241 Câu 14',
    'HK221-Ca1 Câu 7',
    'HK221-Ca2 Câu 8',
    'HK221-Ca3 Câu 8',
    'HK201-Ca1 Câu 2',
    'HK201-Ca2 Câu 21',
    'HK201-Ca3 Câu 16',
    'HK191-Đ1 Câu 9',
    'HK171-Ca1 Câu 39',
  ],
  'hk251-4': ['HK251 Câu 4'],
  'hk251-22': ['HK251 Câu 22'],
  'hk251-32': ['HK251 Câu 32'],
  'hk251-33': ['HK251 Câu 33'],
  'hk241-6': ['HK241 Câu 6'],
  'hk241-9': ['HK241 Câu 9'],
  'hk232-2231-14': ['HK232-2231 Q14', 'HK212-1001 Q17', 'EN-2019 Q6', 'EN-2018 Q18', 'EN-A1 Q10'],
  'hk232-2231-34': ['HK232-2231 Q34', 'HK212-1001 Q34', 'EN-2019 Q19', 'EN-2018 Q17'],
  'hk232-2231-37': ['HK232-2231 Q37', 'HK212-1001 Q37', 'EN-2018 Q4'],
  'hk212-1001-23': ['HK212-1001 Q23', 'EN-2019 Q15'],
  'cur-2': ['HK221-Ca1 Câu 6'],
  'cur-8': ['HK221-Ca1 Câu 17'],
  'cur-13': ['HK201-Ca3 Câu 13'],
  'cur-14': ['HK221-Ca1 Câu 29'],
  'en-10': ['EN-2018 Q20'],
  'en-13': ['EN-2019 Q17', 'EN-HK161 Q11', 'EN-A1 Q15'],
};

function normalizeForDedup(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/^\([^)]+\)\s*/, '')
    .replace(/\\text\{constant\}/g, 'const')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\$|\\left|\\right|\\dfrac|\\frac/g, '')
    .replace(/[^a-z0-9à-ỹ]+/g, '');
}

function questionFingerprint(q: Question): string {
  const stem = normalizeForDedup(q.text);
  const opts = [...q.options].map(normalizeForDedup).sort().join('|');
  return `${stem}::${opts}`;
}

function tierRank(t: TheoryRepeatTier): number {
  if (t === 'very-high') return 3;
  if (t === 'high') return 2;
  return 1;
}

function upgradeTierByRefs(base: TheoryRepeatTier, refsCount: number): TheoryRepeatTier {
  if (refsCount >= 3) return 'very-high';
  if (refsCount >= 2 && tierRank(base) < 2) return 'high';
  return base;
}

function parseOfficialSourceRefs(item: ChapterBankItem): string[] {
  const extra = OFFICIAL_PDF_EXTRA_REFS[item.id] ?? [];
  const raw = item.sourceLabel.replace(/^Đề\s+/, '');
  const parts = raw
    .split('&')
    .map((p) => p.trim())
    .filter(Boolean);
  return Array.from(new Set([...extra, ...parts]));
}

function convertCbItemToTheoryItem(item: ChapterBankItem): TheoryQuestionItem {
  const q = item.question;
  if (item.source === 'sbt') {
    const refs = item.sbtMatch?.examRefs ?? ['SBT Vật lý 1'];
    const freq = item.sbtMatch?.frequency;
    const baseTier: TheoryRepeatTier =
      freq === 'very-high' ? 'very-high' : freq === 'high' ? 'high' : 'tested';
    const repeatTier = upgradeTierByRefs(baseTier, refs.length);
    return {
      id: item.id,
      chapter: item.chapter,
      topic: q.topic,
      repeatTier,
      examRefs: Array.from(new Set(refs)),
      language: item.language,
      sourceLabel: item.sourceLabel,
      question: {
        ...q,
        chapter: item.chapter,
      },
    };
  }

  const refs = parseOfficialSourceRefs(item);
  const repeatTier = upgradeTierByRefs('tested', refs.length);
  return {
    id: item.id,
    chapter: item.chapter,
    topic: q.topic,
    repeatTier,
    examRefs: refs,
    language: item.language,
    sourceLabel: item.sourceLabel,
    question: {
      ...q,
      chapter: item.chapter,
    },
  };
}

function buildMergedTheoryItems(): TheoryQuestionItem[] {
  const result: TheoryQuestionItem[] = [];
  const byFingerprint = new Map<string, TheoryQuestionItem>();

  const upsert = (incoming: TheoryQuestionItem) => {
    const fp = questionFingerprint(incoming.question);
    const existing = byFingerprint.get(fp);
    if (existing) {
      const mergedRefs = Array.from(new Set([...existing.examRefs, ...incoming.examRefs]));
      const higherBase =
        tierRank(incoming.repeatTier) > tierRank(existing.repeatTier)
          ? incoming.repeatTier
          : existing.repeatTier;
      existing.examRefs = mergedRefs;
      existing.repeatTier = upgradeTierByRefs(higherBase, mergedRefs.length);
      return;
    }
    const copy: TheoryQuestionItem = {
      ...incoming,
      examRefs: [...incoming.examRefs],
    };
    byFingerprint.set(fp, copy);
    result.push(copy);
  };

  for (const extraItem of THEORY_EXTRA_ITEMS) {
    upsert(extraItem);
  }

  for (const cbItem of CHAPTER_BANK_ITEMS) {
    if (!WHITELIST_CB_IDS.has(cbItem.id)) continue;
    upsert(convertCbItemToTheoryItem(cbItem));
  }

  return result;
}

export const THEORY_ITEMS: TheoryQuestionItem[] = buildMergedTheoryItems();

export const THEORY_QUESTIONS: Question[] = THEORY_ITEMS.map((item) => item.question);

export const THEORY_BY_CHAPTER: Record<4 | 5 | 6 | 7 | 8, TheoryQuestionItem[]> = {
  4: THEORY_ITEMS.filter((it) => it.chapter === 4),
  5: THEORY_ITEMS.filter((it) => it.chapter === 5),
  6: THEORY_ITEMS.filter((it) => it.chapter === 6),
  7: THEORY_ITEMS.filter((it) => it.chapter === 7),
  8: THEORY_ITEMS.filter((it) => it.chapter === 8),
};

const THEORY_CHAPTER_META: Record<4 | 5 | 6 | 7 | 8, { title: string; subtitle: string }> = {
  4: {
    title: 'Lý thuyết Chương 4: Khí lý tưởng & Động học phân tử',
    subtitle: 'Bậc tự do, v_rms, phân bố Maxwell, thông số trạng thái & quá trình đẳng áp/đẳng tích',
  },
  5: {
    title: 'Lý thuyết Chương 5: Nguyên lý I & II Nhiệt động lực học',
    subtitle: 'Hàm trạng thái vs hàm quá trình, đoạn nhiệt, chu trình Carnot, Entropy & máy lạnh',
  },
  6: {
    title: 'Lý thuyết Chương 6: Điện trường tĩnh & Định lý Gauss',
    subtitle: 'Đường sức điện, mặt đẳng thế, thông lượng Gauss, hệ cân bằng tĩnh điện & thế năng',
  },
  7: {
    title: 'Lý thuyết Chương 7: Vật dẫn, Tụ điện & Điện môi',
    subtitle: 'Vật dẫn cân bằng tĩnh điện, tiếp xúc & hưởng ứng, tụ nối/ngắt nguồn & vector phân cực',
  },
  8: {
    title: 'Lý thuyết Chương 8: Từ trường & Cảm ứng điện từ',
    subtitle: 'Lực Lorentz, quỹ đạo tròn/xoắn ốc, dây dòng song song, Gauss từ, Ampère & Faraday/Lenz',
  },
};

export const THEORY_CHAPTER_EXAMS: ExamSet[] = CHAPTERS.map((ch) => {
  const items = THEORY_BY_CHAPTER[ch];
  const hotCount = items.filter(
    (it) => it.repeatTier === 'very-high' || it.repeatTier === 'high'
  ).length;
  const meta = THEORY_CHAPTER_META[ch];
  return {
    id: `theory-ch${ch}`,
    code: `LT CH.${ch}`,
    title: meta.title,
    subtitle: `${items.length} câu lý thuyết (${hotCount} câu hay lặp lại) • ${meta.subtitle}`,
    durationMinutes: Math.max(15, Math.ceil(items.length * 0.6)),
    language: 'vi',
    sourceNote: 'Ngân hàng Lý thuyết thuần túy trích từ 27 đề thi HCMUT (Đại trà + OISP) & SBT (Ch. 4–8)',
    questions: items.map((it) => it.question),
  };
});

const HOT_THEORY_ITEMS = THEORY_ITEMS.filter(
  (it) => it.repeatTier === 'very-high' || it.repeatTier === 'high'
);

export const THEORY_HOT_EXAM: ExamSet = {
  id: 'theory-hot',
  code: 'LT HOT',
  title: 'Bộ Lý Thuyết Hay Ra Thi Nhất (Ch. 4–8)',
  subtitle: `${HOT_THEORY_ITEMS.length} câu lý thuyết lặp lại nhiều nhất qua 27 đề thi cuối kỳ HCMUT`,
  durationMinutes: Math.max(25, Math.ceil(HOT_THEORY_ITEMS.length * 0.6)),
  language: 'vi',
  sourceNote: 'Tuyển chọn các câu lý thuyết L.O.1 lặp lại từ 2+ kỳ thi trở lên (Đại trà & OISP)',
  questions: HOT_THEORY_ITEMS.map((it) => it.question),
};

export const THEORY_STATS: {
  total: number;
  veryHighCount: number;
  highCount: number;
  testedCount: number;
  byChapter: { chapter: 4 | 5 | 6 | 7 | 8; total: number; hotCount: number }[];
} = {
  total: THEORY_ITEMS.length,
  veryHighCount: THEORY_ITEMS.filter((it) => it.repeatTier === 'very-high').length,
  highCount: THEORY_ITEMS.filter((it) => it.repeatTier === 'high').length,
  testedCount: THEORY_ITEMS.filter((it) => it.repeatTier === 'tested').length,
  byChapter: CHAPTERS.map((ch) => {
    const items = THEORY_BY_CHAPTER[ch];
    const hotCount = items.filter(
      (it) => it.repeatTier === 'very-high' || it.repeatTier === 'high'
    ).length;
    return {
      chapter: ch,
      total: items.length,
      hotCount,
    };
  }),
};
