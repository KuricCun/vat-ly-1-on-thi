import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, RotateCw, CheckCircle2, Circle, Shuffle } from 'lucide-react';
import { TopicId } from '../types';
import { FLASHCARDS } from '../data/flashcards';
import { TOPIC_META } from '../data/constants';
import { MathBlock, MathText } from './MathText';

interface Props {
  masteredIds: string[];
  onToggleMastered: (cardId: string) => void;
}

export const FlashcardsView: React.FC<Props> = ({ masteredIds, onToggleMastered }) => {
  const [topicFilter, setTopicFilter] = useState<'all' | TopicId>('all');
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [orderSeed, setOrderSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo(() => {
    let cards = FLASHCARDS.filter((c) => {
      if (topicFilter !== 'all' && c.topic !== topicFilter) return false;
      if (onlyUnmastered && masteredIds.includes(c.id)) return false;
      return true;
    });
    if (orderSeed > 0) {
      cards = [...cards].sort((a, b) => {
        const ha = (a.id.charCodeAt(3) * 31 + orderSeed * 17) % 97;
        const hb = (b.id.charCodeAt(3) * 31 + orderSeed * 17) % 97;
        return ha - hb;
      });
    }
    return cards;
  }, [topicFilter, onlyUnmastered, masteredIds, orderSeed]);

  const safeIndex = deck.length > 0 ? Math.min(index, deck.length - 1) : 0;
  const currentCard = deck[safeIndex];

  const goPrev = useCallback(() => {
    setFlipped(false);
    setIndex((i) => (i > 0 ? i - 1 : Math.max(0, deck.length - 1)));
  }, [deck.length]);

  const goNext = useCallback(() => {
    setFlipped(false);
    setIndex((i) => (i < deck.length - 1 ? i + 1 : 0));
  }, [deck.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.code === 'ArrowRight') {
        goNext();
      } else if (e.code === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev]);

  const isMastered = currentCard ? masteredIds.includes(currentCard.id) : false;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-stone-200 bg-white p-5 sm:flex-row sm:items-center dark:border-stone-800 dark:bg-stone-900">
        <div>
          <h1 className="text-xl font-extrabold text-stone-900 dark:text-stone-100">
            Thẻ Ghi Nhớ (Flashcards)
          </h1>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            Nhấn <kbd className="rounded border border-stone-300 px-1.5 py-0.5 font-mono text-xs dark:border-stone-600">Space</kbd> để lật thẻ,{' '}
            <kbd className="rounded border border-stone-300 px-1.5 py-0.5 font-mono text-xs dark:border-stone-600">←</kbd>{' '}
            <kbd className="rounded border border-stone-300 px-1.5 py-0.5 font-mono text-xs dark:border-stone-600">→</kbd> để chuyển thẻ.
          </p>
        </div>
        <div className="text-right">
          <span className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400">
            {masteredIds.length}/{FLASHCARDS.length} đã thuộc
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(['all', 'thermo', 'electrostatics', 'magnetism'] as const).map((t) => (
            <button
              key={t}
              onClick={() => {
                setTopicFilter(t);
                setIndex(0);
                setFlipped(false);
              }}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                topicFilter === t
                  ? 'border-amber-800 bg-amber-800 text-white dark:border-amber-500 dark:bg-amber-600'
                  : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
              }`}
            >
              {t === 'all' ? 'Tất cả' : TOPIC_META[t].shortLabel}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-stone-600 dark:text-stone-400">
            <input
              type="checkbox"
              checked={onlyUnmastered}
              onChange={(e) => {
                setOnlyUnmastered(e.target.checked);
                setIndex(0);
                setFlipped(false);
              }}
              className="rounded border-stone-300 accent-amber-700"
            />
            Chỉ thẻ chưa thuộc
          </label>
          <button
            onClick={() => {
              setOrderSeed((s) => s + 1);
              setIndex(0);
              setFlipped(false);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300"
          >
            <Shuffle className="h-3.5 w-3.5" />
            Trộn thẻ
          </button>
        </div>
      </div>

      {/* Card Area */}
      {!currentCard ? (
        <div className="rounded-xl border border-stone-200 bg-white py-16 text-center dark:border-stone-800 dark:bg-stone-900">
          <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
          <p className="mt-3 text-base font-bold text-stone-900 dark:text-stone-100">
            Bạn đã thuộc hết các thẻ trong nhóm này!
          </p>
          <button
            onClick={() => setOnlyUnmastered(false)}
            className="mt-4 rounded-lg bg-amber-800 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-700"
          >
            Xem lại toàn bộ thẻ
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="perspective-1000">
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="relative block h-80 w-full cursor-pointer text-left focus:outline-none sm:h-96"
              aria-label={flipped ? 'Lật lại mặt trước câu hỏi' : 'Lật xem mặt sau đáp án'}
            >
              <div
                className={`transform-style-3d relative h-full w-full transition-transform duration-500 ${
                  flipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Front */}
                <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8 dark:border-stone-700 dark:bg-stone-900">
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex rounded-md border px-2.5 py-0.5 text-xs font-semibold ${
                        TOPIC_META[currentCard.topic].badgeClass
                      }`}
                    >
                      {TOPIC_META[currentCard.topic].shortLabel}
                    </span>
                    <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
                      Thẻ {safeIndex + 1} / {deck.length}
                    </span>
                  </div>

                  <div className="my-auto text-center text-lg font-bold leading-relaxed text-stone-900 sm:text-xl dark:text-stone-100">
                    <MathText text={currentCard.front} />
                  </div>

                  <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-stone-400">
                    <RotateCw className="h-3.5 w-3.5" />
                    Chạm hoặc nhấn Space để xem đáp án
                  </div>
                </div>

                {/* Back */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-amber-700/40 bg-amber-50/40 p-6 shadow-sm sm:p-8 dark:border-amber-500/40 dark:bg-stone-900">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                      Đáp án &amp; Công thức
                    </span>
                    <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
                      Thẻ {safeIndex + 1} / {deck.length}
                    </span>
                  </div>

                  <div className="my-auto space-y-4 text-center">
                    {currentCard.formula && (
                      <div className="rounded-xl border border-amber-200 bg-white px-4 py-3 text-stone-900 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100">
                        <MathBlock latex={currentCard.formula} display />
                      </div>
                    )}
                    <p className="text-sm leading-relaxed text-stone-800 sm:text-base dark:text-stone-200">
                      <MathText text={currentCard.back} />
                    </p>
                  </div>

                  <div className="text-center text-xs text-stone-500 dark:text-stone-400">
                    Nhấn lại để quay về mặt trước
                  </div>
                </div>
              </div>
            </button>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between gap-3">
            <button
              onClick={goPrev}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200"
            >
              <ChevronLeft className="h-4 w-4" />
              Thẻ trước
            </button>

            <button
              onClick={() => onToggleMastered(currentCard.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                isMastered
                  ? 'bg-emerald-700 text-white hover:bg-emerald-600'
                  : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200'
              }`}
            >
              {isMastered ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
              {isMastered ? 'Đã thuộc thẻ này' : 'Đánh dấu đã thuộc'}
            </button>

            <button
              onClick={goNext}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200"
            >
              Thẻ sau
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
