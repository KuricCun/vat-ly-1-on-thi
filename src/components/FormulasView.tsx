import React, { useState, useMemo, useEffect } from 'react';
import { Search, AlertTriangle, Lightbulb, BookOpen, Printer, Eye, X, CheckCircle2 } from 'lucide-react';
import { TopicId } from '../types';
import { FORMULAS, FORMULA_CHAPTER_META, THEORY_TRAPS } from '../data/formulas';
import { TOPIC_META } from '../data/constants';
import { MathBlock, MathText } from './MathText';
import { CheatSheetBody } from './PrintableCheatSheet';

type ChapterFilter = 'all' | 4 | 5 | 6 | 7 | 8;
const CHAPTERS: (4 | 5 | 6 | 7 | 8)[] = [4, 5, 6, 7, 8];

export const FormulasView: React.FC = () => {
  const [section, setSection] = useState<'formulas' | 'traps'>('formulas');
  const [topicFilter, setTopicFilter] = useState<'all' | TopicId>('all');
  const [chapterFilter, setChapterFilter] = useState<ChapterFilter>('all');
  const [query, setQuery] = useState('');
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!previewOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewOpen]);

  const handleSelectTopic = (t: 'all' | TopicId) => {
    setTopicFilter(t);
    if (t !== 'all' && chapterFilter !== 'all' && FORMULA_CHAPTER_META[chapterFilter].topic !== t) {
      setChapterFilter('all');
    }
  };

  const handleSelectChapter = (ch: ChapterFilter) => {
    setChapterFilter(ch);
    if (ch !== 'all') {
      const chTopic = FORMULA_CHAPTER_META[ch].topic;
      if (topicFilter !== 'all' && topicFilter !== chTopic) {
        setTopicFilter('all');
      }
    }
  };

  const filteredFormulas = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FORMULAS.filter((item) => {
      if (topicFilter !== 'all' && item.topic !== topicFilter) return false;
      if (chapterFilter !== 'all' && item.chapter !== chapterFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtopic.toLowerCase().includes(q) ||
        `ch.${item.chapter}`.includes(q) ||
        `chương ${item.chapter}`.includes(q) ||
        item.variables.some((v) => v.toLowerCase().includes(q)) ||
        item.examRefs.some((r) => r.toLowerCase().includes(q)) ||
        (item.tip?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [topicFilter, chapterFilter, query]);

  const filteredTraps = useMemo(() => {
    const q = query.trim().toLowerCase();
    const effectiveTopic =
      topicFilter !== 'all'
        ? topicFilter
        : chapterFilter !== 'all'
          ? FORMULA_CHAPTER_META[chapterFilter].topic
          : 'all';
    return THEORY_TRAPS.filter((item) => {
      if (effectiveTopic !== 'all' && item.topic !== effectiveTopic) return false;
      if (!q) return true;
      return (
        item.statement.toLowerCase().includes(q) ||
        item.truth.toLowerCase().includes(q) ||
        item.examRef.toLowerCase().includes(q)
      );
    });
  }, [topicFilter, chapterFilter, query]);

  const filterSummary = useMemo(() => {
    const parts: string[] = [];
    if (chapterFilter !== 'all') parts.push(FORMULA_CHAPTER_META[chapterFilter].shortLabel);
    else if (topicFilter !== 'all') parts.push(TOPIC_META[topicFilter].shortLabel);
    if (query.trim()) parts.push(`“${query.trim()}”`);
    return parts.length > 0 ? parts.join(' • ') : undefined;
  }, [chapterFilter, topicFilter, query]);

  return (
    <div className="no-print space-y-5">
      {/* Header & Controls */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-stone-200 bg-white p-5 sm:flex-row sm:items-center dark:border-stone-800 dark:bg-stone-900">
        <div>
          <h1 className="text-xl font-extrabold text-stone-900 dark:text-stone-100">
            Sổ Tay Công Thức &amp; Bẫy Lý Thuyết
          </h1>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            100% công thức &amp; bẫy L.O.1 đã kiểm chứng trực tiếp qua 27 đề thi cuối kỳ chính thức HCMUT (Chương 4–8).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setPreviewOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-bold text-stone-800 shadow-xs transition hover:border-amber-700 hover:bg-amber-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 dark:hover:border-amber-500 dark:hover:bg-stone-700"
          >
            <Eye className="h-3.5 w-3.5 text-amber-800 dark:text-amber-400" />
            Xem trước Cheat Sheet A4
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-800 bg-amber-800 px-3 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-amber-700 dark:border-amber-500 dark:bg-amber-600 dark:hover:bg-amber-500"
          >
            <Printer className="h-3.5 w-3.5" />
            In Tờ Công Thức A4 (PDF)
          </button>

          <div className="inline-flex rounded-lg border border-stone-200 bg-stone-100 p-1 dark:border-stone-700 dark:bg-stone-800">
            <button
              type="button"
              onClick={() => setSection('formulas')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                section === 'formulas'
                  ? 'bg-white text-amber-900 shadow-xs dark:bg-stone-900 dark:text-amber-400'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Công thức ({FORMULAS.length})
            </button>
            <button
              type="button"
              onClick={() => setSection('traps')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                section === 'traps'
                  ? 'bg-white text-rose-800 shadow-xs dark:bg-stone-900 dark:text-rose-400'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              Bẫy lý thuyết ({THEORY_TRAPS.length})
            </button>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="space-y-2.5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {(['all', 'thermo', 'electrostatics', 'magnetism'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => handleSelectTopic(t)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  topicFilter === t
                    ? 'border-amber-800 bg-amber-800 text-white dark:border-amber-500 dark:bg-amber-600'
                    : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
                }`}
              >
                {t === 'all' ? 'Tất cả 3 mảng' : TOPIC_META[t].shortLabel}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm Carnot, Gauss, HK232, HK251, phân cực..."
              aria-label="Tìm công thức hoặc lý thuyết"
              className="w-full rounded-lg border border-stone-200 bg-white py-2 pr-3 pl-9 text-sm text-stone-900 outline-none focus:border-amber-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:focus:border-amber-500"
            />
          </div>
        </div>

        {/* Chapter 4–8 Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-semibold text-stone-500 dark:text-stone-400">
            Lọc theo chương:
          </span>
          <button
            type="button"
            onClick={() => handleSelectChapter('all')}
            className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition ${
              chapterFilter === 'all'
                ? 'border-stone-900 bg-stone-900 text-white dark:border-stone-200 dark:bg-stone-100 dark:text-stone-900'
                : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
            }`}
          >
            Tất cả Ch.4–8
          </button>
          {CHAPTERS.map((ch) => {
            const chMeta = FORMULA_CHAPTER_META[ch];
            const count = FORMULAS.filter((f) => f.chapter === ch).length;
            return (
              <button
                key={ch}
                type="button"
                onClick={() => handleSelectChapter(ch)}
                className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition ${
                  chapterFilter === ch
                    ? 'border-amber-800 bg-amber-100 text-amber-950 dark:border-amber-500 dark:bg-amber-950/70 dark:text-amber-200'
                    : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
                }`}
              >
                {chMeta.shortLabel} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      {section === 'formulas' ? (
        filteredFormulas.length === 0 ? (
          <div className="rounded-xl border border-stone-200 bg-white py-12 text-center text-sm text-stone-500 dark:border-stone-800 dark:bg-stone-900">
            Không tìm thấy công thức nào khớp với bộ lọc hiện tại.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {filteredFormulas.map((item) => {
              const meta = TOPIC_META[item.topic];
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 transition hover:border-amber-700/40 dark:border-stone-800 dark:bg-stone-900"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex rounded-md border border-stone-300 bg-stone-100 px-2 py-0.5 font-mono text-[11px] font-bold text-stone-800 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200">
                          Ch.{item.chapter}
                        </span>
                        <span
                          className={`inline-flex rounded-md border px-2 py-0.5 text-[11px] font-semibold ${meta.badgeClass}`}
                        >
                          {meta.shortLabel} • {item.subtopic}
                        </span>
                      </div>
                      {item.frequency === 'high' && (
                        <span className="text-[11px] font-semibold text-amber-800 dark:text-amber-400">
                          ★ Rất hay ra thi
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2.5 text-base font-bold text-stone-900 dark:text-stone-100">
                      {item.title}
                    </h3>

                    <div className="my-3 rounded-lg border border-stone-200/80 bg-[#faf7f2] px-3.5 py-2.5 text-stone-900 dark:border-stone-700 dark:bg-stone-950/60 dark:text-stone-100">
                      <MathBlock latex={item.latex} display />
                    </div>

                    <ul className="space-y-1 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                      {item.variables.map((v, i) => (
                        <li key={i} className="flex gap-1.5">
                          <span className="text-amber-700 dark:text-amber-400">•</span>
                          <span>{v}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {item.tip && (
                      <div className="flex gap-2 rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
                        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
                        <span>
                          <strong>Mẹo giải nhanh:</strong> {item.tip}
                        </span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-1.5 border-t border-stone-100 pt-2.5 dark:border-stone-800">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Đã kiểm chứng đề thi:
                      </span>
                      {item.examRefs.map((ref) => (
                        <span
                          key={ref}
                          className="rounded border border-stone-200 bg-stone-50 px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-stone-700 dark:border-stone-700 dark:bg-stone-800/80 dark:text-stone-300"
                        >
                          {ref}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )
      ) : (
        <div className="space-y-3">
          {filteredTraps.map((trap, idx) => {
            const meta = TOPIC_META[trap.topic];
            return (
              <div
                key={trap.id}
                className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex rounded-md border px-2 py-0.5 text-[11px] font-semibold ${meta.badgeClass}`}
                  >
                    Bẫy #{idx + 1} • {meta.shortLabel}
                  </span>
                  <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
                    Xuất hiện: {trap.examRef}
                  </span>
                </div>
                <p className="mt-2.5 text-sm font-semibold text-rose-800 dark:text-rose-400">
                  Ngộ nhận: {trap.statement}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                  <MathText text={trap.truth} />
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* A4 Cheat Sheet Preview Modal */}
      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xem trước Tờ Công Thức A4"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-xs sm:p-6"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="flex max-h-[92vh] w-full max-w-[225mm] flex-col overflow-hidden rounded-xl border border-stone-300 bg-stone-200 shadow-2xl dark:border-stone-700 dark:bg-stone-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-300 bg-white px-4 py-3 dark:border-stone-700 dark:bg-stone-900">
              <div>
                <h2 className="text-sm font-extrabold text-stone-900 dark:text-stone-100">
                  Xem trước Tờ Công Thức A4 ({filteredFormulas.length}/{FORMULAS.length} công thức)
                </h2>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  Bố cục 2 cột khổ A4 • Khi bấm In PDF hệ thống sẽ in toàn bộ {FORMULAS.length} công thức đã kiểm chứng.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-800 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-amber-700 dark:bg-amber-600 dark:hover:bg-amber-500"
                >
                  <Printer className="h-3.5 w-3.5" />
                  In A4 / Lưu PDF
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="Đóng xem trước"
                  className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                >
                  <X className="h-3.5 w-3.5" />
                  Đóng
                </button>
              </div>
            </div>

            <div className="overflow-y-auto p-4 sm:p-6">
              <div className="mx-auto max-w-[210mm] rounded border border-stone-400 bg-white p-5 text-black shadow-lg [&_.katex-display]:my-1 [&_.katex]:text-[0.84em]">
                <CheatSheetBody
                  formulas={filteredFormulas}
                  showConstants={chapterFilter === 'all' && !query.trim()}
                  filterSummary={filterSummary}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
