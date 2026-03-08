import { useState, useCallback, useEffect } from 'react';
import { achievements } from '../data/achievements';

const STORAGE_KEY = 'sf-academy-progress';

const defaultProgress = {
    xp: 0,
    streak: 0,
    lastActiveDate: null,
    completedLessons: [],
    completedModules: [],
    quizScores: {},
    flashcardsReviewed: 0,
    unlockedBadges: [],
};

const loadProgress = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            return { ...defaultProgress, ...parsed };
        }
    } catch (e) {
        console.warn('Failed to load progress:', e);
    }
    return { ...defaultProgress };
};

const saveProgress = (progress) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
        console.warn('Failed to save progress:', e);
    }
};

export function useProgress() {
    const [progress, setProgress] = useState(loadProgress);

    useEffect(() => {
        saveProgress(progress);
    }, [progress]);

    const updateStreak = useCallback(() => {
        const today = new Date().toISOString().split('T')[0];
        setProgress((prev) => {
            if (prev.lastActiveDate === today) return prev;
            const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
            const newStreak = prev.lastActiveDate === yesterday ? prev.streak + 1 : 1;
            return { ...prev, streak: newStreak, lastActiveDate: today };
        });
    }, []);

    const addXP = useCallback((amount) => {
        setProgress((prev) => ({ ...prev, xp: prev.xp + amount }));
        updateStreak();
    }, [updateStreak]);

    const completeLesson = useCallback((moduleId, lessonId) => {
        const key = `${moduleId}/${lessonId}`;
        setProgress((prev) => {
            if (prev.completedLessons.includes(key)) return prev;
            return {
                ...prev,
                completedLessons: [...prev.completedLessons, key],
                xp: prev.xp + 25,
            };
        });
        updateStreak();
    }, [updateStreak]);

    const completeModule = useCallback((moduleId) => {
        setProgress((prev) => {
            if (prev.completedModules.includes(moduleId)) return prev;
            return {
                ...prev,
                completedModules: [...prev.completedModules, moduleId],
                xp: prev.xp + 100,
            };
        });
    }, []);

    const saveQuizScore = useCallback((moduleId, score, total) => {
        setProgress((prev) => {
            const existing = prev.quizScores[moduleId];
            if (existing && existing.score >= score) return prev;
            const xpEarned = Math.round((score / total) * 50);
            return {
                ...prev,
                quizScores: { ...prev.quizScores, [moduleId]: { score, total, xpEarned } },
                xp: prev.xp + xpEarned,
            };
        });
        updateStreak();
    }, [updateStreak]);

    const reviewFlashcard = useCallback(() => {
        setProgress((prev) => ({
            ...prev,
            flashcardsReviewed: prev.flashcardsReviewed + 1,
        }));
        updateStreak();
    }, [updateStreak]);

    const checkAchievements = useCallback(() => {
        setProgress((prev) => {
            const newBadges = achievements
                .filter((a) => !prev.unlockedBadges.includes(a.id) && a.condition(prev))
                .map((a) => a.id);
            if (newBadges.length === 0) return prev;
            return {
                ...prev,
                unlockedBadges: [...prev.unlockedBadges, ...newBadges],
                xp: prev.xp + newBadges.length * 50,
            };
        });
    }, []);

    useEffect(() => {
        checkAchievements();
    }, [progress.completedLessons, progress.quizScores, progress.xp, progress.streak, progress.flashcardsReviewed, checkAchievements]);

    return {
        progress,
        addXP,
        completeLesson,
        completeModule,
        saveQuizScore,
        reviewFlashcard,
        checkAchievements,
    };
}
