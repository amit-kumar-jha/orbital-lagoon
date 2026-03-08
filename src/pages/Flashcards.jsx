import { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { modules } from '../data/modules';
import FlashCard from '../components/FlashCard';
import './Flashcards.css';

export default function Flashcards({ progress, reviewFlashcard }) {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const preselected = searchParams.get('module');

    const [selectedModule, setSelectedModule] = useState(preselected || '');
    const [currentIndex, setCurrentIndex] = useState(0);

    const cards = useMemo(() => {
        if (!selectedModule) return [];
        const mod = modules.find((m) => m.id === selectedModule);
        return mod?.flashcards || [];
    }, [selectedModule]);

    const handleNext = () => {
        if (currentIndex < cards.length - 1) {
            setCurrentIndex((i) => i + 1);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex((i) => i - 1);
        }
    };

    const handleModuleChange = (id) => {
        setSelectedModule(id);
        setCurrentIndex(0);
    };

    return (
        <div className="page flashcards-page">
            <h1 className="flashcards-title">Flashcards</h1>
            <p className="flashcards-subtitle">Tap to flip, learn key concepts</p>

            {/* Module Picker */}
            <div className="flashcard-module-picker">
                {modules.map((mod) => (
                    <button
                        key={mod.id}
                        className={`flashcard-module-btn ${selectedModule === mod.id ? 'active' : ''}`}
                        onClick={() => handleModuleChange(mod.id)}
                        style={{ '--module-color': mod.color }}
                    >
                        {mod.emoji} {mod.title.split(' ')[0]}
                    </button>
                ))}
            </div>

            {/* Card Area */}
            {selectedModule && cards.length > 0 ? (
                <div className="flashcard-area">
                    <div className="flashcard-counter">
                        <span>{currentIndex + 1}</span> / <span>{cards.length}</span>
                    </div>

                    <div className="flashcard-deck" key={`${selectedModule}-${currentIndex}`}>
                        <FlashCard
                            front={cards[currentIndex].front}
                            back={cards[currentIndex].back}
                            onReviewed={reviewFlashcard}
                        />
                    </div>

                    <div className="flashcard-nav">
                        <button
                            className="btn btn-secondary btn-sm"
                            onClick={handlePrev}
                            disabled={currentIndex === 0}
                        >
                            ← Prev
                        </button>
                        <div className="flashcard-dots">
                            {cards.map((_, i) => (
                                <div
                                    key={i}
                                    className={`flashcard-dot ${i === currentIndex ? 'active' : ''} ${i < currentIndex ? 'seen' : ''}`}
                                />
                            ))}
                        </div>
                        <button
                            className="btn btn-secondary btn-sm"
                            onClick={handleNext}
                            disabled={currentIndex === cards.length - 1}
                        >
                            Next →
                        </button>
                    </div>

                    <p className="flashcards-reviewed">
                        🃏 Total reviewed: {progress.flashcardsReviewed}
                    </p>
                </div>
            ) : (
                <div className="flashcard-empty">
                    <span className="flashcard-empty-icon">🃏</span>
                    <p>Select a module above to start reviewing flashcards!</p>
                </div>
            )}
        </div>
    );
}
