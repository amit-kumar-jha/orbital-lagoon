import { Routes, Route } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Learn from './pages/Learn';
import ModuleDetail from './pages/ModuleDetail';
import Lesson from './pages/Lesson';
import Flashcards from './pages/Flashcards';
import Quiz from './pages/Quiz';
import Profile from './pages/Profile';
import { useProgress } from './hooks/useProgress';
import './App.css';

function App() {
  const {
    progress,
    addXP,
    completeLesson,
    completeModule,
    saveQuizScore,
    reviewFlashcard,
  } = useProgress();

  return (
    <div className="app-layout">
      <Routes>
        <Route path="/" element={<Home progress={progress} />} />
        <Route path="/learn" element={<Learn progress={progress} />} />
        <Route path="/learn/:moduleId" element={<ModuleDetail progress={progress} />} />
        <Route
          path="/learn/:moduleId/:lessonId"
          element={
            <Lesson
              progress={progress}
              completeLesson={completeLesson}
              completeModule={completeModule}
            />
          }
        />
        <Route
          path="/flashcards"
          element={<Flashcards progress={progress} reviewFlashcard={reviewFlashcard} />}
        />
        <Route
          path="/quiz/:moduleId"
          element={<Quiz progress={progress} saveQuizScore={saveQuizScore} />}
        />
        <Route path="/profile" element={<Profile progress={progress} />} />
      </Routes>
      <BottomNav />
    </div>
  );
}

export default App;
