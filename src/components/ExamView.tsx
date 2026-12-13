import React, { useState, useEffect, useMemo } from 'react';
import {
  Clock,
  Play,
  BookOpenCheck,
  AlertCircle,
  Bookmark,
  Globe,
  Filter,
  Zap,
  Shuffle,
  Flame,
  Layers,
} from 'lucide-react';
import { ExamAttempt, ExamSet, Question, TopicId, UserProgress } from '../types';
import { ALL_EXAMS, ALL_QUESTIONS } from '../data/exams';
import { SBT_ALL_QUESTIONS, SBT_CHAPTER_EXAMS } from '../data/sbt';
import { THEORY_QUESTIONS } from '../data/theoryBank';
import { SBT_EXAM_TESTED_KEYS } from '../data/sbtExamMatches';
import {
  CHAPTER_BANK_EXAMS,
  CHAPTER_BANK_ITEMS,
  CHAPTER_BANK_STATS,
} from '../data/chapterExamBank';
import { TOPIC_META } from '../data/constants';
import { ExamSession } from './ExamSession';

type SprintLanguageFilter = 'all' | 'vi' | 'en';
type ChapterBankScope = 'combined' | 'sbt-only';

const TOPICS: TopicId[] = ['thermo', 'electrostatics', 'magnetism'];

function fisherYatesShuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildQuickSprintQuestions(
  pool: Question[],
  targetTotal = 15,
  perTopicTarget = 5
): Question[] {
  const selectedIds = new Set<string>();
  const picked: Question[] = [];

  for (const topic of TOPICS) {
    const topicQs = fisherYatesShuffle(pool.filter((q) => q.topic === topic));
    const slice = topicQs.slice(0, perTopicTarget);
    for (const q of slice) {
      selectedIds.add(q.id);
      picked.push(q);
    }
  }

  if (picked.length < targetTotal) {
    const remaining = fisherYatesShuffle(pool.filter((q) => !selectedIds.has(q.id)));
    picked.push(...remaining.slice(0, targetTotal - picked.length));
  }

  return fisherYatesShuffle(picked);
}

interface Props {
  progress: UserProgress;
  autoStartWrong?: boolean;
  onClearAutoStart?: () => void;
  onToggleBookmark: (id: string) => void;
  onRecordAttempt: (attempt: ExamAttempt, wrongIds: string[], correctIds: string[]) => void;
  onSyncSolvedSbtKeys?: (keys: string[]) => void;
}

