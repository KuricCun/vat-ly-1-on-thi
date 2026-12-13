import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Map,
  Languages,
  BookOpen,
  BookCheck,
  ClipboardCheck,
  Layers,
  Calculator,
  Atom,
  Moon,
  Sun,
  Youtube,
} from 'lucide-react';
import { NavTab } from './types';
import { useProgress } from './hooks/useProgress';
import { BilingualProvider, useBilingual } from './hooks/useBilingual';
import { DashboardView } from './components/DashboardView';
import { RoadmapView } from './components/RoadmapView';
import { OispView } from './components/OispView';
import { FormulasView } from './components/FormulasView';
import { TheoryView } from './components/TheoryView';
import { ExamView } from './components/ExamView';
import { FlashcardsView } from './components/FlashcardsView';
import { CalculatorView } from './components/CalculatorView';
import { StudyHubView } from './components/StudyHubView';
import { ConstantsModal } from './components/ConstantsModal';
import { PrintableCheatSheet } from './components/PrintableCheatSheet';

const NAV_ITEMS: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] =
  [
    { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard },
    { id: 'roadmap', label: 'Lộ trình & SBT', icon: Map },
    { id: 'oisp', label: 'Dịch đề OISP', icon: Languages },
    { id: 'formulas', label: 'Công thức', icon: BookOpen },
    { id: 'theory', label: 'Ôn lý thuyết', icon: BookCheck },
    { id: 'exams', label: 'Luyện đề', icon: ClipboardCheck },
    { id: 'studyhub', label: 'Tài liệu & Video', icon: Youtube },
    { id: 'flashcards', label: 'Flashcards', icon: Layers },
    { id: 'calculator', label: 'Máy tính', icon: Calculator },
  ];

function AppContent() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [roadmapInitialSubTab, setRoadmapInitialSubTab] = useState<
    'roadmap' | 'sbt' | 'exam-tested'
  >('roadmap');
  const [constantsOpen, setConstantsOpen] = useState(false);
  const [autoStartWrong, setAutoStartWrong] = useState(false);
  const { showBilingual, toggleBilingual } = useBilingual();
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('vl1_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const {
    progress,
    recordExamAttempt,
    toggleBookmark,
    toggleMasteredFlashcard,
    setExamDate,
    toggleRoadmapTask,
    toggleSbtProblem,
    setSbtProblemsBulk,
    recordOispQuizScore,
    resetProgress,
  } = useProgress();

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('vl1_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('vl1_theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <div className="no-print">
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-40 border-b border-stone-200/90 bg-white/90 backdrop-blur-md dark:border-stone-800 dark:bg-stone-950/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          {/* Brand */}
          <button
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#6e2d0c] font-mono text-sm font-extrabold text-amber-200 shadow-xs">
              VL1
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-extrabold leading-tight text-stone-900 dark:text-stone-100">
                Vật Lý 1 Master
              </div>
              <div className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                Ôn thi cuối kỳ • HCMUT
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Điều hướng chính" className="hidden items-center gap-1 xl:flex">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-amber-900/10 text-amber-900 dark:bg-amber-950/80 dark:text-amber-300'
                      : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-100'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {label}
                </button>
              );
            })}
          </nav>

          {/* Right Tools */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleBilingual}
              aria-pressed={showBilingual}
              title="Bật/tắt bản dịch song ngữ VI ↔ EN cho toàn bộ câu hỏi"
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
                showBilingual
                  ? 'border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-200 dark:hover:bg-sky-900/60'
                  : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 dark:hover:bg-stone-800'
              }`}
            >
              <Languages className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden md:inline">Song ngữ</span>
              <span className="font-mono text-[10px]">VI↔EN</span>
            </button>
            <button
              onClick={() => setConstantsOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 transition hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300 dark:hover:bg-amber-900/60"
            >
              <Atom className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Hằng số</span>
            </button>
            <button
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
              className="rounded-lg border border-stone-200 p-2 text-stone-600 transition hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Sub Navigation */}
        <nav
          aria-label="Điều hướng di động"
          className="flex overflow-x-auto border-t border-stone-100 px-2 py-1.5 xl:hidden dark:border-stone-800"
        >
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-amber-900/10 text-amber-900 dark:bg-amber-950 dark:text-amber-300'
                    : 'text-stone-600 dark:text-stone-400'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-6">
        {activeTab === 'dashboard' && (
          <DashboardView
            progress={progress}
            onNavigate={(tab) => {
              if (tab === 'roadmap') setRoadmapInitialSubTab('roadmap');
              setActiveTab(tab);
            }}
            onOpenSbtExamTested={() => {
              setRoadmapInitialSubTab('exam-tested');
              setActiveTab('roadmap');
            }}
            onStartWrongReview={() => {
              setAutoStartWrong(true);
              setActiveTab('exams');
            }}
            onUpdateExamDate={setExamDate}
            onResetProgress={resetProgress}
          />
        )}
        {activeTab === 'roadmap' && (
          <RoadmapView
            completedRoadmapIds={progress.completedRoadmapIds}
            completedSbtIds={progress.completedSbtIds}
            bookmarkedIds={progress.bookmarkedQuestionIds}
            initialSubTab={roadmapInitialSubTab}
            onToggleBookmark={toggleBookmark}
            onRecordAttempt={recordExamAttempt}
            onToggleRoadmapTask={toggleRoadmapTask}
            onToggleSbtProblem={toggleSbtProblem}
            onSetSbtBulk={setSbtProblemsBulk}
            onNavigate={setActiveTab}
          />
        )}
        {activeTab === 'oisp' && (
          <OispView
            bestQuizScore={progress.oispBestQuizScore}
            onRecordQuizScore={recordOispQuizScore}
          />
        )}
        {activeTab === 'formulas' && (
          <FormulasView onOpenTheory={() => setActiveTab('theory')} />
        )}
        {activeTab === 'theory' && (
          <TheoryView
            bookmarkedIds={progress.bookmarkedQuestionIds}
            wrongQuestionIds={progress.wrongQuestionIds}
            onToggleBookmark={toggleBookmark}
            onRecordAttempt={recordExamAttempt}
          />
        )}
        {activeTab === 'exams' && (
          <ExamView
            progress={progress}
            autoStartWrong={autoStartWrong}
            onClearAutoStart={() => setAutoStartWrong(false)}
            onToggleBookmark={toggleBookmark}
            onRecordAttempt={recordExamAttempt}
            onSyncSolvedSbtKeys={(keys) => setSbtProblemsBulk(keys, true)}
          />
        )}
        {activeTab === 'studyhub' && <StudyHubView />}
        {activeTab === 'flashcards' && (
          <FlashcardsView
            masteredIds={progress.masteredFlashcardIds}
            onToggleMastered={toggleMasteredFlashcard}
          />
        )}
        {activeTab === 'calculator' && <CalculatorView />}
      </main>

        {/* Footer */}
        <footer className="mt-10 border-t border-stone-200/80 py-6 text-center text-xs text-stone-500 dark:border-stone-800 dark:text-stone-400">
          Vật Lý 1 Master • Dữ liệu tham khảo từ Tuyển tập 23 Đề Thi Cuối Kỳ Vật Lý 1 (HCMUT CNCP) •
          Chúc bạn ôn thi hiệu quả và đạt điểm A!
        </footer>

        <ConstantsModal isOpen={constantsOpen} onClose={() => setConstantsOpen(false)} />
      </div>

      <PrintableCheatSheet />
    </div>
  );
}

export function App() {
  return (
    <BilingualProvider>
      <AppContent />
    </BilingualProvider>
  );
}

export default App;
