import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  BookOpenCheck,
  CheckCircle2,
  Filter,
  Flame,
  Globe,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Timer,
  XCircle,
} from 'lucide-react';
import { ExamAttempt, ExamSet, Question, TheoryRepeatTier } from '../types';
import {
  THEORY_CHAPTER_EXAMS,
  THEORY_ITEMS,
  THEORY_STATS,
} from '../data/theoryBank';
import { TOPIC_META } from '../data/constants';
import { getQuestionTranslation } from '../data/translations';
import { useBilingual } from '../hooks/useBilingual';
import {
  BilingualOption,
  BilingualStem,
  BilingualTogglePill,
  isOptionTranslationMeaningful,
} from './BilingualText';
import { MathText } from './MathText';
import { QuestionDiagram } from './QuestionDiagram';
import { ExamSession } from './ExamSession';

interface Props {
  bookmarkedIds: string[];
  wrongQuestionIds: string[];
  onToggleBookmark: (id: string) => void;
  onRecordAttempt: (attempt: ExamAttempt, wrongIds: string[], correctIds: string[]) => void;
}

type ChapterFilter = 'all' | 4 | 5 | 6 | 7 | 8;
type TierFilter = 'all' | TheoryRepeatTier;
type LangFilter = 'all' | 'vi' | 'en';

const CHAPTERS: readonly (4 | 5 | 6 | 7 | 8)[] = [4, 5, 6, 7, 8];
const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

const CHAPTER_SHORT_TITLES: Record<4 | 5 | 6 | 7 | 8, string> = {
  4: 'Khí lý tưởng & Động học phân tử',
  5: 'Nguyên lý I & II Nhiệt động lực học',
  6: 'Điện trường tĩnh & Định lý Gauss',
  7: 'Vật dẫn, Tụ điện & Điện môi',
  8: 'Từ trường & Cảm ứng điện từ',
};

const TIER_META: Record<
  TheoryRepeatTier,
  { label: string; badgeClass: string }
> = {
  'very-high': {
    label: '🔥 Siêu hay lặp',
    badgeClass:
      'border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-800/80 dark:bg-rose-950/60 dark:text-rose-300',
  },
  high: {
    label: '⭐ Hay ra thi',
    badgeClass:
      'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800/80 dark:bg-amber-950/60 dark:text-amber-300',
  },
  tested: {
    label: '✓ Đã ra thi',
    badgeClass:
      'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800/80 dark:bg-emerald-950/60 dark:text-emerald-300',
  },
};

function fisherYatesShuffle<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function resolveQuestionImageUrl(url: string): string {
  return url.includes('/')
    ? `${import.meta.env.BASE_URL}${url}`
    : `${import.meta.env.BASE_URL}sbt-figs/${url}`;
}

const THEORY_INLINE_ANSWERS_KEY = 'vl1_theory_inline_answers_v1';

function loadSavedInlineAnswers(): Record<string, number> {
  try {
    const raw = localStorage.getItem(THEORY_INLINE_ANSWERS_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const valid: Record<string, number> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= 3) {
        valid[k] = v;
      }
    }
    return valid;
  } catch {
    return {};
  }
}