export const ExamView: React.FC<Props> = ({
  progress,
  autoStartWrong,
  onClearAutoStart,
  onToggleBookmark,
  onRecordAttempt,
  onSyncSolvedSbtKeys,
}) => {
  const [sprintLang, setSprintLang] = useState<SprintLanguageFilter>('all');
  const [bankScope, setBankScope] = useState<ChapterBankScope>('combined');
  const [activeSession, setActiveSession] = useState<{
    exam: ExamSet;
    mode: 'exam' | 'practice';
  } | null>(null);

  const allReviewableQuestions = useMemo(() => {
    const seen = new Set<string>();
    const combined: Question[] = [];
    for (const q of [...ALL_QUESTIONS, ...SBT_ALL_QUESTIONS, ...THEORY_QUESTIONS]) {
      if (!seen.has(q.id)) {
        seen.add(q.id);
        combined.push(q);
      }
    }
    return combined;
  }, []);

  const sprintPool = useMemo(() => {
    if (sprintLang === 'all') return ALL_QUESTIONS;
    return ALL_EXAMS.filter((exam) => exam.language === sprintLang).flatMap(
      (exam) => exam.questions
    );
  }, [sprintLang]);

  const startCustomSet = (
    id: string,
    title: string,
    questions: ExamSet['questions'],
    mode: 'exam' | 'practice',
    options?: {
      code?: string;
      durationMinutes?: number;
      language?: 'vi' | 'en';
      subtitle?: string;
      sourceNote?: string;
    }
  ) => {
    if (questions.length === 0) return;
    setActiveSession({
      mode,
      exam: {
        id,
        code: options?.code ?? 'CUSTOM',
        title,
        subtitle: options?.subtitle ?? `${questions.length} câu hỏi`,
        durationMinutes: options?.durationMinutes ?? Math.max(15, Math.ceil(questions.length * 2.2)),
        language: options?.language ?? 'vi',
        sourceNote: options?.sourceNote ?? 'Bộ đề tự tạo từ ngân hàng HCMUT',
        questions,
      },
    });
  };

  const handleStartQuickSprint = (mode: 'exam' | 'practice') => {
    const selected = buildQuickSprintQuestions(sprintPool, 15, 5);
    const langLabel =
      sprintLang === 'all'
        ? `Tất cả ${ALL_QUESTIONS.length} câu`
        : sprintLang === 'vi'
          ? 'Đại trà (VI)'
          : 'OISP (EN)';
    startCustomSet(
      `quick-sprint-${sprintLang}`,
      mode === 'exam' ? 'Thi nhanh 15 phút (Quick Sprint)' : 'Luyện nhanh 15 câu (Quick Sprint)',
      selected,
      mode,
      {
        code: 'SPRINT-15',
        durationMinutes: 15,
        language: sprintLang === 'en' ? 'en' : 'vi',
        subtitle: `15 câu trộn ngẫu nhiên (${langLabel}) • Nhiệt – Điện – Từ`,
        sourceNote: `Quick Sprint 15 câu từ nguồn ${langLabel}`,
      }
    );
  };

  useEffect(() => {
    if (autoStartWrong && progress.wrongQuestionIds.length > 0) {
      const wrongQs = allReviewableQuestions.filter((q) =>
        progress.wrongQuestionIds.includes(q.id)
      );
      startCustomSet('wrong-review', 'Ôn Tập Các Câu Làm Sai', wrongQs, 'practice');
      onClearAutoStart?.();
    }
  }, [autoStartWrong, progress.wrongQuestionIds, allReviewableQuestions, onClearAutoStart]);

  if (activeSession) {
    return (
      <ExamSession
        exam={activeSession.exam}
        mode={activeSession.mode}
        bookmarkedIds={progress.bookmarkedQuestionIds}
        onToggleBookmark={onToggleBookmark}
        onQuestionAnsweredCorrectly={(q) => {
          onSyncSolvedSbtKeys?.([q.sbtKey ?? q.id]);
        }}
        onFinish={(attempt, wrongIds, correctIds) => {
          onRecordAttempt(attempt, wrongIds, correctIds);
          if (onSyncSolvedSbtKeys && correctIds.length > 0) {
            const correctSet = new Set(correctIds);
            const keys = activeSession.exam.questions
              .filter((q) => correctSet.has(q.id))
              .map((q) => q.sbtKey ?? q.id);
            if (keys.length > 0) onSyncSolvedSbtKeys(keys);
          }
        }}
        onExit={() => setActiveSession(null)}
      />
    );
  }

  const wrongQuestions = allReviewableQuestions.filter((q) =>
    progress.wrongQuestionIds.includes(q.id)
  );
  const bookmarkedQuestions = allReviewableQuestions.filter((q) =>
    progress.bookmarkedQuestionIds.includes(q.id)
  );

  const completedSet = new Set(progress.completedSbtIds);
  const combinedDoneCount = CHAPTER_BANK_ITEMS.filter((it) =>
    completedSet.has(it.source === 'sbt' ? (it.question.sbtKey ?? it.id) : it.id)
  ).length;
  const sbtOnlyDoneCount = progress.completedSbtIds.filter((k) =>
    SBT_EXAM_TESTED_KEYS.has(k)
  ).length;

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
        <h1 className="text-xl font-extrabold text-stone-900 dark:text-stone-100">
          Phòng Thi Thử &amp; Luyện Đề Cuối Kỳ
        </h1>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
          Chọn <strong>Thi thật</strong> để bấm giờ như phòng thi, hoặc <strong>Luyện tập</strong>{' '}
          để xem đáp án &amp; lời giải chi tiết ngay sau từng câu.
        </p>
      </div>

      {/* Quick Sprint 15-Minute Card */}
      <section className="rounded-xl border border-amber-300 bg-gradient-to-br from-amber-50 via-white to-orange-50/70 p-5 shadow-xs dark:border-amber-800/70 dark:from-amber-950/40 dark:via-stone-900 dark:to-stone-900">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-md bg-amber-800 px-2.5 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-amber-600">
                <Zap className="h-3 w-3" />
                QUICK SPRINT
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-900 dark:text-amber-300">
                <Shuffle className="h-3.5 w-3.5" />5 Nhiệt + 5 Điện + 5 Từ
              </span>
            </div>

            <h2 className="text-lg font-extrabold text-stone-900 dark:text-stone-100">
              Thi nhanh 15 phút (Quick Sprint)
            </h2>
            <p className="max-w-2xl text-xs leading-relaxed text-stone-600 dark:text-stone-400">
              Bốc ngẫu nhiên 15 câu hỏi cân đối 3 chuyên đề (tối đa 5 câu/chủ đề và tự bù đủ 15 câu
              từ ngân hàng đã chọn) để rèn tốc độ 1 phút/câu trước giờ thi.
            </p>

            {/* Language Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {(
                [
                  { id: 'all', label: `Tất cả ${ALL_QUESTIONS.length} câu` },
                  { id: 'vi', label: 'Đại trà (VI)' },
                  { id: 'en', label: 'OISP (EN)' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSprintLang(opt.id)}
                  className={`rounded-lg border px-3 py-1 text-xs font-semibold transition ${
                    sprintLang === opt.id
                      ? 'border-amber-800 bg-amber-800 text-white dark:border-amber-500 dark:bg-amber-600'
                      : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300 dark:hover:bg-stone-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
              <span className="font-mono text-[11px] text-stone-500 dark:text-stone-400">
                Nguồn hiện tại: {sprintPool.length} câu
              </span>
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-2 sm:flex-row lg:flex-col">
            <button
              type="button"
              disabled={sprintPool.length === 0}
              onClick={() => handleStartQuickSprint('exam')}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-800 px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-amber-700 disabled:opacity-50 dark:bg-amber-600 dark:hover:bg-amber-500"
            >
              <Play className="h-3.5 w-3.5" />
              Bắt đầu Thi 15p
            </button>
            <button
              type="button"
              disabled={sprintPool.length === 0}
              onClick={() => handleStartQuickSprint('practice')}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-xs font-bold text-stone-800 transition hover:bg-stone-50 disabled:opacity-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 dark:hover:bg-stone-700"
            >
              <BookOpenCheck className="h-3.5 w-3.5" />
              Luyện nhanh 15 câu
            </button>
          </div>
        </div>
      </section>

      {/* Main Exams Grid */}
      <section className="space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
          Bộ đề thi chính thức HCMUT (Đại trà &amp; OISP — {ALL_EXAMS.length} bộ đề)
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {ALL_EXAMS.map((exam) => {
            const best = progress.examAttempts
              .filter((a) => a.examId === exam.id)
              .reduce<number | null>((max, a) => (max === null || a.score10 > max ? a.score10 : max), null);

            return (
              <div
                key={exam.id}
                className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 transition hover:border-amber-700/40 dark:border-stone-800 dark:bg-stone-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-900/10 px-2.5 py-0.5 font-mono text-xs font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                      {exam.language === 'en' && <Globe className="h-3 w-3" />}
                      {exam.code}
                    </span>
                    {best !== null && (
                      <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        Cao nhất: {best.toFixed(2)}đ
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2.5 text-base font-bold text-stone-900 dark:text-stone-100">
                    {exam.title}
                  </h3>
                  <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">{exam.subtitle}</p>
                  <div className="mt-2.5 flex items-center gap-3 text-xs text-stone-500 dark:text-stone-400">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {exam.durationMinutes} phút
                    </span>
                    <span>•</span>
                    <span>{exam.questions.length} câu hỏi có lời giải</span>
                  </div>
                </div>

                <div className="mt-5 flex gap-2.5">
                  <button
                    onClick={() => setActiveSession({ exam, mode: 'exam' })}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-amber-800 px-3 py-2 text-xs font-bold text-white transition hover:bg-amber-700 dark:bg-amber-600 dark:hover:bg-amber-500"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Thi thật ({exam.durationMinutes}p)
                  </button>
                  <button
                    onClick={() => setActiveSession({ exam, mode: 'practice' })}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-bold text-stone-800 transition hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 dark:hover:bg-stone-700"
                  >
                    <BookOpenCheck className="h-3.5 w-3.5" />
                    Luyện tập
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Chapter-by-Chapter Exam Bank (Combined Official + SBT vs SBT Exam-Tested Only) */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-1">
            <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              {bankScope === 'combined'
                ? `Tổng hợp Đề thi + SBT theo chương (${CHAPTER_BANK_STATS.total} câu / 5 chương)`
                : `Chỉ SBT đã ra thi theo chương (${CHAPTER_BANK_STATS.sbtCount} bài / 5 chương)`}
            </h2>
            <div className="inline-flex flex-wrap rounded-lg border border-stone-200 bg-stone-100 p-0.5 dark:border-stone-700 dark:bg-stone-800">
              <button
                type="button"
                onClick={() => setBankScope('combined')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  bankScope === 'combined'
                    ? 'bg-white text-amber-900 shadow-xs dark:bg-stone-900 dark:text-amber-400'
                    : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                }`}
              >
                <Layers className="h-3 w-3 text-amber-600 dark:text-amber-400" />
                Tổng hợp Đề thi + SBT theo chương ({CHAPTER_BANK_STATS.total} câu)
              </button>
              <button
                type="button"
                onClick={() => setBankScope('sbt-only')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  bankScope === 'sbt-only'
                    ? 'bg-white text-amber-900 shadow-xs dark:bg-stone-900 dark:text-amber-400'
                    : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                }`}
              >
                <Flame className="h-3 w-3 text-amber-600 dark:text-amber-400" />
                Chỉ SBT đã ra thi ({CHAPTER_BANK_STATS.sbtCount} câu)
              </button>
            </div>
          </div>
          <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            {bankScope === 'combined'
              ? `Đã hoàn thành ${combinedDoneCount}/${CHAPTER_BANK_STATS.total} câu`
              : `Đã tick ${sbtOnlyDoneCount}/${CHAPTER_BANK_STATS.sbtCount} bài SBT`}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {(bankScope === 'combined' ? CHAPTER_BANK_EXAMS : SBT_CHAPTER_EXAMS).map((exam) => {
            const doneCount = exam.questions.filter((q) =>
              completedSet.has(q.sbtKey ?? q.id)
            ).length;
            const pct =
              exam.questions.length > 0
                ? Math.round((doneCount / exam.questions.length) * 100)
                : 0;

            return (
              <div
                key={exam.id}
                className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 transition hover:border-emerald-600/40 dark:border-stone-800 dark:bg-stone-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md px-2.5 py-0.5 font-mono text-xs font-bold ${
                        bankScope === 'combined'
                          ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300'
                          : 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-300'
                      }`}
                    >
                      {exam.code}
                    </span>
                    <span className="font-mono text-xs font-bold text-stone-600 dark:text-stone-400">
                      {doneCount}/{exam.questions.length} ({pct}%)
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-bold text-stone-900 dark:text-stone-100">
                    {exam.title}
                  </h3>
                  <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">{exam.subtitle}</p>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-stone-100 dark:bg-stone-800">
                    <div
                      className="h-full rounded-full bg-emerald-600 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveSession({ exam, mode: 'exam' })}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-amber-800 px-3 py-2 text-xs font-bold text-white transition hover:bg-amber-700 dark:bg-amber-600 dark:hover:bg-amber-500"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Thi {exam.durationMinutes}p
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSession({ exam, mode: 'practice' })}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-bold text-stone-800 transition hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 dark:hover:bg-stone-700"
                  >
                    <BookOpenCheck className="h-3.5 w-3.5" />
                    Luyện tập
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Topic-based & Review Practice */}
      <section className="space-y-3">
        <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
          <Filter className="h-4 w-4" />
          Luyện chuyên sâu theo từng Chương &amp; Ôn câu sai
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {(['thermo', 'electrostatics', 'magnetism'] as TopicId[]).map((topic) => {
            const qs = ALL_QUESTIONS.filter((q) => q.topic === topic);
            const meta = TOPIC_META[topic];
            return (
              <button
                key={topic}
                onClick={() => startCustomSet(`topic-${topic}`, `Luyện chuyên đề: ${meta.label}`, qs, 'practice')}
                className="flex flex-col items-start justify-between rounded-xl border border-stone-200 bg-white p-4 text-left transition hover:border-amber-700/50 hover:bg-amber-50/30 dark:border-stone-800 dark:bg-stone-900 dark:hover:bg-stone-800/70"
              >
                <span className={`text-xs font-bold ${meta.colorClass}`}>{meta.shortLabel}</span>
                <div className="mt-2 font-mono text-xl font-extrabold text-stone-900 dark:text-stone-100">
                  {qs.length} câu
                </div>
                <span className="mt-1 text-[11px] text-stone-500 dark:text-stone-400">
                  Luyện ngay →
                </span>
              </button>
            );
          })}

          <button
            disabled={wrongQuestions.length === 0}
            onClick={() =>
              startCustomSet('wrong-review', 'Ôn Tập Các Câu Làm Sai', wrongQuestions, 'practice')
            }
            className="flex flex-col items-start justify-between rounded-xl border border-rose-200 bg-rose-50/50 p-4 text-left transition hover:border-rose-400 disabled:cursor-not-allowed disabled:opacity-50 dark:border-rose-900/50 dark:bg-rose-950/20"
          >
            <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 dark:text-rose-400">
              <AlertCircle className="h-3.5 w-3.5" /> Câu làm sai
            </span>
            <div className="mt-2 font-mono text-xl font-extrabold text-rose-800 dark:text-rose-300">
              {wrongQuestions.length} câu
            </div>
            <span className="mt-1 text-[11px] text-rose-600/80 dark:text-rose-400/80">
              {wrongQuestions.length > 0 ? 'Làm lại ngay →' : 'Chưa có câu sai'}
            </span>
          </button>

          <button
            disabled={bookmarkedQuestions.length === 0}
            onClick={() =>
              startCustomSet(
                'bookmarked-review',
                'Các Câu Hỏi Đã Lưu',
                bookmarkedQuestions,
                'practice'
              )
            }
            className="flex flex-col items-start justify-between rounded-xl border border-sky-200 bg-sky-50/50 p-4 text-left transition hover:border-sky-400 disabled:cursor-not-allowed disabled:opacity-50 dark:border-sky-900/50 dark:bg-sky-950/20"
          >
            <span className="inline-flex items-center gap-1 text-xs font-bold text-sky-700 dark:text-sky-400">
              <Bookmark className="h-3.5 w-3.5" /> Câu đã lưu
            </span>
            <div className="mt-2 font-mono text-xl font-extrabold text-sky-800 dark:text-sky-300">
              {bookmarkedQuestions.length} câu
            </div>
            <span className="mt-1 text-[11px] text-sky-600/80 dark:text-sky-400/80">
              {bookmarkedQuestions.length > 0 ? 'Xem lại →' : 'Chưa lưu câu nào'}
            </span>
          </button>
        </div>
      </section>
    </div>
  );
};
