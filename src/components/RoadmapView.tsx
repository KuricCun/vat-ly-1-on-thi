import React, { useMemo, useState, useEffect } from 'react';
import {
  Map,
  CheckSquare,
  Square,
  CheckCircle2,
  Circle,
  Clock,
  ArrowRight,
  ExternalLink,
  BookOpen,
  Youtube,
  FolderOpen,
  ChevronDown,
  ChevronUp,
  ListChecks,
  RotateCcw,
  Play,
  Flame,
  Target,
  Filter,
  FileCheck2,
  Globe,
} from 'lucide-react';
import {
  ChapterBankItem,
  ChapterBankSource,
  ExamAttempt,
  ExamMatchLevel,
  ExamSet,
  NavTab,
  RoadmapTier,
  SbtSection,
} from '../types';
import { ROADMAP_DAYS, ROADMAP_TIER_META, TOTAL_ROADMAP_TASKS } from '../data/roadmap';
import {
  DRIVE_RESOURCES,
  DRIVE_ROOT_URL,
  SBT_PROBLEM_KEY,
  SBT_SECTIONS,
  TOTAL_SBT_PROBLEMS,
} from '../data/sbtChecklist';
import {
  SBT_CHAPTER_EXAMS,
  SBT_QUESTIONS_BY_KEY,
  getSbtQuestionsForSection,
} from '../data/sbt';
import {
  CHAPTER_BANK_EXAMS,
  CHAPTER_BANK_ITEMS,
  CHAPTER_BANK_STATS,
} from '../data/chapterExamBank';
import { TOPIC_META } from '../data/constants';
import { getQuestionTranslation } from '../data/translations';
import { useBilingual } from '../hooks/useBilingual';
import { BilingualTogglePill } from './BilingualText';
import { MathText } from './MathText';
import { ExamSession } from './ExamSession';
import { SbtQuestionModal } from './SbtQuestionModal';

interface Props {
  completedRoadmapIds: string[];
  completedSbtIds: string[];
  bookmarkedIds: string[];
  initialSubTab?: 'roadmap' | 'sbt' | 'exam-tested';
  onToggleBookmark: (id: string) => void;
  onRecordAttempt: (attempt: ExamAttempt, wrongIds: string[], correctIds: string[]) => void;
  onToggleRoadmapTask: (id: string) => void;
  onToggleSbtProblem?: (key: string) => void;
  onSetSbtBulk: (keys: string[], markDone: boolean) => void;
  onNavigate: (tab: NavTab) => void;
}

const TARGET_TAB_LABELS: Record<Exclude<NavTab, 'dashboard' | 'roadmap'>, string> = {
  theory: 'Ôn lý thuyết',
  formulas: 'Công thức',
  exams: 'Luyện đề thi',
  oisp: 'OISP Tiếng Anh',
  studyhub: 'Video & Tự luận',
  flashcards: 'Flashcards',
  calculator: 'Máy tính',
};

const CHAPTER_LABELS: Record<4 | 5 | 6 | 7 | 8, string> = {
  4: 'Ch. 4: Khí lý tưởng',
  5: 'Ch. 5: Nguyên lý NĐLH',
  6: 'Ch. 6: Điện trường tĩnh',
  7: 'Ch. 7: Vật dẫn & Điện môi',
  8: 'Ch. 8: Từ trường tĩnh',
};

function getBankItemProgressKey(item: ChapterBankItem): string {
  return item.source === 'sbt' ? (item.question.sbtKey ?? item.id) : item.id;
}

