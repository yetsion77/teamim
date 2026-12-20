import React, { useState } from 'react';
import { CURRICULUM } from '../data/curriculumData.js';
import { LEVEL_INFO } from '../data/teamimData.js';

export function CourseView({ onSelectPracticeVerse, onLessonComplete, completedLessons = [] }) {
  const [selectedUnitIndex, setSelectedUnitIndex] = useState(0);
  const currentUnit = CURRICULUM[selectedUnitIndex] || CURRICULUM[0];

  // מעקב תשובות בחידון היחידה
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submittedQuiz, setSubmittedQuiz] = useState(false);

  const handleOptionSelect = (qIdx, optIdx) => {
    if (submittedQuiz) return;
    setSelectedAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleQuizSubmit = () => {
    setSubmittedQuiz(true);
    // בדיקה אם הכל נכון
    const allCorrect = currentUnit.quiz.every((q, idx) => selectedAnswers[idx] === q.correctAnswer);
    if (allCorrect && onLessonComplete) {
      onLessonComplete(currentUnit.id);
    }
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setSubmittedQuiz(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8" dir="rtl">
      {/* כותרת הקורס */}
      <div className="text-center mb-8">
        <span className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-full uppercase tracking-wider">
          קורס שלם ומובנה
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-2">
          תורת טעמי המקרא והפיסוק התחבירי
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto mt-2 text-sm sm:text-base">
          שבע יחידות לימוד מודרכות: מהבסיס של עקרון הדיכוטומיה ועד להטעמה מלאה של פסוקי התורה.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* תפריט יחידות בצד ימין */}
        <div className="md:col-span-1 flex flex-col gap-2">
          <h3 className="font-bold text-slate-700 text-sm mb-1 px-2">תוכנית השיעורים:</h3>
          {CURRICULUM.map((unit, idx) => {
            const isSelected = selectedUnitIndex === idx;
            const isCompleted = completedLessons.includes(unit.id);
            return (
              <button
                key={unit.id}
                onClick={() => {
                  setSelectedUnitIndex(idx);
                  setSelectedAnswers({});
                  setSubmittedQuiz(false);
                }}
                className={`w-full text-right p-3 rounded-xl border text-sm font-medium transition-all flex items-start gap-3 ${
                  isSelected
                    ? 'bg-amber-500 text-white border-amber-600 shadow-md font-semibold'
                    : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs shrink-0 font-bold ${
                    isSelected
                      ? 'bg-white text-amber-600'
                      : isCompleted
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {isCompleted ? '✓' : unit.number}
                </span>
                <div className="grow">
                  <div className="leading-snug">{unit.title}</div>
                  <div className={`text-[11px] mt-0.5 ${isSelected ? 'text-amber-100' : 'text-slate-400'}`}>
                    {unit.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* תוכן היחידה הנבחרת במרכז */}
        <div className="md:col-span-3 flex flex-col gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
              <div>
                <span className="text-xs font-bold text-amber-600">שיעור {currentUnit.number} מתוך {CURRICULUM.length}</span>
                <h2 className="text-2xl font-bold text-slate-800 mt-1">{currentUnit.title}</h2>
                <p className="text-sm text-slate-500 mt-0.5">{currentUnit.subtitle}</p>
              </div>
              {completedLessons.includes(currentUnit.id) && (
                <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full flex items-center gap-1">
                  <span>✓</span>
                  <span>הושלם</span>
                </span>
              )}
            </div>

            {/* פסקאות תוכן השיעור */}
            <div className="flex flex-col gap-6 text-slate-700 leading-relaxed text-sm sm:text-base">
              {currentUnit.sections.map((sec, secIdx) => (
                <div key={secIdx} className="bg-slate-50/70 border border-slate-100 rounded-xl p-5">
                  <h3 className="font-bold text-slate-900 text-base sm:text-lg mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    {sec.heading}
                  </h3>
                  <div className="whitespace-pre-line text-slate-600">
                    {sec.content.trim()}
                  </div>
                </div>
              ))}
            </div>

            {/* חידון בדיקת הבנה אינטראקטיבי */}
            {currentUnit.quiz && currentUnit.quiz.length > 0 && (
              <div className="mt-8 pt-6 border-t border-slate-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                    <span>📝</span>
                    <span>שאלות הבנה ותרגול אינטראקטיבי</span>
                  </h3>
                  {submittedQuiz && (
                    <button
                      onClick={handleResetQuiz}
                      className="text-xs text-amber-600 hover:text-amber-800 font-semibold"
                    >
                      נסה שוב
                    </button>
                  )}
                </div>

                <div className="flex flex-col gap-6">
                  {currentUnit.quiz.map((q, qIdx) => {
                    const isAnswered = selectedAnswers[qIdx] !== undefined;
                    const isCorrect = selectedAnswers[qIdx] === q.correctAnswer;

                    return (
                      <div
                        key={qIdx}
                        className={`p-5 rounded-xl border transition-all ${
                          submittedQuiz
                            ? isCorrect
                              ? 'bg-emerald-50/50 border-emerald-300'
                              : 'bg-rose-50/50 border-rose-300'
                            : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <p className="font-semibold text-slate-800 mb-3 text-sm sm:text-base">
                          {qIdx + 1}. {q.question}
                        </p>

                        <div className="flex flex-col gap-2">
                          {q.options.map((opt, optIdx) => {
                            const isChosen = selectedAnswers[qIdx] === optIdx;
                            const isRightOption = optIdx === q.correctAnswer;

                            let optClasses = 'border-slate-200 bg-white hover:bg-slate-100/80 text-slate-700';

                            if (submittedQuiz) {
                              if (isRightOption) {
                                optClasses = 'border-emerald-500 bg-emerald-100/80 text-emerald-900 font-semibold';
                              } else if (isChosen && !isRightOption) {
                                optClasses = 'border-rose-400 bg-rose-100/80 text-rose-900';
                              }
                            } else if (isChosen) {
                              optClasses = 'border-amber-500 bg-amber-50 text-amber-900 font-semibold ring-1 ring-amber-500';
                            }

                            return (
                              <button
                                key={optIdx}
                                onClick={() => handleOptionSelect(qIdx, optIdx)}
                                className={`text-right p-3 rounded-lg border text-sm transition-all flex items-center gap-2.5 ${optClasses}`}
                              >
                                <span className="w-5 h-5 rounded-full border flex items-center justify-center text-xs shrink-0 font-medium">
                                  {isChosen ? '●' : '○'}
                                </span>
                                <span>{opt}</span>
                              </button>
                            );
                          })}
                        </div>

                        {/* הסבר לאחר בדיקה */}
                        {submittedQuiz && (
                          <div className={`mt-3 p-3 rounded-lg text-xs leading-relaxed ${
                            isCorrect ? 'bg-emerald-100/60 text-emerald-900' : 'bg-rose-100/60 text-rose-900'
                          }`}>
                            <strong>{isCorrect ? 'נכון מאוד! ' : 'לא מדויק. '}</strong>
                            {q.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {!submittedQuiz ? (
                    <button
                      onClick={handleQuizSubmit}
                      disabled={Object.keys(selectedAnswers).length < currentUnit.quiz.length}
                      className="w-full py-3 bg-amber-500 hover:bg-amber-600 disabled:opacity-40 text-white font-bold rounded-xl transition-all shadow-sm btn-3d"
                    >
                      בדוק תשובות וקבל משוב
                    </button>
                  ) : (
                    <div className="flex items-center justify-between p-4 bg-slate-100 rounded-xl">
                      <span className="text-sm font-semibold text-slate-700">
                        ציון בחידון: {
                          Object.entries(selectedAnswers).filter(([idx, ans]) => ans === currentUnit.quiz[Number(idx)].correctAnswer).length
                        } / {currentUnit.quiz.length}
                      </span>
                      {currentUnit.practiceVerseId && (
                        <button
                          onClick={() => onSelectPracticeVerse(currentUnit.practiceVerseId)}
                          className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-sm font-semibold rounded-lg btn-3d flex items-center gap-2"
                        >
                          <span>תרגל במעבדה עכשיו</span>
                          <span>←</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
