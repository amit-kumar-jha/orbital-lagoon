import { useParams, useNavigate, Link } from 'react-router-dom';
import { getModule } from '../data/modules';
import { getQuiz } from '../data/quizzes';
import './ModuleDetail.css';

export default function ModuleDetail({ progress }) {
    const { moduleId } = useParams();
    const navigate = useNavigate();
    const mod = getModule(moduleId);

    if (!mod) {
        return (
            <div className="page text-center mt-lg">
                <h2>Module not found</h2>
                <Link to="/learn" className="btn btn-primary mt-md">Back to Learn</Link>
            </div>
        );
    }

    const quizAvailable = getQuiz(moduleId).length > 0;
    const completedCount = mod.lessons.filter((l) =>
        progress.completedLessons.includes(`${mod.id}/${l.id}`)
    ).length;
    const allDone = completedCount === mod.lessons.length;

    return (
        <div className="page module-detail-page">
            {/* Header */}
            <button className="back-btn" onClick={() => navigate('/learn')}>
                ← Back
            </button>

            <div className="module-detail-header" style={{ '--module-color': mod.color }}>
                <span className="module-detail-emoji">{mod.emoji}</span>
                <h1 className="module-detail-title">{mod.title}</h1>
                <p className="module-detail-desc">{mod.description}</p>
                <div className="module-detail-progress">
                    <div className="progress-bar">
                        <div className="progress-bar-fill" style={{ width: `${(completedCount / mod.lessons.length) * 100}%`, background: mod.color }} />
                    </div>
                    <span className="text-xs text-muted">{completedCount}/{mod.lessons.length} lessons</span>
                </div>
            </div>

            {/* Lessons */}
            <div className="lesson-list">
                <h2 className="section-title">Lessons</h2>
                {mod.lessons.map((lesson, i) => {
                    const key = `${mod.id}/${lesson.id}`;
                    const isCompleted = progress.completedLessons.includes(key);
                    return (
                        <Link
                            key={lesson.id}
                            to={`/learn/${mod.id}/${lesson.id}`}
                            className={`lesson-item ${isCompleted ? 'completed' : ''}`}
                            style={{ animationDelay: `${i * 0.06}s` }}
                        >
                            <div className="lesson-num" style={{ background: isCompleted ? mod.color : undefined }}>
                                {isCompleted ? '✓' : i + 1}
                            </div>
                            <span className="lesson-item-title">{lesson.title}</span>
                            {isCompleted && <span className="lesson-check">✅</span>}
                        </Link>
                    );
                })}
            </div>

            {/* Actions */}
            <div className="module-detail-actions">
                {quizAvailable && (
                    <Link to={`/quiz/${mod.id}`} className="btn btn-primary btn-full">
                        🧠 Take Quiz
                    </Link>
                )}
                <Link to={`/flashcards?module=${mod.id}`} className="btn btn-secondary btn-full">
                    🃏 Flashcards
                </Link>
            </div>

            {allDone && (
                <div className="module-complete-banner animate-bounce-in">
                    🎉 Module Complete! You've mastered {mod.title}!
                </div>
            )}
        </div>
    );
}
