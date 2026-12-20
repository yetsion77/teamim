import React, { useState } from 'react';
import { CURRICULUM } from '../data/curriculumData.js';
import { VERSES_DATABASE } from '../data/versesData.js';

export function StudentDashboard({ studentName, setStudentName, completedLessons = [], completedVerses = [], onResetProgress }) {
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(studentName);

  const totalLessons = CURRICULUM.length;
  const totalVerses = VERSES_DATABASE.length;

  const lessonPct = Math.round((completedLessons.length / totalLessons) * 100) || 0;
  const versePct = Math.round((completedVerses.length / totalVerses) * 100) || 0;
  const overallScore = Math.round((lessonPct + versePct) / 2);

  const handleSaveName = () => {
    setStudentName(tempName.trim() || 'תלמיד');
    setIsEditingName(false);
  };

  // תגים והישגים
  const badges = [
    {
      id: 'emperor-badge',
      title: 'אלוף הקיסרים',
      desc: 'שליטה מלאה בחלוקת סילוק ואתנחתא',
      icon: '👑',
      unlocked: completedLessons.includes('unit-2') || completedVerses.length >= 1
    },
    {
      id: 'king-badge',
      title: 'מומחה המלכים',
      desc: 'זיהוי מדויק של טיפחא, זקף וסגולתא',
      icon: '🛡️',
      unlocked: completedLessons.includes('unit-3') || completedVerses.length >= 3
    },
    {
      id: 'duke-badge',
      title: 'שליט המשנים והשלישים',
      desc: 'פיצוח פשטא, תביר, גרש ופזר',
      icon: '⚔️',
      unlocked: completedLessons.includes('unit-5')
    },
    {
      id: 'master-badge',
      title: 'בעל קורא מוסמך',
      desc: 'סיום כל 7 יחידות הלימוד בקורס',
      icon: '📜',
      unlocked: completedLessons.length === totalLessons
    }
  ];

  // ייצוא נתונים כקובץ JSON
  const handleExportData = () => {
    const data = {
      studentName,
      completedLessons,
      completedVerses,
      overallScore,
      exportDate: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `progress_${studentName}_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8" dir="rtl">
      {/* כרטיס פרופיל ראשי */}
      <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-6 sm:p-8 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-400 to-amber-600 text-white flex items-center justify-center text-2xl font-bold shadow-md">
              {studentName ? studentName[0] : 'ת'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                {isEditingName ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      className="text-lg font-bold border border-amber-300 rounded-lg px-2 py-0.5 focus:outline-none"
                    />
                    <button
                      onClick={handleSaveName}
                      className="px-2 py-1 bg-amber-500 text-white text-xs font-bold rounded"
                    >
                      שמור
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-extrabold text-slate-800">{studentName}</h2>
                    <button
                      onClick={() => setIsEditingName(true)}
                      className="text-slate-400 hover:text-slate-600 text-xs"
                      title="ערוך שם תלמיד"
                    >
                      ✏️
                    </button>
                  </>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                תלמיד בקורס טעמי המקרא | מעקב התקדמות אישי
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportData}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5"
            >
              <span>💾</span>
              <span>ייצוא דוח התקדמות למורה</span>
            </button>
          </div>
        </div>

        {/* סטטיסטיקות כלליות */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl text-center">
            <div className="text-3xl font-extrabold text-amber-600">{overallScore}%</div>
            <div className="text-xs font-medium text-slate-500 mt-1">ציון התקדמות כולל</div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-amber-500 h-full rounded-full transition-all" style={{ width: `${overallScore}%` }}></div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl text-center">
            <div className="text-3xl font-extrabold text-blue-600">
              {completedLessons.length} / {totalLessons}
            </div>
            <div className="text-xs font-medium text-slate-500 mt-1">שיעורי קורס שהושלמו</div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-blue-500 h-full rounded-full transition-all" style={{ width: `${lessonPct}%` }}></div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl text-center">
            <div className="text-3xl font-extrabold text-emerald-600">
              {completedVerses.length} / {totalVerses}
            </div>
            <div className="text-xs font-medium text-slate-500 mt-1">פסוקי תרגול שנפתרו</div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full transition-all" style={{ width: `${versePct}%` }}></div>
            </div>
          </div>
        </div>

        {/* הישגים ותגים */}
        <div className="border-t border-slate-100 pt-6">
          <h3 className="font-bold text-slate-800 text-base mb-4 flex items-center gap-2">
            <span>🏆</span>
            <span>תגי הישג והסמכות:</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {badges.map((b) => (
              <div
                key={b.id}
                className={`p-4 rounded-2xl border transition-all flex items-center gap-4 ${
                  b.unlocked
                    ? 'bg-amber-50/50 border-amber-300 shadow-xs'
                    : 'bg-slate-50/50 border-slate-200 opacity-50 grayscale'
                }`}
              >
                <div className="text-3xl">{b.icon}</div>
                <div>
                  <div className="font-bold text-slate-800 text-sm flex items-center gap-2">
                    <span>{b.title}</span>
                    {b.unlocked && <span className="text-[10px] bg-amber-500 text-white font-bold px-1.5 py-0.5 rounded">הושג!</span>}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">{b.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* איפוס נתונים */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
          <button
            onClick={() => {
              if (window.confirm('האם אתה בטוח שברצונך לאפס את נתוני ההתקדמות?')) {
                onResetProgress();
              }
            }}
            className="text-xs text-rose-500 hover:text-rose-700 font-medium"
          >
            איפוס נתוני התקדמות
          </button>
        </div>
      </div>
    </div>
  );
}