export const TheoryView: React.FC<Props> = ({
  bookmarkedIds,
  wrongQuestionIds,
  onToggleBookmark,
  onRecordAttempt,
}) => {
  const [chapterFilter, setChapterFilter] = useState<ChapterFilter>('all');
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');
  const [langFilter, setLangFilter] = useState<LangFilter>('all');
  const [query, setQuery] = useState('');
  const [inlineAnswers, setInlineAnswers] = useState<Record<string, number>>(
    loadSavedInlineAnswers
  );
  const { showBilingual, toggleBilingual } = useBilingual();

  useEffect(() => {
    try {
      localStorage.setItem(THEORY_INLINE_ANSWERS_KEY, JSON.stringify(inlineAnswers));
    } catch {
      // Ignore storage quota errors
    }
  }, [inlineAnswers]);
  const [activeSession, setActiveSession] = useState<{
    exam: ExamSet;
    mode: 'exam' | 'practice';
  } | null>(null);

  const filterSectionRef = useRef<HTMLDivElement | null>(null);

  const wrongSet = useMemo(() => new Set(wrongQuestionIds), [wrongQuestionIds]);
  const bookmarkedSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);

  const wrongTheoryItems = useMemo(
    () =>
      THEORY_ITEMS.filter(
        (it) => wrongSet.has(it.question.id) || wrongSet.has(it.id)
      ),
    [wrongSet]
  );

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return THEORY_ITEMS.filter((item) => {
      if (chapterFilter !== 'all' && item.chapter !== chapterFilter) return false;
      if (tierFilter !== 'all' && item.repeatTier !== tierFilter) return false;
      if (langFilter !== 'all' && item.language !== langFilter) return false;
      if (!q) return true;
      return (
        item.question.text.toLowerCase().includes(q) ||
        item.question.explanation.toLowerCase().includes(q) ||
        item.question.options.some((opt) => opt.toLowerCase().includes(q)) ||
        item.sourceLabel.toLowerCase().includes(q) ||
        item.examRefs.some((ref) => ref.toLowerCase().includes(q)) ||
        `ch.${item.chapter}`.includes(q) ||
        `chương ${item.chapter}`.includes(q)
      );
    });
  }, [chapterFilter, tierFilter, langFilter, query]);

  const sessionTally = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    for (const item of THEORY_ITEMS) {
      const chosen = inlineAnswers[item.id];
      if (chosen === undefined) continue;
      if (chosen === item.question.correctIndex) {
        correct += 1;
      } else {
        wrong += 1;
      }
    }
    return { correct, wrong, total: correct + wrong };
  }, [inlineAnswers]);

  const launchCustomSession = (
    id: string,
    title: string,
    questions: Question[],
    mode: 'exam' | 'practice',
    options?: { code?: string; durationMinutes?: number; subtitle?: string }
  ) => {
    if (questions.length === 0) return;
    setActiveSession({
      mode,
      exam: {
        id,
        code: options?.code ?? 'LÝ THUYẾT',
        title,
        subtitle: options?.subtitle ?? `${questions.length} câu hỏi lý thuyết (Ch. 4–8)`,
        durationMinutes:
          options?.durationMinutes ?? Math.max(10, Math.ceil(questions.length * 0.55)),
        language: langFilter === 'en' ? 'en' : 'vi',
        sourceNote: 'Ngân hàng Lý thuyết thuần túy L.O.1 trích từ 27 đề thi HCMUT & SBT',
        questions,
      },
    });
  };

  const handleStartHot20 = () => {
    const hotPool = THEORY_ITEMS.filter(
      (it) => it.repeatTier === 'very-high' || it.repeatTier === 'high'
    );
    const picked = fisherYatesShuffle(hotPool)
      .slice(0, 20)
      .map((it) => it.question);
    launchCustomSession(
      `theory-hot20-${Date.now()}`,
      'Cày nhanh 20 câu Lý thuyết Hay Lặp Nhất',
      picked,
      'practice',
      {
        code: 'LT HOT-20',
        durationMinutes: 15,
        subtitle: '20 câu lý thuyết siêu hay lặp & hay ra thi (Ch. 4–8)',
      }
    );
  };

  const handleStartSpeed30 = () => {
    const picked = fisherYatesShuffle(THEORY_ITEMS)
      .slice(0, 30)
      .map((it) => it.question);
    launchCustomSession(
      `theory-speed30-${Date.now()}`,
      'Thi tốc độ 30 câu Lý thuyết (15 phút)',
      picked,
      'exam',
      {
        code: 'SPEED-30',
        durationMinutes: 15,
        subtitle: '30 câu lý thuyết ngẫu nhiên • 30 giây/câu (Ch. 4–8)',
      }
    );
  };

  const handleStartWrongTheory = () => {
    if (wrongTheoryItems.length === 0) return;
    launchCustomSession(
      `theory-wrong-${Date.now()}`,
      'Ôn câu Lý thuyết làm sai',
      wrongTheoryItems.map((it) => it.question),
      'practice',
      {
        code: 'ÔN CÂU SAI',
        durationMinutes: Math.max(10, Math.ceil(wrongTheoryItems.length * 0.6)),
        subtitle: `${wrongTheoryItems.length} câu lý thuyết từng trả lời sai`,
      }
    );
  };

  const handleFilterChapter = (ch: 4 | 5 | 6 | 7 | 8) => {
    setChapterFilter(ch);
    filterSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (activeSession) {
    return (
      <ExamSession
        exam={activeSession.exam}
        mode={activeSession.mode}
        bookmarkedIds={bookmarkedIds}
        onToggleBookmark={onToggleBookmark}
        onFinish={onRecordAttempt}
        onExit={() => setActiveSession(null)}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header & Quick-Drill Actions */}
      <section className="rounded-xl border border-amber-900/20 bg-gradient-to-br from-[#4a1e07] via-[#6e2d0c] to-[#8c3b0f] p-5 text-amber-50 shadow-sm sm:p-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-950/40 px-3 py-1 text-xs font-semibold tracking-wide text-amber-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              ÔN TẬP LÝ THUYẾT CHỦ ĐỘNG • L.O.1 (CH. 4–8)
            </div>
            <h1 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              Ngân hàng {THEORY_STATS.total} câu Lý thuyết thuần túy hay ra thi
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-amber-100/90">
              Luyện phản xạ 100% câu hỏi khái niệm, định luật, quy ước dấu &amp; bẫy lý thuyết
              (không tính toán số liệu) đã đối chiếu qua 27 đề thi HCMUT &amp; SBT.
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <span className="rounded-md border border-rose-300/30 bg-rose-950/40 px-2.5 py-1 font-semibold text-rose-200">
                🔥 Siêu hay lặp: {THEORY_STATS.veryHighCount} câu
              </span>
              <span className="rounded-md border border-amber-300/30 bg-amber-950/40 px-2.5 py-1 font-semibold text-amber-200">
                ⭐ Hay ra thi: {THEORY_STATS.highCount} câu
              </span>
              <span className="rounded-md border border-emerald-300/30 bg-emerald-950/40 px-2.5 py-1 font-semibold text-emerald-200">
                ✓ Đã ra thi: {THEORY_STATS.testedCount} câu
              </span>
            </div>
          </div>

          {/* 3 Quick-Drill Header Actions */}
          <div className="flex shrink-0 flex-col gap-2 sm:min-w-[280px]">
            <button
              type="button"
              onClick={handleStartHot20}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-stone-950 shadow-xs transition hover:bg-amber-300"
            >
              <Flame className="h-4 w-4" />
              Cày nhanh 20 câu Hay Lặp Nhất
            </button>
            <button
              type="button"
              onClick={handleStartSpeed30}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-amber-200/40 bg-white/15 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/25"
            >
              <Timer className="h-4 w-4 text-amber-300" />
              Thi tốc độ 30 câu (15 phút)
            </button>
            <button
              type="button"
              disabled={wrongTheoryItems.length === 0}
              onClick={handleStartWrongTheory}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-rose-300/40 bg-rose-950/50 px-4 py-2 text-xs font-bold text-rose-100 transition hover:bg-rose-900/60 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <AlertCircle className="h-4 w-4 text-rose-300" />
              Ôn câu lý thuyết làm sai ({wrongTheoryItems.length})
            </button>
          </div>
        </div>
      </section>

      {/* 5 Chapter Cards (Ch. 4–8) */}
      <section className="space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
          Luyện lý thuyết theo từng Chương (Ch. 4–8)
        </h2>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {CHAPTERS.map((ch) => {
            const stat = THEORY_STATS.byChapter.find((c) => c.chapter === ch) ?? {
              chapter: ch,
              total: 0,
              hotCount: 0,
            };
            const chapterExam = THEORY_CHAPTER_EXAMS.find((e) => e.id === `theory-ch${ch}`);
            const isSelected = chapterFilter === ch;

            return (
              <div
                key={ch}
                className={`flex flex-col justify-between rounded-xl border bg-white p-4 transition dark:bg-stone-900 ${
                  isSelected
                    ? 'border-amber-700 ring-1 ring-amber-700/40 dark:border-amber-500 dark:ring-amber-500/40'
                    : 'border-stone-200 hover:border-amber-700/40 dark:border-stone-800'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-amber-900/10 px-2 py-0.5 font-mono text-xs font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                      Ch. {ch}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-rose-700 dark:text-rose-400">
                      🔥 {stat.hotCount} hay lặp
                    </span>
                  </div>
                  <h3 className="mt-2 text-sm font-bold leading-snug text-stone-900 dark:text-stone-100">
                    {CHAPTER_SHORT_TITLES[ch]}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-stone-500 dark:text-stone-400">
                    {stat.total} câu lý thuyết
                  </p>
                </div>

                <div className="mt-3.5 flex gap-2">
                  <button
                    type="button"
                    disabled={!chapterExam || chapterExam.questions.length === 0}
                    onClick={() => {
                      if (!chapterExam) return;
                      setActiveSession({ exam: chapterExam, mode: 'practice' });
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-amber-800 px-2.5 py-1.5 text-xs font-bold text-white transition hover:bg-amber-700 disabled:opacity-50 dark:bg-amber-600 dark:hover:bg-amber-500"
                  >
                    <Play className="h-3 w-3" />
                    Luyện ngay
                  </button>
                  <button
                    type="button"
                    onClick={() => handleFilterChapter(ch)}
                    className={`inline-flex items-center justify-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                      isSelected
                        ? 'border-amber-700 bg-amber-50 text-amber-900 dark:border-amber-500 dark:bg-amber-950/60 dark:text-amber-200'
                        : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700'
                    }`}
                  >
                    <Filter className="h-3 w-3" />
                    Lọc xem
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Filter Bar + Active-Drill Session Tally */}
      <section
        ref={filterSectionRef}
        className="space-y-3 rounded-xl border border-stone-200 bg-white p-4 sm:p-5 dark:border-stone-800 dark:bg-stone-900"
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm khái niệm: Carnot, Gauss, vật dẫn, Faraday, HK251..."
              aria-label="Tìm câu hỏi lý thuyết"
              className="w-full rounded-lg border border-stone-200 bg-stone-50/70 py-2 pr-3 pl-9 text-sm text-stone-900 outline-none focus:border-amber-700 focus:bg-white dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 dark:focus:border-amber-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold dark:border-stone-700 dark:bg-stone-800">
              <span className="text-stone-500 dark:text-stone-400">Phiên đang chọn:</span>
              <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                ✓ {sessionTally.correct} đúng
              </span>
              <span className="text-stone-300 dark:text-stone-600">|</span>
              <span className="font-mono font-bold text-rose-700 dark:text-rose-400">
                ✕ {sessionTally.wrong} sai
              </span>
            </div>

            <button
              type="button"
              disabled={filteredItems.length === 0}
              onClick={() =>
                launchCustomSession(
                  `theory-filtered-${Date.now()}`,
                  'Luyện bộ Lý thuyết đang lọc',
                  filteredItems.map((it) => it.question),
                  'practice',
                  { code: 'BỘ LỌC' }
                )
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-800 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-amber-600 dark:hover:bg-amber-500"
            >
              <BookOpenCheck className="h-3.5 w-3.5" />
              Luyện bộ đang lọc ({filteredItems.length} câu)
            </button>

            <button
              type="button"
              disabled={sessionTally.total === 0}
              onClick={() => setInlineAnswers({})}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-45 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Đặt lại đáp án đã chọn
            </button>
          </div>
        </div>

        {/* Filter Pills Rows */}
        <div className="space-y-2 border-t border-stone-100 pt-3 dark:border-stone-800">
          {/* Chapter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold text-stone-500 dark:text-stone-400">
              Chương:
            </span>
            <button
              type="button"
              onClick={() => setChapterFilter('all')}
              className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition ${
                chapterFilter === 'all'
                  ? 'border-stone-900 bg-stone-900 text-white dark:border-stone-200 dark:bg-stone-100 dark:text-stone-900'
                  : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
              }`}
            >
              Tất cả ({THEORY_ITEMS.length})
            </button>
            {CHAPTERS.map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => setChapterFilter(ch)}
                className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition ${
                  chapterFilter === ch
                    ? 'border-amber-800 bg-amber-100 text-amber-950 dark:border-amber-500 dark:bg-amber-950/70 dark:text-amber-200'
                    : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
                }`}
              >
                Ch. {ch}
              </button>
            ))}
          </div>

          {/* Repeat Tier & Language Pills */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-semibold text-stone-500 dark:text-stone-400">
                Tần suất:
              </span>
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: 'very-high', label: '🔥 Siêu hay lặp' },
                  { id: 'high', label: '⭐ Hay ra thi' },
                  { id: 'tested', label: '✓ Đã ra thi' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTierFilter(opt.id)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                    tierFilter === opt.id
                      ? 'border-amber-800 bg-amber-800 text-white dark:border-amber-500 dark:bg-amber-600'
                      : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-semibold text-stone-500 dark:text-stone-400">
                Ngôn ngữ:
              </span>
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: 'vi', label: 'Tiếng Việt' },
                  { id: 'en', label: 'Tiếng Anh OISP' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLangFilter(opt.id)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                    langFilter === opt.id
                      ? 'border-stone-900 bg-stone-900 text-white dark:border-stone-200 dark:bg-stone-100 dark:text-stone-900'
                      : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
              <BilingualTogglePill
                showBilingual={showBilingual}
                onToggle={toggleBilingual}
                compact
              />
            </div>
          </div>
        </div>
      </section>

      {/* Active-Drill Inline Cards */}
      <section className="space-y-4">
        <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
          <span>
            Đang hiển thị <strong className="text-stone-800 dark:text-stone-200">{filteredItems.length}</strong> / {THEORY_ITEMS.length} câu lý thuyết — bấm chọn đáp án A/B/C/D trực tiếp để kiểm tra ngay
          </span>
        </div>

        {filteredItems.length === 0 ? (
          <div className="rounded-xl border border-stone-200 bg-white py-12 text-center text-sm text-stone-500 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-400">
            Không tìm thấy câu hỏi lý thuyết nào khớp với bộ lọc hiện tại.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredItems.map((item, idx) => {
              const q = item.question;
              const chosen = inlineAnswers[item.id];
              const isAnswered = chosen !== undefined;
              const isBookmarked = bookmarkedSet.has(q.id);
              const tierInfo = TIER_META[item.repeatTier];
              const topicMeta = TOPIC_META[item.topic];
              const translation = getQuestionTranslation(q.id);
              const hasBilingualOptions =
                showBilingual &&
                Boolean(translation) &&
                translation!.options.some((optText, i) =>
                  isOptionTranslationMeaningful(q.options[i], optText)
                );

              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-stone-200 bg-white p-5 transition hover:border-amber-700/35 dark:border-stone-800 dark:bg-stone-900"
                >
                  {/* Card Meta Header */}
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-stone-100 pb-3 dark:border-stone-800">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-md bg-amber-900 px-2 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-amber-600">
                        #{idx + 1}
                      </span>
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${tierInfo.badgeClass}`}
                      >
                        {tierInfo.label}
                      </span>
                      <span className="rounded-md border border-stone-300 bg-stone-100 px-2 py-0.5 font-mono text-[11px] font-bold text-stone-800 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200">
                        Ch. {item.chapter}
                      </span>
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${topicMeta.badgeClass}`}
                      >
                        {topicMeta.shortLabel}
                      </span>
                      {item.language === 'en' && (
                        <span className="inline-flex items-center gap-1 rounded-md border border-sky-300 bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-bold text-sky-800 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                          <Globe className="h-3 w-3" />
                          OISP
                        </span>
                      )}
                      {item.examRefs.map((ref) => (
                        <span
                          key={ref}
                          className="rounded border border-stone-200 bg-stone-50 px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-stone-600 dark:border-stone-700 dark:bg-stone-800/80 dark:text-stone-300"
                        >
                          {ref}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleBookmark(q.id)}
                      className={`inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                        isBookmarked
                          ? 'border-sky-400 bg-sky-100 text-sky-900 dark:border-sky-700 dark:bg-sky-950 dark:text-sky-300'
                          : 'border-stone-200 text-stone-600 hover:bg-stone-50 dark:border-stone-700 dark:text-stone-400 dark:hover:bg-stone-800'
                      }`}
                      title="Lưu câu hỏi để ôn lại"
                    >
                      <Bookmark className="h-3.5 w-3.5" />
                      {isBookmarked ? 'Đã lưu' : 'Lưu'}
                    </button>
                  </div>

                  {/* Question Text */}
                  <div className="mt-3.5 text-sm leading-relaxed font-medium text-stone-900 sm:text-[15px] dark:text-stone-100">
                    <BilingualStem
                      text={q.text}
                      translation={translation}
                      showBilingual={showBilingual}
                    />
                  </div>

                  {q.diagramKey && <QuestionDiagram diagramKey={q.diagramKey} />}

                  {q.imageUrl && (
                    <figure className="my-3.5 flex flex-col items-center rounded-xl border border-stone-200 bg-white p-3 dark:border-stone-700">
                      <img
                        src={resolveQuestionImageUrl(q.imageUrl)}
                        alt={q.figureCaption || `Hình minh họa câu ${idx + 1}`}
                        className="max-h-64 w-auto rounded object-contain"
                        loading="lazy"
                      />
                      {q.figureCaption && (
                        <figcaption className="mt-1.5 text-xs font-medium text-stone-500">
                          {q.figureCaption}
                        </figcaption>
                      )}
                    </figure>
                  )}

                  {/* 4 Clickable A/B/C/D Option Buttons */}
                  <div
                    className={`mt-4 grid grid-cols-1 gap-2 ${
                      hasBilingualOptions ? 'xl:grid-cols-2' : 'sm:grid-cols-2'
                    }`}
                  >
                    {q.options.map((opt, optIdx) => {
                      const isSelected = chosen === optIdx;
                      const isCorrect = optIdx === q.correctIndex;

                      let btnClass =
                        'border-stone-200 bg-stone-50/50 text-stone-900 hover:border-amber-700/50 hover:bg-amber-50/40 dark:border-stone-700 dark:bg-stone-800/40 dark:text-stone-100 dark:hover:border-amber-500/50';
                      if (isAnswered) {
                        if (isCorrect) {
                          btnClass =
                            'border-emerald-500 bg-emerald-50/90 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-100';
                        } else if (isSelected && !isCorrect) {
                          btnClass =
                            'border-rose-500 bg-rose-50/90 text-rose-950 dark:border-rose-600 dark:bg-rose-950/50 dark:text-rose-100';
                        } else {
                          btnClass =
                            'border-stone-200 bg-white text-stone-700 opacity-65 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            setInlineAnswers((prev) => ({
                              ...prev,
                              [item.id]: optIdx,
                            }))
                          }
                          className={`flex items-start gap-2.5 rounded-xl border p-3 text-left text-sm transition ${btnClass}`}
                        >
                          <span
                            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold ${
                              isAnswered && isCorrect
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : isAnswered && isSelected && !isCorrect
                                  ? 'border-rose-600 bg-rose-600 text-white'
                                  : 'border-stone-300 bg-white text-stone-700 dark:border-stone-600 dark:bg-stone-900 dark:text-stone-300'
                            }`}
                          >
                            {OPTION_LABELS[optIdx]}
                          </span>
                          <span className="flex-1 leading-relaxed">
                            <BilingualOption
                              text={opt}
                              translatedText={translation?.options[optIdx]}
                              transLang={translation?.lang}
                              showBilingual={showBilingual}
                            />
                          </span>
                          {isAnswered && isCorrect && (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          )}
                          {isAnswered && isSelected && !isCorrect && (
                            <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Immediate KaTeX Explanation */}
                  {isAnswered && (
                    <div className="mt-3.5 rounded-xl border border-amber-200 bg-[#faf7f2] p-3.5 text-sm leading-relaxed text-stone-800 dark:border-stone-700 dark:bg-stone-800/70 dark:text-stone-200">
                      <div className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                        Giải thích nhanh (Đáp án {OPTION_LABELS[q.correctIndex]})
                      </div>
                      <MathText text={q.explanation} />
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
