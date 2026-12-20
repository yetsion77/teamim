import React, { useState } from 'react';
import { VERSES_DATABASE } from '../data/versesData.js';
import confetti from 'canvas-confetti';

export function ExercisesView({ onSelectVerseForLab, completedVerses = [] }) {
  const [filterDifficulty, setFilterDifficulty] = useState('all');

  const filtered = VERSES_DATABASE.filter(v => {
    if (filterDifficulty === 'all') return true;
    return v.difficulty === filterDifficulty;
  });

  const handleLaunchExercise = (verseId) => {
    onSelectVerseForLab(verseId);
  };

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 }
      });
    } catch (e) {
      // safe fallback
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8" dir="rtl">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800">
            תרגילים ומשימות חלוקה
          </h1>
          <p className="text-slate-600 text-sm mt-1">
            בחר פסוק לתרגול, הצב את סוגרי החלוקה במעבדה ובדוק את דיוק ההטעמה שלך.
          </p>
        </div>

        {/* סינון רמת קושי */}
        <div className="flex items-center gap-2 bg-white border border-slate-200 p-1 rounded-xl shadow-sm">
          {['all', 'קל', 'בינוני', 'מתקדם', 'למדנים'].map((diff) => (
            <button
              key={diff}
              onClick={() => setFilterDifficulty(diff)}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                filterDifficulty === diff
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {diff === 'all' ? 'הכל' : diff}
            </button>
          ))}
        </div>
      </div>

      {/* רשת כרטיסי תרגול */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((verse) => {
          const isDone = completedVerses.includes(verse.id);

          return (
            <div
              key={verse.id}
              className={`p-6 rounded-2xl border transition-all flex flex-col justify-between ${
                isDone
                  ? 'bg-emerald-50/40 border-emerald-300 shadow-xs'
                  : 'bg-white border-slate-200 hover:border-amber-300 hover:shadow-md'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-bold text-slate-800 text-lg">
                    {verse.seferHe} פרק {verse.perekHe}, פסוק {verse.pasukHe}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full ${
                      verse.difficulty === 'קל' ? 'bg-blue-100 text-blue-700' :
                      verse.difficulty === 'בינוני' ? 'bg-amber-100 text-amber-800' :
                      verse.difficulty === 'מתקדם' ? 'bg-purple-100 text-purple-700' :
                      'bg-rose-100 text-rose-800'
                    }`}>
                      {verse.difficulty}
                    </span>
                    {isDone && (
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                        <span>✓</span>
                        <span>הושלם</span>
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-slate-800 text-xl tanakh-text leading-relaxed mb-4 bg-slate-50/70 p-3 rounded-xl border border-slate-100">
                  {verse.text}
                </p>

                <p className="text-xs text-slate-500 leading-normal mb-4">
                  <strong>משימה: </strong>
                  {verse.hint}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <span className="text-xs text-slate-400">
                  {verse.trueDivisions ? `${verse.trueDivisions.length} חלוקות לזיהוי` : ''}
                </span>

                <button
                  onClick={() => handleLaunchExercise(verse.id)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-xl transition-all shadow-xs btn-3d flex items-center gap-1.5"
                >
                  <span>פתח במעבדה לפתרון</span>
                  <span>←</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
