import { useState, useEffect, useCallback } from 'react';
import { ExamAttempt, UserProgress } from '../types';

const STORAGE_KEY = 'vl1_hcmut_progress_v1';

const defaultExamDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + 12); // Mặc định lộ trình cấp tốc 12 ngày
  return d.toISOString().slice(0, 10);
};

const INITIAL_PROGRESS: UserProgress = {
  examAttempts: [],
  wrongQuestionIds: [],
  bookmarkedQuestionIds: [],
  masteredFlashcardIds: [],
  examDateIso: defaultExamDate(),
  completedRoadmapIds: [],
  completedSbtIds: [],
  oispBestQuizScore: 0,
};

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return INITIAL_PROGRESS;
      const parsed = JSON.parse(raw);
      return {
        ...INITIAL_PROGRESS,
        ...parsed,
        completedRoadmapIds: Array.isArray(parsed.completedRoadmapIds)
          ? parsed.completedRoadmapIds
          : [],
        completedSbtIds: Array.isArray(parsed.completedSbtIds) ? parsed.completedSbtIds : [],
        oispBestQuizScore:
          typeof parsed.oispBestQuizScore === 'number' ? parsed.oispBestQuizScore : 0,
      };
    } catch {
      return INITIAL_PROGRESS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const recordExamAttempt = useCallback(
    (attempt: ExamAttempt, newWrongIds: string[], solvedCorrectIds: string[]) => {
      setProgress((prev) => {
        const wrongSet = new Set(prev.wrongQuestionIds);
        solvedCorrectIds.forEach((id) => wrongSet.delete(id));
        newWrongIds.forEach((id) => wrongSet.add(id));
        return {
          ...prev,
          examAttempts: [attempt, ...prev.examAttempts].slice(0, 30),
          wrongQuestionIds: Array.from(wrongSet),
        };
      });
    },
    []
  );

  const toggleBookmark = useCallback((questionId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedQuestionIds.includes(questionId);
      return {
        ...prev,
        bookmarkedQuestionIds: exists
          ? prev.bookmarkedQuestionIds.filter((id) => id !== questionId)
          : [...prev.bookmarkedQuestionIds, questionId],
      };
    });
  }, []);

  const toggleMasteredFlashcard = useCallback((cardId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredFlashcardIds.includes(cardId);
      return {
        ...prev,
        masteredFlashcardIds: exists
          ? prev.masteredFlashcardIds.filter((id) => id !== cardId)
          : [...prev.masteredFlashcardIds, cardId],
      };
    });
  }, []);

  const setExamDate = useCallback((dateIso: string) => {
    setProgress((prev) => ({ ...prev, examDateIso: dateIso }));
  }, []);

  const toggleRoadmapTask = useCallback((taskId: string) => {
    setProgress((prev) => {
      const exists = prev.completedRoadmapIds.includes(taskId);
      return {
        ...prev,
        completedRoadmapIds: exists
          ? prev.completedRoadmapIds.filter((id) => id !== taskId)
          : [...prev.completedRoadmapIds, taskId],
      };
    });
  }, []);

  const toggleSbtProblem = useCallback((problemKey: string) => {
    setProgress((prev) => {
      const exists = prev.completedSbtIds.includes(problemKey);
      return {
        ...prev,
        completedSbtIds: exists
          ? prev.completedSbtIds.filter((id) => id !== problemKey)
          : [...prev.completedSbtIds, problemKey],
      };
    });
  }, []);

  const setSbtProblemsBulk = useCallback((problemKeys: string[], markDone: boolean) => {
    setProgress((prev) => {
      const set = new Set(prev.completedSbtIds);
      problemKeys.forEach((key) => {
        if (markDone) {
          set.add(key);
        } else {
          set.delete(key);
        }
      });
      return { ...prev, completedSbtIds: Array.from(set) };
    });
  }, []);

  const recordOispQuizScore = useCallback((score: number) => {
    setProgress((prev) =>
      score > prev.oispBestQuizScore ? { ...prev, oispBestQuizScore: score } : prev
    );
  }, []);

  const resetProgress = useCallback(() => {
    try {
      localStorage.removeItem('vl1_theory_inline_answers_v1');
    } catch {
      // Ignore storage errors
    }
    setProgress(INITIAL_PROGRESS);
  }, []);

  return {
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
  };
}
