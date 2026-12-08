import React, { useState, useMemo } from 'react';
import { Search, AlertTriangle, Lightbulb, BookOpen, Printer } from 'lucide-react';
import { TopicId } from '../types';
import { FORMULAS, THEORY_TRAPS } from '../data/formulas';
import { TOPIC_META } from '../data/constants';
import { MathBlock, MathText } from './MathText';

export const FormulasView: React.FC = () => {
  const [section, setSection] = useState<'formulas' | 'traps'>('formulas');
  const [topicFilter, setTopicFilter] = useState<'all' | TopicId>('all');
  const [query, setQuery] = useState('');

  const filteredFormulas = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FORMULAS.filter((item) => {
      if (topicFilter !== 'all' && item.topic !== topicFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtopic.toLowerCase().includes(q) ||
        item.variables.some((v) => v.toLowerCase().includes(q)) ||
        (item.tip?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [topicFilter, query]);

  const filteredTraps = useMemo(() => {
    const q = query.trim().toLowerCase();
    return THEORY_TRAPS.filter((item) => {
      if (topicFilter !== 'all' && item.topic !== topicFilter) return false;
      if (!q) return true;
      return (
        item.statement.toLowerCase().includes(q) ||
        item.truth.toLowerCase().includes(q) ||
        item.examRef.toLowerCase().includes(q)
      );
    });
  }, [topicFilter, query]);

  return (
    <div className="no-print space-y-5">
      {/* Header & Controls */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-stone-200 bg-white p-5 sm:flex-row sm:items-center dark:border-stone-800 dark:bg-stone-900">
        <div>
          <h1 className="text-xl font-extrabold text-stone-900 dark:text-stone-100">
            Sổ Tay Công Thức &amp; Bẫy Lý Thuyết
          </h1>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            Tóm tắt cô đọng toàn bộ công thức trọng tâm và các câu bẫy L.O.1 từ 23 đề thi cuối kỳ.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-col items-start sm:items-end">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-800 bg-amber-800 px-3 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-amber-700 dark:border-amber-500 dark:bg-amber-600 dark:hover:bg-amber-500"
            >
              <Printer className="h-3.5 w-3.5" />
              In Tờ Công Thức A4 (PDF)
            </button>
            <span className="mt-1 text-[11px] font-medium text-stone-500 dark:text-stone-400">
              Lưu PDF • Khổ A4
            </span>
          </div>

          <div className="inline-flex rounded-lg border border-stone-200 bg-stone-100 p-1 dark:border-stone-700 dark:bg-stone-800">
          <button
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
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {(['all', 'thermo', 'electrostatics', 'magnetism'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTopicFilter(t)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                topicFilter === t
                  ? 'border-amber-800 bg-amber-800 text-white dark:border-amber-500 dark:bg-amber-600'
                  : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
              }`}
            >
              {t === 'all' ? 'Tất cả 3 chương' : TOPIC_META[t].shortLabel}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm Carnot, Gauss, Lorentz, entropy..."
            aria-label="Tìm công thức hoặc lý thuyết"
            className="w-full rounded-lg border border-stone-200 bg-white py-2 pr-3 pl-9 text-sm text-stone-900 outline-none focus:border-amber-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:focus:border-amber-500"
          />
        </div>
      </div>

      {/* Content */}
      {section === 'formulas' ? (
        filteredFormulas.length === 0 ? (
          <div className="rounded-xl border border-stone-200 bg-white py-12 text-center text-sm text-stone-500 dark:border-stone-800 dark:bg-stone-900">
            Không tìm thấy công thức nào khớp với &ldquo;{query}&rdquo;.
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
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex rounded-md border px-2 py-0.5 text-[11px] font-semibold ${meta.badgeClass}`}
                      >
                        {meta.shortLabel} • {item.subtopic}
                      </span>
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

                  {item.tip && (
                    <div className="mt-4 flex gap-2 rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
                      <span>
                        <strong>Mẹo giải nhanh:</strong> {item.tip}
                      </span>
                    </div>
                  )}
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
    </div>
  );
};
