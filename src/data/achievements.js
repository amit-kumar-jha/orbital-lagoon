export const achievements = [
    {
        id: 'first-lesson',
        title: 'First Steps',
        description: 'Complete your first lesson',
        emoji: '🎯',
        condition: (progress) => progress.completedLessons.length >= 1,
    },
    {
        id: 'five-lessons',
        title: 'Knowledge Seeker',
        description: 'Complete 5 lessons',
        emoji: '📚',
        condition: (progress) => progress.completedLessons.length >= 5,
    },
    {
        id: 'ten-lessons',
        title: 'Dedicated Learner',
        description: 'Complete 10 lessons',
        emoji: '🏆',
        condition: (progress) => progress.completedLessons.length >= 10,
    },
    {
        id: 'all-lessons',
        title: 'Salesforce Scholar',
        description: 'Complete all lessons',
        emoji: '🎓',
        condition: (progress) => progress.completedLessons.length >= 26,
    },
    {
        id: 'first-quiz',
        title: 'Quiz Starter',
        description: 'Complete your first quiz',
        emoji: '✅',
        condition: (progress) => Object.keys(progress.quizScores).length >= 1,
    },
    {
        id: 'perfect-quiz',
        title: 'Perfect Score!',
        description: 'Score 100% on any quiz',
        emoji: '💯',
        condition: (progress) =>
            Object.values(progress.quizScores).some((s) => s.score === s.total),
    },
    {
        id: 'five-quizzes',
        title: 'Quiz Master',
        description: 'Complete 5 quizzes',
        emoji: '🧠',
        condition: (progress) => Object.keys(progress.quizScores).length >= 5,
    },
    {
        id: 'streak-3',
        title: 'On Fire',
        description: 'Maintain a 3-day streak',
        emoji: '🔥',
        condition: (progress) => progress.streak >= 3,
    },
    {
        id: 'streak-7',
        title: 'Week Warrior',
        description: 'Maintain a 7-day streak',
        emoji: '⚡',
        condition: (progress) => progress.streak >= 7,
    },
    {
        id: 'xp-500',
        title: 'Rising Star',
        description: 'Earn 500 XP',
        emoji: '⭐',
        condition: (progress) => progress.xp >= 500,
    },
    {
        id: 'xp-1000',
        title: 'Trailblazer',
        description: 'Earn 1000 XP',
        emoji: '🌟',
        condition: (progress) => progress.xp >= 1000,
    },
    {
        id: 'xp-2500',
        title: 'Salesforce Champion',
        description: 'Earn 2500 XP',
        emoji: '👑',
        condition: (progress) => progress.xp >= 2500,
    },
    {
        id: 'flashcard-master',
        title: 'Card Collector',
        description: 'Review 50 flashcards',
        emoji: '🃏',
        condition: (progress) => progress.flashcardsReviewed >= 50,
    },
    {
        id: 'module-complete',
        title: 'Module Master',
        description: 'Complete all lessons in a module',
        emoji: '📦',
        condition: (progress) => progress.completedModules.length >= 1,
    },
];

export const levels = [
    { name: 'Trailhead Beginner', minXP: 0, emoji: '🌱' },
    { name: 'Explorer', minXP: 100, emoji: '🧭' },
    { name: 'Adventurer', minXP: 300, emoji: '🎒' },
    { name: 'Hiker', minXP: 600, emoji: '🥾' },
    { name: 'Mountaineer', minXP: 1000, emoji: '⛰️' },
    { name: 'Trailblazer', minXP: 1500, emoji: '🔥' },
    { name: 'Ranger', minXP: 2200, emoji: '🌲' },
    { name: 'Champion', minXP: 3000, emoji: '🏆' },
    { name: 'Salesforce Master', minXP: 4000, emoji: '👑' },
];

export const getLevel = (xp) => {
    let current = levels[0];
    for (const level of levels) {
        if (xp >= level.minXP) current = level;
        else break;
    }
    return current;
};

export const getNextLevel = (xp) => {
    for (const level of levels) {
        if (xp < level.minXP) return level;
    }
    return null;
};
