import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar.jsx';
import { TeamimLab } from './components/TeamimLab.jsx';
import { EtnachtaTrainer } from './components/EtnachtaTrainer.jsx';
import { CourseView } from './components/CourseView.jsx';
import { VideoQuizView } from './components/VideoQuizView.jsx';
import { ExercisesView } from './components/ExercisesView.jsx';
import { TeacherHub } from './components/TeacherHub.jsx';
import { StudentDashboard } from './components/StudentDashboard.jsx';
import { TeamimTable } from './components/TeamimTable.jsx';
import { FontSettingsModal } from './components/FontSettingsModal.jsx';
import { VERSES_DATABASE } from './data/versesData.js';
import confetti from 'canvas-confetti';

export function App() {
  const [activeTab, setActiveTab] = useState('etnachta');
  const [currentFont, setCurrentFont] = useState('Taamey Frank CLM');
  const [fontSize, setFontSize] = useState(36);
  const [wordSpacing, setWordSpacing] = useState(6);
  const [isFontModalOpen, setIsFontModalOpen] = useState(false);

  // נתוני תלמיד ב-localStorage
  const [studentName, setStudentName] = useState(() => {
    return localStorage.getItem('teamim_student_name') || 'תלמיד הקורס';
  });

  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('teamim_completed_lessons') || '[]');
    } catch {
      return [];
    }
  });

  const [completedVerses, setCompletedVerses] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('teamim_completed_verses') || '[]');
    } catch {
      return [];
    }
  });

  // שמירה ל-localStorage
  useEffect(() => {
    localStorage.setItem('teamim_student_name', studentName);
  }, [studentName]);

  useEffect(() => {
    localStorage.setItem('teamim_completed_lessons', JSON.stringify(completedLessons));
  }, [completedLessons]);

  useEffect(() => {
    localStorage.setItem('teamim_completed_verses', JSON.stringify(completedVerses));
  }, [completedVerses]);

  // עדכון גופן ב-CSS root
  useEffect(() => {
    document.documentElement.style.setProperty('--font-taamey', `"${currentFont}", serif`);
  }, [currentFont]);

  // סיום שיעור
  const handleLessonComplete = (unitId) => {
    if (!completedLessons.includes(unitId)) {
      setCompletedLessons([...completedLessons, unitId]);
      try {
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
      } catch (e) {}
    }
  };

  // סיום פסוק בהצלחה
  const handleVerseCompleted = (verseId) => {
    if (!completedVerses.includes(verseId)) {
      setCompletedVerses([...completedVerses, verseId]);
      try {
        confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
      } catch (e) {}
    }
  };

  const [selectedVerseId, setSelectedVerseId] = useState('bereshit-1-3');

  // מעבר מהקורס או מהתרגילים ישירות למעבדה עם פסוק נבחר
  const handleSelectPracticeVerse = (verseId) => {
    setSelectedVerseId(verseId);
    setActiveTab('lab');
  };

  // הוספת פסוק מותאם אישית מהמורה
  const handleAddCustomVerse = (newVerse) => {
    VERSES_DATABASE.unshift(newVerse);
    setActiveTab('exercises');
  };

  // איפוס נתוני התקדמות
  const handleResetProgress = () => {
    setCompletedLessons([]);
    setCompletedVerses([]);
    localStorage.removeItem('teamim_completed_lessons');
    localStorage.removeItem('teamim_completed_verses');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans" dir="rtl">
      {/* תפריט ניווט עליון */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenFontModal={() => setIsFontModalOpen(true)}
        currentFont={currentFont}
        completedLessonsCount={completedLessons.length}
        completedVersesCount={completedVerses.length}
      />

      {/* אזור תוכן מרכזי */}
      <main className="grow">
        {activeTab === 'etnachta' && (
          <EtnachtaTrainer
            currentFont={currentFont}
            onOpenInLab={(verseId) => {
              handleSelectPracticeVerse(verseId);
            }}
          />
        )}

        {activeTab === 'quiz' && (
          <VideoQuizView
            studentName={studentName}
            setStudentName={setStudentName}
          />
        )}

        {activeTab === 'lab' && (
          <TeamimLab
            currentFont={currentFont}
            fontSize={fontSize}
            initialVerseId={selectedVerseId}
            onNavigateToCourse={() => setActiveTab('course')}
            onVerseCompleted={handleVerseCompleted}
          />
        )}

        {activeTab === 'course' && (
          <CourseView
            onSelectPracticeVerse={handleSelectPracticeVerse}
            onLessonComplete={handleLessonComplete}
            completedLessons={completedLessons}
          />
        )}

        {activeTab === 'exercises' && (
          <ExercisesView
            onSelectVerseForLab={(verseId) => {
              handleSelectPracticeVerse(verseId);
            }}
            completedVerses={completedVerses}
          />
        )}

        {activeTab === 'table' && (
          <TeamimTable />
        )}

        {activeTab === 'teacher' && (
          <TeacherHub
            onAddCustomVerse={handleAddCustomVerse}
          />
        )}

        {activeTab === 'dashboard' && (
          <StudentDashboard
            studentName={studentName}
            setStudentName={setStudentName}
            completedLessons={completedLessons}
            completedVerses={completedVerses}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      {/* מודאל הגדרות גופן */}
      <FontSettingsModal
        isOpen={isFontModalOpen}
        onClose={() => setIsFontModalOpen(false)}
        currentFont={currentFont}
        onSelectFont={setCurrentFont}
        fontSize={fontSize}
        onFontSizeChange={setFontSize}
        wordSpacing={wordSpacing}
        onWordSpacingChange={setWordSpacing}
      />

      {/* כותרת תחתונה */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>מעבדת טעמי המקרא - כלי מתקדם להוראה, לימוד ותרגול חלוקה תחבירית</span>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsFontModalOpen(true)}
              className="hover:text-amber-700 underline"
            >
              הגדרות גופן
            </button>
            <span>•</span>
            <button
              onClick={() => setActiveTab('course')}
              className="hover:text-amber-700 underline"
            >
              סילבוס הקורס
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
