import { useParams, useNavigate, Link } from 'react-router-dom';
import { getModule, getLesson } from '../data/modules';
import './Lesson.css';

export default function Lesson({ progress, completeLesson, completeModule }) {
    const { moduleId, lessonId } = useParams();
    const navigate = useNavigate();
    const mod = getModule(moduleId);
    const lesson = getLesson(moduleId, lessonId);

    if (!mod || !lesson) {
        return (
            <div className="page text-center mt-lg">
                <h2>Lesson not found</h2>
                <Link to="/learn" className="btn btn-primary mt-md">Back to Learn</Link>
            </div>
        );
    }

    const isCompleted = progress.completedLessons.includes(`${moduleId}/${lessonId}`);
    const lessonIndex = mod.lessons.findIndex((l) => l.id === lessonId);
    const nextLesson = mod.lessons[lessonIndex + 1];
    const allLessonsComplete = mod.lessons.every((l) =>
        progress.completedLessons.includes(`${mod.id}/${l.id}`) || l.id === lessonId
    );

    const handleComplete = () => {
        completeLesson(moduleId, lessonId);
        if (allLessonsComplete && !isCompleted) {
            completeModule(moduleId);
        }
    };

    return (
        <div className="page lesson-page">
            <button className="back-btn" onClick={() => navigate(`/learn/${moduleId}`)}>
                ← {mod.title}
            </button>

            <div className="lesson-header">
                <span className="lesson-module-badge" style={{ color: mod.color, borderColor: mod.color }}>
                    {mod.emoji} {mod.title}
                </span>
                <h1 className="lesson-title">{lesson.title}</h1>
                <div className="lesson-progress-dots">
                    {mod.lessons.map((l, i) => (
                        <div
                            key={l.id}
                            className={`lesson-dot ${l.id === lessonId ? 'active' : ''} ${progress.completedLessons.includes(`${mod.id}/${l.id}`) ? 'completed' : ''
                                }`}
                            style={{ '--dot-color': mod.color }}
                        />
                    ))}
                </div>
            </div>

            {/* Content */}
            <div className="lesson-content glass-card">
                <p className="lesson-body">{lesson.content}</p>
            </div>

            {/* Key Points */}
            <div className="lesson-keypoints">
                <h2 className="section-title">📌 Key Points</h2>
                <ul className="keypoint-list">
                    {lesson.keyPoints.map((point, i) => (
                        <li key={i} className="keypoint-item" style={{ animationDelay: `${i * 0.08}s` }}>
                            <span className="keypoint-bullet" style={{ background: mod.color }} />
                            <span>{point}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Tip */}
            {lesson.tip && (
                <div className="lesson-tip">
                    <span className="lesson-tip-icon">💡</span>
                    <div>
                        <strong>Pro Tip</strong>
                        <p>{lesson.tip}</p>
                    </div>
                </div>
            )}

            {/* Actions */}
            <div className="lesson-actions">
                {!isCompleted ? (
                    <button className="btn btn-success btn-full" onClick={handleComplete}>
                        ✅ Mark as Complete (+25 XP)
                    </button>
                ) : (
                    <div className="lesson-completed-badge">
                        ✅ Lesson Completed!
                    </div>
                )}

                {nextLesson ? (
                    <Link
                        to={`/learn/${moduleId}/${nextLesson.id}`}
                        className="btn btn-secondary btn-full"
                    >
                        Next: {nextLesson.title} →
                    </Link>
                ) : (
                    <Link to={`/learn/${moduleId}`} className="btn btn-secondary btn-full">
                        Back to Module
                    </Link>
                )}
            </div>
        </div>
    );
}
