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
};

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return INITIAL_PROGRESS;
      return { ...INITIAL_PROGRESS, ...JSON.parse(raw) };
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

  const resetProgress = useCallback(() => {
    setProgress(INITIAL_PROGRESS);
  }, []);

  return {
    progress,
    recordExamAttempt,
    toggleBookmark,
    toggleMasteredFlashcard,
    setExamDate,
    resetProgress,
  };
}
