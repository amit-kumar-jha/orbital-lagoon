import { useState } from 'react';
import './FlashCard.css';

export default function FlashCard({ front, back, onReviewed }) {
    const [isFlipped, setIsFlipped] = useState(false);

    const handleFlip = () => {
        setIsFlipped(!isFlipped);
        if (!isFlipped && onReviewed) {
            onReviewed();
        }
    };

    return (
        <div className={`flashcard-container ${isFlipped ? 'flipped' : ''}`} onClick={handleFlip}>
            <div className="flashcard-inner">
                <div className="flashcard-front">
                    <div className="flashcard-label">TAP TO REVEAL</div>
                    <p className="flashcard-text">{front}</p>
                    <div className="flashcard-hint">👆 Tap to flip</div>
                </div>
                <div className="flashcard-back">
                    <div className="flashcard-label">ANSWER</div>
                    <p className="flashcard-text">{back}</p>
                    <div className="flashcard-hint">👆 Tap to flip back</div>
                </div>
            </div>
        </div>
    );
}
