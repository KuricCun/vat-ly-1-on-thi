import React from 'react';
import {
  BookOpen,
  BookCheck,
  ClipboardCheck,
  Layers,
  Calculator,
  AlertCircle,
  Trophy,
  Calendar,
  ArrowRight,
  Flame,
  RotateCcw,
  Map,
  Languages,
  ListChecks,
} from 'lucide-react';
import { NavTab, TopicId, UserProgress } from '../types';
import { TOPIC_META } from '../data/constants';
import { ALL_QUESTIONS } from '../data/exams';
import { THEORY_STATS } from '../data/theoryBank';
import { FLASHCARDS } from '../data/flashcards';
import { TOTAL_ROADMAP_TASKS } from '../data/roadmap';
import { TOTAL_SBT_PROBLEMS } from '../data/sbtChecklist';
import { SBT_EXAM_TESTED_KEYS } from '../data/sbtExamMatches';
import { CHAPTER_BANK_ITEMS, CHAPTER_BANK_STATS } from '../data/chapterExamBank';

interface Props {
  progress: UserProgress;
  onNavigate: (tab: NavTab) => void;
  onOpenSbtExamTested: () => void;
  onStartWrongReview: () => void;
  onUpdateExamDate: (iso: string) => void;
  onResetProgress: () => void;
}

