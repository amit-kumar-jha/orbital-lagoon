import XPBar from '../components/XPBar';
import ProgressRing from '../components/ProgressRing';
import { modules } from '../data/modules';
import { achievements, getLevel } from '../data/achievements';
import './Profile.css';

export default function Profile({ progress }) {
    const level = getLevel(progress.xp);
    const totalLessons = modules.reduce((s, m) => s + m.lessons.length, 0);
    const completedLessons = progress.completedLessons.length;
    const overallPct = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

    return (
        <div className="page profile-page">
            {/* Profile Header */}
            <div className="profile-header">
                <div className="profile-avatar">
                    <span>{level.emoji}</span>
                </div>
                <h1 className="profile-name">{level.name}</h1>
                <p className="profile-level-label">Level {Math.max(1, Math.floor(progress.xp / 200) + 1)}</p>
            </div>

            {/* XP Bar */}
            <div className="profile-xp glass-card">
                <XPBar xp={progress.xp} />
            </div>

            {/* Stats Grid */}
            <div className="profile-stats-grid">
                <div className="profile-stat-card glass-card">
                    <ProgressRing value={overallPct} size={60} strokeWidth={5} color="var(--accent-cyan)">
                        <span style={{ fontSize: '0.6rem' }}>{overallPct}%</span>
                    </ProgressRing>
                    <span className="profile-stat-label">Progress</span>
                </div>
                <div className="profile-stat-card glass-card">
                    <span className="profile-stat-big">{progress.streak}</span>
                    <span className="profile-stat-label">🔥 Streak</span>
                </div>
                <div className="profile-stat-card glass-card">
                    <span className="profile-stat-big">{progress.xp}</span>
                    <span className="profile-stat-label">⚡ Total XP</span>
                </div>
                <div className="profile-stat-card glass-card">
                    <span className="profile-stat-big">{progress.flashcardsReviewed}</span>
                    <span className="profile-stat-label">🃏 Cards</span>
                </div>
            </div>

            {/* Achievements */}
            <h2 className="section-title mt-lg">🏅 Achievements</h2>
            <p className="section-subtitle">
                {progress.unlockedBadges.length}/{achievements.length} badges unlocked
            </p>
            <div className="badge-grid">
                {achievements.map((badge) => {
                    const unlocked = progress.unlockedBadges.includes(badge.id);
                    return (
                        <div
                            key={badge.id}
                            className={`badge-card ${unlocked ? 'unlocked' : 'locked'}`}
                        >
                            <span className="badge-emoji">{badge.emoji}</span>
                            <span className="badge-title">{badge.title}</span>
                            <span className="badge-desc">{badge.description}</span>
                        </div>
                    );
                })}
            </div>

            {/* Quiz Scores */}
            {Object.keys(progress.quizScores).length > 0 && (
                <>
                    <h2 className="section-title mt-lg">📝 Quiz Scores</h2>
                    <div className="quiz-score-list">
                        {Object.entries(progress.quizScores).map(([id, data]) => {
                            const mod = modules.find((m) => m.id === id);
                            if (!mod) return null;
                            const pct = Math.round((data.score / data.total) * 100);
                            return (
                                <div key={id} className="quiz-score-item glass-card">
                                    <span className="quiz-score-emoji">{mod.emoji}</span>
                                    <div className="quiz-score-info">
                                        <span className="quiz-score-name">{mod.title}</span>
                                        <span className="quiz-score-detail">
                                            {data.score}/{data.total} ({pct}%) • +{data.xpEarned} XP
                                        </span>
                                    </div>
                                    <ProgressRing value={pct} size={40} strokeWidth={4} color={pct >= 70 ? 'var(--accent-green)' : 'var(--accent-orange)'}>
                                        <span style={{ fontSize: '0.55rem' }}>{pct}%</span>
                                    </ProgressRing>
                                </div>
                            );
                        })}
                    </div>
                </>
            )}
        </div>
    );
}
