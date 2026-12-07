import React, { useState, useEffect } from 'react';
import {
  Clock,
  Play,
  BookOpenCheck,
  AlertCircle,
  Bookmark,
  Globe,
  Filter,
} from 'lucide-react';
import { ExamAttempt, ExamSet, TopicId, UserProgress } from '../types';
import { ALL_EXAMS, ALL_QUESTIONS } from '../data/exams';
import { TOPIC_META } from '../data/constants';
import { ExamSession } from './ExamSession';

interface Props {
  progress: UserProgress;
  autoStartWrong?: boolean;
  onClearAutoStart?: () => void;
  onToggleBookmark: (id: string) => void;
  onRecordAttempt: (attempt: ExamAttempt, wrongIds: string[], correctIds: string[]) => void;
}

export const ExamView: React.FC<Props> = ({
  progress,
  autoStartWrong,
  onClearAutoStart,
  onToggleBookmark,
  onRecordAttempt,
}) => {
  const [activeSession, setActiveSession] = useState<{
    exam: ExamSet;
    mode: 'exam' | 'practice';
  } | null>(null);

  const startCustomSet = (
    id: string,
    title: string,
    questions: ExamSet['questions'],
    mode: 'exam' | 'practice'
  ) => {
    if (questions.length === 0) return;
    setActiveSession({
      mode,
      exam: {
        id,
        code: 'CUSTOM',
        title,
        subtitle: `${questions.length} câu hỏi`,
        durationMinutes: Math.max(15, Math.ceil(questions.length * 2.2)),
        language: 'vi',
        sourceNote: 'Bộ đề tự tạo từ ngân hàng HCMUT',
        questions,
      },
    });
  };

  useEffect(() => {
    if (autoStartWrong && progress.wrongQuestionIds.length > 0) {
      const wrongQs = ALL_QUESTIONS.filter((q) => progress.wrongQuestionIds.includes(q.id));
      startCustomSet('wrong-review', 'Ôn Tập Các Câu Làm Sai', wrongQs, 'practice');
      onClearAutoStart?.();
    }
  }, [autoStartWrong, progress.wrongQuestionIds, onClearAutoStart]);

  if (activeSession) {
    return (
      <ExamSession
        exam={activeSession.exam}
        mode={activeSession.mode}
        bookmarkedIds={progress.bookmarkedQuestionIds}
        onToggleBookmark={onToggleBookmark}
        onFinish={onRecordAttempt}
        onExit={() => setActiveSession(null)}
      />
    );
  }

  const wrongQuestions = ALL_QUESTIONS.filter((q) => progress.wrongQuestionIds.includes(q.id));
  const bookmarkedQuestions = ALL_QUESTIONS.filter((q) =>
    progress.bookmarkedQuestionIds.includes(q.id)
  );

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

      {/* Main Exams Grid */}
      <section className="space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
          Bộ đề trích từ Tuyển tập 23 Đề Thi HCMUT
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