export const DashboardView: React.FC<Props> = ({
  progress,
  onNavigate,
  onOpenSbtExamTested,
  onStartWrongReview,
  onUpdateExamDate,
  onResetProgress,
}) => {
  const daysLeft = Math.max(
    0,
    Math.ceil((new Date(progress.examDateIso).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
  );

  const avgScore =
    progress.examAttempts.length > 0
      ? (
          progress.examAttempts.reduce((sum, a) => sum + a.score10, 0) /
          progress.examAttempts.length
        ).toFixed(2)
      : '—';

  const topicStats = (['thermo', 'electrostatics', 'magnetism'] as TopicId[]).map((topic) => {
    let correct = 0;
    let total = 0;
    progress.examAttempts.forEach((a) => {
      correct += a.byTopic[topic]?.correct ?? 0;
      total += a.byTopic[topic]?.total ?? 0;
    });
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : null;
    const totalInBank = ALL_QUESTIONS.filter((q) => q.topic === topic).length;
    return { topic, accuracy, total, totalInBank };
  });

  const flashcardPct = Math.round((progress.masteredFlashcardIds.length / FLASHCARDS.length) * 100);
  const roadmapPct =
    TOTAL_ROADMAP_TASKS > 0
      ? Math.min(100, Math.round((progress.completedRoadmapIds.length / TOTAL_ROADMAP_TASKS) * 100))
      : 0;

  const completedSet = new Set(progress.completedSbtIds);
  const sbtDoneCount = progress.completedSbtIds.filter((k) => SBT_EXAM_TESTED_KEYS.has(k)).length;
  const sbtPct =
    TOTAL_SBT_PROBLEMS > 0
      ? Math.min(100, Math.round((sbtDoneCount / TOTAL_SBT_PROBLEMS) * 100))
      : 0;

  const bankDoneCount = CHAPTER_BANK_ITEMS.filter((it) =>
    completedSet.has(it.source === 'sbt' ? (it.question.sbtKey ?? it.id) : it.id)
  ).length;
  const bankPct =
    CHAPTER_BANK_STATS.total > 0
      ? Math.min(100, Math.round((bankDoneCount / CHAPTER_BANK_STATS.total) * 100))
      : 0;

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-xl border border-amber-900/20 bg-gradient-to-br from-[#4a1e07] via-[#6e2d0c] to-[#8c3b0f] p-6 text-amber-50 shadow-sm sm:p-8">
        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-950/40 px-3 py-1 text-xs font-medium tracking-wide text-amber-200">
              <Flame className="h-3.5 w-3.5 text-amber-400" />
              HCMUT • ÔN THI CUỐI KỲ VẬT LÝ 1 (PH1003)
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Hệ thống Ôn tập &amp; Luyện Đề Vật Lý 1
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-amber-100/90 sm:text-base">
              Tổng hợp <strong>{ALL_QUESTIONS.length} câu hỏi chuẩn đề thi thật</strong> (HK251,
              HK241, HK232, HK212 OISP, HK221–HK191, BKEL Quiz &amp; Physics A1) cùng{' '}
              <strong>{TOTAL_SBT_PROBLEMS} bài SBT đã ra thi</strong> kèm lời giải chi tiết KaTeX,
              sổ tay công thức chuẩn đề &amp; video bài giảng.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                onClick={() => onNavigate('exams')}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-4 py-2.5 text-sm font-bold text-stone-950 transition hover:bg-amber-300"
              >
                <ClipboardCheck className="h-4 w-4" />
                Vào Phòng Thi Thử
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={onOpenSbtExamTested}
                className="inline-flex items-center gap-2 rounded-lg border border-amber-300/60 bg-amber-500/20 px-4 py-2.5 text-sm font-semibold text-amber-100 transition hover:bg-amber-500/30"
              >
                <Flame className="h-4 w-4 text-amber-300" />
                Ôn Câu Đã Ra Thi ({CHAPTER_BANK_STATS.total})
              </button>
              <button
                onClick={() => onNavigate('theory')}
                className="inline-flex items-center gap-2 rounded-lg border border-amber-300/60 bg-amber-500/20 px-4 py-2.5 text-sm font-semibold text-amber-100 transition hover:bg-amber-500/30"
              >
                <BookCheck className="h-4 w-4 text-amber-300" />
                Ôn Lý Thuyết ({THEORY_STATS.total} câu)
              </button>
              <button
                onClick={() => onNavigate('formulas')}
                className="inline-flex items-center gap-2 rounded-lg border border-amber-200/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <BookOpen className="h-4 w-4" />
                Sổ Tay Công Thức
              </button>
              <button
                onClick={() => onNavigate('roadmap')}
                className="inline-flex items-center gap-2 rounded-lg border border-amber-200/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <Map className="h-4 w-4" />
                Lộ trình 7 ngày (6–8đ)
              </button>
              <button
                onClick={() => onNavigate('oisp')}
                className="inline-flex items-center gap-2 rounded-lg border border-amber-200/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <Languages className="h-4 w-4" />
                Luyện dịch OISP
              </button>
            </div>
          </div>

          {/* Countdown Box */}
          <div className="flex shrink-0 flex-col justify-between rounded-xl border border-amber-200/20 bg-stone-950/35 p-4 backdrop-blur-xs sm:min-w-[220px]">
            <div className="flex items-center justify-between text-xs font-medium text-amber-200">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                Đếm ngược ngày thi
              </span>
            </div>
            <div className="my-2 flex items-baseline gap-2">
              <span className="font-mono text-4xl font-extrabold text-amber-300">{daysLeft}</span>
              <span className="text-sm text-amber-100">ngày nữa</span>
            </div>
            <label className="mt-1 block text-[11px] text-amber-200/80">
              Ngày thi của bạn:
              <input
                type="date"
                value={progress.examDateIso}
                onChange={(e) => onUpdateExamDate(e.target.value)}
                className="mt-1 block w-full rounded border border-amber-200/25 bg-stone-900/60 px-2 py-1 text-xs text-white outline-none focus:border-amber-400"
              />
            </label>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900">
          <div className="flex items-center justify-between text-xs font-medium text-stone-500 dark:text-stone-400">
            <span>Đề đã hoàn thành</span>
            <ClipboardCheck className="h-4 w-4 text-amber-700 dark:text-amber-400" />
          </div>
          <div className="mt-2 font-mono text-2xl font-bold text-stone-900 dark:text-stone-100">
            {progress.examAttempts.length}
          </div>
          <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
            Tổng ngân hàng đề: {ALL_QUESTIONS.length} câu
          </p>
        </div>

        <div className="rounded-xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900">
          <div className="flex items-center justify-between text-xs font-medium text-stone-500 dark:text-stone-400">
            <span>Điểm trung bình (thang 10)</span>
            <Trophy className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          </div>
          <div className="mt-2 font-mono text-2xl font-bold text-stone-900 dark:text-stone-100">
            {avgScore}
          </div>
          <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
            Mục tiêu qua môn ≥ 5.0, điểm A ≥ 8.5
          </p>
        </div>

        <div className="rounded-xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900">
          <div className="flex items-center justify-between text-xs font-medium text-stone-500 dark:text-stone-400">
            <span>Câu làm sai cần ôn lại</span>
            <AlertCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-mono text-2xl font-bold text-rose-700 dark:text-rose-400">
              {progress.wrongQuestionIds.length}
            </span>
            {progress.wrongQuestionIds.length > 0 && (
              <button
                onClick={onStartWrongReview}
                className="text-xs font-semibold text-amber-800 underline underline-offset-2 hover:text-amber-600 dark:text-amber-400"
              >
                Ôn ngay →
              </button>
            )}
          </div>
          <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
            Tự động xóa khi bạn làm đúng lại
          </p>
        </div>

        <div className="rounded-xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900">
          <div className="flex items-center justify-between text-xs font-medium text-stone-500 dark:text-stone-400">
            <span>Flashcards đã thuộc</span>
            <Layers className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
          </div>
          <div className="mt-2 font-mono text-2xl font-bold text-stone-900 dark:text-stone-100">
            {progress.masteredFlashcardIds.length}/{FLASHCARDS.length}
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
            <div
              className="h-full rounded-full bg-emerald-600 transition-all"
              style={{ width: `${flashcardPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* Roadmap & Exam-Tested Progress Strip */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <button
          type="button"
          onClick={onOpenSbtExamTested}
          className="group rounded-xl border border-amber-300/80 bg-amber-50/40 p-4 text-left transition hover:border-amber-500 hover:shadow-xs dark:border-amber-800/70 dark:bg-amber-950/20 dark:hover:border-amber-600"
        >
          <div className="flex items-center justify-between text-xs font-medium text-stone-500 dark:text-stone-400">
            <span className="flex items-center gap-1.5 font-semibold text-amber-900 dark:text-amber-300">
              <Flame className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              Ôn Câu Đã Ra Thi (Ch. 4–8)
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-amber-800 transition group-hover:translate-x-0.5 dark:text-amber-400">
              Ôn ngay
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-mono text-2xl font-bold text-stone-900 dark:text-stone-100">
              {bankDoneCount}/{CHAPTER_BANK_STATS.total} câu
            </span>
            <span className="font-mono text-xs font-bold text-amber-800 dark:text-amber-400">
              {bankPct}%
            </span>
          </div>
          <div className="mt-1 text-[11px] text-stone-500 dark:text-stone-400">
            {CHAPTER_BANK_STATS.officialCount} đề thi thật + {CHAPTER_BANK_STATS.sbtCount} SBT ra thi
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
            <div
              className="h-full rounded-full bg-amber-600 transition-all dark:bg-amber-500"
              style={{ width: `${bankPct}%` }}
            />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('roadmap')}
          className="group rounded-xl border border-stone-200 bg-white p-4 text-left transition hover:border-amber-400 hover:shadow-xs dark:border-stone-800 dark:bg-stone-900 dark:hover:border-amber-700"
        >
          <div className="flex items-center justify-between text-xs font-medium text-stone-500 dark:text-stone-400">
            <span className="flex items-center gap-1.5 font-semibold text-stone-700 dark:text-stone-300">
              <Map className="h-4 w-4 text-amber-700 dark:text-amber-400" />
              Lộ trình 7 ngày 6–8đ
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-amber-800 group-hover:translate-x-0.5 transition dark:text-amber-400">
              Mở lộ trình
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-mono text-2xl font-bold text-stone-900 dark:text-stone-100">
              {progress.completedRoadmapIds.length}/{TOTAL_ROADMAP_TASKS} mục
            </span>
            <span className="font-mono text-xs font-bold text-amber-800 dark:text-amber-400">
              {roadmapPct}%
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
            <div
              className="h-full rounded-full bg-amber-700 transition-all dark:bg-amber-500"
              style={{ width: `${roadmapPct}%` }}
            />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('roadmap')}
          className="group rounded-xl border border-stone-200 bg-white p-4 text-left transition hover:border-emerald-400 hover:shadow-xs dark:border-stone-800 dark:bg-stone-900 dark:hover:border-emerald-700"
        >
          <div className="flex items-center justify-between text-xs font-medium text-stone-500 dark:text-stone-400">
            <span className="flex items-center gap-1.5 font-semibold text-stone-700 dark:text-stone-300">
              <ListChecks className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
              Checklist SBT Đã Ra Thi
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 group-hover:translate-x-0.5 transition dark:text-emerald-400">
              Mở checklist
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-mono text-2xl font-bold text-stone-900 dark:text-stone-100">
              {sbtDoneCount}/{TOTAL_SBT_PROBLEMS} bài
            </span>
            <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
              {sbtPct}%
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
            <div
              className="h-full rounded-full bg-emerald-600 transition-all dark:bg-emerald-500"
              style={{ width: `${sbtPct}%` }}
            />
          </div>
        </button>
      </section>

      {/* 3 Core Chapters Breakdown + Study Plan */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="space-y-4 rounded-xl border border-stone-200 bg-white p-5 lg:col-span-2 dark:border-stone-800 dark:bg-stone-900">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">
              Phân tích 3 Chương Trọng Tâm Cuối Kỳ
            </h2>
            <span className="text-xs text-stone-500 dark:text-stone-400">
              Độ chính xác từ các lần thi
            </span>
          </div>
          <div className="space-y-3">
            {topicStats.map(({ topic, accuracy, total, totalInBank }) => {
              const meta = TOPIC_META[topic];
              return (
                <div
                  key={topic}
                  className="rounded-lg border border-stone-200/80 bg-stone-50/60 p-4 dark:border-stone-800 dark:bg-stone-800/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className={`text-sm font-bold ${meta.colorClass}`}>{meta.label}</h3>
                      <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-400">
                        {meta.description}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-sm font-bold text-stone-900 dark:text-stone-100">
                        {accuracy !== null ? `${accuracy}% đúng` : 'Chưa làm'}
                      </span>
                      <div className="text-[11px] text-stone-500 dark:text-stone-400">
                        {total > 0 ? `Đã thử ${total} lượt` : `${totalInBank} câu trong kho`}
                      </div>
                    </div>
                  </div>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-700">
                    <div
                      className="h-full rounded-full bg-amber-700 transition-all dark:bg-amber-500"
                      style={{ width: `${accuracy ?? 0}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Quick Actions & Study Roadmap */}
        <section className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
          <div>
            <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">
              Chiến thuật ôn cấp tốc
            </h2>
            <ol className="mt-3 space-y-3 text-sm text-stone-700 dark:text-stone-300">
              <li className="flex gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                  1
                </span>
                <span>
                  Cày bộ <strong>{THEORY_STATS.total} câu Lý thuyết hay lặp lại</strong> (Ch. 4–8,
                  chiếm 35–40% câu L.O.1).
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                  2
                </span>
                <span>
                  Lật hết <strong>{FLASHCARDS.length} Flashcards</strong> để nhớ phản xạ nhanh công
                  thức Gauss, Carnot, Biot-Savart, Lorentz.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                  3
                </span>
                <span>
                  Bấm giờ <strong>90 phút</strong> làm trọn Đề HK251, HK241 và HK232/HK212 OISP, sau
                  đó ôn sạch danh sách câu sai.
                </span>
              </li>
            </ol>
          </div>

          <div className="mt-5 space-y-2 border-t border-stone-200 pt-4 dark:border-stone-800">
            <button
              onClick={() => onNavigate('theory')}
              className="flex w-full items-center justify-between rounded-lg border border-amber-300/80 bg-amber-50/70 px-3.5 py-2.5 text-sm font-semibold text-amber-950 transition hover:bg-amber-100 dark:border-amber-800/70 dark:bg-amber-950/30 dark:text-amber-200 dark:hover:bg-amber-950/50"
            >
              <span className="flex items-center gap-2">
                <BookCheck className="h-4 w-4 text-amber-700 dark:text-amber-400" />
                Ôn Lý Thuyết ({THEORY_STATS.total} câu)
              </span>
              <ArrowRight className="h-4 w-4 text-amber-700 dark:text-amber-400" />
            </button>
            <button
              onClick={onOpenSbtExamTested}
              className="flex w-full items-center justify-between rounded-lg border border-amber-300/80 bg-amber-50/70 px-3.5 py-2.5 text-sm font-semibold text-amber-950 transition hover:bg-amber-100 dark:border-amber-800/70 dark:bg-amber-950/30 dark:text-amber-200 dark:hover:bg-amber-950/50"
            >
              <span className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                Ôn Câu Đã Ra Thi ({CHAPTER_BANK_STATS.total} câu)
              </span>
              <ArrowRight className="h-4 w-4 text-amber-700 dark:text-amber-400" />
            </button>
            <button
              onClick={() => onNavigate('roadmap')}
              className="flex w-full items-center justify-between rounded-lg border border-stone-200 px-3.5 py-2.5 text-sm font-medium text-stone-800 transition hover:bg-stone-50 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
            >
              <span className="flex items-center gap-2">
                <Map className="h-4 w-4 text-amber-700 dark:text-amber-400" />
                Lộ trình 7 ngày &amp; Checklist SBT ({TOTAL_SBT_PROBLEMS})
              </span>
              <ArrowRight className="h-4 w-4 text-stone-400" />
            </button>
            <button
              onClick={() => onNavigate('oisp')}
              className="flex w-full items-center justify-between rounded-lg border border-stone-200 px-3.5 py-2.5 text-sm font-medium text-stone-800 transition hover:bg-stone-50 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
            >
              <span className="flex items-center gap-2">
                <Languages className="h-4 w-4 text-sky-700 dark:text-sky-400" />
                <span>Luyện dịch đề &amp; Mini-Quiz OISP</span>
              </span>
              <span className="flex items-center gap-2">
                {progress.oispBestQuizScore > 0 && (
                  <span className="rounded bg-sky-100 px-1.5 py-0.5 font-mono text-[11px] font-bold text-sky-800 dark:bg-sky-950 dark:text-sky-300">
                    Kỷ lục: {progress.oispBestQuizScore}đ
                  </span>
                )}
                <ArrowRight className="h-4 w-4 text-stone-400" />
              </span>
            </button>
            <button
              onClick={() => onNavigate('flashcards')}
              className="flex w-full items-center justify-between rounded-lg border border-stone-200 px-3.5 py-2.5 text-sm font-medium text-stone-800 transition hover:bg-stone-50 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
            >
              <span className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-amber-700 dark:text-amber-400" />
                Luyện Flashcards công thức
              </span>
              <ArrowRight className="h-4 w-4 text-stone-400" />
            </button>
            <button
              onClick={() => onNavigate('calculator')}
              className="flex w-full items-center justify-between rounded-lg border border-stone-200 px-3.5 py-2.5 text-sm font-medium text-stone-800 transition hover:bg-stone-50 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
            >
              <span className="flex items-center gap-2">
                <Calculator className="h-4 w-4 text-amber-700 dark:text-amber-400" />
                Máy tính kiểm tra công thức
              </span>
              <ArrowRight className="h-4 w-4 text-stone-400" />
            </button>
          </div>
        </section>
      </div>

      {/* Recent Exam History */}
      {progress.examAttempts.length > 0 && (
        <section className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">
              Lịch sử làm bài gần đây
            </h2>
            <button
              onClick={onResetProgress}
              className="inline-flex items-center gap-1.5 text-xs text-stone-500 hover:text-rose-600 dark:text-stone-400"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Đặt lại tiến độ
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 text-xs text-stone-500 dark:border-stone-800 dark:text-stone-400">
                  <th className="py-2 pr-4">Đề thi</th>
                  <th className="py-2 pr-4">Kết quả</th>
                  <th className="py-2 pr-4">Điểm (10)</th>
                  <th className="py-2">Thời gian</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {progress.examAttempts.slice(0, 6).map((a) => (
                  <tr key={a.id}>
                    <td className="py-2.5 pr-4 font-medium text-stone-800 dark:text-stone-200">
                      {a.examTitle}
                    </td>
                    <td className="py-2.5 pr-4 font-mono text-stone-600 dark:text-stone-400">
                      {a.correctCount}/{a.totalCount} câu
                    </td>
                    <td className="py-2.5 pr-4">
                      <span
                        className={`inline-flex rounded-md px-2 py-0.5 font-mono text-xs font-bold ${
                          a.score10 >= 8
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : a.score10 >= 5
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                        }`}
                      >
                        {a.score10.toFixed(2)}
                      </span>
                    </td>
                    <td className="py-2.5 text-xs text-stone-500 dark:text-stone-400">
                      {Math.floor(a.durationSeconds / 60)}p {a.durationSeconds % 60}s •{' '}
                      {new Date(a.dateIso).toLocaleDateString('vi-VN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
