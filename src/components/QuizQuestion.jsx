import { useState } from 'react';
import './QuizQuestion.css';

export default function QuizQuestion({ question, options, correct, explanation, onAnswer }) {
    const [selected, setSelected] = useState(null);
    const [showResult, setShowResult] = useState(false);

    const handleSelect = (index) => {
        if (showResult) return;
        setSelected(index);
        setShowResult(true);
        setTimeout(() => {
            onAnswer(index === correct);
        }, 1800);
    };

    return (
        <div className="quiz-question animate-fade-in-up">
            <h3 className="quiz-question-text">{question}</h3>
            <div className="quiz-options">
                {options.map((option, i) => {
                    let stateClass = '';
                    if (showResult) {
                        if (i === correct) stateClass = 'correct';
                        else if (i === selected) stateClass = 'wrong';
                        else stateClass = 'dimmed';
                    }
                    return (
                        <button
                            key={i}
                            className={`quiz-option ${selected === i ? 'selected' : ''} ${stateClass}`}
                            onClick={() => handleSelect(i)}
                            disabled={showResult}
                        >
                            <span className="quiz-option-letter">
                                {String.fromCharCode(65 + i)}
                            </span>
                            <span className="quiz-option-text">{option}</span>
                            {showResult && i === correct && <span className="quiz-option-icon">✅</span>}
                            {showResult && i === selected && i !== correct && <span className="quiz-option-icon">❌</span>}
                        </button>
                    );
                })}
            </div>
            {showResult && (
                <div className={`quiz-explanation ${selected === correct ? 'correct' : 'wrong'}`}>
                    <span className="quiz-explanation-label">
                        {selected === correct ? '🎉 Correct!' : '😅 Not quite!'}
                    </span>
                    <p>{explanation}</p>
                </div>
            )}
        </div>
    );
}
