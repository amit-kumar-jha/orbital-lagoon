import { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getModule } from '../data/modules';
import { getQuiz } from '../data/quizzes';
import QuizQuestion from '../components/QuizQuestion';
import ProgressRing from '../components/ProgressRing';
import './Quiz.css';

export default function Quiz({ progress, saveQuizScore }) {
    const { moduleId } = useParams();
    const navigate = useNavigate();
    const mod = getModule(moduleId);
    const questions = useMemo(() => getQuiz(moduleId), [moduleId]);

    const [currentQ, setCurrentQ] = useState(0);
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);

    if (!mod || questions.length === 0) {
        return (
            <div className="page text-center mt-lg">
                <h2>Quiz not available</h2>
                <Link to="/learn" className="btn btn-primary mt-md">Back to Learn</Link>
            </div>
        );
    }

    const handleAnswer = (isCorrect) => {
        const newScore = isCorrect ? score + 1 : score;
        if (isCorrect) setScore(newScore);

        if (currentQ + 1 >= questions.length) {
            saveQuizScore(moduleId, newScore, questions.length);
            setFinished(true);
        } else {
            setTimeout(() => {
                setCurrentQ((q) => q + 1);
            }, 200);
        }
    };

    const pct = Math.round((score / questions.length) * 100);
    const xpEarned = Math.round((score / questions.length) * 50);

    if (finished) {
        return (
            <div className="page quiz-page quiz-results">
                <div className="quiz-results-card animate-bounce-in">
                    <ProgressRing value={pct} size={120} strokeWidth={8} color={pct >= 70 ? 'var(--accent-green)' : 'var(--accent-orange)'}>
                        <span className="quiz-results-pct">{pct}%</span>
                    </ProgressRing>

                    <h2 className="quiz-results-title">
                        {pct === 100 ? '🎉 Perfect!' : pct >= 70 ? '🌟 Great Job!' : pct >= 50 ? '👍 Good Effort!' : '💪 Keep Practicing!'}
                    </h2>
                    <p className="quiz-results-score">
                        You got <strong>{score}</strong> out of <strong>{questions.length}</strong> correct
                    </p>
                    <div className="quiz-results-xp">+{xpEarned} XP earned!</div>

                    <div className="quiz-results-actions">
                        <button
                            className="btn btn-primary btn-full"
                            onClick={() => {
                                setCurrentQ(0);
                                setScore(0);
                                setFinished(false);
                            }}
                        >
                            🔄 Retry Quiz
                        </button>
                        <Link to={`/learn/${moduleId}`} className="btn btn-secondary btn-full">
                            Back to Module
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const q = questions[currentQ];

    return (
        <div className="page quiz-page">
            <button className="back-btn" onClick={() => navigate(`/learn/${moduleId}`)}>
                ← {mod.title}
            </button>

            <div className="quiz-header">
                <h1 className="quiz-title">🧠 Quiz</h1>
                <div className="quiz-progress-info">
                    <span className="quiz-q-count">
                        Question {currentQ + 1}/{questions.length}
                    </span>
                    <div className="progress-bar" style={{ maxWidth: 120 }}>
                        <div
                            className="progress-bar-fill"
                            style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }}
                        />
                    </div>
                </div>
            </div>

            <div key={currentQ}>
                <QuizQuestion
                    question={q.question}
                    options={q.options}
                    correct={q.correct}
                    explanation={q.explanation}
                    onAnswer={handleAnswer}
                />
            </div>
        </div>
    );
}
