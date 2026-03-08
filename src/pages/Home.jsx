import { Link } from 'react-router-dom';
import XPBar from '../components/XPBar';
import ProgressRing from '../components/ProgressRing';
import { modules } from '../data/modules';
import { getLevel } from '../data/achievements';
import './Home.css';

export default function Home({ progress }) {
    const level = getLevel(progress.xp);
    const totalLessons = modules.reduce((s, m) => s + m.lessons.length, 0);
    const completedLessons = progress.completedLessons.length;
    const overallPct = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

    // Find next uncompleted lesson for "Continue" button
    let continueLink = '/learn';
    let continueLabel = 'Start Learning';
    for (const mod of modules) {
        for (const lesson of mod.lessons) {
            if (!progress.completedLessons.includes(`${mod.id}/${lesson.id}`)) {
                continueLink = `/learn/${mod.id}/${lesson.id}`;
                continueLabel = `Continue: ${lesson.title}`;
                break;
            }
        }
        if (continueLabel !== 'Start Learning') break;
    }

    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good Morning' : hour < 18 ? 'Good Afternoon' : 'Good Evening';

    return (
        <div className="page home-page">
            {/* Header */}
            <div className="home-header">
                <div>
                    <p className="home-greeting">{greeting} 👋</p>
                    <h1 className="home-title">SalesForce Academy</h1>
                </div>
                <div className="home-streak-badge">
                    <span className="streak-fire">🔥</span>
                    <span className="streak-count">{progress.streak}</span>
                </div>
            </div>

            {/* XP Bar */}
            <div className="home-xp-section glass-card">
                <XPBar xp={progress.xp} />
            </div>

            {/* Quick Stats */}
            <div className="home-stats">
                <div className="home-stat glass-card">
                    <ProgressRing value={overallPct} size={56} strokeWidth={5} color="var(--accent-cyan)">
                        <span style={{ fontSize: '0.65rem' }}>{overallPct}%</span>
                    </ProgressRing>
                    <div>
                        <p className="home-stat-value">{completedLessons}/{totalLessons}</p>
                        <p className="home-stat-label">Lessons</p>
                    </div>
                </div>
                <div className="home-stat glass-card">
                    <div className="home-stat-emoji">🏆</div>
                    <div>
                        <p className="home-stat-value">{progress.unlockedBadges.length}</p>
                        <p className="home-stat-label">Badges</p>
                    </div>
                </div>
                <div className="home-stat glass-card">
                    <div className="home-stat-emoji">📝</div>
                    <div>
                        <p className="home-stat-value">{Object.keys(progress.quizScores).length}</p>
                        <p className="home-stat-label">Quizzes</p>
                    </div>
                </div>
            </div>

            {/* Continue Learning */}
            <Link to={continueLink} className="btn btn-primary btn-full home-continue">
                ▶ {continueLabel}
            </Link>

            {/* Quick Actions */}
            <div className="home-actions">
                <h2 className="section-title">Quick Actions</h2>
                <div className="home-action-grid">
                    <Link to="/learn" className="home-action glass-card">
                        <span className="emoji-icon">📖</span>
                        <span>Modules</span>
                    </Link>
                    <Link to="/flashcards" className="home-action glass-card">
                        <span className="emoji-icon">🃏</span>
                        <span>Flashcards</span>
                    </Link>
                    <Link to="/profile" className="home-action glass-card">
                        <span className="emoji-icon">🏅</span>
                        <span>Achievements</span>
                    </Link>
                    <Link to="/learn" className="home-action glass-card">
                        <span className="emoji-icon">🎯</span>
                        <span>Quizzes</span>
                    </Link>
                </div>
            </div>

            {/* Daily Tip */}
            <div className="home-tip glass-card">
                <h3>💡 Did you know?</h3>
                <p>Salesforce processes over 7 billion transactions per day and has 150,000+ customers worldwide. Learning Salesforce can open doors to 4.2 million new jobs by 2024!</p>
            </div>
        </div>
    );
}
