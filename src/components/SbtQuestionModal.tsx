import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Bookmark,
  Maximize2,
  Minimize2,
  Sparkles,
  Flame,
  Target,
  FileCheck2,
  Globe,
} from 'lucide-react';
import { ChapterBankItem, Question, SbtQuestion, SbtSection } from '../types';
import { SBT_PROBLEM_KEY } from '../data/sbtChecklist';
import { SBT_EXAM_MATCH_BY_KEY } from '../data/sbtExamMatches';
import { TOPIC_META } from '../data/constants';
import { getQuestionTranslation } from '../data/translations';
import { useBilingual } from '../hooks/useBilingual';
import { BilingualOption, BilingualStem, BilingualTogglePill } from './BilingualText';
import { MathText } from './MathText';
import { QuestionDiagram } from './QuestionDiagram';

interface Props {
  section?: SbtSection;
  customKeys?: string[];
  customItems?: ChapterBankItem[];
  customTitle?: string;
  initialKey: string;
  questionsByKey?: Record<string, SbtQuestion | Question>;
  completedSbtSet: Set<string>;
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
  onMarkSbtDone: (key: string, done: boolean) => void;
  onClose: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

function resolveQuestionImageUrl(url: string): string {
  return url.includes('/')
    ? `${import.meta.env.BASE_URL}${url}`
    : `${import.meta.env.BASE_URL}sbt-figs/${url}`;
}

export const SbtQuestionModal: React.FC<Props> = ({
  section,
  customKeys,
  customItems,
  customTitle,
  initialKey,
  questionsByKey = {},
  completedSbtSet,
  bookmarkedIds,
  onToggleBookmark,
  onMarkSbtDone,
  onClose,
}) => {
  const hasCustomItems = Boolean(customItems && customItems.length > 0);

  const sectionKeys = useMemo(() => {
    if (customItems && customItems.length > 0) {
      return customItems.map((it) => it.id);
    }
    if (customKeys && customKeys.length > 0) return customKeys;
    if (section) {
      return section.problems.map((num) => SBT_PROBLEM_KEY(section.chapter, num));
    }
    return [initialKey];
  }, [customItems, customKeys, section, initialKey]);

  const [currentIdx, setCurrentIdx] = useState(() => {
    if (customItems && customItems.length > 0) {
      const idx = customItems.findIndex(
        (it) =>
          it.id === initialKey ||
          it.question.id === initialKey ||
          it.question.sbtKey === initialKey
      );
      return idx >= 0 ? idx : 0;
    }
    const idx = sectionKeys.indexOf(initialKey);
    return idx >= 0 ? idx : 0;
  });
  const [selectedByKey, setSelectedByKey] = useState<Record<string, number>>({});
  const [zoomImg, setZoomImg] = useState(false);
  const { showBilingual, toggleBilingual } = useBilingual();

  const activeBankItem = hasCustomItems ? customItems?.[currentIdx] : undefined;
  const currentKey = activeBankItem?.id ?? sectionKeys[currentIdx] ?? initialKey;
  const question = activeBankItem?.question ?? questionsByKey[currentKey];
  const progressKey = activeBankItem
    ? activeBankItem.source === 'sbt'
      ? (activeBankItem.question.sbtKey ?? activeBankItem.id)
      : activeBankItem.id
    : (question?.sbtKey ?? currentKey);

  const currentNum = question?.number ?? (section?.problems[currentIdx] ?? currentKey);
  const currentChapter =
    activeBankItem?.chapter ??
    (question as SbtQuestion | undefined)?.chapter ??
    section?.chapter ??
    '';
  const sourceType = activeBankItem?.source ?? 'sbt';
  const sourceLabel = activeBankItem?.sourceLabel ?? 'SBT Vật Lý 1';
  const chosen = selectedByKey[currentKey];
  const isDone = completedSbtSet.has(progressKey);
  const translation = question ? getQuestionTranslation(question.id) : undefined;
  const examMatch =
    activeBankItem?.sbtMatch ??
    (question?.sbtKey ? SBT_EXAM_MATCH_BY_KEY[question.sbtKey] : SBT_EXAM_MATCH_BY_KEY[currentKey]);
  const figureRef = (question as SbtQuestion | undefined)?.figureRef;

  const topicMeta = question
    ? TOPIC_META[question.topic]
    : section
      ? TOPIC_META[section.topic]
      : TOPIC_META['thermo'];

  useEffect(() => {
    setZoomImg(false);
  }, [currentKey]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        setCurrentIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'ArrowRight') {
        setCurrentIdx((i) => Math.min(sectionKeys.length - 1, i + 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, sectionKeys.length]);

  const handleSelectOption = (optIdx: number) => {
    if (!question) return;
    setSelectedByKey((prev) => ({ ...prev, [currentKey]: optIdx }));
    if (optIdx === question.correctIndex && !isDone) {
      onMarkSbtDone(progressKey, true);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Chương ${currentChapter} ${sourceType === 'official-exam' ? 'Câu' : 'Bài'} ${currentNum}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/65 p-3 backdrop-blur-xs sm:p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`flex max-h-[92vh] w-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl dark:border-stone-800 dark:bg-stone-900 ${showBilingual && translation ? 'max-w-4xl' : 'max-w-3xl'}`}>
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 bg-stone-50/80 px-5 py-3.5 dark:border-stone-800 dark:bg-stone-950/60">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${topicMeta.badgeClass}`}>
              Chương {currentChapter} • {sourceType === 'official-exam' ? `Câu ${currentNum}` : `Bài ${currentNum}`}
            </span>
            <span className="text-xs font-semibold text-stone-600 dark:text-stone-400">
              {customTitle ?? section?.subtopic ?? 'SBT Đã Ra Thi'} ({currentIdx + 1}/{sectionKeys.length})
            </span>

            {sourceType === 'official-exam' && (
              <span className="inline-flex items-center gap-1 rounded-full border border-indigo-300 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-900 dark:border-indigo-700/60 dark:bg-indigo-950/60 dark:text-indigo-300">
                <FileCheck2 className="h-3 w-3" />
                {sourceLabel}
              </span>
            )}

            {activeBankItem?.language === 'en' && (
              <span className="inline-flex items-center gap-1 rounded-full border border-sky-300 bg-sky-50 px-2 py-0.5 text-[11px] font-bold text-sky-900 dark:border-sky-700/60 dark:bg-sky-950/60 dark:text-sky-300">
                <Globe className="h-3 w-3" />
                OISP (EN)
              </span>
            )}

            {examMatch && (
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                  examMatch.level === 'exact'
                    ? 'border-amber-300 bg-amber-100 text-amber-900 dark:border-amber-700/60 dark:bg-amber-950/60 dark:text-amber-300'
                    : 'border-sky-300 bg-sky-100 text-sky-900 dark:border-sky-700/60 dark:bg-sky-950/60 dark:text-sky-300'
                }`}
              >
                {examMatch.level === 'exact' ? (
                  <>
                    <Flame className="h-3 w-3" />
                    Trùng sát đề thật
                  </>
                ) : (
                  <>
                    <Target className="h-3 w-3" />
                    Dạng từng ra thi
                  </>
                )}
              </span>
            )}

            {isDone && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                <CheckCircle2 className="h-3 w-3" />
                Đã hoàn thành
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <BilingualTogglePill
              showBilingual={showBilingual}
              onToggle={toggleBilingual}
              compact
            />
            {question && (
              <button
                type="button"
                onClick={() => onToggleBookmark(question.id)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  bookmarkedIds.includes(question.id)
                    ? 'border-sky-400 bg-sky-100 text-sky-900 dark:border-sky-700 dark:bg-sky-950 dark:text-sky-300'
                    : 'border-stone-200 text-stone-600 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800'
                }`}
                title="Lưu câu hỏi để ôn lại"
              >
                <Bookmark className="h-3.5 w-3.5" />
                Lưu
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng cửa sổ"
              className="rounded-lg border border-stone-200 p-1.5 text-stone-500 transition hover:bg-stone-100 hover:text-stone-800 dark:border-stone-700 dark:text-stone-400 dark:hover:bg-stone-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {!question ? (
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-6 text-center text-sm text-stone-600 dark:border-stone-800 dark:bg-stone-800/40 dark:text-stone-400">
              Không tìm thấy dữ liệu cho câu {currentKey}.
            </div>
          ) : (
            <div className="space-y-4">
              {examMatch ? (
                <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 p-3 text-xs dark:border-amber-800/50 dark:bg-amber-950/25">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-amber-900 dark:text-amber-300">
                      Bằng chứng ra thi chính thức — Dạng: {examMatch.patternTag}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {examMatch.examRefs.map((ref) => (
                        <span
                          key={ref}
                          className="rounded border border-amber-300 bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-900 dark:border-amber-700/60 dark:bg-stone-900 dark:text-amber-300"
                        >
                          {ref}
                        </span>
                      ))}
                    </div>
                  </div>
                  {examMatch.officialSnippet && (
                    <p className="mt-1.5 border-l-2 border-amber-400 pl-2.5 italic text-stone-700 dark:border-amber-700 dark:text-stone-300">
                      &ldquo;{examMatch.officialSnippet}&rdquo;
                    </p>
                  )}
                </div>
              ) : (
                sourceType === 'official-exam' && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-200/80 bg-indigo-50/70 p-3 text-xs dark:border-indigo-800/50 dark:bg-indigo-950/25">
                    <span className="font-bold text-indigo-950 dark:text-indigo-200">
                      Trích nguyên văn từ đề thi chính thức HCMUT: {sourceLabel}
                    </span>
                    {question.lo && (
                      <span className="rounded border border-indigo-200 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-indigo-800 dark:border-indigo-700 dark:bg-stone-900 dark:text-indigo-300">
                        {question.lo}
                      </span>
                    )}
                  </div>
                )
              )}

              <div className="text-base leading-relaxed text-stone-900 dark:text-stone-100">
                <BilingualStem
                  text={question.text}
                  translation={translation}
                  showBilingual={showBilingual}
                />
              </div>

              {question.diagramKey && <QuestionDiagram diagramKey={question.diagramKey} />}

              {question.imageUrl && (
                <figure className="relative flex flex-col items-center rounded-xl border border-stone-200 bg-white p-3 dark:border-stone-700">
                  <button
                    type="button"
                    onClick={() => setZoomImg((z) => !z)}
                    className="absolute top-2 right-2 rounded-md border border-stone-200 bg-stone-50 p-1 text-stone-600 hover:bg-stone-100"
                    title={zoomImg ? 'Thu nhỏ hình' : 'Phóng to hình'}
                  >
                    {zoomImg ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
                  </button>
                  <img
                    src={resolveQuestionImageUrl(question.imageUrl)}
                    alt={question.figureCaption || figureRef || `Hình minh họa câu ${currentNum}`}
                    className={`w-auto rounded object-contain transition-all ${
                      zoomImg ? 'max-h-[460px]' : 'max-h-60'
                    }`}
                  />
                  {(question.figureCaption || figureRef) && (
                    <figcaption className="mt-1.5 text-xs font-medium text-stone-500">
                      {question.figureCaption || figureRef} ({sourceLabel})
                    </figcaption>
                  )}
                </figure>
              )}

              {/* Options */}
              <div className="space-y-2.5 pt-1">
                {question.options.map((opt, optIdx) => {
                  const isSelected = chosen === optIdx;
                  const isCorrect = optIdx === question.correctIndex;
                  const revealed = chosen !== undefined;

                  let cls =
                    'border-stone-200 bg-white text-stone-900 hover:border-amber-600/60 hover:bg-amber-50/40 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:border-amber-500/50';
                  if (revealed) {
                    if (isCorrect) {
                      cls =
                        'border-emerald-500 bg-emerald-50/85 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/45 dark:text-emerald-100';
                    } else if (isSelected && !isCorrect) {
                      cls =
                        'border-rose-500 bg-rose-50/85 text-rose-950 dark:border-rose-600 dark:bg-rose-950/45 dark:text-rose-100';
                    } else {
                      cls =
                        'border-stone-200 bg-white text-stone-700 opacity-65 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleSelectOption(optIdx)}
                      className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition ${cls}`}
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
                      {revealed && isCorrect && (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                      )}
                      {revealed && isSelected && !isCorrect && (
                        <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation */}
              {chosen !== undefined && (
                <div className="rounded-xl border border-amber-200 bg-[#faf7f2] p-4 text-sm leading-relaxed text-stone-800 dark:border-stone-700 dark:bg-stone-800/70 dark:text-stone-200">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                      <Sparkles className="h-3.5 w-3.5" />
                      Đáp án chuẩn ({sourceType === 'official-exam' ? sourceLabel : 'SBT'}):{' '}
                      {OPTION_LABELS[question.correctIndex]}
                    </span>
                    {chosen === question.correctIndex && (
                      <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        Chính xác • Đã tick hoàn thành!
                      </span>
                    )}
                  </div>
                  <MathText text={question.explanation} />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 bg-stone-50/80 px-5 py-3 dark:border-stone-800 dark:bg-stone-950/60">
          <button
            type="button"
            onClick={() => onMarkSbtDone(progressKey, !isDone)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
              isDone
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {isDone ? 'Bỏ đánh dấu đã làm' : 'Đánh dấu đã làm'}
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-50 disabled:opacity-40 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
            >
              <ChevronLeft className="h-4 w-4" />
              {sourceType === 'official-exam' ? 'Câu trước' : 'Bài trước'}
            </button>
            <button
              type="button"
              disabled={currentIdx >= sectionKeys.length - 1}
              onClick={() => setCurrentIdx((i) => Math.min(sectionKeys.length - 1, i + 1))}
              className="inline-flex items-center gap-1 rounded-lg bg-amber-800 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-amber-700 disabled:opacity-40 dark:bg-amber-600 dark:hover:bg-amber-500"
            >
              {sourceType === 'official-exam' ? 'Câu tiếp' : 'Bài tiếp'}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
