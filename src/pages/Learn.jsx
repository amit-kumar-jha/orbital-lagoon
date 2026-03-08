import { modules } from '../data/modules';
import ModuleCard from '../components/ModuleCard';
import './Learn.css';

export default function Learn({ progress }) {
    return (
        <div className="page learn-page">
            <div className="learn-header">
                <h1 className="learn-title">Learn</h1>
                <p className="learn-subtitle">Master Salesforce one module at a time</p>
            </div>

            <div className="module-list">
                {modules.map((mod, index) => {
                    // First module is always unlocked. Others unlock when previous module has ≥1 lesson completed
                    const prevModule = index > 0 ? modules[index - 1] : null;
                    const locked = prevModule
                        ? !prevModule.lessons.some((l) =>
                            progress.completedLessons.includes(`${prevModule.id}/${l.id}`)
                        )
                        : false;

                    return (
                        <ModuleCard
                            key={mod.id}
                            module={mod}
                            progress={progress}
                            index={index}
                            locked={locked}
                        />
                    );
                })}
            </div>
        </div>
    );
}