export const RoadmapView: React.FC<Props> = ({
  completedRoadmapIds,
  completedSbtIds,
  bookmarkedIds,
  initialSubTab,
  onToggleBookmark,
  onRecordAttempt,
  onToggleRoadmapTask,
  onSetSbtBulk,
  onNavigate,
}) => {
  const [subTab, setSubTab] = useState<'roadmap' | 'sbt' | 'exam-tested'>(
    initialSubTab ?? 'roadmap'
  );
  const [tierFilter, setTierFilter] = useState<'all' | RoadmapTier>('all');
  const [audienceFilter, setAudienceFilter] = useState<'all' | 'vi' | 'oisp'>('all');
  const [chapterFilter, setChapterFilter] = useState<'all' | 4 | 5 | 6 | 7 | 8>('all');

  const [examTestedChapter, setExamTestedChapter] = useState<'all' | 4 | 5 | 6 | 7 | 8>('all');
  const [bankSourceFilter, setBankSourceFilter] = useState<'all' | ChapterBankSource>('all');
  const [bankLangFilter, setBankLangFilter] = useState<'all' | 'vi' | 'en'>('all');
  const [examTestedLevel, setExamTestedLevel] = useState<'all' | ExamMatchLevel>('all');
  const [examTestedPattern, setExamTestedPattern] = useState<string>('all');
  const [examTestedUnfinishedOnly, setExamTestedUnfinishedOnly] = useState(false);
  const { showBilingual, toggleBilingual } = useBilingual();

  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [highlightedSectionId, setHighlightedSectionId] = useState<string | null>(null);
  const [modalTarget, setModalTarget] = useState<{
    section?: SbtSection;
    customKeys?: string[];
    customItems?: ChapterBankItem[];
    customTitle?: string;
    key: string;
  } | null>(null);
  const [activeSbtSession, setActiveSbtSession] = useState<ExamSet | null>(null);

  useEffect(() => {
    if (initialSubTab) {
      setSubTab(initialSubTab);
    }
  }, [initialSubTab]);

  const completedRoadmapSet = useMemo(() => new Set(completedRoadmapIds), [completedRoadmapIds]);
  const completedSbtSet = useMemo(() => new Set(completedSbtIds), [completedSbtIds]);

  const roadmapDoneCount = useMemo(
    () =>
      ROADMAP_DAYS.reduce(
        (sum, day) => sum + day.tasks.filter((t) => completedRoadmapSet.has(t.id)).length,
        0
      ),
    [completedRoadmapSet]
  );
  const roadmapPct =
    TOTAL_ROADMAP_TASKS > 0 ? Math.round((roadmapDoneCount / TOTAL_ROADMAP_TASKS) * 100) : 0;

  const sbtDoneCount = useMemo(() => {
    let count = 0;
    for (const sec of SBT_SECTIONS) {
      for (const num of sec.problems) {
        if (completedSbtSet.has(SBT_PROBLEM_KEY(sec.chapter, num))) count += 1;
      }
    }
    return count;
  }, [completedSbtSet]);
  const sbtPct = TOTAL_SBT_PROBLEMS > 0 ? Math.round((sbtDoneCount / TOTAL_SBT_PROBLEMS) * 100) : 0;

  const sbtQuickResources = useMemo(
    () => DRIVE_RESOURCES.filter((r) => r.category === 'sbt'),
    []
  );

  const chapterStats = useMemo(() => {
    const chapters: (4 | 5 | 6 | 7 | 8)[] = [4, 5, 6, 7, 8];
    return chapters.map((ch) => {
      const secs = SBT_SECTIONS.filter((s) => s.chapter === ch);
      let total = 0;
      let done = 0;
      for (const sec of secs) {
        total += sec.problems.length;
        for (const num of sec.problems) {
          if (completedSbtSet.has(SBT_PROBLEM_KEY(sec.chapter, num))) done += 1;
        }
      }
      return { chapter: ch, total, done, pct: total > 0 ? Math.round((done / total) * 100) : 0 };
    });
  }, [completedSbtSet]);

  const filteredDays = useMemo(() => {
    return ROADMAP_DAYS.filter((day) => tierFilter === 'all' || day.tier === tierFilter)
      .map((day) => ({
        ...day,
        visibleTasks: day.tasks.filter((task) => {
          if (audienceFilter === 'all') return true;
          return task.audience === 'all' || task.audience === audienceFilter;
        }),
      }))
      .filter((day) => day.visibleTasks.length > 0);
  }, [tierFilter, audienceFilter]);

  const filteredSbtSections = useMemo(
    () => SBT_SECTIONS.filter((sec) => chapterFilter === 'all' || sec.chapter === chapterFilter),
    [chapterFilter]
  );

  const handleJumpToSbtSection = (sectionId: string) => {
    const targetSec = SBT_SECTIONS.find((s) => s.id === sectionId);
    if (targetSec && chapterFilter !== 'all' && chapterFilter !== targetSec.chapter) {
      setChapterFilter('all');
    }
    setCollapsedSections((prev) => ({ ...prev, [sectionId]: false }));
    setSubTab('sbt');
    setHighlightedSectionId(sectionId);
  };

  useEffect(() => {
    if (subTab !== 'sbt' || !highlightedSectionId) return;
    const scrollTimer = window.setTimeout(() => {
      const el = document.getElementById(`sbt-sec-${highlightedSectionId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
    const clearTimer = window.setTimeout(() => {
      setHighlightedSectionId(null);
    }, 2200);
    return () => {
      window.clearTimeout(scrollTimer);
      window.clearTimeout(clearTimer);
    };
  }, [subTab, highlightedSectionId]);

  const toggleSectionCollapse = (id: string) => {
    setCollapsedSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleStartSectionPractice = (sec: SbtSection) => {
    const qs = getSbtQuestionsForSection(sec.id);
    if (qs.length === 0) return;
    setActiveSbtSession({
      id: `sbt-sec-${sec.id}`,
      code: `SBT CH.${sec.chapter}`,
      title: `SBT Chương ${sec.chapter} — ${sec.subtopic}`,
      subtitle: `${qs.length} câu hỏi chuẩn sách bài tập đã ra thi`,
      durationMinutes: Math.max(20, Math.ceil(qs.length * 1.5)),
      language: 'vi',
      sourceNote: `${sec.chapterTitle} • ${sec.subtopic}`,
      questions: qs,
    });
  };

  const handleStartChapterPractice = (ch: 4 | 5 | 6 | 7 | 8) => {
    const exam = SBT_CHAPTER_EXAMS.find((e) => e.id === `sbt-ch${ch}`);
    if (exam) setActiveSbtSession(exam);
  };

  const bankDoneCount = useMemo(
    () =>
      CHAPTER_BANK_ITEMS.filter((it) => completedSbtSet.has(getBankItemProgressKey(it))).length,
    [completedSbtSet]
  );

  const bankPct =
    CHAPTER_BANK_STATS.total > 0
      ? Math.round((bankDoneCount / CHAPTER_BANK_STATS.total) * 100)
      : 0;

  const chapterBankStats = useMemo(
    () =>
      CHAPTER_BANK_STATS.byChapter.map((st) => {
        const done = CHAPTER_BANK_ITEMS.filter(
          (it) => it.chapter === st.chapter && completedSbtSet.has(getBankItemProgressKey(it))
        ).length;
        return {
          ...st,
          done,
          pct: st.total > 0 ? Math.round((done / st.total) * 100) : 0,
        };
      }),
    [completedSbtSet]
  );

  const availablePatterns = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of CHAPTER_BANK_ITEMS) {
      if (!item.sbtMatch) continue;
      if (examTestedChapter !== 'all' && item.chapter !== examTestedChapter) continue;
      const tag = item.sbtMatch.patternTag;
      counts[tag] = (counts[tag] ?? 0) + 1;
    }
    return Object.entries(counts).map(([tag, count]) => ({ tag, count }));
  }, [examTestedChapter]);

  const filteredBankItems = useMemo(
    () =>
      CHAPTER_BANK_ITEMS.filter((item) => {
        if (examTestedChapter !== 'all' && item.chapter !== examTestedChapter) return false;
        if (bankSourceFilter !== 'all' && item.source !== bankSourceFilter) return false;
        if (bankLangFilter !== 'all' && item.language !== bankLangFilter) return false;
        if (examTestedLevel !== 'all') {
          if (!item.sbtMatch || item.sbtMatch.level !== examTestedLevel) return false;
        }
        if (examTestedPattern !== 'all') {
          if (!item.sbtMatch || item.sbtMatch.patternTag !== examTestedPattern) return false;
        }
        if (examTestedUnfinishedOnly && completedSbtSet.has(getBankItemProgressKey(item))) {
          return false;
        }
        return true;
      }),
    [
      examTestedChapter,
      bankSourceFilter,
      bankLangFilter,
      examTestedLevel,
      examTestedPattern,
      examTestedUnfinishedOnly,
      completedSbtSet,
    ]
  );

  const handleSelectExamTestedChapter = (ch: 'all' | 4 | 5 | 6 | 7 | 8) => {
    setExamTestedChapter(ch);
    setExamTestedPattern('all');
  };

  const handleStartChapterBankExam = (ch: 4 | 5 | 6 | 7 | 8) => {
    const exam = CHAPTER_BANK_EXAMS.find((e) => e.id === `bank-ch${ch}`);
    if (exam) setActiveSbtSession(exam);
  };

  const handleStartFilteredBankSession = () => {
    const qs = filteredBankItems.map((it) => it.question);
    if (qs.length === 0) return;
    const chLabel =
      examTestedChapter === 'all' ? 'Chương 4–8' : `Chương ${examTestedChapter}`;
    setActiveSbtSession({
      id: `bank-filtered-${examTestedChapter}-${Date.now()}`,
      code: 'ÔN RA THI',
      title: `Ôn Câu Đã Ra Thi (${chLabel})`,
      subtitle: `${qs.length} câu lọc từ Đề thi chính thức HCMUT & SBT đã ra thi`,
      durationMinutes: Math.max(20, Math.ceil(qs.length * 1.5)),
      language: bankLangFilter === 'en' ? 'en' : 'vi',
      sourceNote: 'Tổng hợp 27 Đề thi chính thức HCMUT + SBT A1 đã ra thi',
      questions: qs,
    });
  };

  if (activeSbtSession) {
    return (
      <ExamSession
        exam={activeSbtSession}
        mode="practice"
        bookmarkedIds={bookmarkedIds}
        onToggleBookmark={onToggleBookmark}
        onQuestionAnsweredCorrectly={(q) => {
          onSetSbtBulk([q.sbtKey ?? q.id], true);
        }}
        onFinish={(attempt, wrongIds, correctIds) => {
          onRecordAttempt(attempt, wrongIds, correctIds);
          if (correctIds.length > 0) {
            const correctSet = new Set(correctIds);
            const keys = activeSbtSession.questions
              .filter((q) => correctSet.has(q.id))
              .map((q) => q.sbtKey ?? q.id);
            if (keys.length > 0) onSetSbtBulk(keys, true);
          }
        }}
        onExit={() => setActiveSbtSession(null)}
      />
    );
  }

  return (
    <div className="space-y-5">
      {/* Header & Sub-tabs */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-stone-200 bg-white p-5 sm:flex-row sm:items-center dark:border-stone-800 dark:bg-stone-900">
        <div>
          <h1 className="text-xl font-extrabold text-stone-900 dark:text-stone-100">
            Lộ Trình 7 Ngày &amp; Ngân Hàng Câu Đã Ra Thi
          </h1>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            Bám sát mục tiêu 6.0–8.0+ Cuối kỳ (Ch. 4–8) cho cả hệ Đại trà &amp; OISP, đồng bộ tiến
            độ từng câu.
          </p>
        </div>

        <div className="inline-flex flex-wrap rounded-lg border border-stone-200 bg-stone-100 p-1 dark:border-stone-700 dark:bg-stone-800">
          <button
            type="button"
            onClick={() => setSubTab('roadmap')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
              subTab === 'roadmap'
                ? 'bg-white text-amber-900 shadow-xs dark:bg-stone-900 dark:text-amber-400'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <Map className="h-3.5 w-3.5" />
            Lộ trình 7 ngày (6–8đ)
          </button>
          <button
            type="button"
            onClick={() => setSubTab('exam-tested')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
              subTab === 'exam-tested'
                ? 'bg-white text-amber-900 shadow-xs dark:bg-stone-900 dark:text-amber-400'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <Flame className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
            Ôn Câu Đã Ra Thi ({CHAPTER_BANK_STATS.total})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('sbt')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
              subTab === 'sbt'
                ? 'bg-white text-amber-900 shadow-xs dark:bg-stone-900 dark:text-amber-400'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <ListChecks className="h-3.5 w-3.5" />
            Checklist SBT Đã Ra Thi ({TOTAL_SBT_PROBLEMS})
          </button>
        </div>
      </div>

      {/* ================= SUB-TAB 1: ROADMAP 7 DAYS ================= */}
      {subTab === 'roadmap' && (
        <div className="space-y-5">
          {/* Overall Progress + Tier Summary */}
          <div className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <div className="text-sm font-bold text-stone-900 dark:text-stone-100">
                  Tiến độ Lộ trình 7 ngày
                </div>
                <div className="text-xs text-stone-500 dark:text-stone-400">
                  Đã hoàn thành {roadmapDoneCount}/{TOTAL_ROADMAP_TASKS} nhiệm vụ trọng tâm
                </div>
              </div>
              <div className="text-lg font-extrabold text-amber-800 dark:text-amber-400">
                {roadmapPct}%
              </div>
            </div>
            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-stone-100 dark:bg-stone-800">
              <div
                className="h-full rounded-full bg-amber-700 transition-all duration-300 dark:bg-amber-500"
                style={{ width: `${roadmapPct}%` }}
              />
            </div>

            {/* 3 Tier Legend */}
            <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
              {(['tier1', 'tier2', 'tier3'] as RoadmapTier[]).map((tierKey) => {
                const meta = ROADMAP_TIER_META[tierKey];
                const active = tierFilter === tierKey;
                return (
                  <button
                    key={tierKey}
                    type="button"
                    onClick={() => setTierFilter(active ? 'all' : tierKey)}
                    className={`rounded-lg border p-3 text-left transition ${
                      active
                        ? 'border-amber-600 bg-amber-50/70 ring-1 ring-amber-500/40 dark:border-amber-500 dark:bg-amber-950/30'
                        : 'border-stone-200 bg-stone-50/60 hover:bg-stone-100/70 dark:border-stone-800 dark:bg-stone-800/40 dark:hover:bg-stone-800'
                    }`}
                  >
                    <span
                      className={`inline-block rounded-md border px-2 py-0.5 text-[11px] font-bold ${meta.badgeClass}`}
                    >
                      {meta.label}
                    </span>
                    <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                      {meta.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filters Bar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                Mốc mục tiêu:
              </span>
              {(['all', 'tier1', 'tier2', 'tier3'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTierFilter(t)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    tierFilter === t
                      ? 'border-amber-800 bg-amber-800 text-white dark:border-amber-500 dark:bg-amber-600'
                      : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
                  }`}
                >
                  {t === 'all' ? 'Tất cả 7 ngày' : ROADMAP_TIER_META[t].label.split(' — ')[0]}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-stone-500 dark:text-stone-400">Hệ:</span>
              {(['all', 'vi', 'oisp'] as const).map((aud) => (
                <button
                  key={aud}
                  type="button"
                  onClick={() => setAudienceFilter(aud)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    audienceFilter === aud
                      ? 'border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900'
                      : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
                  }`}
                >
                  {aud === 'all' ? 'Tất cả' : aud === 'vi' ? 'Đại trà (VI)' : 'OISP (EN)'}
                </button>
              ))}
            </div>
          </div>

          {/* 7-Day Timeline Cards */}
          <div className="space-y-4">
            {filteredDays.map((day) => {
              const tierMeta = ROADMAP_TIER_META[day.tier];
              const dayDone = day.visibleTasks.filter((t) => completedRoadmapSet.has(t.id)).length;
              const dayTotal = day.visibleTasks.length;
              const dayComplete = dayDone === dayTotal && dayTotal > 0;

              return (
                <section
                  key={day.day}
                  className={`rounded-xl border bg-white p-5 transition dark:bg-stone-900 ${
                    dayComplete
                      ? 'border-emerald-300/90 dark:border-emerald-800/80'
                      : 'border-stone-200 dark:border-stone-800'
                  }`}
                >
                  {/* Day Header */}
                  <div className="flex flex-col justify-between gap-3 border-b border-stone-100 pb-4 sm:flex-row sm:items-start dark:border-stone-800">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-md bg-stone-900 px-2.5 py-0.5 font-mono text-xs font-bold text-amber-200 dark:bg-stone-800">
                          Ngày {day.day}
                        </span>
                        <span
                          className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-bold ${tierMeta.badgeClass}`}
                        >
                          {tierMeta.label}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-stone-500 dark:text-stone-400">
                          <Clock className="h-3.5 w-3.5" />
                          {day.estHours}
                        </span>
                      </div>
                      <h2 className="text-base font-extrabold text-stone-900 dark:text-stone-100">
                        {day.title}
                      </h2>
                      <p className="text-xs text-stone-600 dark:text-stone-400">{day.goal}</p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 self-start rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-bold text-stone-700 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200">
                      {dayComplete ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Circle className="h-4 w-4 text-amber-700 dark:text-amber-400" />
                      )}
                      <span>
                        {dayDone}/{dayTotal} xong
                      </span>
                    </div>
                  </div>

                  {/* Tasks List */}
                  <div className="mt-4 space-y-2.5">
                    {day.visibleTasks.map((task) => {
                      const done = completedRoadmapSet.has(task.id);
                      const tabLabel =
                        task.targetTab && task.targetTab in TARGET_TAB_LABELS
                          ? TARGET_TAB_LABELS[
                              task.targetTab as Exclude<NavTab, 'dashboard' | 'roadmap'>
                            ]
                          : null;

                      return (
                        <div
                          key={task.id}
                          className={`flex flex-col justify-between gap-3 rounded-lg border p-3.5 transition sm:flex-row sm:items-center ${
                            done
                              ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/60 dark:bg-emerald-950/20'
                              : 'border-stone-200 bg-stone-50/50 hover:border-amber-300 dark:border-stone-800 dark:bg-stone-800/30 dark:hover:border-amber-700'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <button
                              type="button"
                              onClick={() => onToggleRoadmapTask(task.id)}
                              aria-label={
                                done
                                  ? `Bỏ đánh dấu ${task.title}`
                                  : `Đánh dấu hoàn thành ${task.title}`
                              }
                              className="mt-0.5 shrink-0 text-amber-800 transition hover:scale-105 dark:text-amber-400"
                            >
                              {done ? (
                                <CheckSquare className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                              ) : (
                                <Square className="h-5 w-5 text-stone-400 hover:text-amber-700 dark:text-stone-500" />
                              )}
                            </button>

                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => onToggleRoadmapTask(task.id)}
                                  className={`text-left text-sm font-bold transition ${
                                    done
                                      ? 'text-stone-500 line-through dark:text-stone-400'
                                      : 'text-stone-900 dark:text-stone-100'
                                  }`}
                                >
                                  {task.title}
                                </button>
                                {task.audience === 'oisp' && (
                                  <span className="rounded border border-indigo-300 bg-indigo-50 px-1.5 py-0.5 text-[10px] font-bold text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
                                    OISP (EN)
                                  </span>
                                )}
                                {task.audience === 'vi' && (
                                  <span className="rounded border border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                                    Đại trà
                                  </span>
                                )}
                              </div>
                              <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                                <MathText text={task.detail} />
                              </p>
                            </div>
                          </div>

                          {/* Deep-link Action Buttons */}
                          <div className="flex shrink-0 flex-wrap items-center gap-2 pl-8 sm:pl-0">
                            {task.sbtRef && (
                              <button
                                type="button"
                                onClick={() => handleJumpToSbtSection(task.sbtRef!)}
                                className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-900 transition hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300 dark:hover:bg-amber-900/60"
                              >
                                <ListChecks className="h-3.5 w-3.5" />
                                Mở Checklist SBT
                              </button>
                            )}
                            {task.targetTab && tabLabel && (
                              <button
                                type="button"
                                onClick={() => onNavigate(task.targetTab!)}
                                className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-800 transition hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
                              >
                                {tabLabel}
                                <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      )}

      {/* ================= SUB-TAB 2: SBT A1 CHECKLIST (EXAM-TESTED ONLY) ================= */}
      {subTab === 'sbt' && (
        <div className="space-y-5">
          {/* Overall SBT Progress & Per-Chapter Breakdown */}
          <div className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-sm font-bold text-stone-900 dark:text-stone-100">
                  Checklist SBT Đã Ra Thi ({TOTAL_SBT_PROBLEMS} bài trọng tâm Ch. 4–8)
                </h2>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  Đã đánh dấu {sbtDoneCount}/{TOTAL_SBT_PROBLEMS} bài SBT đã đối chiếu với 27 đề thi HCMUT
                </p>
              </div>
              <div className="text-lg font-extrabold text-amber-800 dark:text-amber-400">
                {sbtPct}%
              </div>
            </div>

            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-stone-100 dark:bg-stone-800">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-300 dark:bg-emerald-500"
                style={{ width: `${sbtPct}%` }}
              />
            </div>

            {/* Per-chapter Filter Cards */}
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {chapterStats.map((st) => {
                const active = chapterFilter === st.chapter;
                return (
                  <button
                    key={st.chapter}
                    type="button"
                    onClick={() => setChapterFilter(active ? 'all' : st.chapter)}
                    className={`rounded-lg border p-3 text-left transition ${
                      active
                        ? 'border-amber-700 bg-amber-50 ring-1 ring-amber-500/40 dark:border-amber-500 dark:bg-amber-950/30'
                        : 'border-stone-200 bg-stone-50/70 hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-800/40 dark:hover:bg-stone-800'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-stone-900 dark:text-stone-100">
                        {CHAPTER_LABELS[st.chapter]}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-amber-800 dark:text-amber-400">
                        {st.pct}%
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] text-stone-500 dark:text-stone-400">
                      {st.done}/{st.total} bài
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-700">
                      <div
                        className="h-full rounded-full bg-amber-700 dark:bg-amber-500"
                        style={{ width: `${st.pct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Links to SBT PDFs & YouTube Playlist */}
          <div className="rounded-xl border border-amber-200/80 bg-amber-50/50 p-4 dark:border-amber-900/60 dark:bg-amber-950/20">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="text-xs font-bold text-amber-900 dark:text-amber-300">
                Tài liệu Sách Bài Tập &amp; Video Giải SBT Vật Lý 1 (HCMUT)
              </div>
              <a
                href={DRIVE_ROOT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 self-start rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-xs font-semibold text-amber-900 transition hover:bg-amber-50 dark:border-amber-800 dark:bg-stone-900 dark:text-amber-300"
              >
                <FolderOpen className="h-3.5 w-3.5" />
                Mở Kho Drive gốc
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {sbtQuickResources.map((res) => (
                <a
                  key={res.id}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between gap-2 rounded-lg border border-stone-200 bg-white p-3 transition hover:border-amber-400 hover:shadow-xs dark:border-stone-800 dark:bg-stone-900 dark:hover:border-amber-700"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      {res.badge === 'YouTube' ? (
                        <Youtube className="h-4 w-4 shrink-0 text-rose-600" />
                      ) : (
                        <BookOpen className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
                      )}
                      <span className="truncate text-xs font-bold text-stone-900 dark:text-stone-100">
                        {res.title}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-[11px] text-stone-500 dark:text-stone-400">
                      {res.description}
                    </p>
                  </div>
                  <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-stone-400" />
                </a>
              ))}
            </div>
          </div>

          {/* Chapter Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setChapterFilter('all')}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  chapterFilter === 'all'
                    ? 'border-amber-800 bg-amber-800 text-white dark:border-amber-500 dark:bg-amber-600'
                    : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
                }`}
              >
                Tất cả Chương 4–8 ({TOTAL_SBT_PROBLEMS})
              </button>
              {([4, 5, 6, 7, 8] as const).map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setChapterFilter(ch)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    chapterFilter === ch
                      ? 'border-amber-800 bg-amber-800 text-white dark:border-amber-500 dark:bg-amber-600'
                      : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
                  }`}
                >
                  Chương {ch}
                </button>
              ))}
            </div>

            {chapterFilter !== 'all' && (
              <button
                type="button"
                onClick={() => handleStartChapterPractice(chapterFilter)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-800 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-amber-700 dark:bg-amber-600 dark:hover:bg-amber-500"
              >
                <Play className="h-3.5 w-3.5" />
                Luyện cả Chương {chapterFilter}
              </button>
            )}
          </div>

          <div className="rounded-lg border border-sky-200/80 bg-sky-50/70 px-3.5 py-2 text-xs text-sky-900 dark:border-sky-900/60 dark:bg-sky-950/30 dark:text-sky-200">
            Bấm vào bất kỳ số bài nào bên dưới để mở đề &amp; làm trắc nghiệm trực tiếp trên web —
            làm đúng tự động tick xanh!
          </div>

          {/* SBT Sections */}
          <div className="space-y-4">
            {filteredSbtSections.map((sec) => {
              const keys = sec.problems.map((num) => SBT_PROBLEM_KEY(sec.chapter, num));
              const doneInSec = keys.filter((k) => completedSbtSet.has(k)).length;
              const allDone = doneInSec === keys.length && keys.length > 0;
              const collapsed = Boolean(collapsedSections[sec.id]);
              const isHighlighted = highlightedSectionId === sec.id;
              const topicMeta = TOPIC_META[sec.topic];

              return (
                <section
                  key={sec.id}
                  id={`sbt-sec-${sec.id}`}
                  className={`rounded-xl border bg-white p-5 transition dark:bg-stone-900 ${
                    isHighlighted
                      ? 'border-amber-500 ring-2 ring-amber-400/50 dark:border-amber-400'
                      : allDone
                        ? 'border-emerald-300/90 dark:border-emerald-800/80'
                        : 'border-stone-200 dark:border-stone-800'
                  }`}
                >
                  {/* Section Header */}
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${topicMeta.badgeClass}`}
                        >
                          {topicMeta.shortLabel}
                        </span>
                        <span className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                          {sec.chapterTitle}
                        </span>
                      </div>
                      <h3 className="text-base font-extrabold text-stone-900 dark:text-stone-100">
                        {sec.subtopic}{' '}
                        <span className="font-mono text-xs font-semibold text-stone-500 dark:text-stone-400">
                          ({doneInSec}/{sec.problems.length} bài)
                        </span>
                      </h3>
                      <p className="text-xs text-stone-500 dark:text-stone-400">
                        Danh sách bài: {sec.rawRangeText}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleStartSectionPractice(sec)}
                        className="inline-flex items-center gap-1 rounded-lg bg-amber-800 px-2.5 py-1.5 text-xs font-bold text-white transition hover:bg-amber-700 dark:bg-amber-600 dark:hover:bg-amber-500"
                      >
                        <Play className="h-3.5 w-3.5" />
                        Luyện nhóm này ({sec.problems.length} câu)
                      </button>
                      <button
                        type="button"
                        onClick={() => onSetSbtBulk(keys, true)}
                        disabled={allDone}
                        className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-45 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Đánh dấu tất cả
                      </button>
                      <button
                        type="button"
                        onClick={() => onSetSbtBulk(keys, false)}
                        disabled={doneInSec === 0}
                        className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-45 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Bỏ chọn hết
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSectionCollapse(sec.id)}
                        aria-label={collapsed ? 'Mở rộng danh sách bài' : 'Thu gọn danh sách bài'}
                        className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
                      >
                        {collapsed ? (
                          <>
                            Mở
                            <ChevronDown className="h-3.5 w-3.5" />
                          </>
                        ) : (
                          <>
                            Thu gọn
                            <ChevronUp className="h-3.5 w-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Clickable Problem Number Chips */}
                  {!collapsed && (
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-stone-100 pt-4 dark:border-stone-800">
                      {sec.problems.map((num) => {
                        const key = SBT_PROBLEM_KEY(sec.chapter, num);
                        const checked = completedSbtSet.has(key);
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setModalTarget({ section: sec, key })}
                            aria-pressed={checked}
                            title={`Mở Chương ${sec.chapter} - Bài ${num}`}
                            className={`inline-flex min-w-[3.1rem] items-center justify-center gap-1 rounded-lg border px-2.5 py-1.5 font-mono text-xs font-bold transition ${
                              checked
                                ? 'border-emerald-500 bg-emerald-600 text-white shadow-xs hover:bg-emerald-700 dark:border-emerald-600 dark:bg-emerald-600'
                                : 'border-stone-200 bg-stone-50 text-stone-700 hover:border-amber-400 hover:bg-amber-50 hover:text-amber-900 dark:border-stone-700 dark:bg-stone-800/70 dark:text-stone-200 dark:hover:border-amber-600 dark:hover:bg-amber-950/40'
                            }`}
                          >
                            {checked && <CheckCircle2 className="h-3 w-3 shrink-0" />}
                            <span>{num}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </div>
      )}

      {/* ================= SUB-TAB 3: UNIFIED EXAM-TESTED BANK (OFFICIAL EXAMS + SBT) ================= */}
      {subTab === 'exam-tested' && (
        <div className="space-y-5">
          {/* Overview Banner & Progress */}
          <div className="rounded-xl border border-amber-200/90 bg-gradient-to-br from-amber-50/90 via-white to-stone-50 p-5 dark:border-amber-900/60 dark:from-amber-950/30 dark:via-stone-900 dark:to-stone-900">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 dark:border-amber-700/60 dark:bg-amber-950/60 dark:text-amber-300">
                  <Flame className="h-3 w-3" />
                  Ngân hàng chuẩn đề thi thật (27 đề HCMUT + SBT đã ra thi)
                </div>
                <h2 className="text-base font-extrabold text-stone-900 dark:text-stone-100">
                  Ôn Câu Đã Ra Thi (Ch. 4–8)
                </h2>
                <p className="text-xs text-stone-600 dark:text-stone-400">
                  Tổng hợp{' '}
                  <strong className="text-amber-900 dark:text-amber-300">
                    {CHAPTER_BANK_STATS.total} câu đã ra thi
                  </strong>{' '}
                  ({CHAPTER_BANK_STATS.officialCount} câu Đề thi thật lọc trùng +{' '}
                  {CHAPTER_BANK_STATS.sbtCount} bài SBT đã đối chiếu đề chính thức).
                </p>
              </div>
              <div className="shrink-0 text-left sm:text-right">
                <div className="text-2xl font-extrabold text-amber-800 dark:text-amber-400">
                  {bankDoneCount}/{CHAPTER_BANK_STATS.total}
                </div>
                <div className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                  Đã hoàn thành ({bankPct}%)
                </div>
              </div>
            </div>

            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
              <div
                className="h-full rounded-full bg-amber-600 transition-all duration-300 dark:bg-amber-500"
                style={{ width: `${bankPct}%` }}
              />
            </div>

            {/* 5 Per-chapter Breakdown Cards */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {chapterBankStats.map((st) => {
                const isSelected = examTestedChapter === st.chapter;
                return (
                  <div
                    key={st.chapter}
                    className={`flex flex-col justify-between rounded-xl border p-3.5 transition ${
                      isSelected
                        ? 'border-amber-600 bg-amber-50/90 ring-1 ring-amber-500/40 dark:border-amber-500 dark:bg-amber-950/35'
                        : 'border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900/90'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-extrabold text-stone-900 dark:text-stone-100">
                          {CHAPTER_LABELS[st.chapter]}
                        </span>
                        <span className="font-mono text-[11px] font-bold text-amber-800 dark:text-amber-400">
                          {st.pct}%
                        </span>
                      </div>
                      <div className="mt-1 text-xs font-bold text-stone-800 dark:text-stone-200">
                        Tổng {st.total} câu
                      </div>
                      <div className="mt-0.5 text-[11px] text-stone-500 dark:text-stone-400">
                        {st.officialCount} Đề thi thật + {st.sbtCount} SBT ra thi
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-stone-100 dark:bg-stone-800">
                        <div
                          className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500"
                          style={{ width: `${st.pct}%` }}
                        />
                      </div>
                      <div className="mt-1 text-[10px] font-medium text-stone-500 dark:text-stone-400">
                        Đã làm: {st.done}/{st.total} câu
                      </div>
                    </div>

                    <div className="mt-3 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleStartChapterBankExam(st.chapter)}
                        className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-amber-800 px-2 py-1.5 text-[11px] font-bold text-white transition hover:bg-amber-700 dark:bg-amber-600 dark:hover:bg-amber-500"
                      >
                        <Play className="h-3 w-3" />
                        Luyện cả chương
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleSelectExamTestedChapter(isSelected ? 'all' : st.chapter)
                        }
                        className={`rounded-lg border px-2 py-1.5 text-[11px] font-semibold transition ${
                          isSelected
                            ? 'border-amber-700 bg-amber-100 text-amber-900 dark:border-amber-500 dark:bg-amber-900/50 dark:text-amber-200'
                            : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300'
                        }`}
                      >
                        {isSelected ? 'Đang lọc' : 'Lọc xem'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Filters & Start Filtered Session */}
          <div className="space-y-3 rounded-xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-stone-700 dark:text-stone-300">
                  <Filter className="h-3.5 w-3.5" />
                  Chương:
                </span>
                <button
                  type="button"
                  onClick={() => handleSelectExamTestedChapter('all')}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                    examTestedChapter === 'all'
                      ? 'border-amber-800 bg-amber-800 text-white dark:border-amber-500 dark:bg-amber-600'
                      : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300'
                  }`}
                >
                  Tất cả ({CHAPTER_BANK_STATS.total})
                </button>
                {([4, 5, 6, 7, 8] as const).map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => handleSelectExamTestedChapter(ch)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                      examTestedChapter === ch
                        ? 'border-amber-800 bg-amber-800 text-white dark:border-amber-500 dark:bg-amber-600'
                        : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300'
                    }`}
                  >
                    Ch. {ch}
                  </button>
                ))}
              </div>

              <button
                type="button"
                disabled={filteredBankItems.length === 0}
                onClick={handleStartFilteredBankSession}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-800 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-amber-700 disabled:opacity-45 dark:bg-amber-600 dark:hover:bg-amber-500"
              >
                <Play className="h-3.5 w-3.5" />
                Luyện bộ đang lọc ({filteredBankItems.length} câu)
              </button>
            </div>

            {/* Source & Language Filters */}
            <div className="flex flex-wrap items-center gap-3 border-t border-stone-100 pt-3 dark:border-stone-800">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                  Nguồn:
                </span>
                {(
                  [
                    { id: 'all', label: 'Tất cả' },
                    { id: 'official-exam', label: `Đề thi thật (${CHAPTER_BANK_STATS.officialCount})` },
                    { id: 'sbt', label: `SBT ra thi (${CHAPTER_BANK_STATS.sbtCount})` },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setBankSourceFilter(opt.id)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                      bankSourceFilter === opt.id
                        ? 'border-indigo-700 bg-indigo-700 text-white dark:border-indigo-500 dark:bg-indigo-600'
                        : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-semibold text-stone-500 dark:text-stone-400">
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
                    onClick={() => setBankLangFilter(opt.id)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                      bankLangFilter === opt.id
                        ? 'border-stone-800 bg-stone-800 text-white dark:border-stone-200 dark:bg-stone-200 dark:text-stone-900'
                        : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300'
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

            {/* SBT Match Level, Pattern & Unfinished Filters */}
            <div className="flex flex-wrap items-center gap-2 border-t border-stone-100 pt-3 dark:border-stone-800">
              <button
                type="button"
                onClick={() => setExamTestedLevel('all')}
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  examTestedLevel === 'all'
                    ? 'border-stone-800 bg-stone-800 text-white dark:border-stone-200 dark:bg-stone-200 dark:text-stone-900'
                    : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300'
                }`}
              >
                Tất cả mức độ
              </button>
              <button
                type="button"
                onClick={() => setExamTestedLevel('exact')}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  examTestedLevel === 'exact'
                    ? 'border-amber-600 bg-amber-100 text-amber-950 dark:border-amber-500 dark:bg-amber-950/70 dark:text-amber-200'
                    : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300'
                }`}
              >
                <Flame className="h-3 w-3 text-amber-600" />
                SBT trùng sát đề
              </button>
              <button
                type="button"
                onClick={() => setExamTestedLevel('pattern')}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  examTestedLevel === 'pattern'
                    ? 'border-sky-600 bg-sky-100 text-sky-950 dark:border-sky-500 dark:bg-sky-950/70 dark:text-sky-200'
                    : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300'
                }`}
              >
                <Target className="h-3 w-3 text-sky-600" />
                SBT cùng dạng thi
              </button>

              <select
                value={examTestedPattern}
                onChange={(e) => setExamTestedPattern(e.target.value)}
                aria-label="Lọc theo dạng bài SBT ra thi"
                className="rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-semibold text-stone-700 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
              >
                <option value="all">Tất cả dạng bài ({availablePatterns.length} dạng)</option>
                {availablePatterns.map((p) => (
                  <option key={p.tag} value={p.tag}>
                    {p.tag} ({p.count})
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setExamTestedUnfinishedOnly((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  examTestedUnfinishedOnly
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200'
                    : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300'
                }`}
              >
                {examTestedUnfinishedOnly ? (
                  <CheckSquare className="h-3.5 w-3.5" />
                ) : (
                  <Square className="h-3.5 w-3.5" />
                )}
                Chỉ câu chưa làm
              </button>
            </div>
          </div>

          {/* Filtered Bank Items List */}
          {filteredBankItems.length === 0 ? (
            <div className="rounded-xl border border-stone-200 bg-white p-8 text-center text-sm text-stone-500 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-400">
              Không có câu hỏi nào khớp bộ lọc hiện tại. Hãy nới lỏng điều kiện lọc ở trên.
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {filteredBankItems.map((item) => {
                const progressKey = getBankItemProgressKey(item);
                const isDone = completedSbtSet.has(progressKey);
                const topicMeta = TOPIC_META[item.question.topic];
                const translation = getQuestionTranslation(item.question.id);
                const modalTitle =
                  examTestedChapter === 'all'
                    ? 'Ôn Câu Đã Ra Thi (Ch. 4–8)'
                    : `${CHAPTER_LABELS[examTestedChapter]} — Đã Ra Thi`;

                return (
                  <div
                    key={item.id}
                    role="button"
                    tabIndex={0}
                    onClick={() =>
                      setModalTarget({
                        customItems: filteredBankItems,
                        customTitle: modalTitle,
                        key: item.id,
                      })
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setModalTarget({
                          customItems: filteredBankItems,
                          customTitle: modalTitle,
                          key: item.id,
                        });
                      }
                    }}
                    className={`group flex cursor-pointer flex-col justify-between rounded-xl border p-4 text-left transition hover:border-amber-500 hover:shadow-xs dark:hover:border-amber-600 ${
                      isDone
                        ? 'border-emerald-300/90 bg-emerald-50/30 dark:border-emerald-800/70 dark:bg-emerald-950/15'
                        : 'border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold ${topicMeta.badgeClass}`}
                          >
                            Ch.{item.chapter} •{' '}
                            {item.source === 'official-exam'
                              ? `Câu ${item.question.number}`
                              : `Bài ${item.question.number}`}
                          </span>

                          {item.source === 'official-exam' ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-indigo-300 bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-900 dark:border-indigo-700/60 dark:bg-indigo-950/60 dark:text-indigo-300">
                              <FileCheck2 className="h-2.5 w-2.5" />
                              Đề thi thật
                            </span>
                          ) : (
                            item.sbtMatch && (
                              <span
                                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                                  item.sbtMatch.level === 'exact'
                                    ? 'border-amber-300 bg-amber-100 text-amber-900 dark:border-amber-700/60 dark:bg-amber-950/60 dark:text-amber-300'
                                    : 'border-sky-300 bg-sky-100 text-sky-900 dark:border-sky-700/60 dark:bg-sky-950/60 dark:text-sky-300'
                                }`}
                              >
                                {item.sbtMatch.level === 'exact' ? (
                                  <>
                                    <Flame className="h-2.5 w-2.5" />
                                    Trùng sát đề
                                  </>
                                ) : (
                                  <>
                                    <Target className="h-2.5 w-2.5" />
                                    Cùng dạng thi
                                  </>
                                )}
                              </span>
                            )
                          )}

                          {item.language === 'en' && (
                            <span className="inline-flex items-center gap-0.5 rounded-full border border-sky-300 bg-sky-50 px-1.5 py-0.5 text-[10px] font-bold text-sky-800 dark:border-sky-700/60 dark:bg-sky-950/60 dark:text-sky-300">
                              <Globe className="h-2.5 w-2.5" />
                              EN
                            </span>
                          )}
                        </div>

                        {isDone && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                            <CheckCircle2 className="h-3 w-3" />
                            Đã làm
                          </span>
                        )}
                      </div>

                      {item.sbtMatch ? (
                        <div className="mt-2 text-xs font-bold text-amber-900 dark:text-amber-300">
                          Dạng: {item.sbtMatch.patternTag}
                        </div>
                      ) : (
                        <div className="mt-2 text-xs font-bold text-indigo-900 dark:text-indigo-300">
                          {item.sourceLabel}
                          {item.question.lo ? ` • ${item.question.lo}` : ''}
                        </div>
                      )}

                      <div className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                        <MathText text={item.question.text} />
                      </div>
                      {showBilingual && translation && (
                        <div className="mt-1.5 line-clamp-2 rounded border border-sky-200/70 bg-sky-50/40 px-2 py-1 text-[11px] leading-relaxed text-stone-600 dark:border-sky-900/50 dark:bg-sky-950/20 dark:text-stone-300">
                          <span className="mr-1 font-mono text-[9.5px] font-bold uppercase text-sky-700 dark:text-sky-400">
                            {translation.lang === 'en' ? 'EN:' : 'VI:'}
                          </span>
                          <MathText text={translation.text} />
                        </div>
                      )}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-2.5 dark:border-stone-800">
                      <div className="flex flex-wrap items-center gap-1">
                        {item.sbtMatch ? (
                          item.sbtMatch.examRefs.map((ref) => (
                            <span
                              key={ref}
                              className="rounded border border-stone-200 bg-stone-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-stone-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
                            >
                              Đề {ref}
                            </span>
                          ))
                        ) : (
                          <span className="rounded border border-stone-200 bg-stone-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-stone-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300">
                            {item.sourceLabel}
                          </span>
                        )}
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 group-hover:underline dark:text-amber-400">
                        Làm bài
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {modalTarget && (
        <SbtQuestionModal
          section={modalTarget.section}
          customKeys={modalTarget.customKeys}
          customItems={modalTarget.customItems}
          customTitle={modalTarget.customTitle}
          initialKey={modalTarget.key}
          questionsByKey={SBT_QUESTIONS_BY_KEY}
          completedSbtSet={completedSbtSet}
          bookmarkedIds={bookmarkedIds}
          onToggleBookmark={onToggleBookmark}
          onMarkSbtDone={(key, done) => onSetSbtBulk([key], done)}
          onClose={() => setModalTarget(null)}
        />
      )}
    </div>
  );
};
