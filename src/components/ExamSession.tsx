import React, { useState, useEffect, useCallback } from 'react';
import {
  ArrowLeft,
  Clock,
  Flag,
  Bookmark,
  CheckCircle2,
  XCircle,
  Send,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { ExamAttempt, ExamSet, Question, TopicId } from '../types';
import { TOPIC_META } from '../data/constants';
import { getQuestionTranslation } from '../data/translations';
import { useBilingual } from '../hooks/useBilingual';
import { BilingualOption, BilingualStem, BilingualTogglePill } from './BilingualText';
import { MathText } from './MathText';
import { QuestionDiagram } from './QuestionDiagram';

interface Props {
  exam: ExamSet;
  mode: 'exam' | 'practice';
  bookmarkedIds: string[];
  onToggleBookmark: (questionId: string) => void;
  onFinish: (attempt: ExamAttempt, wrongIds: string[], correctIds: string[]) => void;
  onQuestionAnsweredCorrectly?: (question: Question) => void;
  onExit: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

function resolveQuestionImageUrl(url: string): string {
  return url.includes('/')
    ? `${import.meta.env.BASE_URL}${url}`
    : `${import.meta.env.BASE_URL}sbt-figs/${url}`;
}

export const ExamSession: React.FC<Props> = ({
  exam,
  mode,
  bookmarkedIds,
  onToggleBookmark,
  onFinish,
  onQuestionAnsweredCorrectly,
  onExit,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(exam.durationMinutes * 60);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const handleSubmit = useCallback(() => {
    if (submitted) return;
    setSubmitted(true);

    const byTopic: Record<TopicId, { correct: number; total: number }> = {
      thermo: { correct: 0, total: 0 },
      electrostatics: { correct: 0, total: 0 },
      magnetism: { correct: 0, total: 0 },
    };

    const wrongIds: string[] = [];
    const correctIds: string[] = [];
    let correctCount = 0;

    exam.questions.forEach((q) => {
      byTopic[q.topic].total += 1;
      const chosen = answers[q.id];
      if (chosen === q.correctIndex) {
        correctCount += 1;
        byTopic[q.topic].correct += 1;
        correctIds.push(q.id);
      } else {
        wrongIds.push(q.id);
      }
    });

    const totalCount = exam.questions.length;
    const score10 = totalCount > 0 ? (correctCount / totalCount) * 10 : 0;

    const attempt: ExamAttempt = {
      id: `${exam.id}-${Date.now()}`,
      examId: exam.id,
      examTitle: exam.title,
      dateIso: new Date().toISOString(),
      score10,
      correctCount,
      totalCount,
      durationSeconds: elapsedSeconds,
      byTopic,
    };

    onFinish(attempt, wrongIds, correctIds);
  }, [submitted, exam, answers, elapsedSeconds, onFinish]);

  useEffect(() => {
    if (submitted) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((e) => e + 1);
      if (mode === 'exam') {
        setSecondsLeft((s) => {
          if (s <= 1) {
            window.clearInterval(timer);
            handleSubmit();
            return 0;
          }
          return s - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted, mode, handleSubmit]);

  const currentQ = exam.questions[currentIdx];
  const { showBilingual, toggleBilingual } = useBilingual();
  const translation = getQuestionTranslation(currentQ.id);
  const answeredCount = Object.keys(answers).length;
  const chosenForCurrent = answers[currentQ.id];
  const showFeedback = submitted || (mode === 'practice' && chosenForCurrent !== undefined);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const correctTotal = exam.questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const score10 = ((correctTotal / exam.questions.length) * 10).toFixed(2);

  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white px-4 py-3 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex items-center gap-3">
          <button
            onClick={onExit}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 px-2.5 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Thoát
          </button>
          <div>
            <h1 className="text-sm font-bold text-stone-900 sm:text-base dark:text-stone-100">
              {exam.title}
            </h1>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {mode === 'exam' ? 'Chế độ Thi Thật' : 'Chế độ Luyện Tập (hiện lời giải ngay)'} • Đã
              chọn {answeredCount}/{exam.questions.length}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-sm font-bold ${
              mode === 'exam' && secondsLeft < 300
                ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                : 'border-stone-200 bg-stone-50 text-stone-800 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
            }`}
          >
            <Clock className="h-4 w-4" />
            {mode === 'exam' ? formatTime(secondsLeft) : formatTime(elapsedSeconds)}
          </div>

          {!submitted ? (
            <button
              onClick={handleSubmit}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-800 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-amber-700 dark:bg-amber-600 dark:hover:bg-amber-500"
            >
              <Send className="h-3.5 w-3.5" />
              Nộp bài
            </button>
          ) : (
            <button
              onClick={() => {
                setAnswers({});
                setFlagged({});
                setSubmitted(false);
                setSecondsLeft(exam.durationMinutes * 60);
                setElapsedSeconds(0);
                setCurrentIdx(0);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-700 px-3.5 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-50 dark:border-amber-500 dark:text-amber-400 dark:hover:bg-amber-950/40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Làm lại
            </button>
          )}
        </div>
      </div>

      {/* Summary Banner after Submit */}
      {submitted && (
        <div className="rounded-xl border border-amber-300 bg-amber-50/80 p-5 dark:border-amber-800/60 dark:bg-amber-950/30">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                Kết quả bài làm
              </div>
              <div className="mt-1 flex items-baseline gap-3">
                <span className="font-mono text-3xl font-extrabold text-stone-900 dark:text-white">
                  {score10} / 10
                </span>
                <span className="text-sm font-medium text-stone-700 dark:text-stone-300">
                  Đúng {correctTotal}/{exam.questions.length} câu ({formatTime(elapsedSeconds)})
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {(['thermo', 'electrostatics', 'magnetism'] as TopicId[]).map((t) => {
                const qs = exam.questions.filter((q) => q.topic === t);
                if (qs.length === 0) return null;
                const ok = qs.filter((q) => answers[q.id] === q.correctIndex).length;
                return (
                  <div
                    key={t}
                    className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-900"
                  >
                    <span className="font-semibold text-stone-600 dark:text-stone-400">
                      {TOPIC_META[t].shortLabel}:{' '}
                    </span>
                    <span className="font-mono font-bold text-stone-900 dark:text-stone-100">
                      {ok}/{qs.length}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Main Split: Question Area + OMR Answer Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Question Card */}
        <div className="space-y-4 lg:col-span-8">
          <div className="rounded-xl border border-stone-200 bg-white p-5 sm:p-6 dark:border-stone-800 dark:bg-stone-900">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3 dark:border-stone-800">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-amber-900 px-2.5 py-1 font-mono text-xs font-bold text-white dark:bg-amber-600">
                  Câu {currentIdx + 1} / {exam.questions.length}
                </span>
                <span
                  className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${
                    TOPIC_META[currentQ.topic].badgeClass
                  }`}
                >
                  {TOPIC_META[currentQ.topic].shortLabel}
                </span>
                {currentQ.chapter && (
                  <span className="rounded-md border border-stone-200 bg-stone-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-stone-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300">
                    Ch.{currentQ.chapter}
                  </span>
                )}
                {currentQ.examSource && (
                  <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-300">
                    {currentQ.examSource}
                  </span>
                )}
                {currentQ.lo && (
                  <span className="font-mono text-xs text-stone-400">{currentQ.lo}</span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <BilingualTogglePill
                  showBilingual={showBilingual}
                  onToggle={toggleBilingual}
                  compact
                />
                <button
                  onClick={() =>
                    setFlagged((prev) => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }))
                  }
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                    flagged[currentQ.id]
                      ? 'border-amber-400 bg-amber-100 text-amber-900 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-300'
                      : 'border-stone-200 text-stone-600 hover:bg-stone-50 dark:border-stone-700 dark:text-stone-400'
                  }`}
                  title="Đánh dấu phân vân"
                >
                  <Flag className="h-3.5 w-3.5" />
                  Phân vân
                </button>
                <button
                  onClick={() => onToggleBookmark(currentQ.id)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                    bookmarkedIds.includes(currentQ.id)
                      ? 'border-sky-400 bg-sky-100 text-sky-900 dark:border-sky-700 dark:bg-sky-950 dark:text-sky-300'
                      : 'border-stone-200 text-stone-600 hover:bg-stone-50 dark:border-stone-700 dark:text-stone-400'
                  }`}
                  title="Lưu câu hỏi hay"
                >
                  <Bookmark className="h-3.5 w-3.5" />
                  Lưu
                </button>
              </div>
            </div>

            {/* Question Text */}
            <div className="mt-4 text-base leading-relaxed text-stone-900 dark:text-stone-100">
              <BilingualStem
                text={currentQ.text}
                translation={translation}
                showBilingual={showBilingual}
              />
            </div>

            {currentQ.diagramKey && <QuestionDiagram diagramKey={currentQ.diagramKey} />}

            {currentQ.imageUrl && (
              <figure className="my-4 flex flex-col items-center rounded-xl border border-stone-200 bg-white p-3 dark:border-stone-700">
                <img
                  src={resolveQuestionImageUrl(currentQ.imageUrl)}
                  alt={currentQ.figureCaption || `Hình minh họa câu ${currentQ.number}`}
                  className="max-h-72 w-auto rounded object-contain"
                  loading="lazy"
                />
                {currentQ.figureCaption && (
                  <figcaption className="mt-1.5 text-xs font-medium text-stone-500">
                    {currentQ.figureCaption}
                  </figcaption>
                )}
              </figure>
            )}

            {/* Options */}
            <div className="mt-5 space-y-2.5">
              {currentQ.options.map((opt, optIdx) => {
                const isSelected = chosenForCurrent === optIdx;
                const isCorrect = optIdx === currentQ.correctIndex;

                let stateClass =
                  'border-stone-200 bg-white text-stone-900 hover:border-amber-700/50 hover:bg-amber-50/40 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:border-amber-500/50';
                if (showFeedback) {
                  if (isCorrect) {
                    stateClass =
                      'border-emerald-500 bg-emerald-50/80 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-100';
                  } else if (isSelected && !isCorrect) {
                    stateClass =
                      'border-rose-500 bg-rose-50/80 text-rose-950 dark:border-rose-600 dark:bg-rose-950/40 dark:text-rose-100';
                  } else {
                    stateClass =
                      'border-stone-200 bg-white text-stone-700 opacity-65 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300';
                  }
                } else if (isSelected) {
                  stateClass =
                    'border-amber-700 bg-amber-50 text-stone-900 ring-1 ring-amber-700 dark:border-amber-500 dark:bg-amber-950/40 dark:text-stone-100 dark:ring-amber-500';
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={submitted}
                    onClick={() => {
                      setAnswers((prev) => ({
                        ...prev,
                        [currentQ.id]: optIdx,
                      }));
                      if (mode === 'practice' && optIdx === currentQ.correctIndex) {
                        onQuestionAnsweredCorrectly?.(currentQ);
                      }
                    }}
                    className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition ${stateClass}`}
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold ${
                        isSelected
                          ? 'border-amber-800 bg-amber-800 text-white dark:border-amber-500 dark:bg-amber-600'
                          : 'border-stone-300 text-stone-600 dark:border-stone-600 dark:text-stone-300'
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
                    {showFeedback && isCorrect && (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    )}
                    {showFeedback && isSelected && !isCorrect && (
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {showFeedback && (
              <div className="mt-5 rounded-xl border border-amber-200 bg-[#faf7f2] p-4 text-sm leading-relaxed text-stone-800 dark:border-stone-700 dark:bg-stone-800/70 dark:text-stone-200">
                <div className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                  Lời giải chi tiết (Đáp án {OPTION_LABELS[currentQ.correctIndex]})
                </div>
                <MathText text={currentQ.explanation} />
              </div>
            )}

            {/* Prev / Next Navigation */}
            <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-4 dark:border-stone-800">
              <button
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                disabled={currentIdx === 0}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 px-3.5 py-2 text-xs font-semibold text-stone-700 transition hover:bg-stone-50 disabled:opacity-40 dark:border-stone-700 dark:text-stone-300"
              >
                <ChevronLeft className="h-4 w-4" />
                Câu trước
              </button>
              <button
                onClick={() => setCurrentIdx((i) => Math.min(exam.questions.length - 1, i + 1))}
                disabled={currentIdx === exam.questions.length - 1}
                className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-stone-700 disabled:opacity-40 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-300"
              >
                Câu tiếp theo
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* OMR Phiếu Trả Lời Sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-20 rounded-xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Phiếu trả lời ({answeredCount}/{exam.questions.length})
              </h2>
              <span className="text-[11px] text-stone-400">Bấm số để nhảy câu</span>
            </div>

            <div className="grid grid-cols-5 gap-2 sm:grid-cols-8 lg:grid-cols-5">
              {exam.questions.map((q, idx) => {
                const chosen = answers[q.id];
                const isCurrent = idx === currentIdx;
                const isFlagged = flagged[q.id];
                const reveal = submitted || (mode === 'practice' && chosen !== undefined);

                let btnStyle =
                  'border-stone-200 bg-stone-50 text-stone-700 hover:border-amber-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300';

                if (reveal) {
                  if (chosen === q.correctIndex) {
                    btnStyle =
                      'border-emerald-500 bg-emerald-100 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300';
                  } else if (chosen !== undefined) {
                    btnStyle =
                      'border-rose-500 bg-rose-100 text-rose-900 dark:border-rose-700 dark:bg-rose-950/70 dark:text-rose-300';
                  }
                } else if (chosen !== undefined) {
                  btnStyle =
                    'border-amber-800 bg-amber-800 text-white dark:border-amber-600 dark:bg-amber-600';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`relative flex h-9 items-center justify-center rounded-lg border font-mono text-xs font-bold transition ${btnStyle} ${
                      isCurrent ? 'ring-2 ring-amber-500 ring-offset-1 dark:ring-offset-stone-900' : ''
                    }`}
                  >
                    {idx + 1}
                    {isFlagged && (
                      <span
                        className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-amber-400 ring-2 ring-white dark:ring-stone-900"
                        title="Đã gắn cờ"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-stone-100 pt-3 text-[11px] text-stone-500 dark:border-stone-800 dark:text-stone-400">
              <span className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-amber-800" /> Đã chọn
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-emerald-500" /> Đúng
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-rose-500" /> Sai
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" /> Phân vân
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
