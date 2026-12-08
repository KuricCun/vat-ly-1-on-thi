import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import {
  Languages,
  BookOpen,
  Zap,
  Search,
  Eye,
  EyeOff,
  FileText,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Flame,
  Trophy,
  Timer,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  X,
  ArrowLeftRight,
} from 'lucide-react';
import { OispGlossaryEntry, OispKeyword, TopicId } from '../types';
import { TOPIC_META } from '../data/constants';
import {
  OISP_CONFUSABLE_PAIRS,
  OISP_GLOSSARY,
  OISP_TRANSLATION_ITEMS,
} from '../data/oispData';
import { MathBlock, MathText } from './MathText';

interface Props {
  bestQuizScore: number;
  onRecordQuizScore: (score: number) => void;
}

type OispSubTab = 'reader' | 'glossary' | 'quiz';
type QuizPhase = 'idle' | 'playing' | 'finished';

interface QuizQuestion {
  entry: OispGlossaryEntry;
  direction: 'en-to-vi' | 'vi-to-en';
  prompt: string;
  options: string[];
  correctIndex: number;
}

interface MissedQuizItem {
  entry: OispGlossaryEntry;
  direction: 'en-to-vi' | 'vi-to-en';
  chosenAnswer: string;
}

const QUIZ_DURATION_SECONDS = 60;

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeSymbolSearch(text: string): string {
  return text.replace(/[$\\{}]/g, '').toLowerCase();
}

function buildQuizQuestion(
  entry: OispGlossaryEntry,
  direction: 'en-to-vi' | 'vi-to-en'
): QuizQuestion {
  const prompt = direction === 'en-to-vi' ? entry.en : entry.vi;
  const correctValue = direction === 'en-to-vi' ? entry.vi : entry.en;

  const sameTopic = shuffleArray(
    OISP_GLOSSARY.filter((g) => g.id !== entry.id && g.topic === entry.topic)
  );
  const otherTopic = shuffleArray(
    OISP_GLOSSARY.filter((g) => g.id !== entry.id && g.topic !== entry.topic)
  );
  const candidates = [...sameTopic, ...otherTopic];

  const distractors: string[] = [];
  const usedValues = new Set<string>([correctValue.toLowerCase()]);

  for (const cand of candidates) {
    const val = direction === 'en-to-vi' ? cand.vi : cand.en;
    const key = val.toLowerCase();
    if (!usedValues.has(key)) {
      usedValues.add(key);
      distractors.push(val);
      if (distractors.length === 3) break;
    }
  }

  const options = shuffleArray([correctValue, ...distractors]);
  const correctIndex = options.indexOf(correctValue);

  return {
    entry,
    direction,
    prompt,
    options,
    correctIndex,
  };
}

