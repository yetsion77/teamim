import React from 'react';

export function Navbar({ activeTab, onSelectTab, onOpenFontModal, currentFont, completedLessonsCount, completedVersesCount }) {
  const tabs = [
    { id: 'etnachta', label: 'איפה החציה?', icon: '🎯', badge: '68 פסוקים' },
    { id: 'quiz', label: 'חידוני שיעור', icon: '🎬', badge: '3 חידונים' },
    { id: 'lab', label: 'מעבדת חלוקה', icon: '🔬' },
    { id: 'course', label: 'קורס מודרך', icon: '🎓', badge: completedLessonsCount > 0 ? `${completedLessonsCount}/7` : null },
    { id: 'exercises', label: 'תרגילים ומשימות', icon: '📝', badge: completedVersesCount > 0 ? `${completedVersesCount}` : null },
    { id: 'table', label: 'לוח הטעמים השלם', icon: '📖' },
    { id: 'teacher', label: 'מרכז המורה', icon: '👨‍🏫' },
    { id: 'dashboard', label: 'התקדמות תלמיד', icon: '🏆' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-xs" dir="rtl">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* לוגו וכותרת */}
        <div
          className="flex items-center gap-2.5 cursor-pointer select-none"
          onClick={() => onSelectTab('lab')}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-600 text-white flex items-center justify-center text-xl shadow-md font-bold">
            ט
          </div>
          <div>
            <div className="font-extrabold text-slate-900 text-lg sm:text-xl tracking-tight flex items-center gap-1.5">
              <span>מעבדת טעמי המקרא</span>
            </div>
            <div className="text-[11px] text-slate-500 font-medium -mt-0.5">
              לימוד, תרגול והטעמה אינטראקטיבית
            </div>
          </div>
        </div>

        {/* טאבים לניווט */}
        <nav className="flex items-center gap-1 overflow-x-auto py-1">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSelectTab(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-amber-500 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isActive ? 'bg-white text-amber-700' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* כפתור הגדרות גופן */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenFontModal}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-semibold transition-all flex items-center gap-1.5 btn-3d"
            title="שינוי גופן והגדרות תצוגת טעמים"
          >
            <span>🔤</span>
            <span className="hidden sm:inline">גופן:</span>
            <span className="text-amber-800 font-medium truncate max-w-[100px]">{currentFont}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
