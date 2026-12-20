import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { LESSON_QUIZZES } from '../data/lessonQuizzesData.js';
import { isFirebaseConfigured, saveQuizSubmission } from '../utils/firebaseService.js';

export function VideoQuizView({ studentName, setStudentName, onLessonQuizComplete }) {
  const [selectedQuizIdx, setSelectedQuizIdx] = useState(0);
  const currentQuiz = LESSON_QUIZZES[selectedQuizIdx] || LESSON_QUIZZES[0];

  const [fullName, setFullName] = useState(
    studentName && studentName !== 'תלמיד הקורס' ? studentName : ''
  );
  const [studentId, setStudentId] = useState(() => {
    try {
      return localStorage.getItem('teamim_student_id') || '';
    } catch {
      return '';
    }
  });

  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [validationError, setValidationError] = useState('');

  const totalQuestions = currentQuiz.questions.length;
  const answeredCount = Object.keys(answers).length;
  const progressPct = Math.round((answeredCount / totalQuestions) * 100);

  const score = currentQuiz.questions.reduce(
    (acc, q, idx) => acc + (answers[idx] === q.correctAnswer ? 1 : 0),
    0
  );

  const firebaseReady = isFirebaseConfigured();

  const handleSelectOption = (qIdx, optIdx) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
    if (validationError) setValidationError('');
  };

  const handleSubmitQuiz = async (e) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    if (!trimmedName) {
      setValidationError('נא להזין שם מלא לפני שליחת החידון.');
      return;
    }
    if (answeredCount < totalQuestions) {
      setValidationError(`נא לענות על כל ${totalQuestions} השאלות (ענית על ${answeredCount}).`);
      return;
    }

    setValidationError('');
    setIsSubmitting(true);

    if (setStudentName) {
      setStudentName(trimmedName);
    }
    try {
      localStorage.setItem('teamim_student_id', studentId.trim());
    } catch {}

    const answersSummary = {};
    currentQuiz.questions.forEach((q, idx) => {
      answersSummary[q.id] = {
        chosenIndex: answers[idx],
        isCorrect: answers[idx] === q.correctAnswer
      };
    });

    const result = await saveQuizSubmission({
      quizId: currentQuiz.id,
      quizTitle: currentQuiz.title,
      studentName: trimmedName,
      studentId: studentId.trim(),
      score,
      total: totalQuestions,
      answers: answersSummary
    });

    setSubmitResult(result);
    setSubmitted(true);
    setIsSubmitting(false);

    if (onLessonQuizComplete) {
      onLessonQuizComplete(currentQuiz.id, score, totalQuestions);
    }

    if (score >= 4) {
      try {
        confetti({ particleCount: 85, spread: 70, origin: { y: 0.6 } });
      } catch {}
    }
  };

  const handleResetQuiz = () => {
    setAnswers({});
    setSubmitted(false);
    setSubmitResult(null);
    setCopiedSummary(false);
    setValidationError('');
  };

  const handleCopySummary = () => {
    const letters = ['א', 'ב', 'ג', 'ד'];
    const details = currentQuiz.questions
      .map((q, idx) => `${idx + 1}: ${letters[answers[idx]] || '-'}${answers[idx] === q.correctAnswer ? ' ✓' : ' ✗'}`)
      .join(' | ');
    const text = [
      `הגשת חידון: ${currentQuiz.title}`,
      `שם התלמיד: ${fullName.trim()}`,
      studentId.trim() ? `מזהה / מייל: ${studentId.trim()}` : null,
      `ציון: ${score} / ${totalQuestions}`,
      `תשובות: ${details}`,
      `תאריך: ${new Date().toLocaleString('he-IL')}`
    ]
      .filter(Boolean)
      .join('\n');

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedSummary(true);
        setTimeout(() => setCopiedSummary(false), 3000);
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8" dir="rtl">
      {/* כותרת החידון */}
      <div className="text-center mb-8">
        <span className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-full inline-flex items-center gap-1.5">
          <span>🎬</span>
          <span>{currentQuiz.unitLabel}</span>
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-3">
          {currentQuiz.title}
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto mt-2 text-sm sm:text-base">
          {currentQuiz.subtitle}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
          {currentQuiz.videoUrl && (
            <a
              href={currentQuiz.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white border border-slate-200 hover:border-amber-400 hover:bg-amber-50 text-slate-700 text-xs sm:text-sm font-semibold rounded-xl transition-all flex items-center gap-2 shadow-xs"
            >
              <span>▶️</span>
              <span>פתח את הקלטת השיעור במודל ({currentQuiz.duration})</span>
            </a>
          )}
          <span
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 ${
              firebaseReady
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-slate-100 border-slate-200 text-slate-600'
            }`}
          >
            <span>{firebaseReady ? '☁️' : '💾'}</span>
            <span>{firebaseReady ? 'מחובר למעקב קורס (Firebase)' : 'מצב מקומי (ממתין לחיבור Firebase)'}</span>
          </span>
        </div>
      </div>

      {/* בורר חידון (לעתיד, כשיתווספו עוד שיעורים) */}
      {LESSON_QUIZZES.length > 1 && (
        <div className="flex flex-wrap gap-2 justify-center mb-6">
          {LESSON_QUIZZES.map((quiz, idx) => (
            <button
              key={quiz.id}
              onClick={() => {
                setSelectedQuizIdx(idx);
                handleResetQuiz();
              }}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
                idx === selectedQuizIdx
                  ? 'bg-amber-500 text-white border-amber-600 shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              שיעור {quiz.number}: {quiz.title}
            </button>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmitQuiz} className="flex flex-col gap-6">
        {/* פרטי התלמיד */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-6">
          <h2 className="font-bold text-slate-800 text-base mb-4 flex items-center gap-2">
            <span>👤</span>
            <span>פרטי התלמיד לתיעוד ההגשה</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                שם מלא <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (validationError) setValidationError('');
                }}
                disabled={submitted}
                placeholder="לדוגמה: ישראל ישראלי"
                className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-amber-500/30 disabled:opacity-70"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                מייל מכללתי / מזהה סטודנט (לא חובה)
              </label>
              <input
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                disabled={submitted}
                placeholder="לדוגמה: israel@herzog.ac.il"
                className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-amber-500/30 disabled:opacity-70"
              />
            </div>
          </div>

          {/* פס התקדמות */}
          <div className="mt-5 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-1.5">
              <span>התקדמות בחידון</span>
              <span>{answeredCount} / {totalQuestions} שאלות נענו</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  submitted ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
                style={{ width: `${progressPct}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* סיכום תוצאה לאחר הגשה */}
        {submitted && (
          <div className="bg-white border-2 border-emerald-300 rounded-2xl shadow-sm p-6 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-bold text-emerald-700 mb-1">
                  ✓ החידון הוגש עבור {fullName.trim()}
                </div>
                <div className="text-3xl font-extrabold text-slate-900">
                  ציון: <span className="text-emerald-600">{score}</span> / {totalQuestions}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {score === totalQuestions
                    ? 'מצוין! ענית נכון על כל השאלות.'
                    : score >= 4
                    ? 'כל הכבוד! שליטה יפה מאוד בחומר השיעור.'
                    : 'כדאי לעבור על ההסברים למטה ולצפות שוב בקטעים המסומנים.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5"
                >
                  <span>{copiedSummary ? '✓' : '📋'}</span>
                  <span>{copiedSummary ? 'הסיכום הועתק!' : 'העתק סיכום תשובות'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="px-4 py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold rounded-xl transition-all"
                >
                  נסה שוב
                </button>
              </div>
            </div>

            {submitResult && (
              <div
                className={`mt-4 p-3 rounded-xl text-xs font-medium flex items-center gap-2 ${
                  submitResult.mode === 'firebase'
                    ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                    : submitResult.error
                    ? 'bg-rose-50 text-rose-900 border border-rose-200'
                    : 'bg-amber-50 text-amber-900 border border-amber-200'
                }`}
              >
                <span>
                  {submitResult.mode === 'firebase' ? '☁️' : submitResult.error ? '⚠️' : '💾'}
                </span>
                <span>
                  {submitResult.mode === 'firebase'
                    ? 'ההגשה נשמרה בהצלחה במערכת הקורס (Firebase) ותופיע אצל המרצה.'
                    : submitResult.error
                    ? `לא ניתן היה לשלוח ל-Firebase (${submitResult.error}). נשמר גיבוי מקומי בדפדפן זה.`
                    : 'התוצאה נשמרה מקומית בדפדפן זה. לאחר חיבור פרויקט ה-Firebase ב-firebaseService.js כל ההגשות יירשמו אוטומטית אצל המרצה.'}
                </span>
              </div>
            )}
          </div>
        )}

        {/* רשימת השאלות */}
        {currentQuiz.questions.map((q, qIdx) => {
          const chosen = answers[qIdx];
          const isCorrect = chosen === q.correctAnswer;
          const letters = ['א', 'ב', 'ג', 'ד'];

          return (
            <div
              key={q.id}
              className={`bg-white border rounded-2xl shadow-sm p-5 sm:p-6 transition-all ${
                submitted
                  ? isCorrect
                    ? 'border-emerald-300 bg-emerald-50/30'
                    : 'border-rose-300 bg-rose-50/30'
                  : 'border-slate-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold text-amber-700 bg-amber-100/80 px-2.5 py-1 rounded-full">
                  שאלה {qIdx + 1} מתוך {totalQuestions} • {q.topic}
                </span>
                <span className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                  ⏱️ בסרטון: {q.timestamp}
                </span>
              </div>

              <p className="font-bold text-slate-900 text-base sm:text-lg leading-snug mb-4">
                {q.question}
              </p>

              <div className="flex flex-col gap-2.5">
                {q.options.map((opt, optIdx) => {
                  const isChosen = chosen === optIdx;
                  const isRightOption = optIdx === q.correctAnswer;

                  let optClass = 'bg-slate-50 border-slate-200 hover:bg-amber-50/50 hover:border-amber-300 text-slate-700';
                  if (submitted) {
                    if (isRightOption) {
                      optClass = 'bg-emerald-100/90 border-emerald-500 text-emerald-950 font-semibold';
                    } else if (isChosen && !isRightOption) {
                      optClass = 'bg-rose-100/90 border-rose-400 text-rose-950';
                    } else {
                      optClass = 'bg-slate-50 border-slate-200 text-slate-500 opacity-80';
                    }
                  } else if (isChosen) {
                    optClass = 'bg-amber-50 border-amber-500 text-amber-950 font-semibold ring-2 ring-amber-500/20';
                  }

                  return (
                    <button
                      type="button"
                      key={optIdx}
                      onClick={() => handleSelectOption(qIdx, optIdx)}
                      className={`text-right p-3.5 rounded-xl border text-sm sm:text-base transition-all flex items-start gap-3 ${optClass}`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                          submitted && isRightOption
                            ? 'bg-emerald-500 border-emerald-600 text-white'
                            : submitted && isChosen && !isRightOption
                            ? 'bg-rose-500 border-rose-600 text-white'
                            : isChosen
                            ? 'bg-amber-500 border-amber-600 text-white'
                            : 'bg-white border-slate-300 text-slate-600'
                        }`}
                      >
                        {submitted && isRightOption ? '✓' : submitted && isChosen && !isRightOption ? '✗' : letters[optIdx]}
                      </span>
                      <span className="leading-relaxed">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div
                  className={`mt-4 p-3.5 rounded-xl text-xs sm:text-sm leading-relaxed ${
                    isCorrect
                      ? 'bg-emerald-100/70 text-emerald-950 border border-emerald-200'
                      : 'bg-rose-100/70 text-rose-950 border border-rose-200'
                  }`}
                >
                  <strong>{isCorrect ? 'נכון מאוד! ' : 'לא מדויק. '}</strong>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}

        {/* שגיאת ולידציה */}
        {validationError && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-sm font-semibold text-center">
            {validationError}
          </div>
        )}

        {/* כפתור הגשה */}
        {!submitted && (
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white font-extrabold text-base sm:text-lg rounded-2xl transition-all shadow-md btn-3d flex items-center justify-center gap-2"
          >
            <span>{isSubmitting ? '⏳' : '📨'}</span>
            <span>{isSubmitting ? 'שולח את התשובות...' : 'שלח תשובות וקבל משוב'}</span>
          </button>
        )}
      </form>
    </div>
  );
}
