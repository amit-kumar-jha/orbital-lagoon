import { useNavigate } from 'react-router-dom';
import './ModuleCard.css';

export default function ModuleCard({ module, progress, index, locked }) {
    const navigate = useNavigate();

    const totalLessons = module.lessons.length;
    const completedCount = module.lessons.filter((l) =>
        progress.completedLessons.includes(`${module.id}/${l.id}`)
    ).length;
    const pct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
    const isCompleted = completedCount === totalLessons;

    return (
        <button
            className={`module-card ${locked ? 'locked' : ''} ${isCompleted ? 'completed' : ''}`}
            onClick={() => !locked && navigate(`/learn/${module.id}`)}
            style={{ animationDelay: `${index * 0.08}s`, '--module-color': module.color }}
            disabled={locked}
        >
            <div className="module-card-icon">
                {locked ? '🔒' : module.emoji}
            </div>
            <div className="module-card-content">
                <h3 className="module-card-title">{module.title}</h3>
                <p className="module-card-desc">{module.description}</p>
                <div className="module-card-progress">
                    <div className="progress-bar">
                        <div className="progress-bar-fill" style={{ width: `${pct}%`, background: module.color }} />
                    </div>
                    <span className="module-card-pct">{completedCount}/{totalLessons}</span>
                </div>
            </div>
            {isCompleted && <span className="module-card-check">✅</span>}
            {!locked && !isCompleted && <span className="module-card-arrow">›</span>}
        </button>
    );
}