export const OispView: React.FC<Props> = ({ bestQuizScore, onRecordQuizScore }) => {
  const [subTab, setSubTab] = useState<OispSubTab>('reader');

  // ==================== SUB-TAB 1: READER ====================
  const [readerTopic, setReaderTopic] = useState<'all' | TopicId>('all');
  const [activeItemId, setActiveItemId] = useState<string>(OISP_TRANSLATION_ITEMS[0].id);
  const [selectedKeyword, setSelectedKeyword] = useState<OispKeyword | null>(null);
  const [showTranslation, setShowTranslation] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  const filteredItems = useMemo(() => {
    if (readerTopic === 'all') return OISP_TRANSLATION_ITEMS;
    return OISP_TRANSLATION_ITEMS.filter((item) => item.topic === readerTopic);
  }, [readerTopic]);

  const currentItemIndex = useMemo(() => {
    const idx = filteredItems.findIndex((item) => item.id === activeItemId);
    return idx >= 0 ? idx : 0;
  }, [filteredItems, activeItemId]);

  const currentItem = filteredItems[currentItemIndex] ?? OISP_TRANSLATION_ITEMS[0];

  const selectQuestion = useCallback((id: string) => {
    setActiveItemId(id);
    setSelectedKeyword(null);
    setShowTranslation(false);
    setShowSummary(false);
  }, []);

  const handleReaderTopicChange = useCallback((topic: 'all' | TopicId) => {
    setReaderTopic(topic);
    const nextList =
      topic === 'all'
        ? OISP_TRANSLATION_ITEMS
        : OISP_TRANSLATION_ITEMS.filter((item) => item.topic === topic);
    if (nextList.length > 0) {
      setActiveItemId(nextList[0].id);
    }
    setSelectedKeyword(null);
    setShowTranslation(false);
    setShowSummary(false);
  }, []);

  const renderEnTextWithKeywords = useMemo(() => {
    const mathSplitRegex = /(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g;
    const segments = currentItem.enText.split(mathSplitRegex).filter((s) => s.length > 0);

    const sortedKeywords = [...currentItem.keywords].sort(
      (a, b) => b.term.length - a.term.length
    );
    const keywordMap = new Map<string, OispKeyword>();
    sortedKeywords.forEach((kw) => keywordMap.set(kw.term.toLowerCase(), kw));

    const kwPattern =
      sortedKeywords.length > 0
        ? new RegExp(
            `(\\b(?:${sortedKeywords.map((k) => escapeRegExp(k.term)).join('|')})\\b)`,
            'gi'
          )
        : null;

    return segments.map((segment, segIdx) => {
      if (segment.startsWith('$$') && segment.endsWith('$$')) {
        return <MathText key={`m-${segIdx}`} text={segment} />;
      }
      if (segment.startsWith('$') && segment.endsWith('$')) {
        return <MathText key={`m-${segIdx}`} text={segment} />;
      }

      if (!kwPattern) {
        return <React.Fragment key={`t-${segIdx}`}>{segment}</React.Fragment>;
      }

      const parts = segment.split(kwPattern);
      return (
        <React.Fragment key={`t-${segIdx}`}>
          {parts.map((part, pIdx) => {
            if (!part) return null;
            const matchedKw = keywordMap.get(part.toLowerCase());
            if (!matchedKw) {
              return <React.Fragment key={`p-${segIdx}-${pIdx}`}>{part}</React.Fragment>;
            }
            const isSelected =
              selectedKeyword?.term.toLowerCase() === matchedKw.term.toLowerCase();
            return (
              <button
                key={`kw-${segIdx}-${pIdx}`}
                type="button"
                onClick={() =>
                  setSelectedKeyword((prev) =>
                    prev?.term.toLowerCase() === matchedKw.term.toLowerCase() ? null : matchedKw
                  )
                }
                title={`Xem nghĩa: ${matchedKw.vi}`}
                className={`mx-0.5 inline rounded-xs border-b-2 border-dashed px-1 py-0.5 font-medium transition ${
                  isSelected
                    ? 'border-amber-700 bg-amber-200 text-amber-950 dark:border-amber-300 dark:bg-amber-800/80 dark:text-amber-100'
                    : 'border-amber-600 bg-amber-50 text-amber-950 hover:bg-amber-100 dark:border-amber-400 dark:bg-amber-950/50 dark:text-amber-200 dark:hover:bg-amber-900/60'
                }`}
              >
                {part}
              </button>
            );
          })}
        </React.Fragment>
      );
    });
  }, [currentItem, selectedKeyword]);

  // ==================== SUB-TAB 2: GLOSSARY & TRAPS ====================
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [glossaryTopic, setGlossaryTopic] = useState<'all' | TopicId>('all');

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    return OISP_GLOSSARY.filter((entry) => {
      if (glossaryTopic !== 'all' && entry.topic !== glossaryTopic) return false;
      if (!q) return true;
      return (
        entry.en.toLowerCase().includes(q) ||
        entry.vi.toLowerCase().includes(q) ||
        (entry.symbol ? entry.symbol.toLowerCase().includes(q) : false) ||
        (entry.symbol ? normalizeSymbolSearch(entry.symbol).includes(q) : false) ||
        (entry.trap ? entry.trap.toLowerCase().includes(q) : false)
      );
    });
  }, [glossaryQuery, glossaryTopic]);

  // ==================== SUB-TAB 3: 60s REFLEX QUIZ ====================
  const [quizPhase, setQuizPhase] = useState<QuizPhase>('idle');
  const [timeLeft, setTimeLeft] = useState(QUIZ_DURATION_SECONDS);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [missedItems, setMissedItems] = useState<MissedQuizItem[]>([]);
  const [deck, setDeck] = useState<OispGlossaryEntry[]>([]);
  const [deckCursor, setDeckCursor] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState<QuizQuestion | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [prevBestBeforeRound, setPrevBestBeforeRound] = useState(bestQuizScore);

  const scoreRef = useRef(0);
  const recordedRoundRef = useRef(false);
  const advanceTimerRef = useRef<number | null>(null);

  const clearAdvanceTimer = useCallback(() => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  }, []);

  const startQuiz = useCallback(() => {
    clearAdvanceTimer();
    const initialDeck = shuffleArray(OISP_GLOSSARY);
    const firstQ = buildQuizQuestion(initialDeck[0], 'en-to-vi');

    scoreRef.current = 0;
    recordedRoundRef.current = false;
    setPrevBestBeforeRound(bestQuizScore);
    setDeck(initialDeck);
    setDeckCursor(0);
    setCurrentQuestion(firstQ);
    setSelectedOption(null);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setAnsweredCount(0);
    setMissedItems([]);
    setTimeLeft(QUIZ_DURATION_SECONDS);
    setQuizPhase('playing');
  }, [bestQuizScore, clearAdvanceTimer]);

  const finishQuiz = useCallback(() => {
    clearAdvanceTimer();
    setQuizPhase('finished');
    if (!recordedRoundRef.current) {
      recordedRoundRef.current = true;
      onRecordQuizScore(scoreRef.current);
    }
  }, [clearAdvanceTimer, onRecordQuizScore]);

  useEffect(() => {
    if (quizPhase !== 'playing') return;
    const intervalId = window.setInterval(() => {
      setTimeLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [quizPhase]);

  useEffect(() => {
    if (quizPhase === 'playing' && timeLeft === 0) {
      finishQuiz();
    }
  }, [quizPhase, timeLeft, finishQuiz]);

  useEffect(() => {
    return () => {
      clearAdvanceTimer();
    };
  }, [clearAdvanceTimer]);

  const handleSelectOption = (optionIndex: number) => {
    if (quizPhase !== 'playing' || !currentQuestion || selectedOption !== null) return;

    setSelectedOption(optionIndex);
    setAnsweredCount((c) => c + 1);

    const isCorrect = optionIndex === currentQuestion.correctIndex;
    if (isCorrect) {
      const nextScore = scoreRef.current + 1;
      scoreRef.current = nextScore;
      setScore(nextScore);
      setStreak((prevStreak) => {
        const nextStreak = prevStreak + 1;
        setMaxStreak((m) => Math.max(m, nextStreak));
        return nextStreak;
      });
    } else {
      setStreak(0);
      setMissedItems((prev) => [
        ...prev,
        {
          entry: currentQuestion.entry,
          direction: currentQuestion.direction,
          chosenAnswer: currentQuestion.options[optionIndex],
        },
      ]);
    }

    clearAdvanceTimer();
    advanceTimerRef.current = window.setTimeout(() => {
      const nextCursor = deckCursor + 1;
      let activeDeck = deck;
      let resolvedCursor = nextCursor;

      if (nextCursor >= activeDeck.length) {
        activeDeck = shuffleArray(OISP_GLOSSARY);
        resolvedCursor = 0;
        setDeck(activeDeck);
      }

      const nextDirection: 'en-to-vi' | 'vi-to-en' =
        (answeredCount + 1) % 2 === 0 ? 'en-to-vi' : 'vi-to-en';
      setDeckCursor(resolvedCursor);
      setCurrentQuestion(buildQuizQuestion(activeDeck[resolvedCursor], nextDirection));
      setSelectedOption(null);
      advanceTimerRef.current = null;
    }, 480);
  };

  return (
    <div className="space-y-5">
      {/* Header & Sub-tabs */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-stone-200 bg-white p-5 lg:flex-row lg:items-center dark:border-stone-800 dark:bg-stone-900">
        <div>
          <h1 className="text-xl font-extrabold text-stone-900 dark:text-stone-100">
            Luyện Đọc Đề OISP &amp; Thuật Ngữ Tiếng Anh
          </h1>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            Giải mã đề Physics A1 / BKEL bằng tiếng Anh: click từ khóa xem nghĩa tức thì, tránh 10 bẫy dịch và luyện phản xạ 60s.
          </p>
        </div>

        <div className="inline-flex flex-wrap rounded-lg border border-stone-200 bg-stone-100 p-1 dark:border-stone-700 dark:bg-stone-800">
          <button
            type="button"
            onClick={() => setSubTab('reader')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
              subTab === 'reader'
                ? 'bg-white text-amber-900 shadow-xs dark:bg-stone-900 dark:text-amber-400'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <Languages className="h-3.5 w-3.5" />
            Đọc &amp; Dịch Đề (15 câu)
          </button>
          <button
            type="button"
            onClick={() => setSubTab('glossary')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
              subTab === 'glossary'
                ? 'bg-white text-amber-900 shadow-xs dark:bg-stone-900 dark:text-amber-400'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Từ điển &amp; Bẫy dịch
          </button>
          <button
            type="button"
            onClick={() => setSubTab('quiz')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
              subTab === 'quiz'
                ? 'bg-white text-amber-900 shadow-xs dark:bg-stone-900 dark:text-amber-400'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <Zap className="h-3.5 w-3.5" />
            Mini-Quiz Phản xạ 60s
          </button>
        </div>
      </div>

      {/* ==================== SUB-TAB 1: READER ==================== */}
      {subTab === 'reader' && (
        <div className="space-y-4">
          {/* Topic Filter & Question Pills */}
          <div className="space-y-3 rounded-xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2">
                {(['all', 'thermo', 'electrostatics', 'magnetism'] as const).map((t) => {
                  const count =
                    t === 'all'
                      ? OISP_TRANSLATION_ITEMS.length
                      : OISP_TRANSLATION_ITEMS.filter((i) => i.topic === t).length;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => handleReaderTopicChange(t)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                        readerTopic === t
                          ? 'border-amber-800 bg-amber-800 text-white dark:border-amber-500 dark:bg-amber-600'
                          : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300 dark:hover:bg-stone-700'
                      }`}
                    >
                      {t === 'all' ? `Tất cả (${count})` : `${TOPIC_META[t].shortLabel} (${count})`}
                    </button>
                  );
                })}
              </div>

              <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                Mẹo: Nhấn vào từ gạch chân nét đứt màu hổ phách để tra nhanh
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {filteredItems.map((item) => {
                const globalIndex =
                  OISP_TRANSLATION_ITEMS.findIndex((x) => x.id === item.id) + 1;
                const isActive = item.id === currentItem.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectQuestion(item.id)}
                    className={`min-w-[2.25rem] rounded-lg border px-2.5 py-1.5 font-mono text-xs font-bold transition ${
                      isActive
                        ? 'border-amber-800 bg-amber-800 text-white shadow-xs dark:border-amber-500 dark:bg-amber-600'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-amber-400 hover:bg-amber-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-amber-700 dark:hover:bg-amber-950/30'
                    }`}
                  >
                    {globalIndex}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Problem Card */}
          <div className="rounded-xl border border-stone-200 bg-white p-5 sm:p-6 dark:border-stone-800 dark:bg-stone-900">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-stone-900 px-2.5 py-1 font-mono text-xs font-bold text-white dark:bg-stone-100 dark:text-stone-900">
                  Câu{' '}
                  {OISP_TRANSLATION_ITEMS.findIndex((x) => x.id === currentItem.id) + 1}/
                  {OISP_TRANSLATION_ITEMS.length}
                </span>
                <span
                  className={`rounded-md border px-2.5 py-0.5 text-xs font-semibold ${
                    TOPIC_META[currentItem.topic].badgeClass
                  }`}
                >
                  {TOPIC_META[currentItem.topic].shortLabel}
                </span>
              </div>
              <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                {currentItem.source}
              </span>
            </div>

            {/* English Text with Interactive Keywords */}
            <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 text-base leading-relaxed text-stone-900 sm:p-5 dark:border-stone-800 dark:bg-stone-950/50 dark:text-stone-100">
              {renderEnTextWithKeywords}
            </div>

            {/* Keyword Chips */}
            <div className="mt-4">
              <p className="mb-2 text-xs font-semibold tracking-wide text-stone-500 uppercase dark:text-stone-400">
                Từ khóa trong đề ({currentItem.keywords.length}):
              </p>
              <div className="flex flex-wrap gap-2">
                {currentItem.keywords.map((kw) => {
                  const isSelected =
                    selectedKeyword?.term.toLowerCase() === kw.term.toLowerCase();
                  return (
                    <button
                      key={kw.term}
                      type="button"
                      onClick={() =>
                        setSelectedKeyword((prev) =>
                          prev?.term.toLowerCase() === kw.term.toLowerCase() ? null : kw
                        )
                      }
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
                        isSelected
                          ? 'border-amber-700 bg-amber-800 text-white dark:border-amber-400 dark:bg-amber-600'
                          : 'border-amber-300 bg-amber-50/80 text-amber-900 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200 dark:hover:bg-amber-900/50'
                      }`}
                    >
                      <span>{kw.term}</span>
                      {kw.symbol && (
                        <span className="opacity-80">
                          (<MathText text={kw.symbol} />)
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Inline Keyword Glossary Card */}
            {selectedKeyword && (
              <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50/90 p-4 dark:border-amber-800 dark:bg-amber-950/40">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-amber-950 dark:text-amber-200">
                        {selectedKeyword.term}
                      </span>
                      {selectedKeyword.symbol && (
                        <span className="rounded bg-white px-2 py-0.5 text-xs font-semibold text-stone-800 shadow-2xs dark:bg-stone-900 dark:text-stone-200">
                          <MathText text={selectedKeyword.symbol} />
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-semibold text-stone-900 dark:text-stone-100">
                      → {selectedKeyword.vi}
                    </p>
                    {selectedKeyword.note && (
                      <p className="mt-1.5 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                        <MathText text={selectedKeyword.note} />
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedKeyword(null)}
                    aria-label="Đóng thẻ giải thích từ khóa"
                    className="rounded-lg p-1 text-stone-500 hover:bg-amber-200/60 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-amber-900/60 dark:hover:text-stone-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Independent Toggles */}
            <div className="mt-5 flex flex-wrap gap-2.5 border-t border-stone-200 pt-4 dark:border-stone-800">
              <button
                type="button"
                onClick={() => setShowTranslation((v) => !v)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                  showTranslation
                    ? 'border-amber-800 bg-amber-800 text-white dark:border-amber-500 dark:bg-amber-600'
                    : 'border-stone-300 bg-white text-stone-800 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800'
                }`}
              >
                {showTranslation ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                Hiện bản dịch Tiếng Việt
              </button>

              <button
                type="button"
                onClick={() => setShowSummary((v) => !v)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                  showSummary
                    ? 'border-emerald-700 bg-emerald-700 text-white dark:border-emerald-500 dark:bg-emerald-600'
                    : 'border-stone-300 bg-white text-stone-800 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800'
                }`}
              >
                <FileText className="h-4 w-4" />
                Tóm tắt Given / Find &amp; Công thức
              </button>
            </div>

            {/* Vietnamese Translation Panel */}
            {showTranslation && (
              <div className="mt-4 rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-700 dark:bg-stone-800/60">
                <p className="mb-1.5 text-xs font-bold tracking-wide text-amber-800 uppercase dark:text-amber-400">
                  Bản dịch Tiếng Việt chuẩn vật lý
                </p>
                <div className="text-sm leading-relaxed text-stone-800 dark:text-stone-200">
                  <MathText text={currentItem.viTranslation} />
                </div>
              </div>
            )}

            {/* Given / Find & Formula Panel */}
            {showSummary && (
              <div className="mt-4 space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-900 dark:bg-emerald-950/30">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <p className="mb-1.5 text-xs font-bold tracking-wide text-emerald-800 uppercase dark:text-emerald-400">
                      Đề cho (Given)
                    </p>
                    <ul className="space-y-1 text-sm text-stone-800 dark:text-stone-200">
                      {currentItem.given.map((g, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                          <MathText text={g} />
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="mb-1.5 text-xs font-bold tracking-wide text-emerald-800 uppercase dark:text-emerald-400">
                      Cần tìm (Find)
                    </p>
                    <div className="text-sm font-medium text-stone-900 dark:text-stone-100">
                      <MathText text={currentItem.find} />
                    </div>
                  </div>
                </div>

                <div className="border-t border-emerald-200/80 pt-3 dark:border-emerald-900/70">
                  <p className="mb-1 text-xs font-bold tracking-wide text-emerald-800 uppercase dark:text-emerald-400">
                    Công thức chìa khóa
                  </p>
                  <div className="rounded-lg bg-white/90 px-3 py-2 text-stone-900 dark:bg-stone-900/80 dark:text-stone-100">
                    <MathBlock latex={currentItem.keyFormulaLatex} display />
                  </div>
                </div>
              </div>
            )}

            {/* Prev / Next Navigation */}
            <div className="mt-5 flex items-center justify-between border-t border-stone-200 pt-4 dark:border-stone-800">
              <button
                type="button"
                onClick={() => {
                  const prevIdx =
                    currentItemIndex > 0 ? currentItemIndex - 1 : filteredItems.length - 1;
                  selectQuestion(filteredItems[prevIdx].id);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 dark:hover:bg-stone-800"
              >
                <ChevronLeft className="h-4 w-4" />
                Câu trước
              </button>

              <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
                {currentItemIndex + 1} / {filteredItems.length}
              </span>

              <button
                type="button"
                onClick={() => {
                  const nextIdx =
                    currentItemIndex < filteredItems.length - 1 ? currentItemIndex + 1 : 0;
                  selectQuestion(filteredItems[nextIdx].id);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 dark:hover:bg-stone-800"
              >
                Câu tiếp
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== SUB-TAB 2: GLOSSARY & CONFUSABLE PAIRS ==================== */}
      {subTab === 'glossary' && (
        <div className="space-y-6">
          {/* Search + Topic Filter */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {(['all', 'thermo', 'electrostatics', 'magnetism'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setGlossaryTopic(t)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    glossaryTopic === t
                      ? 'border-amber-800 bg-amber-800 text-white dark:border-amber-500 dark:bg-amber-600'
                      : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
                  }`}
                >
                  {t === 'all' ? `Tất cả (${OISP_GLOSSARY.length})` : TOPIC_META[t].shortLabel}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                type="search"
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                placeholder="Tìm thuật ngữ EN, VI, ký hiệu, bẫy..."
                aria-label="Tìm thuật ngữ OISP"
                className="w-full rounded-lg border border-stone-200 bg-white py-2 pr-3 pl-9 text-sm text-stone-900 outline-none focus:border-amber-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:focus:border-amber-500"
              />
            </div>
          </div>

          {/* Glossary List */}
          {filteredGlossary.length === 0 ? (
            <div className="rounded-xl border border-stone-200 bg-white py-10 text-center text-sm text-stone-500 dark:border-stone-800 dark:bg-stone-900">
              Không tìm thấy thuật ngữ nào khớp với &ldquo;{glossaryQuery}&rdquo;.
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
              {/* Desktop Table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-stone-200 bg-stone-50 text-xs font-bold tracking-wide text-stone-600 uppercase dark:border-stone-800 dark:bg-stone-800/70 dark:text-stone-300">
                      <th className="px-4 py-3">Thuật ngữ (EN)</th>
                      <th className="px-4 py-3">Nghĩa Tiếng Việt</th>
                      <th className="px-4 py-3">Ký hiệu</th>
                      <th className="px-4 py-3">Lưu ý / Bẫy thi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                    {filteredGlossary.map((entry) => (
                      <tr
                        key={entry.id}
                        className="hover:bg-amber-50/40 dark:hover:bg-amber-950/20"
                      >
                        <td className="px-4 py-3 align-top">
                          <div className="font-semibold text-stone-900 dark:text-stone-100">
                            {entry.en}
                          </div>
                          <span
                            className={`mt-1 inline-block rounded border px-1.5 py-0.5 text-[10px] font-semibold ${
                              TOPIC_META[entry.topic].badgeClass
                            }`}
                          >
                            {TOPIC_META[entry.topic].shortLabel}
                          </span>
                        </td>
                        <td className="px-4 py-3 align-top font-medium text-stone-800 dark:text-stone-200">
                          {entry.vi}
                        </td>
                        <td className="px-4 py-3 align-top whitespace-nowrap text-stone-800 dark:text-stone-200">
                          {entry.symbol ? <MathText text={entry.symbol} /> : '—'}
                        </td>
                        <td className="px-4 py-3 align-top text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                          {entry.trap ? <MathText text={entry.trap} /> : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="divide-y divide-stone-200 md:hidden dark:divide-stone-800">
                {filteredGlossary.map((entry) => (
                  <div key={entry.id} className="space-y-1.5 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-bold text-stone-900 dark:text-stone-100">
                        {entry.en}
                      </span>
                      <span
                        className={`shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-semibold ${
                          TOPIC_META[entry.topic].badgeClass
                        }`}
                      >
                        {TOPIC_META[entry.topic].shortLabel}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-amber-900 dark:text-amber-300">
                      {entry.vi}
                    </p>
                    {entry.symbol && (
                      <div className="text-xs text-stone-700 dark:text-stone-300">
                        Ký hiệu: <MathText text={entry.symbol} />
                      </div>
                    )}
                    {entry.trap && (
                      <p className="rounded-lg bg-amber-50/80 px-2.5 py-1.5 text-xs text-stone-700 dark:bg-amber-950/40 dark:text-stone-300">
                        <MathText text={entry.trap} />
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 10 Confusable Pairs */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-700 dark:text-amber-400" />
              <h2 className="text-lg font-extrabold text-stone-900 dark:text-stone-100">
                10 Cặp Khái Niệm Rất Dễ Nhầm (OISP Confusable Pairs)
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {OISP_CONFUSABLE_PAIRS.map((pair, idx) => (
                <div
                  key={pair.id}
                  className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-amber-800 dark:text-amber-400">
                        <ArrowLeftRight className="h-3.5 w-3.5" />
                        Cặp bẫy #{idx + 1}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <div className="rounded-lg border border-sky-200 bg-sky-50/60 p-3 dark:border-sky-900 dark:bg-sky-950/30">
                        <p className="text-xs font-bold text-sky-900 dark:text-sky-300">
                          <MathText text={pair.leftEn} />
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                          <MathText text={pair.leftVi} />
                        </p>
                      </div>

                      <div className="rounded-lg border border-rose-200 bg-rose-50/60 p-3 dark:border-rose-900 dark:bg-rose-950/30">
                        <p className="text-xs font-bold text-rose-900 dark:text-rose-300">
                          <MathText text={pair.rightEn} />
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                          <MathText text={pair.rightVi} />
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50/80 px-3 py-2 text-xs leading-relaxed text-amber-950 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-200">
                    <span className="font-bold">Bẫy đề thi: </span>
                    <MathText text={pair.examTrapNote} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== SUB-TAB 3: 60s MINI-QUIZ ==================== */}
      {subTab === 'quiz' && (
        <div className="mx-auto max-w-2xl space-y-4">
          {quizPhase === 'idle' && (
            <div className="rounded-xl border border-stone-200 bg-white p-6 text-center dark:border-stone-800 dark:bg-stone-900">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-400">
                <Zap className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-extrabold text-stone-900 dark:text-stone-100">
                Mini-Quiz Phản Xạ Thuật Ngữ 60 Giây
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-stone-600 dark:text-stone-400">
                Trả lời nhanh các câu trắc nghiệm 4 lựa chọn xen kẽ{' '}
                <strong className="text-stone-900 dark:text-stone-100">EN → VI</strong> và{' '}
                <strong className="text-stone-900 dark:text-stone-100">VI → EN</strong> từ bộ{' '}
                {OISP_GLOSSARY.length} thuật ngữ OISP trọng tâm.
              </p>

              <div className="mx-auto mt-5 inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-bold text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
                <Trophy className="h-4 w-4" />
                Kỷ lục hiện tại: <span className="font-mono text-base">{bestQuizScore}</span> điểm
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={startQuiz}
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-800 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-amber-900 dark:bg-amber-600 dark:hover:bg-amber-500"
                >
                  <Zap className="h-4 w-4" />
                  Bắt đầu thử thách 60s
                </button>
              </div>
            </div>
          )}

          {quizPhase === 'playing' && currentQuestion && (
            <div className="space-y-4 rounded-xl border border-stone-200 bg-white p-5 sm:p-6 dark:border-stone-800 dark:bg-stone-900">
              {/* Live Stats Bar */}
              <div className="grid grid-cols-3 gap-2">
                <div
                  className={`flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 font-mono text-sm font-bold ${
                    timeLeft <= 10
                      ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300'
                      : 'border-stone-200 bg-stone-50 text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100'
                  }`}
                >
                  <Timer className="h-4 w-4" />
                  {timeLeft}s
                </div>

                <div className="flex items-center justify-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 font-mono text-sm font-bold text-emerald-700 dark:border-stone-700 dark:bg-stone-800 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  Điểm: {score}
                </div>

                <div className="flex items-center justify-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 font-mono text-sm font-bold text-amber-700 dark:border-stone-700 dark:bg-stone-800 dark:text-amber-400">
                  <Flame className="h-4 w-4" />
                  Streak: {streak}
                </div>
              </div>

              {/* Timer progress bar */}
              <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
                <div
                  className={`h-full transition-all duration-500 ${
                    timeLeft <= 10 ? 'bg-rose-600' : 'bg-amber-700 dark:bg-amber-500'
                  }`}
                  style={{ width: `${(timeLeft / QUIZ_DURATION_SECONDS) * 100}%` }}
                />
              </div>

              {/* Prompt */}
              <div className="rounded-xl border border-stone-200 bg-stone-50 p-5 text-center dark:border-stone-700 dark:bg-stone-950/50">
                <div className="mb-2 flex items-center justify-center gap-2">
                  <span className="rounded bg-amber-800 px-2 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-amber-600">
                    {currentQuestion.direction === 'en-to-vi' ? 'EN → VI' : 'VI → EN'}
                  </span>
                  <span
                    className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${
                      TOPIC_META[currentQuestion.entry.topic].badgeClass
                    }`}
                  >
                    {TOPIC_META[currentQuestion.entry.topic].shortLabel}
                  </span>
                </div>
                <p className="text-lg font-extrabold text-stone-900 dark:text-stone-100">
                  {currentQuestion.prompt}
                </p>
              </div>

              {/* 4 Options */}
              <div className="grid grid-cols-1 gap-2.5">
                {currentQuestion.options.map((opt, idx) => {
                  const isChosen = selectedOption === idx;
                  const isCorrect = idx === currentQuestion.correctIndex;
                  const answered = selectedOption !== null;

                  let btnStyle =
                    'border-stone-200 bg-white text-stone-800 hover:border-amber-500 hover:bg-amber-50/50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:border-amber-500 dark:hover:bg-amber-950/30';

                  if (answered) {
                    if (isCorrect) {
                      btnStyle =
                        'border-emerald-600 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200';
                    } else if (isChosen) {
                      btnStyle =
                        'border-rose-600 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-200';
                    } else {
                      btnStyle =
                        'border-stone-200 bg-stone-50 text-stone-400 opacity-70 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-500';
                    }
                  }

                  return (
                    <button
                      key={`${opt}-${idx}`}
                      type="button"
                      disabled={answered}
                      onClick={() => handleSelectOption(idx)}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${btnStyle}`}
                    >
                      <span>
                        <span className="mr-2 font-mono text-xs opacity-70">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        {opt}
                      </span>
                      {answered && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      )}
                      {answered && isChosen && !isCorrect && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-1 text-xs text-stone-500 dark:text-stone-400">
                <span>Đã trả lời: {answeredCount} câu</span>
                <button
                  type="button"
                  onClick={finishQuiz}
                  className="font-semibold text-stone-600 underline hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200"
                >
                  Kết thúc sớm
                </button>
              </div>
            </div>
          )}

          {quizPhase === 'finished' && (
            <div className="space-y-5 rounded-xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900">
              <div className="text-center">
                {score > prevBestBeforeRound && score > 0 && (
                  <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                    <Trophy className="h-3.5 w-3.5" />
                    Kỷ lục mới!
                  </span>
                )}
                <h2 className="text-xl font-extrabold text-stone-900 dark:text-stone-100">
                  Hết giờ! Tổng kết phản xạ 60s
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-stone-200 bg-stone-50 p-3 text-center dark:border-stone-800 dark:bg-stone-800/60">
                  <p className="text-xs text-stone-500 dark:text-stone-400">Điểm lượt này</p>
                  <p className="mt-1 font-mono text-2xl font-extrabold text-amber-800 dark:text-amber-400">
                    {score}
                  </p>
                </div>
                <div className="rounded-xl border border-stone-200 bg-stone-50 p-3 text-center dark:border-stone-800 dark:bg-stone-800/60">
                  <p className="text-xs text-stone-500 dark:text-stone-400">Kỷ lục (Best)</p>
                  <p className="mt-1 font-mono text-2xl font-extrabold text-emerald-700 dark:text-emerald-400">
                    {Math.max(bestQuizScore, score)}
                  </p>
                </div>
                <div className="rounded-xl border border-stone-200 bg-stone-50 p-3 text-center dark:border-stone-800 dark:bg-stone-800/60">
                  <p className="text-xs text-stone-500 dark:text-stone-400">Độ chính xác</p>
                  <p className="mt-1 font-mono text-2xl font-extrabold text-stone-900 dark:text-stone-100">
                    {answeredCount > 0 ? Math.round((score / answeredCount) * 100) : 0}%
                  </p>
                </div>
                <div className="rounded-xl border border-stone-200 bg-stone-50 p-3 text-center dark:border-stone-800 dark:bg-stone-800/60">
                  <p className="text-xs text-stone-500 dark:text-stone-400">Streak cao nhất</p>
                  <p className="mt-1 font-mono text-2xl font-extrabold text-stone-900 dark:text-stone-100">
                    {maxStreak}
                  </p>
                </div>
              </div>

              {/* Missed Terms Review */}
              {missedItems.length > 0 ? (
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold text-rose-800 dark:text-rose-400">
                    Các thuật ngữ vừa trả lời nhầm ({missedItems.length}):
                  </h3>
                  <div className="divide-y divide-stone-200 rounded-xl border border-rose-200 bg-rose-50/40 dark:divide-stone-800 dark:border-rose-900/60 dark:bg-rose-950/20">
                    {missedItems.map((m, idx) => (
                      <div key={`${m.entry.id}-${idx}`} className="space-y-1 p-3 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-bold text-stone-900 dark:text-stone-100">
                            {m.entry.en} → {m.entry.vi}
                          </span>
                          {m.entry.symbol && (
                            <span className="rounded bg-white px-2 py-0.5 text-stone-800 dark:bg-stone-900 dark:text-stone-200">
                              <MathText text={m.entry.symbol} />
                            </span>
                          )}
                        </div>
                        <p className="text-rose-700 dark:text-rose-300">
                          Bạn đã chọn: {m.chosenAnswer}
                        </p>
                        {m.entry.trap && (
                          <p className="text-stone-600 dark:text-stone-400">
                            <MathText text={m.entry.trap} />
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-center text-sm font-semibold text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300">
                  {answeredCount > 0
                    ? 'Tuyệt vời! Bạn không sai câu nào trong lượt vừa rồi.'
                    : 'Chưa có câu trả lời nào — thử bấm Chơi lại để ghi điểm nhé!'}
                </div>
              )}

              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={startQuiz}
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-800 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-amber-900 dark:bg-amber-600 dark:hover:bg-amber-500"
                >
                  <RotateCcw className="h-4 w-4" />
                  Chơi lại 60s
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
